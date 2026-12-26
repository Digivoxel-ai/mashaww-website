import { A as React } from "./vendor/react.CH8lQWY-.mjs";

export function FooterStageName() {
  const { createElement: h, useEffect, useRef } = React;
  const stage = useRef(null);
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") return mountStageLights(element);
    let dispose;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        dispose = mountStageLights(element);
      }
    }, { rootMargin: "200px" });
    observer.observe(element);
    return () => { observer.disconnect(); dispose?.(); };
  }, []);

  return h("div", { className: "msf-stage" },
    h("div", {
      ref: stage,
      className: "lit-n",
      role: "img",
      "aria-label": "MASSHAW animated concert spotlight wordmark.",
    },
      h("canvas", { className: "msf-gl", "aria-hidden": true }),
      h("div", { className: "msf-word", "aria-hidden": true },
        h("span", { className: "msf-truss" },
          Array.from({ length: 5 }, (_, index) =>
            h("span", { key: index, className: "msf-truss-tile" },
              h("img", {
                className: "msf-truss-image",
                src: "/assets/images/stage-truss-aluminium.png",
                width: 2172,
                height: 724,
                alt: "",
                draggable: false,
              }),
            ),
          ),
        ),
        Array.from("MASSHAW", (letter, index) =>
          h("span", { key: index, "data-letter": "", "data-letter-index": index },
            letter,
            h("span", { className: "msf-fixture", "data-msf-idx": index },
              h("span", { className: "msf-fixture-body" },
                h("img", { className: "msf-yoke", src: "/assets/images/stage-fixture-yoke.webp", alt: "", draggable: false }),
                h("span", { className: "msf-head-wrap" },
                  h("img", { className: "msf-head", src: "/assets/images/stage-fixture-head.webp", alt: "", draggable: false }),
                  h("span", { className: "msf-lens" }),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

// Vertex shader: full-screen quad
var VS_SRC = [
  "attribute vec2 a_pos;",
  "varying vec2 v_uv;",
  "void main(){",
  "  v_uv = a_pos * 0.5 + 0.5;",
  "  gl_Position = vec4(a_pos, 0.0, 1.0);",
  "}"
].join("\n");

// Physically inspired WebGL fragment shader:
// - Actual 3D lens position L & rotation-matrix optical axis d
// - Inverse-square distance attenuation
// - Smooth inner/outer cone angular falloff
// - Lambertian diffuse surface shading with beveled glyph micro-normals
// - Shadow/occlusion streaming light ONLY through negative spaces / letter holes onto back wall
// - Volumetric atmospheric scattering along exact spotlight ray
// - Restrained satin floor illumination + occluded glyph reflection
var FS_SRC = [
  "precision highp float;",
  "varying vec2 v_uv;",
  "uniform sampler2D u_glyph;",
  "uniform vec2 u_res;",          // canvas CSS size in px
  "uniform float u_floorY;",      // letter baseline Y in canvas px (from top)
  "uniform float u_letterH;",     // letter height in px
  "uniform vec3 u_lightPos[7];",  // 3D lens position (px, px-from-top, z-in-front)
  "uniform vec3 u_lightDir[7];",  // normalized 3D optical axis
  "uniform float u_lightPow[7];", // dimmer envelope 0..1
  "",
  "const vec3 BRAND_GREEN = vec3(0.698, 0.851, 0.420);", // #B2D96B
  "const vec3 CORE_WHITE  = vec3(0.941, 1.000, 0.816);", // #F0FFD0
  "const vec3 DIFF_GREEN  = vec3(0.58, 0.82, 0.30);",
  "",
  "float sampleGlyph(vec2 px){",
  "  vec2 uv = vec2(px.x / u_res.x, 1.0 - px.y / u_res.y);",
  "  if(uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;",
  "  return texture2D(u_glyph, uv).a;",
  "}",
  "",
  "void main(){",
  "  // Convert UV to pixel space (origin top-left, y down)",
  "  vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);",
  "  float g = sampleGlyph(px);",
  "",
  "  // Micro-bevel normal derived from glyph alpha gradient for subtle directional edge shading",
  "  float gx = sampleGlyph(px + vec2(1.5, 0.0)) - sampleGlyph(px - vec2(1.5, 0.0));",
  "  float gy = sampleGlyph(px + vec2(0.0, 1.5)) - sampleGlyph(px - vec2(0.0, 1.5));",
  "  vec3 nLetter = normalize(vec3(-gx * 1.15, -gy * 1.15, 1.0));",
  "",
  "  float wallZ = -u_letterH * 0.16;",
  "  float cosInner = 0.985;", // ~9.9 deg half-angle (tight concert beam)
  "  float cosOuter = 0.936;", // ~20.6 deg half-angle (soft penumbra)
  "",
  "  vec3 accum = vec3(0.0);",
  "  float alphaOut = 0.0;",
  "  bool isFloor = (px.y > u_floorY);",
  "",
  "  for(int i = 0; i < 7; i++){",
  "    float powI = u_lightPow[i];",
  "    if(powI < 0.002) continue;",
  "",
  "    vec3 L = u_lightPos[i];",
  "    vec3 d = normalize(u_lightDir[i]);",
  "",
  "    // --- 1. Volumetric atmospheric scattering (screen-space ray directly from lens) ---",
  "    vec2 d2 = d.xy;",
  "    float d2Len = length(d2);",
  "    vec2 d2n = d2Len > 0.0001 ? d2 / d2Len : vec2(0.0, 1.0);",
  "    vec2 toP2 = px - L.xy;",
  "    float t2 = dot(toP2, d2n);",
  "    float perp2 = abs(toP2.x * (-d2n.y) + toP2.y * d2n.x);",
  "    float tPos = max(0.0, t2);",
  "    float beamLen = max(u_letterH * 0.65, u_floorY - L.y + u_letterH * 0.15);",
  "    float coneR = max(u_letterH * 0.04, tPos * 0.24);",
  "    float radial = 1.0 - smoothstep(coneR * 0.12, coneR * 1.15, perp2);",
  "    float frontMask = smoothstep(-u_letterH * 0.015, u_letterH * 0.04, t2);",
  "    float endFade = 1.0 - smoothstep(beamLen * 0.62, beamLen * 1.12, t2);",
  "    float rayNorm = tPos / max(1.0, u_letterH);",
  "    float attenVol = 1.0 / (1.0 + 0.32 * rayNorm + 0.12 * rayNorm * rayNorm);",
  "    float vol = radial * frontMask * endFade * attenVol * powI * (isFloor ? 0.22 : 0.62);",
  "    vec3 beamCol = mix(BRAND_GREEN, CORE_WHITE, exp(-rayNorm * 1.05) * 0.84);",
  "    accum += beamCol * vol;",
  "    alphaOut += vol;",
  "",
  "    // --- 2. Matte letter surface illumination (z = 0, ONLY intersecting solid strokes) ---",
  "    if(g > 0.01 && !isFloor){",
  "      vec3 P = vec3(px, 0.0);",
  "      vec3 toSurf = P - L;",
  "      float dist = length(toSurf);",
  "      vec3 rayDir = toSurf / max(0.001, dist);",
  "      float cosA = dot(rayDir, d);",
  "      float cone = smoothstep(cosOuter, cosInner, cosA);",
  "      float distN = dist / max(1.0, u_letterH);",
  "      float atten = 1.0 / (1.0 + 0.22 * distN + 0.20 * distN * distN);",
  "      float ndotl = max(0.0, dot(nLetter, -rayDir));",
  "      float spot = cone * atten * (0.38 + 0.62 * ndotl) * powI;",
  "      // Punchy highlight hot-spot right where the beam center strikes the letter",
  "      vec3 surfCol = mix(DIFF_GREEN, mix(BRAND_GREEN, CORE_WHITE, smoothstep(cosOuter, 1.0, cosA) * 0.78), 0.90);",
  "      accum += surfCol * spot * g * 2.65;",
  "      alphaOut += spot * g * 1.0;",
  "    }",
  "",
  "    // --- 3. Back-wall spill occluded by solid letter strokes (light passes through holes!) ---",
  "    if(!isFloor && g < 0.95){",
  "      vec3 Pwall = vec3(px, wallZ);",
  "      vec3 toW = Pwall - L;",
  "      float distW = length(toW);",
  "      vec3 dirW = toW / max(0.001, distW);",
  "      float coneW = smoothstep(cosOuter, cosInner, dot(dirW, d));",
  "      if(coneW > 0.001){",
  "        // Intersect ray L -> Pwall with letter plane z = 0 to compute soft occlusion shadow",
  "        float tPlane = (0.0 - L.z) / (dirW.z == 0.0 ? -0.0001 : dirW.z);",
  "        vec2 hitPx = L.xy + dirW.xy * tPlane;",
  "        // 5-tap soft PCF shadow across the actual glyph mask",
  "        float s = 0.0;",
  "        float sr = u_letterH * 0.018;",
  "        s += sampleGlyph(hitPx);",
  "        s += sampleGlyph(hitPx + vec2(sr, 0.0));",
  "        s += sampleGlyph(hitPx - vec2(sr, 0.0));",
  "        s += sampleGlyph(hitPx + vec2(0.0, sr));",
  "        s += sampleGlyph(hitPx - vec2(0.0, sr));",
  "        float shadow = 1.0 - (s * 0.2);",
  "        float distWN = distW / max(1.0, u_letterH);",
  "        float attenW = 1.0 / (1.0 + 0.55 * distWN + 0.36 * distWN * distWN);",
  "        float wallLight = coneW * attenW * shadow * powI * 0.14 * (1.0 - g);",
  "        accum += BRAND_GREEN * wallLight;",
  "        alphaOut += wallLight * 0.72;",
  "      }",
  "    }",
  "",
  "    // --- 4. Restrained floor plane illumination + occluded vertical glyph reflection ---",
  "    if(isFloor){",
  "      float fy = px.y - u_floorY;",
  "      float floorFade = exp(-fy / max(1.0, u_letterH * 0.42));",
  "      // Floor coordinate mapped forward in z so the tilted beam lands naturally on the floor",
  "      float floorZ = fy * 0.65;",
  "      vec3 Pfloor = vec3(px.x, u_floorY, floorZ);",
  "      vec3 toF = Pfloor - L;",
  "      float distF = length(toF);",
  "      vec3 dirF = toF / max(0.001, distF);",
  "      float coneF = smoothstep(cosOuter * 0.96, cosInner, dot(dirF, d));",
  "      float distFN = distF / max(1.0, u_letterH);",
  "      float attenF = 1.0 / (1.0 + 0.45 * distFN + 0.28 * distFN * distFN);",
  "      float ndotlF = max(0.0, -dirF.y);",
  "      float pool = coneF * attenF * (0.32 + 0.68 * ndotlF) * floorFade * powI * 0.78;",
  "      // Soft mirrored glyph reflection modulated by spotlight pool",
  "      vec2 mirrorPx = vec2(px.x, u_floorY - fy * 1.15);",
  "      float mg = (sampleGlyph(mirrorPx) + sampleGlyph(mirrorPx + vec2(0.0, 4.0)) + sampleGlyph(mirrorPx - vec2(0.0, 4.0))) / 3.0;",
  "      float refl = mg * pool * 1.25;",
  "      accum += mix(BRAND_GREEN, CORE_WHITE, 0.30) * (pool * 0.48 + refl);",
  "      alphaOut += (pool * 0.48 + refl);",
  "    }",
  "  }",
  "",
  "  // Subtle tone mapping so highlights pop cleanly without harsh clipping",
  "  vec3 col = accum / (1.0 + accum * 0.32);",
  "  float a = clamp(alphaOut, 0.0, 0.96);",
  "  gl_FragColor = vec4(col, a);",
  "}"
].join("\n");

function compileShader(gl, type, src){
  var sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if(!gl.getShaderParameter(sh, gl.COMPILE_STATUS)){
    console.warn("MSF shader error:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function mountStageLights(root) {
  const letters = [...root.querySelectorAll("[data-letter]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const listeners = new AbortController();
  const listen = (target, event, handler) => target.addEventListener(event, handler, { signal: listeners.signal });
  const canvas = root.querySelector(".msf-gl");
  var gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true });
  var prog = null, glyphTex = null, vertexBuffer = null;
  var uRes, uFloorY, uLetterH, uLightPos, uLightDir, uLightPow;

  if(gl){
    var vs = compileShader(gl, gl.VERTEX_SHADER, VS_SRC);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, FS_SRC);
    if(vs && fs){
      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if(gl.getProgramParameter(prog, gl.LINK_STATUS)){
        gl.useProgram(prog);
        vertexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
        var aPos = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        glyphTex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, glyphTex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        uRes      = gl.getUniformLocation(prog, "u_res");
        uFloorY   = gl.getUniformLocation(prog, "u_floorY");
        uLetterH  = gl.getUniformLocation(prog, "u_letterH");
        uLightPos = gl.getUniformLocation(prog, "u_lightPos");
        uLightDir = gl.getUniformLocation(prog, "u_lightDir");
        uLightPow = gl.getUniformLocation(prog, "u_lightPow");

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      } else {
        gl.deleteProgram(prog);
        prog = null;
      }
    }
    if(vs) gl.deleteShader(vs);
    if(fs) gl.deleteShader(fs);
  }

  // Keep a text-clipped lighting fallback on devices without a working WebGL shader.
  const fallback = !prog;
  if(fallback) root.setAttribute("data-msf-fallback", "");

  const items = letters.map((letter, idx) => ({
    idx,
    letter,
    fix: letter.querySelector(".msf-fixture"),
    power: 0,
    u: 0,
    phase: 0,
    geom: {},
  }));

  var canvasMeta = { left: 0, top: 0, width: 1, height: 1, floorY: 1, letterH: 100 };
  var posArr = new Float32Array(21);
  var dirArr = new Float32Array(21);
  var powArr = new Float32Array(7);

  function getRenderDpr(){
    var raw = window.devicePixelRatio || 1;
    var coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    var narrow = window.innerWidth <= 809;
    return Math.min(coarse || narrow ? 1.5 : 2, raw);
  }

  var contextLost = false;

  // Rasterize actual MASSHAW glyphs into offscreen texture so negative spaces & holes are exact
  function buildGlyphTexture(w, h, offX, offY){
    if(!gl || !glyphTex || contextLost) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var off = document.createElement("canvas");
    off.width = Math.max(1, Math.round(w * dpr));
    off.height = Math.max(1, Math.round(h * dpr));
    var ctx = off.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "center";

    var rRect = root.getBoundingClientRect();
    for(var i = 0; i < letters.length; i++){
      var el = letters[i];
      var cs = window.getComputedStyle(el);
      ctx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      var lr = el.getBoundingClientRect();
      var ch = (el.textContent || "").trim();
      var m = ctx.measureText(ch);
      // Center horizontally & align visual glyph cap-height midpoint precisely with DOM bounding box
      var cx = ((lr.left + lr.right) * 0.5 - rRect.left) - offX;
      var boxCy = ((lr.top + lr.bottom) * 0.5 - rRect.top) - offY;
      if(typeof m.actualBoundingBoxAscent === "number" && typeof m.actualBoundingBoxDescent === "number"){
        // Measure DOM text baseline via Range for pixel-exact registration
        var range = document.createRange();
      range.selectNode(el.firstChild);
        var rr = range.getBoundingClientRect();
        var rCy = ((rr.top + rr.bottom) * 0.5 - rRect.top) - offY;
        var baselineY = rCy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) * 0.5;
        ctx.fillText(ch, cx, baselineY);
      } else {
        ctx.textBaseline = "middle";
        ctx.fillText(ch, cx, boxCy);
        ctx.textBaseline = "alphabetic";
      }
    }

    gl.bindTexture(gl.TEXTURE_2D, glyphTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
  }

  function layout(){
    var rRect = root.getBoundingClientRect();
    if(!rRect.width) return;
    var firstRect = letters[0].getBoundingClientRect();
    var lastRect = letters[6].getBoundingClientRect();
    var letterH = firstRect.height || rRect.height;
    const firstFixture = items[0].fix;
    const fixH = firstFixture.offsetHeight;
    const trussTop = firstFixture.getBoundingClientRect().top - rRect.top;

    // Size WebGL canvas to cover from fixture lenses down past the floor reflection
    var padX = Math.max(40, letterH * 0.35);
    var cLeft = (firstRect.left - rRect.left) - padX;
    var cTop = trussTop + fixH * 0.62;
    var cWidth = (lastRect.right - firstRect.left) + padX * 2;
    var cBottom = (lastRect.bottom - rRect.top) + letterH * 0.42;
    var cHeight = Math.max(10, cBottom - cTop);

    canvas.style.left = cLeft + "px";
    canvas.style.top = cTop + "px";
    canvas.style.width = cWidth + "px";
    canvas.style.height = cHeight + "px";

    var dpr = getRenderDpr();
    canvas.width = Math.max(1, Math.round(cWidth * dpr));
    canvas.height = Math.max(1, Math.round(cHeight * dpr));
    if(gl && !contextLost){
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    canvasMeta = {
      left: cLeft,
      top: cTop,
      width: cWidth,
      height: cHeight,
      floorY: (firstRect.bottom - rRect.top) - cTop,
      letterH: letterH
    };

    for(var i = 0; i < items.length; i++){
      var lRect = letters[i].getBoundingClientRect();
      var cx = (lRect.left + lRect.right) * 0.5 - rRect.left;
      items[i].geom = {
        cx: cx,
        left: lRect.left - rRect.left,
        right: lRect.right - rRect.left,
        trussTop: trussTop,
        fixH: fixH,
        lTop: lRect.top - rRect.top,
        lBottom: lRect.bottom - rRect.top,
        lHeight: lRect.height || letterH
      };
    }

    buildGlyphTexture(cWidth, cHeight, cLeft, cTop);
    renderFrame();
  }

  function renderFrame(){
    var cm = canvasMeta;
    var zLight = cm.letterH * 0.56; // Spotlights mounted slightly IN FRONT of lettering plane (z = 0)

    for(var i = 0; i < items.length; i++){
      var it = items[i];
      var g = it.geom;
      if(!Number.isFinite(g.cx)) continue;
      var u = it.u;       // 0 = tilted back (misses letter), 1 = tilted down toward lower letter/floor
      var p = it.power;

      // Visual CSS head tilt angle (fixed horizontal pivot at 66.5% height)
      var tiltDeg = -22 + u * 44;
      it.fix.style.setProperty("--msf-i", p.toFixed(4));
      it.fix.style.setProperty("--msf-tilt", tiltDeg.toFixed(2) + "deg");
      if(fallback || contextLost){
        it.letter.style.setProperty("--msf-spot-power", (p * 0.90).toFixed(4));
        it.letter.style.setProperty("--msf-spot-y", ((-0.25 + u * 1.37) * 100).toFixed(1) + "%");
      }

      // Derive 3D lens position and optical axis from the SAME tilt angle
      var rad = tiltDeg * (Math.PI / 180);
      var pivotY = (g.trussTop + g.fixH * 0.665) - cm.top;
      var barrelR = g.fixH * 0.15;
      var lensX = g.cx - cm.left;
      var lensY = pivotY + barrelR * Math.cos(rad);
      var lensZ = zLight - barrelR * Math.sin(rad);

      // Aim target sweeps continuously along letter height (-25% above -> 112% floor)
      var targetY = ((g.lTop - cm.top) + (-0.25 + u * 1.37) * g.lHeight);
      var dx = 0.0;
      var dy = targetY - lensY;
      var dz = 0.0 - lensZ; // aimed toward lettering plane (z = 0)
      var len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;

      var k = i * 3;
      posArr[k]     = lensX;
      posArr[k + 1] = lensY;
      posArr[k + 2] = lensZ;
      dirArr[k]     = dx / len;
      dirArr[k + 1] = dy / len;
      dirArr[k + 2] = dz / len;
      powArr[i]     = p;
    }

    if(gl && prog && !contextLost){
      gl.useProgram(prog);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, cm.width, cm.height);
      gl.uniform1f(uFloorY, cm.floorY);
      gl.uniform1f(uLetterH, cm.letterH);
      gl.uniform3fv(uLightPos, posArr);
      gl.uniform3fv(uLightDir, dirArr);
      gl.uniform1fv(uLightPow, powArr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  var rafId = 0;
  var lastTime = 0;
  var inView = false;
  var isPageVisible = !document.hidden;
  var showTime = 0;
  var lastCueId = "";

  // --- Deterministic 60-Second Automatic Concert Lighting Choreography ---
  // Controls the locked WebGL spotlight renderer exclusively through each
  // fixture's existing power (0..1) and tilt (u: 0..1) inputs.
  // Fixtures 1..7 map to indices 0..6 (M A S S H A W).
  // Manual hover, cursor, click, touch, and keyboard activation are removed.
  var FIXTURE_COUNT = items.length;
  var clamp01 = function(v){ return v < 0 ? 0 : v > 1 ? 1 : v; };
  var smooth01 = function(v){ var t = clamp01(v); return t * t * (3 - 2 * t); };
  var cosine01 = function(v){ return 0.5 - 0.5 * Math.cos(Math.PI * clamp01(v)); };
  var raisedPulse = function(x, center, halfWidth, exp){
    var d = Math.abs(x - center) / halfWidth;
    if(d >= 1) return 0;
    return Math.pow(0.5 + 0.5 * Math.cos(Math.PI * d), exp);
  };

  var STEP = 6.0;
  var XFADE = 1.2;
  var SHOW_CUES = [
    { id: "pattern-a-forward-chase",            start: 0,  dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-b-reverse-chase",            start: 6,  dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-c-centre-out",               start: 12, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-d-outside-in",               start: 18, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-e-alternating-rhythm",       start: 24, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-f-double-running-chase",     start: 30, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-g-mirrored-crossover",       start: 36, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-h-rolling-wave",             start: 42, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-i-progressive-stage-reveal", start: 48, dur: STEP + XFADE, xfade: XFADE },
    { id: "pattern-j-grand-finale",             start: 54, dur: STEP + XFADE, xfade: XFADE },
  ];
  var CYCLE_DUR = 60.0;

  // Restrained static composition used when prefers-reduced-motion: reduce
  var STATIC_REDUCED_POWER = [0.24, 0.36, 0.48, 0.62, 0.48, 0.36, 0.24];
  var STATIC_REDUCED_U     = [0.46, 0.48, 0.50, 0.52, 0.50, 0.48, 0.46];

  var cueP = new Float32Array(FIXTURE_COUNT);
  var cueU = new Float32Array(FIXTURE_COUNT);
  var targetPow = new Float32Array(FIXTURE_COUNT);
  var targetTilt = new Float32Array(FIXTURE_COUNT);

  function evalCue(id, p, outP, outU){
    var midIdx = (FIXTURE_COUNT - 1) * 0.5; // Fixture 4 (index 3, centre S)
    for(var i = 0; i < FIXTURE_COUNT; i++){
      var dist = Math.abs(i - midIdx);
      var pw = 0;
      var u = 0.50;

      if(id === "pattern-a-forward-chase"){
        // Pattern A: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7
        var headA = -0.3 + p * 6.6;
        var beamA = raisedPulse(i, headA, 1.75, 1.35);
        var trailA = raisedPulse(i, headA - 2.0, 1.9, 1.7) * 0.22;
        pw = Math.min(0.92, Math.max(beamA * 0.90, trailA));
        u = 0.24 + 0.58 * smooth01(clamp01((headA - i + 1.6) / 3.2));
      } else if(id === "pattern-b-reverse-chase"){
        // Pattern B: 7 -> 6 -> 5 -> 4 -> 3 -> 2 -> 1
        var headB = 6.3 - p * 6.6;
        var beamB = raisedPulse(i, headB, 1.75, 1.35);
        var trailB = raisedPulse(i, headB + 2.0, 1.9, 1.7) * 0.22;
        pw = Math.min(0.92, Math.max(beamB * 0.90, trailB));
        u = 0.26 + 0.56 * smooth01(clamp01((i - headB + 1.6) / 3.2));
      } else if(id === "pattern-c-centre-out"){
        // Pattern C: 4 -> (3,5) -> (2,6) -> (1,7)
        var radiusC = p * 3.6;
        var waveC = raisedPulse(dist, radiusC, 1.6, 1.35);
        var anchorC = dist === 0 ? 0.30 * (1 - p * 0.4) : 0.14 * Math.sin(Math.PI * p);
        pw = Math.min(0.92, Math.max(waveC * 0.90, anchorC));
        u = 0.28 + 0.52 * smooth01(clamp01((radiusC - dist + 0.9) / 1.8));
      } else if(id === "pattern-d-outside-in"){
        // Pattern D: (1,7) -> (2,6) -> (3,5) -> 4
        var radiusD = 3.3 - p * 3.6;
        var waveD = raisedPulse(dist, radiusD, 1.6, 1.35);
        var gatherD = dist === 0 ? 0.30 * smooth01((p - 0.45) * 1.8) : 0;
        var edgeD = dist === midIdx ? 0.26 * (1 - smooth01(p * 1.3)) : 0;
        pw = Math.min(0.92, Math.max(waveD * 0.90, gatherD, edgeD));
        u = 0.28 + 0.54 * smooth01(clamp01(p * 1.1 - (midIdx - dist) * 0.08));
      } else if(id === "pattern-e-alternating-rhythm"){
        // Pattern E: (1,3,5,7) <-> (2,4,6)
        var isOddGroup = (i % 2 === 0);
        var ph = p * Math.PI * 2 * 1.5;
        var waveE = 0.5 + 0.5 * Math.cos(ph + (isOddGroup ? 0 : Math.PI));
        pw = 0.12 + 0.72 * Math.pow(waveE, 1.15);
        u = isOddGroup
          ? 0.28 + 0.52 * (0.5 - 0.5 * Math.sin(ph))
          : 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(ph));
      } else if(id === "pattern-f-double-running-chase"){
        // Pattern F: (1,4) -> (2,5) -> (3,6) -> (4,7)
        var lead = -0.15 + p * 3.3;
        var w1 = raisedPulse(i, lead, 1.3, 1.35);
        var w2 = raisedPulse(i, lead + 3.0, 1.3, 1.35);
        pw = Math.min(0.90, 1 - (1 - w1 * 0.86) * (1 - w2 * 0.86));
        var local1 = clamp01((lead - i + 1.3) / 2.6);
        var local2 = clamp01((lead + 3.0 - i + 1.3) / 2.6);
        var damp = 0.18;
        var blendLocal = (local1 * w1 + local2 * w2 + 0.5 * damp) / (w1 + w2 + damp);
        u = 0.26 + 0.54 * smooth01(blendLocal);
      } else if(id === "pattern-g-mirrored-crossover"){
        // Pattern G: (1,7) -> (2,6) -> (3,5) -> 4 -> (3,5) -> (2,6) -> (1,7)
        var radiusG = p < 0.5 ? midIdx * (1 - p * 2) : midIdx * ((p - 0.5) * 2);
        var waveG = raisedPulse(dist, radiusG, 1.45, 1.35);
        var glowG = 0.14 * (1 - dist / 4);
        pw = Math.min(0.92, Math.max(waveG * 0.90, glowG));
        u = 0.30 + 0.48 * (0.5 + 0.5 * Math.sin(p * Math.PI * 2 - dist * 0.55));
      } else if(id === "pattern-h-rolling-wave"){
        // Pattern H: (1,2,3) -> (2,3,4) -> (3,4,5) -> (4,5,6) -> (5,6,7)
        var centerH = 1.0 + p * 4.0;
        var dH = Math.abs(i - centerH);
        var triad = dH <= 0.75 ? 1.0 : dH >= 2.15 ? 0.0 : 0.5 + 0.5 * Math.cos(Math.PI * ((dH - 0.75) / 1.4));
        pw = 0.10 + 0.76 * triad;
        u = 0.28 + 0.52 * smooth01(clamp01((centerH - i + 2.0) / 4.0));
      } else if(id === "pattern-i-progressive-stage-reveal"){
        // Pattern I: 4 -> (3,4,5) -> (2,3,4,5,6) -> all seven
        var span = 0.2 + p * 3.45;
        var reveal = smooth01(clamp01((span - dist + 0.75) / 1.0));
        var baseI = 0.80 - dist * 0.04;
        pw = Math.max(dist === 0 ? 0.65 : 0.06, baseI * reveal);
        u = 0.32 + 0.38 * smooth01(clamp01((p - dist * 0.14) / 0.6));
      } else {
        // Pattern J: Grand Finale — coordinated all-seven composition looping into Pattern A
        var stagger = i * 0.032;
        var rise = smooth01(clamp01((p - stagger) / 0.22));
        var crest = 0.85 + 0.15 * Math.sin(p * Math.PI * 2 + i * 0.45);
        var level = 0.82 - dist * 0.035;
        pw = clamp01(level * (0.48 + 0.52 * rise) * crest);
        u = 0.32 + 0.46 * smooth01(p) + (i % 2 === 0 ? -0.07 : 0.07);
      }

      outP[i] = clamp01(pw);
      outU[i] = clamp01(u);
    }
  }

  function evaluateShow(tSec, outP, outU){
    for(var z = 0; z < FIXTURE_COUNT; z++){ outP[z] = 0; outU[z] = 0; }
    var localT = ((tSec % CYCLE_DUR) + CYCLE_DUR) % CYCLE_DUR;
    var totalW = 0;
    var dominant = SHOW_CUES[0].id;
    var dominantW = -1;

    for(var offset = -1; offset <= 1; offset++){
      for(var cIdx = 0; cIdx < SHOW_CUES.length; cIdx++){
        var cue = SHOW_CUES[cIdx];
        var dt = localT - (cue.start + offset * CYCLE_DUR);
        if(dt < 0 || dt > cue.dur) continue;
        var w = 1;
        if(dt < cue.xfade) w = cosine01(dt / cue.xfade);
        else if(dt > cue.dur - cue.xfade) w = cosine01((cue.dur - dt) / cue.xfade);
        if(w <= 0.0001) continue;
        if(w > dominantW){ dominantW = w; dominant = cue.id; }
        evalCue(cue.id, dt / cue.dur, cueP, cueU);
        totalW += w;
        for(var i = 0; i < FIXTURE_COUNT; i++){
          outP[i] += cueP[i] * w;
          outU[i] += cueU[i] * w;
        }
      }
    }

    if(totalW > 0){
      for(var j = 0; j < FIXTURE_COUNT; j++){
        outP[j] /= totalW;
        outU[j] /= totalW;
      }
    }
    return dominant;
  }

  function applyStaticReducedComposition(){
    for(var i = 0; i < FIXTURE_COUNT; i++){
      items[i].power = STATIC_REDUCED_POWER[i] ?? 0.35;
      items[i].u = STATIC_REDUCED_U[i] ?? 0.50;
      items[i].phase = 0;
    }
    root.setAttribute("data-msf-pattern", "reduced-motion-static");
  }

  function tick(now){
    rafId = 0;
    if(!inView || !isPageVisible || reduceMotion) return;

    var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    showTime += dt;

    var cueId = evaluateShow(showTime, targetPow, targetTilt);
    if(cueId !== lastCueId){
      lastCueId = cueId;
      root.setAttribute("data-msf-pattern", cueId);
    }

    for(var i = 0; i < FIXTURE_COUNT; i++){
      var it = items[i];
      var tp = targetPow[i];
      var tu = targetTilt[i];

      var pSpeed = tp > it.power ? 5.6 : 4.0;
      it.power += (tp - it.power) * (1 - Math.exp(-pSpeed * dt));
      if(Math.abs(tp - it.power) < 0.002) it.power = tp;

      it.u += (tu - it.u) * (1 - Math.exp(-4.8 * dt));
      if(Math.abs(tu - it.u) < 0.001) it.u = tu;
    }

    renderFrame();
    rafId = window.requestAnimationFrame(tick);
  }

  function ensureTick(){
    if(!rafId && inView && isPageVisible && !reduceMotion){
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  listen(canvas, "webglcontextlost", function(e){
    e.preventDefault();
    contextLost = true;
    root.setAttribute("data-msf-fallback", "");
  });
  listen(canvas, "webglcontextrestored", function(){
    contextLost = false;
    if(prog) root.removeAttribute("data-msf-fallback");
    layout();
  });

  listen(document, "visibilitychange", function(){
    isPageVisible = !document.hidden;
    if(!isPageVisible){
      if(rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      return;
    }
    if(inView){
      ensureTick();
    }
  });

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if(!inView){
      if(rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      return;
    }
    if(reduceMotion){
      applyStaticReducedComposition();
      renderFrame();
      return;
    }
    ensureTick();
  }, { threshold: [0] });
  visibility.observe(root);

  const resize = new ResizeObserver(layout);
  resize.observe(root);
  listen(window, "resize", layout);
  document.fonts?.ready.then(() => {
    if (!listeners.signal.aborted) layout();
  });
  if(reduceMotion) applyStaticReducedComposition();
  layout();

  return () => {
    listeners.abort();
    visibility.disconnect();
    resize.disconnect();
    cancelAnimationFrame(rafId);
    gl?.deleteBuffer(vertexBuffer);
    gl?.deleteTexture(glyphTex);
    gl?.deleteProgram(prog);
  };
}
