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
    }, { rootMargin: "160px" });
    observer.observe(element);
    return () => { observer.disconnect(); dispose?.(); };
  }, []);

  return h("div", { className: "msf-stage" },
    h("div", {
      ref: stage,
      className: "lit-n",
      tabIndex: 0,
      role: "img",
      "aria-label": "MASSHAW spotlight wordmark. Use the arrow keys to move the light.",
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

  // Rasterize actual MASSHAW glyphs into offscreen texture so negative spaces & holes are exact
  function buildGlyphTexture(w, h, offX, offY){
    if(!gl || !glyphTex) return;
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

    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(cWidth * dpr));
    canvas.height = Math.max(1, Math.round(cHeight * dpr));
    if(gl){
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
      var u = it.u;       // 0 = tilted back (misses letter), 1 = tilted down toward lower letter/floor
      var p = it.power;

      // Visual CSS head tilt angle (fixed horizontal pivot at 66.5% height)
      var tiltDeg = -22 + u * 44;
      it.fix.style.setProperty("--msf-i", p.toFixed(4));
      it.fix.style.setProperty("--msf-tilt", tiltDeg.toFixed(2) + "deg");
      if(fallback){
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

    if(gl && prog){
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

  var activeIdx = -1;
  var rafId = 0;
  var lastTime = 0;
  var inView = false;
  var isPageVisible = !document.hidden;
  var introStart = null;
  var introPlayed = false;
  var touch = null;
  var touchReleaseTimer = 0;
  var lastTouchAt = -Infinity;
  var lastManualAt = -Infinity;
  var ambientTimer = 0;
  var ambientCues = [];
  var ambientStep = 0;

  var AMBIENT_PATTERNS = [
    [{ idx: 1, delay: 0, dur: 2400, peak: 0.52 }, { idx: 5, delay: 380, dur: 2400, peak: 0.48 }],
    [{ idx: 3, delay: 0, dur: 2600, peak: 0.58 }],
    [{ idx: 0, delay: 0, dur: 2300, peak: 0.50 }, { idx: 4, delay: 420, dur: 2300, peak: 0.50 }],
    [{ idx: 2, delay: 0, dur: 2400, peak: 0.48 }, { idx: 6, delay: 360, dur: 2500, peak: 0.54 }],
    [{ idx: 4, delay: 0, dur: 2200, peak: 0.52 }, { idx: 1, delay: 440, dur: 2200, peak: 0.46 }],
    [{ idx: 0, delay: 0, dur: 2500, peak: 0.50 }, { idx: 6, delay: 320, dur: 2500, peak: 0.50 }],
  ];

  function clearAmbientTimer(){
    if(ambientTimer){
      window.clearTimeout(ambientTimer);
      ambientTimer = 0;
    }
  }

  function clearAmbient(){
    clearAmbientTimer();
    ambientCues = [];
  }

  function canRunAuto(){
    return inView && isPageVisible && !reduceMotion && activeIdx < 0 && !touch && introStart === null;
  }

  function scheduleAmbient(delayMs){
    clearAmbientTimer();
    if(!canRunAuto() || !introPlayed) return;
    var wait = typeof delayMs === "number" ? delayMs : (1500 + Math.round(Math.random() * 900));
    ambientTimer = window.setTimeout(function(){
      ambientTimer = 0;
      if(!canRunAuto()) return;
      var now = performance.now();
      if(now - lastManualAt < 2400){
        scheduleAmbient(2400 - (now - lastManualAt));
        return;
      }
      var pattern = AMBIENT_PATTERNS[ambientStep % AMBIENT_PATTERNS.length];
      ambientStep++;
      ambientCues = pattern.map(function(spec, k){
        return {
          idx: spec.idx,
          start: now + spec.delay,
          duration: spec.dur,
          peak: spec.peak,
          uMin: 0.24 + (k % 2) * 0.05,
          uMax: 0.58 + (k % 2) * 0.06,
        };
      });
      ensureTick();
    }, wait);
  }

  function tick(now){
    rafId = 0;
    if(!inView || (!isPageVisible && activeIdx < 0 && !touch)) return;

    var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    var keepRunning = false;
    var hasManual = activeIdx >= 0;

    // 1. Scroll-triggered once-per-visit concert introduction across all 7 spotlights
    var introRunning = !hasManual && introStart !== null && !reduceMotion && isPageVisible;
    var introT = introRunning ? (now - introStart) / 1000 : -1;
    var INTRO_STAGGER = 0.18;
    var INTRO_HOLD = 1.05;
    var INTRO_TOTAL = (items.length - 1) * INTRO_STAGGER + INTRO_HOLD;
    if(introRunning && introT >= INTRO_TOTAL){
      introStart = null;
      introRunning = false;
      scheduleAmbient(1900);
    }

    // 2. Ambient staggered cues when idle in the footer
    if(!hasManual && !introRunning && ambientCues.length){
      ambientCues = ambientCues.filter(function(c){ return now < c.start + c.duration; });
      if(!ambientCues.length){
        scheduleAmbient();
      }
    }

    for(var i = 0; i < items.length; i++){
      var it = items[i];
      var isManual = (i === activeIdx);
      var targetPower = 0;
      var targetU = 0;

      if(hasManual){
        targetPower = isManual ? 1 : 0;
        if(reduceMotion){
          it.power = targetPower;
          it.u = isManual ? 0.56 : 0;
          continue;
        }
        if(isManual){
          it.phase += dt * 2.25;
          targetU = 0.52 - Math.cos(it.phase) * 0.42;
          keepRunning = true;
        } else {
          it.phase = 0;
        }
      } else if(introRunning){
        var localT = introT - i * INTRO_STAGGER;
        if(localT > 0 && localT < INTRO_HOLD){
          var pNorm = localT / INTRO_HOLD;
          var env = Math.pow(Math.sin(Math.PI * pNorm), 0.78);
          targetPower = env * 0.88;
          targetU = 0.20 + 0.46 * Math.sin(Math.PI * pNorm);
        }
        keepRunning = true;
      } else if(ambientCues.length && !reduceMotion && isPageVisible){
        var cue = null;
        for(var cIdx = 0; cIdx < ambientCues.length; cIdx++){
          if(ambientCues[cIdx].idx === i){ cue = ambientCues[cIdx]; break; }
        }
        if(cue){
          keepRunning = true;
          if(now >= cue.start){
            var aNorm = (now - cue.start) / cue.duration;
            var aEnv = Math.sin(Math.PI * aNorm);
            targetPower = aEnv * cue.peak;
            targetU = cue.uMin + (cue.uMax - cue.uMin) * (0.5 - 0.5 * Math.cos(aNorm * Math.PI));
          }
        }
        it.phase = 0;
      } else {
        it.phase = 0;
        if(reduceMotion){
          it.power = 0;
          it.u = 0;
          continue;
        }
      }

      var pSpeed = targetPower > it.power ? (hasManual ? 8.5 : 6.2) : 4.2;
      it.power += (targetPower - it.power) * (1 - Math.exp(-pSpeed * dt));
      if(Math.abs(targetPower - it.power) < 0.002) it.power = targetPower;

      var uSpeed = targetU > 0 ? (hasManual ? 6.8 : 4.6) : 3.4;
      it.u += (targetU - it.u) * (1 - Math.exp(-uSpeed * dt));
      if(targetPower === 0 && it.power === 0 && it.u < 0.002){
        it.u = 0;
      } else if(targetPower > 0 || it.power > 0 || it.u > 0.002){
        keepRunning = true;
      }
    }

    renderFrame();
    if(keepRunning){
      rafId = window.requestAnimationFrame(tick);
    } else {
      lastTime = 0;
    }
  }

  function ensureTick(){
    if(!rafId && inView && (isPageVisible || activeIdx >= 0 || touch)){
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function setActive(idx){
    if(activeIdx === idx) return;
    var prev = activeIdx;
    activeIdx = idx;
    if(idx >= 0){
      clearAmbient();
    } else if(prev >= 0){
      lastManualAt = performance.now();
      scheduleAmbient(2500);
    }
    ensureTick();
  }

  function cancelIntro(){
    introStart = null;
    introPlayed = true;
    lastManualAt = performance.now();
    clearAmbient();
  }

  function clearTouchRelease(){
    if(touchReleaseTimer){
      window.clearTimeout(touchReleaseTimer);
      touchReleaseTimer = 0;
    }
  }

  // Pointer capture changes event.target to the initial element. Use the
  // actual measured letter positions so a single finger can glide M to W.
  function touchLetterAt(clientX, rootLeft){
    const x = clientX - rootLeft;
    let closest = -1;
    let distance = Infinity;
    for(const it of items){
      const { left, right, cx } = it.geom;
      if(!Number.isFinite(cx)) continue;
      if(x >= left && x <= right) return it.idx;
      const d = Math.abs(x - cx);
      if(d < distance){ distance = d; closest = it.idx; }
    }
    return closest;
  }

  function activateTouch(idx){
    if(idx < 0){ setActive(-1); return; }
    if(activeIdx !== idx || !touch?.lit){
      // A finger moving quickly across the letters must see the beam
      // immediately, rather than waiting for an entire tilt cycle.
      const it = items[idx];
      it.power = Math.max(it.power, 0.55);
      it.u = Math.max(it.u, 0.56);
      it.phase = Math.max(it.phase, Math.PI * 0.53);
    }
    if(touch) touch.lit = true;
    setActive(idx);
    ensureTick();
  }

  listen(root, "pointerdown", function(e){
    if(e.pointerType !== "touch" || e.isPrimary === false || touch) return;
    lastTouchAt = performance.now();
    cancelIntro();
    clearTouchRelease();
    const bounds = root.getBoundingClientRect();
    touch = { id: e.pointerId, x: e.clientX, y: e.clientY, left: bounds.left, lit: false, scrolling: false };
    // Capture keeps the horizontal gesture alive across letter boundaries;
    // pan-y on the stage still allows the browser to take over vertical scrolling.
    try { root.setPointerCapture?.(e.pointerId); } catch {}
    activateTouch(touchLetterAt(e.clientX, touch.left));
  });

  listen(root, "pointermove", function(e){
    if(e.pointerType !== "touch" || !touch || e.pointerId !== touch.id || touch.scrolling) return;
    const dx = Math.abs(e.clientX - touch.x);
    const dy = Math.abs(e.clientY - touch.y);
    if(dy > 10 && dy > dx * 1.25){
      touch.scrolling = true;
      setActive(-1);
      return;
    }
    activateTouch(touchLetterAt(e.clientX, touch.left));
  });

  function finishTouch(e, cancelled){
    if(!touch || e.pointerId !== touch.id) return;
    lastTouchAt = performance.now();
    const scrolling = touch.scrolling;
    touch = null;
    clearTouchRelease();
    if(cancelled || scrolling){
      setActive(-1);
      return;
    }
    // Leave a brief afterglow at the last letter, then return to the dark state.
    touchReleaseTimer = window.setTimeout(() => {
      touchReleaseTimer = 0;
      if(!touch) setActive(-1);
    }, 380);
  }

  listen(root, "pointerup", function(e){ finishTouch(e, false); });
  listen(root, "pointercancel", function(e){ finishTouch(e, true); });
  listen(root, "lostpointercapture", function(e){ finishTouch(e, true); });

  items.forEach(function(it){
    listen(it.fix, "pointerenter", function(e){
      if(e.pointerType !== "touch") {
        lastTouchAt = -Infinity;
        cancelIntro();
        clearTouchRelease();
        setActive(it.idx);
      }
    });
    listen(it.fix, "pointerleave", function(e){
      if(e.pointerType !== "touch" && activeIdx === it.idx) setActive(-1);
    });
    listen(it.fix, "click", function(e){
      // Touch already activated the light; ignore the synthetic click.
      if(e.pointerType === "touch" || e.sourceCapabilities?.firesTouchEvents ||
          (e.detail > 0 && performance.now() - lastTouchAt < 650)) return;
      cancelIntro();
      clearTouchRelease();
      setActive(activeIdx === it.idx ? -1 : it.idx);
    });
    listen(it.letter, "pointerenter", function(e){
      if(e.pointerType !== "touch") {
        lastTouchAt = -Infinity;
        cancelIntro();
        clearTouchRelease();
        setActive(it.idx);
      }
    });
  });

  listen(root, "pointerleave", function(e){
    if(e.pointerType !== "touch") setActive(-1);
  });
  listen(root, "keydown", function(e){
    if(!["ArrowRight", "ArrowLeft", "Home", "End", "Escape"].includes(e.key)) return;
    e.preventDefault();
    cancelIntro();
    clearTouchRelease();
    if(e.key === "ArrowRight"){ setActive((activeIdx + 1) % 7); }
    else if(e.key === "ArrowLeft"){ setActive((activeIdx - 1 + 7) % 7); }
    else if(e.key === "Home"){ setActive(0); }
    else if(e.key === "End"){ setActive(6); }
    else if(e.key === "Escape"){ setActive(-1); }
  });
  listen(root, "blur", function(){
    // A touch on the decorative stage can change focus; do not interrupt it.
    if(touch) return;
    cancelIntro();
    clearTouchRelease();
    setActive(-1);
  });

  listen(document, "visibilitychange", function(){
    isPageVisible = !document.hidden;
    if(!isPageVisible){
      if(rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      clearAmbient();
      introStart = null;
      if(activeIdx < 0 && !touch){
        for(var i = 0; i < items.length; i++){
          items[i].power = 0;
          items[i].u = 0;
          items[i].phase = 0;
        }
        renderFrame();
      }
      return;
    }
    if(inView){
      if(!reduceMotion && !introPlayed && !touch && activeIdx < 0){
        introPlayed = true;
        introStart = performance.now();
        ensureTick();
      } else {
        scheduleAmbient(1400);
        ensureTick();
      }
    }
  });

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if(!inView){
      if(rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      introStart = null;
      clearAmbient();
      touch = null;
      clearTouchRelease();
      activeIdx = -1;
      for(const it of items){ it.power = 0; it.u = 0; it.phase = 0; }
      renderFrame();
      return;
    }
    if(!reduceMotion && isPageVisible && !introPlayed && !touch && activeIdx < 0 &&
        entry.intersectionRatio >= 0.35){
      introPlayed = true;
      introStart = performance.now();
      ensureTick();
      return;
    }
    if(introPlayed && !reduceMotion && isPageVisible && !touch && activeIdx < 0 && introStart === null){
      scheduleAmbient(1400);
    }
    ensureTick();
  }, { threshold: [0, 0.35] });
  visibility.observe(root);

  const resize = new ResizeObserver(layout);
  resize.observe(root);
  listen(window, "resize", layout);
  document.fonts?.ready.then(() => {
    if (!listeners.signal.aborted) layout();
  });
  layout();

  return () => {
    listeners.abort();
    clearTouchRelease();
    clearAmbient();
    visibility.disconnect();
    resize.disconnect();
    cancelAnimationFrame(rafId);
    gl?.deleteBuffer(vertexBuffer);
    gl?.deleteTexture(glyphTex);
    gl?.deleteProgram(prog);
  };
}
