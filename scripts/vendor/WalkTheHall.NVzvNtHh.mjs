import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  L as t,
  O as n,
  T as r,
  b as i,
  c as a,
  l as o,
  s,
  u as c,
  v as l,
  x as u,
  z as d,
} from "./react.CH8lQWY-.mjs";
import { At as f, E as p, W as m, h, o as g, pt as _ } from "./framer.qSYtVn4T.mjs";
function v(e, t = 1.6) {
  let n = String(e ?? ``).match(/(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)/),
    r = n ? parseFloat(n[1]) / parseFloat(n[2]) : t;
  return r > 0.2 && r < 5 ? r : t;
}
function y(e, t) {
  return !e || e.indexOf(`framerusercontent.com/images/`) === -1
    ? e
    : e.split(`?`)[0] + `?scale-down-to=` + t;
}
function openVideoModal(src, title, subtitle) {
  if (!src || typeof document === "undefined") return;
  const existing = document.getElementById("msf-video-modal");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "msf-video-modal";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "999999",
    background: "rgba(7, 9, 7, 0.96)",
    backdropFilter: "blur(14px)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 24px 24px",
    boxSizing: "border-box",
    color: "#f2f4ef",
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
  });

  const stop = (ev) => ev.stopPropagation();
  overlay.addEventListener("wheel", stop, { passive: false });
  overlay.addEventListener("pointerdown", stop);
  overlay.addEventListener("pointermove", stop);

  const topBar = document.createElement("div");
  Object.assign(topBar.style, {
    width: "100%",
    maxWidth: "1200px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    zIndex: "2",
  });

  const meta = document.createElement("div");
  Object.assign(meta.style, { minWidth: "0" });
  const hTitle = document.createElement("div");
  hTitle.textContent = title || "";
  Object.assign(hTitle.style, {
    fontSize: "16px",
    fontWeight: "600",
    letterSpacing: "-0.01em",
    color: "#ffffff",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  });
  const hSub = document.createElement("div");
  hSub.textContent = subtitle || "";
  Object.assign(hSub.style, {
    fontSize: "13px",
    color: "rgba(242, 244, 239, 0.62)",
    marginTop: "2px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  });
  meta.append(hTitle, hSub);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close video");
  closeBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  Object.assign(closeBtn.style, {
    width: "40px",
    height: "40px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.16)",
    background: "rgba(255,255,255,0.08)",
    color: "#ffffff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: "0",
  });
  topBar.append(meta, closeBtn);

  const stage = document.createElement("div");
  Object.assign(stage.style, {
    flex: "1 1 auto",
    width: "100%",
    maxWidth: "1200px",
    minHeight: "0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 0",
  });

  const vid = document.createElement("video");
  vid.src = src;
  vid.preload = "auto";
  vid.muted = false;
  vid.loop = true;
  vid.autoplay = true;
  vid.playsInline = true;
  vid.setAttribute("playsinline", "");
  Object.assign(vid.style, {
    maxWidth: "100%",
    maxHeight: "100%",
    borderRadius: "10px",
    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.7)",
    background: "transparent",
    opacity: "0",
    transition: "opacity 0.18s ease",
    cursor: "pointer",
    objectFit: "contain",
  });
  const revealVideo = () => {
    vid.style.opacity = "1";
  };
  vid.addEventListener("loadeddata", revealVideo, { once: true });
  vid.addEventListener("playing", revealVideo, { once: true });
  stage.appendChild(vid);

  const controls = document.createElement("div");
  Object.assign(controls.style, {
    width: "100%",
    maxWidth: "760px",
    background: "rgba(22, 26, 22, 0.9)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "14px",
    padding: "10px 14px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    boxShadow: "0 12px 40px rgba(0, 0, 0, 0.45)",
  });

  const row = document.createElement("div");
  Object.assign(row.style, {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
  });

  const leftGroup = document.createElement("div");
  Object.assign(leftGroup.style, { display: "flex", alignItems: "center", gap: "10px" });

  const iconBtnStyle = {
    background: "transparent",
    border: "none",
    color: "#f2f4ef",
    cursor: "pointer",
    padding: "6px",
    borderRadius: "8px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    fontWeight: "600",
  };

  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.setAttribute("aria-label", "Play or pause");
  Object.assign(playBtn.style, iconBtnStyle);

  const timeEl = document.createElement("span");
  Object.assign(timeEl.style, {
    fontSize: "13px",
    fontVariantNumeric: "tabular-nums",
    color: "rgba(242, 244, 239, 0.85)",
  });
  timeEl.textContent = "0:00 / 0:00";

  leftGroup.append(playBtn, timeEl);

  const rightGroup = document.createElement("div");
  Object.assign(rightGroup.style, { display: "flex", alignItems: "center", gap: "8px" });

  const speeds = [1, 1.25, 1.5, 2, 0.5];
  let speedIdx = 0;
  const speedBtn = document.createElement("button");
  speedBtn.type = "button";
  speedBtn.setAttribute("aria-label", "Playback speed");
  speedBtn.textContent = "1×";
  Object.assign(speedBtn.style, { ...iconBtnStyle, minWidth: "36px" });

  const muteBtn = document.createElement("button");
  muteBtn.type = "button";
  muteBtn.setAttribute("aria-label", "Mute or unmute");
  Object.assign(muteBtn.style, iconBtnStyle);

  const fsBtn = document.createElement("button");
  fsBtn.type = "button";
  fsBtn.setAttribute("aria-label", "Toggle fullscreen");
  fsBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`;
  Object.assign(fsBtn.style, iconBtnStyle);

  rightGroup.append(speedBtn, muteBtn, fsBtn);
  row.append(leftGroup, rightGroup);

  const scrubber = document.createElement("input");
  scrubber.type = "range";
  scrubber.min = "0";
  scrubber.max = "1000";
  scrubber.value = "0";
  scrubber.setAttribute("aria-label", "Seek video");
  Object.assign(scrubber.style, {
    width: "100%",
    accentColor: "#b2d96b",
    cursor: "pointer",
    height: "4px",
    margin: "2px 0 0",
  });

  controls.append(row, scrubber);
  overlay.append(topBar, stage, controls);
  document.body.appendChild(overlay);

  const fmt = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  };

  const syncPlayIcon = () => {
    playBtn.innerHTML = vid.paused
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`;
  };

  const syncMuteIcon = () => {
    muteBtn.innerHTML = vid.muted
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  };

  const syncTime = () => {
    const dur = vid.duration || 0;
    timeEl.textContent = `${fmt(vid.currentTime)} / ${fmt(dur)}`;
    if (dur > 0 && !scrubbing) {
      scrubber.value = String(Math.round((vid.currentTime / dur) * 1000));
    }
  };

  let scrubbing = false;
  scrubber.addEventListener("input", () => {
    scrubbing = true;
    if (vid.duration > 0) {
      vid.currentTime = (Number(scrubber.value) / 1000) * vid.duration;
      syncTime();
    }
  });
  scrubber.addEventListener("change", () => { scrubbing = false; });

  const togglePlay = () => {
    if (vid.paused) vid.play().catch(() => {});
    else vid.pause();
  };
  playBtn.addEventListener("click", togglePlay);
  vid.addEventListener("click", togglePlay);

  speedBtn.addEventListener("click", () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    vid.playbackRate = speeds[speedIdx];
    speedBtn.textContent = `${speeds[speedIdx]}×`;
  });

  muteBtn.addEventListener("click", () => {
    vid.muted = !vid.muted;
    syncMuteIcon();
  });

  fsBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      (overlay.requestFullscreen ? overlay.requestFullscreen() : vid.requestFullscreen?.())?.catch?.(() => {});
    }
  });

  const close = () => {
    window.removeEventListener("keydown", onKey, true);
    if (document.fullscreenElement === overlay) {
      document.exitFullscreen?.().catch(() => {});
    }
    vid.pause();
    vid.removeAttribute("src");
    overlay.remove();
    window.__msfResumeHallAudio?.();
  };

  const onKey = (ev) => {
    if (ev.key === "Escape") {
      ev.preventDefault();
      ev.stopPropagation();
      close();
    } else if (ev.key === " ") {
      ev.preventDefault();
      ev.stopPropagation();
      togglePlay();
    }
  };
  window.addEventListener("keydown", onKey, true);

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (ev) => {
    if (ev.target === overlay || ev.target === stage) close();
  });

  vid.addEventListener("play", syncPlayIcon);
  vid.addEventListener("pause", syncPlayIcon);
  vid.addEventListener("timeupdate", syncTime);
  vid.addEventListener("loadedmetadata", syncTime);

  syncPlayIcon();
  syncMuteIcon();
  window.__msfPauseHallAudio?.();
  const tryModalPlay = () => {
    vid.play().catch(() => {
      vid.muted = true;
      syncMuteIcon();
      vid.play().catch(() => {});
    });
  };
  vid.addEventListener("canplay", () => {
    if (vid.paused && document.body.contains(overlay)) tryModalPlay();
  }, { once: true });
  tryModalPlay();
}
let __hallSoundOn = true;
let __activeHallVid = null;
const __playingHallVids = new Set();
const __hallVidState = new WeakMap();
let __hallVisBound = false;
function __ensureHallVisibility() {
  if (typeof document === "undefined" || __hallVisBound) return;
  __hallVisBound = true;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      for (const v of __playingHallVids) {
        const st = __hallVidState.get(v);
        if (st?.retryTimer) {
          clearTimeout(st.retryTimer);
          st.retryTimer = 0;
        }
        if (st?.stallTimer) {
          clearTimeout(st.stallTimer);
          st.stallTimer = 0;
        }
        v.muted = true;
        if (!v.paused) v.pause();
      }
    } else {
      for (const v of __playingHallVids) {
        if (!v._msfWanted || v.hasAttribute("data-failed")) continue;
        __attemptHallPlay(v, v === __activeHallVid);
      }
    }
  });
}
function __clearHallVidTimers(st) {
  if (!st) return;
  if (st.retryTimer) {
    clearTimeout(st.retryTimer);
    st.retryTimer = 0;
  }
  if (st.stallTimer) {
    clearTimeout(st.stallTimer);
    st.stallTimer = 0;
  }
}
function __showHallFallback(vid, permanent) {
  const st = __hallVidState.get(vid);
  if (!st) return;
  if (st.img) {
    st.img.style.display = "block";
    st.img.style.opacity = "1";
  }
  if (permanent) {
    __clearHallVidTimers(st);
    vid._msfWanted = false;
    __playingHallVids.delete(vid);
    if (__activeHallVid === vid) __activeHallVid = null;
    vid.setAttribute("data-failed", "1");
    vid.style.transition = "none";
    vid.style.opacity = "0";
    vid.style.display = "none";
    try {
      vid.pause();
    } catch {}
  } else {
    vid.style.opacity = "0";
  }
}
let __frameProbeCanvas = null;
let __frameProbeCtx = null;
function __probeFrameLuminance(vid) {
  if (typeof document === "undefined" || !vid.videoWidth || !vid.videoHeight) return null;
  try {
    if (!__frameProbeCanvas) {
      __frameProbeCanvas = document.createElement("canvas");
      __frameProbeCanvas.width = 16;
      __frameProbeCanvas.height = 16;
      __frameProbeCtx = __frameProbeCanvas.getContext("2d", { willReadFrequently: true });
    }
    if (!__frameProbeCtx) return null;
    __frameProbeCtx.clearRect(0, 0, 16, 16);
    __frameProbeCtx.drawImage(vid, 0, 0, 16, 16);
    const data = __frameProbeCtx.getImageData(0, 0, 16, 16).data;
    let sum = 0;
    let max = 0;
    let alphaSum = 0;
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      alphaSum += a;
      if (a === 0) continue;
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      sum += lum;
      if (lum > max) max = lum;
    }
    if (alphaSum === 0) return { avg: 0, max: 0 };
    return { avg: sum / 256, max };
  } catch {
    return null;
  }
}
function __revealHallVideo(vid) {
  const st = __hallVidState.get(vid);
  if (!st || st.hasFrame || vid.readyState < 2 || vid.videoWidth <= 0) return;
  const lum = __probeFrameLuminance(vid);
  if (lum !== null && lum.max < 8 && lum.avg < 3) {
    // Lead-in frame 0 is pure #000000 black (e.g. Shreya Ghoshal fade-in):
    // advance once to a real visible frame instead of showing a black panel.
    vid.style.opacity = "0";
    if (
      vid.preload === "auto" &&
      !st.blackFrameSkipped &&
      vid.duration > 0.5 &&
      vid.currentTime < 0.08
    ) {
      st.blackFrameSkipped = true;
      try {
        vid.currentTime = 0.12;
      } catch {}
    }
    return;
  }
  if (lum === null && vid.currentTime < 0.12) {
    // If canvas readback is unavailable, wait past frame 0 before revealing.
    return;
  }
  __clearHallVidTimers(st);
  st.hasFrame = true;
  st.retries = 0;
  vid.removeAttribute("data-failed");
  vid.style.display = "block";
  vid.style.transition = st.transition || "opacity .45s ease";
  vid.style.opacity = "1";
}
function __scheduleHallRecovery(vid, isHardError) {
  const st = __hallVidState.get(vid);
  if (!st || !vid._msfWanted || document.hidden) return;
  if (isHardError) {
    if (!st.hasFrame) __showHallFallback(vid, false);
    if (st.retries >= 2 || st.reloaded >= 1) {
      __showHallFallback(vid, true);
      return;
    }
    if (st.retryTimer) return;
    st.retries += 1;
    st.reloaded += 1;
    st.retryTimer = setTimeout(() => {
      st.retryTimer = 0;
      if (!vid._msfWanted || document.hidden || !vid.isConnected) return;
      try {
        vid.preload = "auto";
        vid.load();
      } catch {}
      __attemptHallPlay(vid, vid === __activeHallVid);
    }, 1500);
    return;
  }
  if (st.stallTimer || st.hasFrame) return;
  st.stallTimer = setTimeout(() => {
    st.stallTimer = 0;
    if (!vid._msfWanted || document.hidden || !vid.isConnected) return;
    if (vid.readyState >= 2 && vid.videoWidth > 0) {
      __revealHallVideo(vid);
      if (vid.paused) __attemptHallPlay(vid, vid === __activeHallVid);
      return;
    }
    if (st.retries >= 2) {
      if (!st.hasFrame) __showHallFallback(vid, false);
      return;
    }
    st.retries += 1;
    vid.preload = "auto";
    if ((vid.networkState === 3 || vid.networkState === 0) && st.reloaded < 1) {
      st.reloaded += 1;
      try {
        vid.load();
      } catch {}
    }
    __attemptHallPlay(vid, vid === __activeHallVid);
  }, 4500);
}
function __attemptHallPlay(vid, isFocused) {
  const st = __hallVidState.get(vid);
  if (!vid._msfWanted || vid.hasAttribute("data-failed") || document.hidden) return;
  if (document.getElementById("msf-video-modal")) return;
  const allowAudio = !!isFocused && __hallSoundOn;
  vid.muted = !allowAudio;
  const p = vid.play();
  if (p && p.catch) {
    p.catch((err) => {
      if (!vid._msfWanted || document.hidden || document.getElementById("msf-video-modal")) return;
      if (err && err.name === "NotAllowedError" && !vid.muted) {
        vid.muted = true;
        const p2 = vid.play();
        if (p2 && p2.catch) p2.catch(() => {});
        return;
      }
      if (st && !st.hasFrame && err && err.name !== "AbortError") {
        __scheduleHallRecovery(vid, vid.error != null);
      }
    });
  }
}
function __getOrCreateHallVideo(cache, src, img, preloadMode, transitionCss) {
  let vid = cache.get(src);
  if (vid) {
    const st = __hallVidState.get(vid);
    if (st) {
      st.img = img || null;
      st.transition = transitionCss || st.transition;
      if (st.hasFrame && !vid.hasAttribute("data-failed")) {
        vid.style.display = "block";
        vid.style.opacity = "1";
      } else if (vid.hasAttribute("data-failed")) {
        vid.style.display = "none";
        vid.style.opacity = "0";
      } else {
        vid.style.display = "block";
        vid.style.opacity = "0";
      }
    }
    if (preloadMode === "auto" && vid.preload !== "auto") vid.preload = "auto";
    return vid;
  }
  vid = document.createElement("video");
  vid.muted = true;
  vid.loop = true;
  vid.playsInline = true;
  vid.preload = preloadMode || "metadata";
  vid.setAttribute("muted", "");
  vid.setAttribute("playsinline", "");
  vid.setAttribute("webkit-playsinline", "");
  vid.setAttribute("aria-hidden", "true");
  Object.assign(vid.style, {
    position: "absolute",
    left: "0",
    top: "0",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: "0",
    transition: transitionCss || "opacity .45s ease",
    pointerEvents: "none",
  });
  const st = {
    img: img || null,
    src,
    transition: transitionCss || "opacity .45s ease",
    hasFrame: false,
    blackFrameSkipped: false,
    retries: 0,
    reloaded: 0,
    retryTimer: 0,
    stallTimer: 0,
  };
  __hallVidState.set(vid, st);
  const onFrameReady = () => {
    if (!st.hasFrame && vid.readyState >= 2 && vid.videoWidth > 0) {
      if (typeof vid.requestVideoFrameCallback === "function" && !vid.paused) {
        vid.requestVideoFrameCallback(() => __revealHallVideo(vid));
      } else {
        __revealHallVideo(vid);
      }
    }
  };
  vid.addEventListener("loadeddata", onFrameReady);
  vid.addEventListener("seeked", onFrameReady);
  vid.addEventListener("canplay", () => {
    onFrameReady();
    if (vid._msfWanted && vid.paused && !document.hidden) {
      __attemptHallPlay(vid, vid === __activeHallVid);
    }
  });
  vid.addEventListener("playing", onFrameReady);
  vid.addEventListener("timeupdate", () => {
    if (!st.hasFrame && vid.currentTime > 0 && vid.videoWidth > 0) __revealHallVideo(vid);
  });
  vid.addEventListener("waiting", () => {
    if (vid._msfWanted && !st.hasFrame) __scheduleHallRecovery(vid, false);
  });
  vid.addEventListener("stalled", () => {
    if (vid._msfWanted && !st.hasFrame) __scheduleHallRecovery(vid, false);
  });
  vid.addEventListener("error", () => {
    __scheduleHallRecovery(vid, true);
  });
  vid.src = src;
  cache.set(src, vid);
  return vid;
}
function __disposeHallVideoCache(cache) {
  for (const vid of cache.values()) {
    const st = __hallVidState.get(vid);
    __clearHallVidTimers(st);
    vid._msfWanted = false;
    __playingHallVids.delete(vid);
    if (__activeHallVid === vid) __activeHallVid = null;
    try {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    } catch {}
  }
  cache.clear();
}
function __cardSoundSvg(on) {
  return on
    ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
}
function __syncHallSoundBtn() {
  if (typeof document === "undefined") return;
  const svg = __cardSoundSvg(__hallSoundOn);
  document.querySelectorAll(".msf-card-sound").forEach((btn) => {
    btn.innerHTML = svg;
    btn.setAttribute("aria-label", __hallSoundOn ? "Mute video" : "Unmute video");
  });
}
function __createCardSoundBtn(vid) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "msf-card-sound";
  btn.setAttribute("aria-label", __hallSoundOn ? "Mute video" : "Unmute video");
  btn.innerHTML = __cardSoundSvg(__hallSoundOn);
  Object.assign(btn.style, {
    position: "absolute",
    right: "10px",
    bottom: "10px",
    zIndex: "6",
    width: "28px",
    height: "28px",
    padding: "0",
    borderRadius: "999px",
    border: "none",
    background: "rgba(0, 0, 0, 0.74)",
    color: "#ffffff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    pointerEvents: "auto",
  });
  btn.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  btn.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    __hallSoundOn = !__hallSoundOn;
    const target = __activeHallVid || vid;
    for (const v of __playingHallVids) {
      v.muted = !(__hallSoundOn && v === target);
    }
    if (target) {
      target.muted = !__hallSoundOn;
      if (__hallSoundOn && target.paused && !target.hasAttribute("data-failed")) {
        target.play().catch(() => {});
      }
    }
    __syncHallSoundBtn();
  });
  return btn;
}
let __hallUnlockBound = false;
function __ensureHallSoundBtn() {
  if (typeof window === "undefined" || __hallUnlockBound) return;
  __hallUnlockBound = true;
  const unlock = () => {
    if (__hallSoundOn && __activeHallVid && __activeHallVid.muted && !document.getElementById("msf-video-modal")) {
      __activeHallVid.muted = false;
      __activeHallVid.play().catch(() => {});
    }
  };
  window.addEventListener("pointerdown", unlock, { passive: true });
  window.addEventListener("click", unlock, { passive: true });
  window.addEventListener("keydown", unlock, { passive: true });
}
window.__msfPauseHallAudio = () => {
  for (const v of __playingHallVids) {
    v.muted = true;
    if (!v.paused) v.pause();
  }
  if (__activeHallVid) {
    __activeHallVid.muted = true;
    __activeHallVid.pause();
  }
};
window.__msfResumeHallAudio = () => {
  for (const v of __playingHallVids) {
    if (!v._msfWanted || v.hasAttribute("data-failed")) continue;
    __attemptHallPlay(v, v === __activeHallVid);
  }
};
function __playHallVideo(vid, active, isFocused = true) {
  if (
    active &&
    vid._msfWanted &&
    !vid.paused &&
    !vid.hasAttribute("data-failed") &&
    isFocused === (vid === __activeHallVid) &&
    vid.muted === !(isFocused && __hallSoundOn)
  ) {
    return;
  }
  if (!active && !vid._msfWanted && vid.paused && __activeHallVid !== vid) {
    return;
  }
  __ensureHallSoundBtn();
  __ensureHallVisibility();
  const st = __hallVidState.get(vid);
  if (active) {
    if (vid.hasAttribute("data-failed")) return;
    vid._msfWanted = true;
    if (vid.preload !== "auto") vid.preload = "auto";
    __playingHallVids.add(vid);
    if (isFocused) {
      if (__activeHallVid && __activeHallVid !== vid) {
        __activeHallVid.muted = true;
      }
      __activeHallVid = vid;
    } else if (__activeHallVid === vid) {
      __activeHallVid = null;
    }
    if (vid.readyState >= 2 && vid.videoWidth > 0 && st && !st.hasFrame) {
      __revealHallVideo(vid);
    } else if (st && !st.hasFrame) {
      __scheduleHallRecovery(vid, false);
    }
    if (vid.paused) {
      __attemptHallPlay(vid, isFocused);
    } else {
      vid.muted = !(isFocused && __hallSoundOn);
    }
  } else {
    vid._msfWanted = false;
    __playingHallVids.delete(vid);
    __clearHallVidTimers(st);
    if (__activeHallVid === vid) __activeHallVid = null;
    vid.muted = true;
    if (!vid.paused) vid.pause();
  }
}
function b() {
  ke ||
    ((ke = !0),
    Promise.resolve().then(() => {
      ((ke = !1), Oe++, z.forEach((e) => e()));
    }));
}
function x(e) {
  return (
    z.add(e),
    () => {
      z.delete(e);
    }
  );
}
function S(e) {
  try {
    d.sessionStorage.setItem(Ae, String(e));
  } catch {}
}
function C(e) {
  try {
    let t = parseInt(d.sessionStorage.getItem(Ae) || ``, 10);
    return t >= 0 && t < e ? t : 0;
  } catch {
    return 0;
  }
}
function w() {
  try {
    return d !== void 0 && d.sessionStorage.getItem(H) === `1`;
  } catch {
    return !1;
  }
}
function T(e) {
  ((W = { ...W, ...e }), Pe.forEach((e) => e()));
}
function E(e) {
  return (
    Pe.add(e),
    () => {
      Pe.delete(e);
    }
  );
}
function D() {
  return n(
    E,
    () => W,
    () => G
  );
}
function O() {
  if (!W.on || W.phase !== `intro` || d === void 0) return;
  try {
    d.sessionStorage.setItem(H, `1`);
  } catch {}
  let e = d.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    t = d.matchMedia(`(pointer: coarse)`).matches || d.innerWidth < 700,
    n = e ? `fade` : t ? `simple` : `full`;
  (T({ phase: `entering`, mode: n, ready: !0, progress: 1, back: !1 }),
    d.setTimeout(
      () => {
        W.phase === `entering` && T({ phase: `inside` });
      },
      W.swing && n !== `fade` ? Fe : U[n]
    ));
}
function ee() {
  try {
    (d.sessionStorage.removeItem(H), d.sessionStorage.removeItem(Ae));
  } catch {}
  T({ phase: `intro`, ajar: !1, warm: !1, back: !0 });
}
function k(e, t, n, r) {
  let i = 3 * e,
    a = 3 * (n - e) - i,
    o = 1 - i - a,
    s = 3 * t,
    c = 3 * (r - t) - s,
    l = 1 - s - c,
    u = (e) => ((o * e + a) * e + i) * e,
    d = (e) => ((l * e + c) * e + s) * e;
  return (e) => {
    if (e <= 0) return 0;
    if (e >= 1) return 1;
    let t = 0,
      n = 1,
      r = e;
    for (let i = 0; i < 40; i++) {
      let i = u(r);
      if (Math.abs(i - e) < 1e-5) break;
      (i < e ? (t = r) : (n = r), (r = (t + n) / 2));
    }
    return d(r);
  };
}
function A(e, t, n, r, i, a = 24) {
  let o = Math.max(n.w, n.h * r),
    s = o / r,
    c = [],
    l = [];
  for (let u = 0; u <= a; u++) {
    let d = i(u / a),
      f = e.x + (t.x - e.x) * d,
      p = e.y + (t.y - e.y) * d,
      m = e.w + (t.w - e.w) * d,
      h = e.h + (t.h - e.h) * d,
      g = m / n.w,
      _ = h / n.h,
      v = Math.max(m, h * r);
    (c.push({
      transform: `translate(${f.toFixed(2)}px,${p.toFixed(2)}px) scale(${g.toFixed(5)},${_.toFixed(5)})`,
    }),
      l.push({ transform: `scale(${(v / (o * g)).toFixed(5)},${(v / r / (s * _)).toFixed(5)})` }));
  }
  return { box: c, pic: l, pw0: o, ph0: s };
}
function te(e, t, n, r, i) {
  let a = e.getBoundingClientRect(),
    o = d.innerWidth,
    s = d.innerHeight,
    c = { x: a.left, y: a.top, w: a.width, h: a.height },
    l = e.naturalWidth,
    u = e.naturalHeight,
    f = l && u ? l / u : c.w / c.h,
    p = s > o,
    m = p ? Math.min(o / c.w, (s * 0.8) / c.h) : 1,
    h = p
      ? { x: (o - c.w * m) / 2, y: (s - c.h * m) / 2, w: c.w * m, h: c.h * m }
      : { x: 0, y: 0, w: o, h: s },
    g = document.createElement(`div`);
  (g.setAttribute(`aria-hidden`, `true`),
    (g.style.cssText = `position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147482999;pointer-events:none;background:${n};opacity:0;will-change:opacity`));
  let _ = document.createElement(`div`);
  _.setAttribute(`aria-hidden`, `true`);
  let v = A(c, h, h, f, k(0.4, 0, 0.12, 1));
  _.style.cssText = `position:fixed;left:0;top:0;width:${h.w}px;height:${h.h}px;z-index:2147483000;pointer-events:none;overflow:hidden;transform-origin:0 0;will-change:transform,opacity;transform:${v.box[0].transform}`;
  let y = document.createElement(`img`);
  ((y.alt = ``),
    (y.src = t),
    (y.style.cssText = `position:absolute;left:${(h.w - v.pw0) / 2}px;top:${(h.h - v.ph0) / 2}px;width:${v.pw0}px;height:${v.ph0}px;max-width:none;transform-origin:50% 50%;will-change:transform;transform:${v.pic[0].transform}`),
    _.appendChild(y),
    document.body.appendChild(g),
    document.body.appendChild(_),
    (d.__lqZoom = { at: Date.now(), src: t }));
  let b = location.pathname,
    x = p ? 640 : 720,
    S = _.animate(v.box, { duration: x, easing: `linear`, fill: `forwards` });
  y.animate(v.pic, { duration: x, easing: `linear`, fill: `forwards` });
  let C = !1,
    w = () => {
      C || ((C = !0), i.covered(), r());
    };
  g.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 260,
    easing: `cubic-bezier(0.3, 0, 0.2, 1)`,
    fill: `forwards`,
  }).finished.then(w, w);
  let T = () => {
    (g.remove(), _.remove());
  };
  S.finished.then(
    () => j({ box: _, img: y, veil: g, F: h, aspect: f, fromPath: b, hooks: i }),
    () => {
      ((d.__lqZoom = void 0), T());
    }
  );
}
function j(e) {
  let { box: t, img: n, veil: r, F: i, aspect: a, fromPath: o, hooks: s } = e,
    c = performance.now(),
    l = 0,
    u = d.innerHeight,
    f = 0,
    p = () => {
      ((d.__lqZoom = void 0), r.remove(), t.remove());
    },
    m = `translate(${i.x.toFixed(2)}px,${i.y.toFixed(2)}px)`,
    h = () => {
      (r.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 550,
        easing: `ease-out`,
        fill: `forwards`,
      }),
        t
          .animate(
            [
              { opacity: 1, transform: `${m} scale(1)` },
              {
                opacity: 0,
                transform: `translate(${(i.x - i.w * 0.02).toFixed(2)}px,${(i.y - i.h * 0.02).toFixed(2)}px) scale(1.04)`,
              },
            ],
            { duration: 550, easing: `ease-out`, fill: `forwards` }
          )
          .finished.then(p, p));
    },
    g = () => {
      let e = location.pathname !== o;
      e && !l && (l = performance.now());
      let m = e ? document.querySelector(`[data-lq-first-board]`) : null,
        _ = m ? m.getBoundingClientRect() : null,
        v = m ? (m.tagName === `IMG` ? m : m.querySelector(`img`)) : null,
        y = !!_ && _.width > 4 && _.height > 4 && (!v || v.complete);
      if ((y && f++, y && _ && f >= 3)) {
        let e = v && (v.currentSrc || v.src);
        if (e && e !== n.src) {
          let r = new Image();
          ((r.src = e),
            r.decode().then(
              () => {
                let i =
                  r.naturalWidth &&
                  r.naturalHeight &&
                  Math.abs(r.naturalWidth / r.naturalHeight / a - 1) < 0.02;
                t.isConnected && i && (n.src = e);
              },
              () => {}
            ));
        }
        if (_.top < u * 0.85 && _.bottom > u * 0.1) {
          let e = { x: _.left, y: _.top, w: _.width, h: _.height },
            o = A(i, e, i, a, k(0.65, 0, 0.35, 1));
          (r.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 720,
            easing: `cubic-bezier(0.65, 0, 0.35, 1)`,
            fill: `forwards`,
          }),
            n.animate(o.pic, { duration: 720, easing: `linear`, fill: `forwards` }),
            t
              .animate(o.box, { duration: 720, easing: `linear`, fill: `forwards` })
              .finished.then(() => {
                t.animate([{ opacity: 1 }, { opacity: 0 }], {
                  duration: 240,
                  fill: `forwards`,
                }).finished.then(p, p);
              }, p));
        } else h();
      } else {
        if (!e && performance.now() - c > 8e3) return (s.aborted(), h());
        if (e && performance.now() - l > 4e3) return h();
        d.setTimeout(g, 40);
      }
    };
  g();
}
function M(e) {
  let {
      ratio: t = `16:10`,
      entrance: r = !0,
      introBlur: a = 6,
      introDim: o = 0.8,
      source: p = `list`,
      works: m,
      autoWalk: g = !0,
      interval: b = 5,
      scrollToWalk: w = !0,
      titleFont: E,
      overviewFont: ee,
      textColor: k = `#F5F5F3`,
      background: A = `#070907`,
      grid: j = `#8BA76A`,
      gridOpacity: M = 0.16,
      shade: N = 0.85,
      upperTitle: ne = !0,
      counter: re = !0,
      counterAccent: ie = `#A8EA18`,
      counterFont: ae,
      counterX: oe = `Center`,
      counterY: se = `Bottom`,
      counterInset: ce = 28,
      style: le,
    } = e,
    P = p === `cms`,
    ue = (m && m.length ? m : Se).map((e, t) => ({
      ...e,
      image: e.image && e.image.src ? e.image : Se[t % Se.length].image,
    })),
    de = _(),
    fe = u(null),
    pe = u(null),
    me = u(null),
    he = u(null),
    ge = u(null),
    _e = u(null),
    ve = u(null),
    [ye, be] = l(0),
    [xe, z] = l(Ce.cap),
    [B, ke] = l([]),
    H = n(
      x,
      () => Oe,
      () => 0
    ),
    Ae = D(),
    U = P ? B : ue,
    Me = V(U) + JSON.stringify([E, ee, ne, k]);
  (i(() => {
    if (!P) return;
    let e = fe.current;
    if (!e) return;
    let t = Array.from(De.values()).filter(
        (e) => e.el && e.el.isConnected && e.work.image && e.work.image.src
      ),
      n = e.parentElement,
      r = [];
    for (; n && !r.length; ) {
      let e = n;
      ((r = t.filter((t) => e.contains(t.el))), (n = n.parentElement));
    }
    r.sort((e, t) =>
      e.el.compareDocumentPosition(t.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
    let i = r.map((e) => e.work);
    ke((e) => (V(e) === V(i) ? e : i));
  }, [H, P]),
    i(() => {
      let e = fe.current,
        n = pe.current,
        i = me.current;
      if (!e || !n || !i || d === void 0) return;
      let s = d.matchMedia(`(prefers-reduced-motion: reduce)`),
        c = U.map((e) => (e.image ? e.image.src : ``)),
        l = U.map((e) => (e.image && e.image.alt) || e.title || ``),
        u = c.length;
      be(0);
      let f = Ce,
        p = ``,
        m = v(t),
        h = U.map((e) => v(e.ratio, m)),
        _ = (e, t = m) => {
          let n = Math.min(e.fw, e.fHmax * t),
            r = Math.min(e.sw, e.shMax * t);
          return { fw: n, fH: n / t, sw: r, sh: r / t };
        },
        x = r && !de && u >= 2;
      de || T({ on: r });
      let D = x && W.phase === `intro` ? 0 : 1,
        N = 0,
        re = 0,
        ie = `full`,
        ae = D,
        oe = 0,
        se = 0,
        ce = 1,
        le = he.current,
        P = +(D >= 1),
        ue = 0,
        ye = 0,
        xe = !1,
        Se = !1,
        De = performance.now(),
        Oe = W.ready ? De - 1e3 : 0,
        B = (e, t = !1) => {
          if (!x || D >= 1) return;
          (ye++, t && (xe = !0));
          let n = () => {
            (ue++, t && (Se = !0));
          };
          if (e.complete && e.naturalWidth) n();
          else {
            let t = () => {
              (n(), e.removeEventListener(`load`, t), e.removeEventListener(`error`, t));
            };
            (e.addEventListener(`load`, t), e.addEventListener(`error`, t));
          }
        },
        ke = F(o, 0, 0.95),
        V = d.matchMedia(`(pointer: coarse)`).matches || d.innerWidth < 700,
        H = V ? 0 : Math.max(0, a),
        Ae = () => {
          let e = Math.min(P / 0.75, 1),
            t = Math.max(0, (P - 0.75) / 0.25),
            n = P >= 1 ? 0 : (0.96 + (ke - 0.96) * e) * (1 - t);
          le && (le.style.opacity = n.toFixed(3));
          let r = P >= 1 || !H ? 0 : (H * 2 + (H - H * 2) * e) * (1 - t),
            i = ge.current;
          if (i) {
            let e = r > 0.05 ? `blur(${r.toFixed(2)}px)` : ``;
            i.style.backdropFilter !== e &&
              ((i.style.backdropFilter = e), (i.style.webkitBackdropFilter = e));
            let t = e ? `block` : `none`;
            i.style.display !== t && (i.style.display = t);
          }
        },
        Me = (e) =>
          e <= 0
            ? 0
            : e >= 1
              ? 1
              : e < 0.2
                ? 0.9
                : e < 0.35
                  ? 0.15
                  : e < 0.55
                    ? 1
                    : e < 0.68
                      ? 0.35
                      : 1,
        G = () => x && W.phase !== `inside`,
        Ne = () => {
          let e = V && We > 0 && W.phase === `intro` && !W.warm;
          n.style.visibility !== (e ? `hidden` : ``) && (n.style.visibility = e ? `hidden` : ``);
          let t = R(D),
            r = ie === `full` || !N,
            a = r ? -70 * (1 - t) : 0,
            o = r ? 2.5 * (1 - t) : 0;
          ((n.style.transform = t >= 1 ? `` : `scale(${(0.96 + 0.04 * t).toFixed(4)})`),
            (n.style.perspectiveOrigin = `50% ${(f.eye * 100 + o).toFixed(2)}%`));
          let s = `scale3d(${ce},${ce},${ce})`;
          (a && (s += ` translate3d(0,0,${a.toFixed(1)}px)`),
            (oe || se) && (s += ` rotateX(${se.toFixed(3)}deg) rotateY(${oe.toFixed(3)}deg)`),
            (i.style.transform = s));
        },
        Fe = 0,
        Ie = !1,
        Le = null,
        Re = 1,
        ze = ``,
        Be = [],
        Ve = [],
        __hallVidCache = /* @__PURE__ */ new Map(),
        K = !de && (d.matchMedia(`(pointer: coarse)`).matches || d.innerWidth < 700),
        He = K,
        Ue = K ? 4 : 1,
        Ge = Ue > 1 ? ` scale(${Ue})` : ``,
        Ke = (e, t, n) => {
          ((e.style.width = t / Ue + `px`),
            (e.style.height = n / Ue + `px`),
            (e.style.marginLeft = -t / Ue / 2 + `px`),
            (e.style.marginTop = -n / Ue / 2 + `px`));
        },
        q = (e, t, n) => {
          let r = e;
          t === `transform`
            ? r._lqT !== n && ((r._lqT = n), (e.style.transform = n))
            : r._lqO !== n && ((r._lqO = n), (e.style.opacity = n));
        },
        J = (de ? 0 : C(u)) * Ce.S,
        Y = 0,
        X = J,
        Z = null,
        Q = 0,
        qe = 0,
        Je = 0,
        Ye = 0,
        Xe = Date.now(),
        Ze = !0,
        Qe = !0,
        $e = !1,
        et = (e) => {
          let t = document.createElement(`div`);
          return (
            t.setAttribute(`data-hall`, e),
            (t.style.position = `absolute`),
            (t.style.left = `0`),
            (t.style.top = `0`),
            (t.style.transformStyle = `preserve-3d`),
            i.appendChild(t),
            t
          );
        },
        tt = () => document.createElement(`div`),
        nt = (e, t, n) => {
          ((e.style.width = t + `px`),
            (e.style.height = n + `px`),
            (e.style.marginLeft = -t / 2 + `px`),
            (e.style.marginTop = -n / 2 + `px`));
        },
        rt = () => {
          let e = f,
            t = _(e);
          ((i.textContent = ``), (Be = []), (Ve = []));
          let n = e.ch + e.fh,
            r = (e.fh - e.ch) / 2,
            a = e.P * 0.5,
            o = e.L + a,
            d = (a - e.L) / 2,
            p = et(`wall`);
          (Ke(p, o, n),
            (p.style.transform = `translate3d(${-e.hw}px,${r}px,${d}px) rotateY(90deg)${Ge}`),
            (p.style.background = `linear-gradient(90deg,#090909 0%,#121212 38%,#0b0b0b 72%,#060606 100%)`));
          let m = et(`wall`);
          (Ke(m, o, n),
            (m.style.transform = `translate3d(${e.hw}px,${r}px,${d}px) rotateY(-90deg)${Ge}`),
            (m.style.background = `linear-gradient(270deg,#090909 0%,#121212 38%,#0b0b0b 72%,#060606 100%)`));
          let g = et(`ceiling`);
          (Ke(g, 2 * e.hw, o),
            (g.style.transform = `translate3d(0,${-e.ch}px,${d}px) rotateX(-90deg)${Ge}`),
            (g.style.background = `linear-gradient(180deg,#070707,#040404)`));
          let v = et(`floor`);
          (Ke(v, 2 * e.hw, o),
            (v.style.transform = `translate3d(0,${e.fh}px,${d}px) rotateX(90deg)${Ge}`),
            (v.style.background = `linear-gradient(0deg,rgba(15,15,15,.84) 0%,rgba(9,9,9,.88) 45%,rgba(5,5,5,.92) 100%)`));
          let b = et(`floor-grid`);
          (nt(b, 2 * e.hw, o),
            (b.style.transform = `translate3d(0,${e.fh - 0.5}px,${d}px) rotateX(90deg)`),
            (b.style.transformStyle = `flat`),
            (b.style.overflow = `hidden`),
            (b.style.pointerEvents = `none`));
          let x = F((e.L - e.L * 0.93) / o, 0, 1),
            C = F((e.L - e.L * 0.4) / o, 0, 1);
          if (!K) {
            b.style.opacity = String(F(M, 0, 1));
            let e = `linear-gradient(to bottom, rgba(0,0,0,0) ${(x * 100).toFixed(1)}%, rgba(0,0,0,1) ${(C * 100).toFixed(1)}%)`;
            (b.style.setProperty(`-webkit-mask-image`, e), b.style.setProperty(`mask-image`, e));
          }
          Re = (2 * e.hw) / e.GC;
          let w = K ? 2 : 1;
          ze = w > 1 ? ` scale(${w})` : ``;
          let T = document.createElement(`div`);
          if (
            ((T.style.position = `absolute`),
            (T.style.left = `0`),
            (T.style.top = -Re + `px`),
            (T.style.width = 100 / w + `%`),
            (T.style.height = (o + Re) / w + `px`),
            (T.style.transformOrigin = `0 0`),
            (T.style.backgroundImage = `linear-gradient(to right, ${j} ${e.GW / w}px, transparent ${e.GW / w}px), linear-gradient(to bottom, ${j} ${e.GW / w}px, transparent ${e.GW / w}px)`),
            (T.style.backgroundSize = `${Re / w}px ${Re / w}px`),
            (T.style.backgroundPosition = `${(Re / 2 - e.GW / 2) / w}px 0`),
            (T.style.willChange = `transform`),
            b.appendChild(T),
            (Le = T),
            K)
          ) {
            T.style.opacity = String(F(M, 0, 1));
            let e = document.createElement(`div`);
            ((e.style.cssText = `position:absolute;left:0;top:0;width:25%;height:25%;transform-origin:0 0;transform:scale(4);pointer-events:none;background:linear-gradient(to bottom, rgb(5,5,5) ${(x * 100).toFixed(1)}%, rgba(5,5,5,0) ${(C * 100).toFixed(1)}%)`),
              b.appendChild(e));
          }
          let D = et(`end`);
          (Ke(D, 2 * e.hw, n),
            (D.style.transform = `translate3d(0,${r}px,${-e.L}px)${Ge}`),
            (D.style.background = `radial-gradient(ellipse 60% 55% at 50% 42%, #191919, #101010 40%, ${A} 78%)`));
          for (let t of K ? [] : [0.38, 0.72]) {
            let i = et(`haze`);
            (nt(i, 2 * e.hw, n),
              (i.style.transform = `translate3d(0,${r}px,${(-(e.R0 + (e.L - e.R0) * t)).toFixed(1)}px)`),
              (i.style.background = `radial-gradient(closest-side at 50% 46%, rgba(170,170,170,.055), rgba(170,170,170,.028) 55%, rgba(170,170,170,0))`),
              (i.style.pointerEvents = `none`));
          }
          if (!u) return;
          let O = Math.max(4, Math.round(t.sw * 0.022)),
            te = `position:absolute;left:${O}px;top:${O}px;right:${O}px;bottom:${O}px;pointer-events:none`,
            N = [];
          for (let t = 0; t < 2; t++) {
            let n = Math.ceil((e.NS - t) / 2),
              r = Array.from({ length: n }, (e, n) => (n + 1 + t * Math.floor(u / 2)) % u);
            if (u > 2 && n > 1 && r[n - 1] === r[0]) {
              for (let e = 0; e < u; e++)
                if (e !== r[0] && e !== r[n - 2]) {
                  r[n - 1] = e;
                  break;
                }
            }
            r.forEach((e, n) => (N[n * 2 + t] = e));
          }
          for (let n = 0; n < e.NS; n++) {
            let r = null;
            if (!K) {
              ((r = et(`work`)),
                (r.innerHTML = `<i style="position:absolute;left:-35%;top:-75%;width:170%;height:200%;pointer-events:none;background:radial-gradient(ellipse 42% 50% at 50% 34%,rgba(252,252,252,.11),rgba(252,252,252,.04) 55%,rgba(252,252,252,0) 80%)"></i><div style="position:absolute;left:0;top:0;width:100%;height:100%;box-sizing:border-box;padding:${O}px;background:linear-gradient(180deg,#262626,#161616 45%,#0e0e0e);box-shadow:0 22px 34px -14px rgba(0,0,0,.9),0 6px 12px rgba(0,0,0,.55),inset 0 1px 0 rgba(252,252,252,.1),inset 0 -1px 0 rgba(0,0,0,.6)"><img alt="" draggable="false" style="display:block;width:100%;height:100%;object-fit:cover"><b style="${te};background:${A};opacity:.26"></b><s style="${te};box-shadow:inset 0 5px 7px -3px rgba(0,0,0,.55),inset 0 0 0 1px rgba(0,0,0,.5)"></s></div>`));
              let t = _(e, h[N[n]]);
              (nt(r, t.sw, t.sh), (r.style.willChange = `transform, opacity`), (r.style.backfaceVisibility = `hidden`));
              let i = r.querySelector(`img`);
              ((i.src = y(c[N[n]], 900)), B(i));
            }
            let i = null;
            if (n % 2 == 0) {
              let n = t.fw * 0.5,
                r = null;
              K ||
                ((r = et(`lamp-glow`)),
                Ke(r, n * 2.6, e.D * 0.95),
                (r.style.background = `radial-gradient(closest-side, rgba(252,252,252,.2), rgba(252,252,252,.08) 45%, rgba(252,252,252,.025) 75%, rgba(252,252,252,0))`));
              let a = et(`lamp`);
              (nt(a, n, 8),
                (a.style.background = `rgba(252,252,252,.7)`),
                (a.style.boxShadow =
                  `0 0 4px 1px rgba(252,252,252,.45), 0 0 22px 6px rgba(252,252,252,.18)` +
                  (K ? `` : `, 0 0 80px 26px rgba(252,252,252,.07)`)));
              let o = K ? tt() : et(`lamp-pool`);
              (Ke(o, Math.min(n * 2.4, e.hw * 1.9), e.D * 1.1),
                (o.style.background = `radial-gradient(closest-side, rgba(252,252,252,.15), rgba(252,252,252,.05) 55%, rgba(252,252,252,0))`));
              let s = null;
              K ||
                ((s = et(`lamp-reflection`)),
                nt(s, n * 1.1, e.D * 0.6),
                (s.style.background = `radial-gradient(closest-side, rgba(252,252,252,.12), rgba(252,252,252,.04) 55%, rgba(252,252,252,0))`));
              for (let e of [r, a, o, s])
                e &&
                  ((e.style.willChange = `transform, opacity`), (e.style.pointerEvents = `none`));
              i = { strip: a, glow: r, pool: o, spec: s };
            }
            Ve.push({ el: r, light: i, side: n % 2 });
          }
          for (let t = 0; t < u; t++) {
            let n = _(e, h[t]),
              r = Math.max(n.fw, Math.min(n.fw * 1.9, 2 * (e.hw - 40))),
              i = Math.max(0, Math.min(n.fH * 0.7, e.fy - n.fH / 2 + e.ch - 30)),
              a = Math.max(0, Math.min(n.fH * 0.5, e.fh - (e.fy + n.fH / 2) - 30)),
              o = K ? tt() : et(`pool`);
            (Ke(o, n.fw * 1.4, n.fw * 0.8),
              (o.style.background = `radial-gradient(closest-side, rgba(252,252,252,.13), rgba(252,252,252,0))`),
              (o.style.willChange = `transform, opacity`));
            let d = null;
            if (!K) {
              ((d = et(`reflection`)),
                (d.innerHTML = `<img alt="" draggable="false" style="display:block;width:100%;height:100%;object-fit:cover">`),
                nt(d, n.fw, n.fH),
                (d.style.willChange = `transform, opacity`),
                (d.style.pointerEvents = `none`));
              let e = `linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 55%)`;
              (d.style.setProperty(`-webkit-mask-image`, e),
                d.style.setProperty(`mask-image`, e),
                (d.querySelector(`img`).src = y(c[t], 1200)));
            }
            let p = K ? tt() : et(`halo`);
            (Ke(p, r, n.fH + i + a),
              (p.style.background = `radial-gradient(closest-side,rgba(252,252,252,.16),rgba(252,252,252,.09) 80%,rgba(252,252,252,0))`),
              (p.style.willChange = `transform, opacity`),
              (p.style.pointerEvents = `none`));
            let m = et(`hanging`);
            ((m.innerHTML = `<i style="position:absolute;bottom:100%;left:16%;width:1.5px;height:${e.ch + 320}px;background:rgba(252,252,252,.38)"></i><i style="position:absolute;bottom:100%;right:16%;width:1.5px;height:${e.ch + 320}px;background:rgba(252,252,252,.38)"></i><img draggable="false" style="position:relative;display:block;width:100%;height:100%;object-fit:cover;box-shadow:0 44px 80px -34px rgba(0,0,0,.9),0 0 0 1px rgba(252,252,252,.07)">`),
              nt(m, n.fw, n.fH),
              (m.style.willChange = `transform, opacity`),
              (m.style.transformOrigin = `50% -60%`));
            let g = m.querySelector(`img`);
            ((g.src = y(c[t], 2e3)), (g.alt = l[t]), B(g, t === I(Math.round(J / f.S), u)));
            let v = null,
              b = U[t].video;
            if (b && !de && !s.matches) {
              g.style.display = `none`;
              v = __getOrCreateHallVideo(
                __hallVidCache,
                b,
                g,
                `auto`,
                `opacity .5s ease`
              );
              m.appendChild(v);
              m.appendChild(__createCardSoundBtn(v));
            }
            let x = document.createElement(`i`);
            ((x.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;background:linear-gradient(180deg,rgba(252,252,252,.12) 0%,rgba(252,252,252,.035) 24%,rgba(252,252,252,0) 44%,rgba(0,0,0,0) 60%,rgba(0,0,0,.24) 100%)`),
              m.appendChild(x));
            let C = et(`floor-title`);
            (nt(C, e.LW, e.LH),
              (C.style.display = `flex`),
              (C.style.alignItems = `center`),
              (C.style.justifyContent = `center`),
              (C.style.pointerEvents = `none`),
              (C.style.willChange = `transform, opacity`));
            let w = document.createElement(`div`);
            w.style.cssText = `display:flex;flex-direction:column;align-items:center;gap:${Math.round(e.TF * 0.2)}px;text-align:center;color:${k};transform:scaleY(${e.ST});transform-origin:50% 50%;white-space:nowrap`;
            let T = document.createElement(U[t].link ? `a` : `span`);
            if (
              ((T.textContent = U[t].title || ``),
              U[t].link &&
                ((T.href = U[t].link || ``),
                (T.style.pointerEvents = `auto`),
                (T.style.color = `inherit`),
                (T.style.textDecoration = `none`),
                T.addEventListener(`click`, (e) => {
                  let n = e;
                  if (n.metaKey || n.ctrlKey || n.shiftKey || n.altKey || n.button) return S(t);
                  (n.preventDefault(), Et(t));
                })),
              Object.assign(T.style, E || {}, {
                fontSize: e.TF + `px`,
                lineHeight: `1`,
                textTransform: ne ? `uppercase` : `none`,
                margin: `0`,
              }),
              w.append(T),
              U[t].line)
            ) {
              let n = document.createElement(`span`);
              ((n.textContent = U[t].line || ``),
                n.setAttribute(`aria-hidden`, `true`),
                Object.assign(n.style, ee || {}, {
                  fontSize: Math.round(e.TF * 0.3) + `px`,
                  lineHeight: `1.25`,
                  textTransform: `none`,
                  textAlign: `center`,
                  margin: `0`,
                  opacity: `0.88`,
                  whiteSpace: `normal`,
                  maxWidth: Math.round(e.LW * 0.5) + `px`,
                  textWrap: `balance`,
                }),
                w.append(n));
            }
            (C.appendChild(w),
              Be.push({
                el: m,
                halo: p,
                haloDy: (a - i) / 2,
                fH: n.fH,
                pool: o,
                ref: d,
                lab: C,
                vid: v,
                playing: !1,
                py: e.fy,
                rot: 0,
                shown: !0,
              }));
          }
        },
        it = () => {
          let e = f,
            t = He ? (J * we * e.R0) / e.S : J;
          if ((Le && (Le.style.transform = `translate3d(0,${I(t, Re).toFixed(2)}px,0)${ze}`), !u)) {
            _e.current && (_e.current.style.opacity = `0`);
            return;
          }
          let n = u * e.S;
          for (let t = 0; t < Be.length; t++) {
            let r = Be[t],
              i = (I(t * e.S - J + n / 2, n) - n / 2) / e.S,
              a = u <= 5 || (i > -1.7 && i < 2.7);
            if (a !== r.shown) {
              r.shown = a;
              for (let e of [r.el, r.halo, r.pool, r.ref, r.lab])
                e && (e.style.display = a ? `` : `none`);
            }
            if (!a) {
              r.vid && r.playing && ((r.playing = !1), __playHallVideo(r.vid, false, false));
              continue;
            }
            let o = e.ch + r.fH / 2 + e.fy + 20,
              s = I(t * e.S + e.R0 - J, n),
              c =
                s >= e.R0
                  ? F((s - e.R0) / (e.S * 0.9), 0, 1) ** 2.2
                  : L((e.R0 - s) / (e.R0 * 0.94));
            if (He) {
              let r = (I(t * e.S - J + n / 2, n) - n / 2) / e.S;
              ((s = e.R0 + r * we * e.R0), (c = L(r < 0 ? -r / 0.65 : (r - 0.4) / 0.55)));
            }
            let l = e.fy - o * c,
              d = l - r.py;
            ((r.py = l), (r.rot += (F(-d * 0.05, -2.5, 2.5) - r.rot) * 0.12));
            let f = c <= 0.995;
            if (
              (r.lab.style.visibility !== (f ? `` : `hidden`) &&
                (r.lab.style.visibility = f ? `` : `hidden`),
              c > 0.995)
            )
              for (let e of [r.el, r.halo, r.pool, r.ref, r.lab]) e && q(e, `opacity`, `0`);
            else {
              if (
                (q(
                  r.el,
                  `transform`,
                  `translate3d(0,${l.toFixed(2)}px,${(-s).toFixed(2)}px) rotateZ(${r.rot.toFixed(3)}deg)`
                ),
                q(r.el, `opacity`, `1`),
                q(
                  r.halo,
                  `transform`,
                  `translate3d(0,${(l + r.haloDy).toFixed(2)}px,${(-s - 2).toFixed(2)}px)${Ge}`
                ),
                q(r.halo, `opacity`, ((1 - c) ** 3).toFixed(3)),
                q(
                  r.pool,
                  `transform`,
                  `translate3d(0,${e.fh - 1}px,${(-s).toFixed(2)}px) rotateX(90deg)${Ge}`
                ),
                q(r.pool, `opacity`, (1 - c).toFixed(3)),
                r.ref)
              ) {
                let t = 2 * e.fh - l;
                (q(
                  r.ref,
                  `transform`,
                  `translate3d(0,${t.toFixed(2)}px,${(-s).toFixed(2)}px) rotateZ(${(-r.rot).toFixed(3)}deg) scaleY(-1)`
                ),
                  q(r.ref, `opacity`, (0.5 * (1 - c) ** 2).toFixed(3)));
              }
              (q(
                r.lab,
                `transform`,
                `translate3d(0,${(e.fh - 1.25).toFixed(2)}px,${(e.LZ - s).toFixed(2)}px) rotateX(90deg)`
              ),
                q(r.lab, `opacity`, (ae * (1 - c) ** 3).toFixed(3)));
            }
            if (r.vid) {
              let e = (K ? c < 0.45 && !Z && Math.abs(X - J) < f.S * 0.4 : c < 0.9) && Ze,
                focus = c < 0.18;
              if (e) {
                r.playing = !0;
                __playHallVideo(r.vid, true, focus);
              } else {
                if (c < 1.25 && r.vid.preload !== `auto`) r.vid.preload = `auto`;
                r.playing && ((r.playing = !1), __playHallVideo(r.vid, false, false));
              }
            }
          }
          let r = e.D / 2,
            i = e.NS * r,
            a = /* @__PURE__ */ new Map();
          if (P < 1) {
            let e = Ve.map((e, n) => (e.light ? { j: n, d: I(n * r - t, i) } : null)).filter(
              (e) => !!e
            );
            e.sort((e, t) => e.d - t.d).forEach((t, n) =>
              a.set(t.j, n / Math.max(1, e.length - 1))
            );
          }
          for (let n = 0; n < Ve.length; n++) {
            let o = Ve[n],
              s = I(n * r - t, i),
              c = (Ie ? L(s / 260) : 1) * L((i - s) / 700) * (1 - (s / i) * 0.6),
              l = Fe - s,
              u = o.side ? e.hw - 2 : -e.hw + 2;
            if (
              (o.el &&
                (q(
                  o.el,
                  `transform`,
                  `translate3d(${u}px,${e.sy}px,${l.toFixed(2)}px) rotateY(${o.side ? -90 : 90}deg)`
                ),
                q(o.el, `opacity`, c.toFixed(3))),
              o.light)
            ) {
              let t = P >= 1 ? 1 : Me((P - (0.08 + 0.6 * (a.get(n) ?? 0))) / 0.14),
                i = (l - r / 2).toFixed(2);
              (q(o.light.strip, `transform`, `translate3d(0,${-e.ch + 1}px,${i}px) rotateX(90deg)`),
                q(o.light.strip, `opacity`, (c * (0.12 + 0.88 * t)).toFixed(3)),
                o.light.glow &&
                  (q(
                    o.light.glow,
                    `transform`,
                    `translate3d(0,${-e.ch + 0.5}px,${i}px) rotateX(90deg)${Ge}`
                  ),
                  q(o.light.glow, `opacity`, (c * t * L(s / r)).toFixed(3))),
                q(
                  o.light.pool,
                  `transform`,
                  `translate3d(0,${e.fh - 0.75}px,${i}px) rotateX(90deg)${Ge}`
                ),
                q(o.light.pool, `opacity`, (c * t * L(s / (r * 1.5))).toFixed(3)),
                o.light.spec &&
                  (q(
                    o.light.spec,
                    `transform`,
                    `translate3d(0,${e.fh - 0.6}px,${i}px) rotateX(90deg)`
                  ),
                  q(o.light.spec, `opacity`, (c * t * L(s / (r * 1.5))).toFixed(3))));
            }
          }
          let o = Math.round(J / e.S),
            s = Math.abs(J - o * e.S),
            c = F(1 - s / (e.S * 0.2), 0, 1),
            l = _e.current;
          l &&
            ((l.style.opacity = (c * ae).toFixed(3)),
            (l.style.visibility = ae < 0.01 ? `hidden` : ``),
            (l.style.transform = `translate(-50%, ${((1 - c * ae) * 10).toFixed(2)}px)`));
          let d = I(o, u);
          d !== Je && c < 0.05 && ((Je = d), be(d));
        },
        at = () => !Z && Math.abs(X - J) < 0.5 && Math.abs(Y) < 1,
        ot = (e) => {
          if (((Q = 0), !Qe || $e)) return;
          let t = Math.min(0.05, qe ? (e - qe) / 1e3 : 1 / 60);
          if (((qe = e), Z)) {
            let t = F((e - Z.t0) / Z.dur, 0, 1);
            ((X = Z.from + (Z.to - Z.from) * Z.ease(t)), t >= 1 && (Z = null));
          }
          ((Y += (81 * (X - J) - 20.7 * Y) * t),
            (J += Y * t),
            at()
              ? ((J = X), (Y = 0), (Xe = Date.now()), (qe = 0), it())
              : (it(), (Q = requestAnimationFrame(ot))));
        },
        st = () => {
          !Q && Qe && !$e && ((qe = 0), (Q = requestAnimationFrame(ot)));
        },
        ct = (e, t, n) => {
          s.matches
            ? ((Z = null), (X = e), (J = e), (Y = 0), it())
            : ((Z = { from: X, to: e, t0: performance.now(), dur: t, ease: n }), st());
        },
        lt = (e = 0) => ct(Math.round((X + e) / f.S) * f.S, 650, Ee),
        ut = () => I(Math.round(X / f.S), u),
        dt = () => {
          let t = e.getBoundingClientRect();
          if (!t.width || !t.height) return;
          let r = t.width / t.height < 1 ? `port` : `land`,
            a = f;
          f = r === `port` ? Te : Ce;
          let o = Math.min(t.width / f.VW, t.height / f.VH);
          ((n.style.perspective = f.P * o + `px`),
            (i.style.top = f.eye * 100 + `%`),
            (ce = o),
            Ne());
          let s = t.width / 2 / o,
            c = Math.max(_(f).sw, ...h.map((e) => _(f, e).sw)),
            l = f.P * (1 - f.hw / s) - 12 + c / 2,
            u = f.P * 0.75 - c / 2;
          ((Fe = Math.min(l, u)),
            (Ie = l > u),
            r === p && it(),
            r !== p &&
              ((J = X = (a ? Math.round(J / a.S) : 0) * f.S),
              (Y = 0),
              (Z = null),
              (p = r),
              z(f.cap),
              rt(),
              it()));
        },
        ft = null;
      (typeof ResizeObserver < `u` && ((ft = new ResizeObserver(() => dt())), ft.observe(e)),
        W.ready && D < 1 && (P = 0.75),
        Ae(),
        dt());
      let pt = null;
      if (!de && D >= 1) {
        let t = document.createElement(`div`);
        ((pt = t),
          t.setAttribute(`aria-hidden`, `true`),
          (t.style.cssText = `position:absolute;inset:0;pointer-events:none;background:${A};opacity:1;transition:opacity 0.6s ease`),
          e.appendChild(t));
        let n = performance.now(),
          r = () => {
            if (!Qe) return;
            let e = [...i.querySelectorAll(`img`)].filter((e) => {
              let t = e.getBoundingClientRect();
              return (
                t.width > 40 &&
                t.bottom > 0 &&
                t.top < d.innerHeight &&
                t.right > 0 &&
                t.left < d.innerWidth
              );
            });
            (e.length && e.every((e) => e.complete)) || performance.now() - n > 2500
              ? ((t.style.opacity = `0`), d.setTimeout(() => t.remove(), 700))
              : d.setTimeout(r, 120);
          };
        d.setTimeout(r, 60);
      }
      if (de || u < 2)
        return () => {
          ((Qe = !1), pt && pt.remove(), ft && ft.disconnect(), (i.textContent = ``));
        };
      let mt = 0,
        ht = (t) => {
          if (!w || G()) return;
          let n = t.deltaY > 0 ? 1 : -1,
            r = e.getBoundingClientRect(),
            i = document.documentElement;
          if (
            ((n > 0 ? i.scrollHeight - (d.scrollY + r.bottom) > 160 : d.scrollY + r.top > 160) &&
              at() &&
              ((n > 0 && ut() === u - 1) || (n < 0 && ut() === 0))) ||
            r.top > 100 ||
            r.bottom < d.innerHeight - 100
          )
            return;
          (t.preventDefault(), (Ye = Date.now()), (Z = null));
          let a = Math.round(J / f.S) * f.S;
          ((X = F(X + F(t.deltaY, -120, 120) * (f.S / 520), a - f.S, a + f.S)),
            st(),
            d.clearTimeout(mt),
            (mt = d.setTimeout(() => lt(), 140)));
        },
        gt = !1,
        _t = !1,
        vt = 0,
        yt = 0,
        bt = 0,
        xt = 0,
        St = 0,
        Ct = 0,
        wt = !1,
        Tt = (e, t) => {
          if (G() || !Be.length || Math.abs(X - J) > f.S * 0.25) return -1;
          let n = ut();
          if (!Be[n] || !U[n] || !U[n].link) return -1;
          let r = Be[n].el.getBoundingClientRect();
          return e >= r.left && e <= r.right && t >= r.top && t <= r.bottom ? n : -1;
        },
        Et = (t) => {
          let item = U[t];
          if (!item || d.__lqZoom) return;
          if (item.video) {
            openVideoModal(item.video, item.title, item.line);
            return;
          }
          let r = item.link;
          if (!r) return;
          S(t);
          let i = () => {
              let n = e.querySelector(`[data-hall-go="${t}"]`);
              n ? n.click() : d.location.assign(r);
            },
            a = Be[t] ? Be[t].el.querySelector(`img`) : null;
          if (!a || s.matches) return i();
          let o = getComputedStyle(e).backgroundColor || `#080808`;
          te(a, a.currentSrc || a.src, o, i, {
            covered: () => {
              (($e = !0),
                (Z = null),
                Q && cancelAnimationFrame(Q),
                (Q = 0),
                (Ze = !1),
                it(),
                (n.style.display = `none`));
            },
            aborted: () => {
              Qe && (($e = !1), (n.style.display = ``), (Ze = !0), it());
            },
          });
        },
        Dt = (e) => {
          G() ||
            ((gt = !0),
            (wt = !1),
            (_t = !1),
            (vt = xt = e.clientX),
            (yt = e.clientY),
            (bt = X),
            (St = performance.now()),
            (Ct = 0));
        },
        Ot = (t) => {
          if (!gt) {
            t.pointerType === `mouse` &&
              !G() &&
              (e.style.cursor = Tt(t.clientX, t.clientY) >= 0 ? `pointer` : `grab`);
            return;
          }
          let n = t.clientX - vt,
            r = t.clientY - yt;
          if (!_t) {
            if (Math.abs(n) < 6 && Math.abs(r) < 6) return;
            if (((_t = !0), Math.abs(r) > Math.abs(n))) {
              gt = !1;
              return;
            }
            ((Z = null), (wt = !0), e.setPointerCapture?.(t.pointerId));
          }
          let i = performance.now();
          ((Ct = (t.clientX - xt) / Math.max(1, i - St)),
            (xt = t.clientX),
            (St = i),
            (Ye = Date.now()));
          let a = e.getBoundingClientRect().width || 1;
          ((X = bt - n * (f.S / (a * 0.6))), st());
        },
        kt = () => {
          if (!gt || ((gt = !1), !_t)) return;
          let t = e.getBoundingClientRect().width || 1;
          lt(-Ct * 260 * (f.S / (t * 0.6)));
        },
        $ = null,
        At = (e) => {
          let t = e.touches[0];
          $ =
            e.touches.length === 1 && t
              ? {
                  x0: t.clientX,
                  y0: t.clientY,
                  t0: X,
                  lastY: t.clientY,
                  lastT: performance.now(),
                  vy: 0,
                  mode: ``,
                }
              : null;
        },
        jt = (t) => {
          let n = t.touches[0];
          if (!$ || !n || $.mode === `pass`) return;
          let r = n.clientX - $.x0,
            i = n.clientY - $.y0;
          if (!$.mode) {
            if (Math.abs(r) < 6 && Math.abs(i) < 6) return;
            let t = i < 0 ? 1 : -1,
              n = e.getBoundingClientRect(),
              a = document.documentElement.scrollHeight - (d.scrollY + n.bottom),
              o = d.scrollY + n.top,
              s =
                (t > 0 ? a > 160 : o > 160) && ((t > 0 && ut() === u - 1) || (t < 0 && ut() === 0)),
              c =
                w &&
                !G() &&
                Math.abs(i) > Math.abs(r) &&
                !s &&
                n.top <= 100 &&
                n.bottom >= d.innerHeight - 100;
            if ((($.mode = c ? `walk` : `pass`), !c)) return;
            ((Z = null), ($.t0 = X));
          }
          t.cancelable && t.preventDefault();
          let a = performance.now();
          (($.vy = (n.clientY - $.lastY) / Math.max(1, a - $.lastT)),
            ($.lastY = n.clientY),
            ($.lastT = a),
            (Ye = Date.now()));
          let o = e.getBoundingClientRect().height || 1;
          ((X = $.t0 - i * (f.S / (o * 0.4))), st());
        },
        Mt = () => {
          if ($ && $.mode === `walk`) {
            wt = !0;
            let e = Math.round($.t0 / f.S) * f.S,
              t = $.lastY - $.y0,
              n = Math.abs(t) > 48 || Math.abs($.vy) > 0.35 ? (t < 0 ? 1 : -1) : 0;
            ct(e + n * f.S, 650, Ee);
          }
          $ = null;
        },
        Nt = (t) => {
          G()
            ? [`Enter`, ` `, `ArrowRight`, `ArrowDown`, `ArrowLeft`, `ArrowUp`].indexOf(t.key) >=
                0 && (t.preventDefault(), O())
            : t.key === `ArrowRight` || t.key === `ArrowDown`
              ? (t.preventDefault(),
                (Ye = Date.now()),
                ct(Math.round(X / f.S) * f.S + f.S, 1500, R))
              : t.key === `ArrowLeft` || t.key === `ArrowUp`
                ? (t.preventDefault(),
                  (Ye = Date.now()),
                  ct(Math.round(X / f.S) * f.S - f.S, 1500, R))
                : t.key === `Enter` && t.target === e && (t.preventDefault(), Et(ut()));
        },
        Pt = (e) => {
          if (G()) {
            W.phase === `intro` && O();
            return;
          }
          if (wt) {
            wt = !1;
            return;
          }
          if (e.target instanceof Element && e.target.closest(`a`)) return;
          let t = Tt(e.clientX, e.clientY);
          t >= 0 && Et(t);
        },
        Ft = 0,
        It = (e) => {
          if (((Ft = 0), !Qe)) return;
          N && (D = re ? F((e - N) / re, 0, 1) : 1);
          let t = R(D),
            n = s.matches ? 0 : 1 - t,
            r = e / 1e3;
          ((oe = 0.5 * Math.sin((r * 2 * Math.PI) / 9) * n),
            (se = 0.18 * Math.sin((r * 2 * Math.PI) / 13 + 1.3) * n));
          let i = P;
          if (N) ((ae = F((D - 0.55) / 0.45, 0, 1)), (P = Math.max(P, 0.75 + 0.25 * t)));
          else if (W.ready) ((Oe ||= e), (P = Math.max(P, 0.75)));
          else {
            let t = (e - De) / 1e3,
              n = ye ? ue / ye : 1,
              r = Math.min((xe ? Se : n >= 1) ? 1 : n, F((t - 0.2) / 0.6, 0, 1));
            ((r >= 1 || r - W.progress >= 0.04) && T({ progress: r }),
              ((r >= 1 && t >= 0.8) || t >= 3) && (T({ progress: 1, ready: !0 }), (Oe = e)),
              (P = 0.75 * r));
          }
          (Ne(),
            Ae(),
            (N || P !== i) && it(),
            D >= 1
              ? ((oe = se = 0), (ae = 1), (P = 1), Ne(), Ae(), it())
              : (Ft = requestAnimationFrame(It)));
        },
        Lt = () => {
          x &&
            !N &&
            W.phase === `entering` &&
            ((N = performance.now()),
            (ie = W.mode),
            (re = je[ie]),
            (Ye = Date.now()),
            (e.style.cursor = `grab`),
            (Ft ||= requestAnimationFrame(It)));
        };
      (Pe.add(Lt),
        x &&
          D < 1 &&
          ((e.style.cursor = `pointer`),
          W.phase === `entering` ? Lt() : (Ft = requestAnimationFrame(It))),
        e.addEventListener(`click`, Pt),
        e.addEventListener(`wheel`, ht, { passive: !1 }),
        e.addEventListener(`pointerdown`, Dt),
        e.addEventListener(`pointermove`, Ot),
        d.addEventListener(`pointerup`, kt),
        d.addEventListener(`pointercancel`, kt),
        e.addEventListener(`touchstart`, At, { passive: !0 }),
        e.addEventListener(`touchmove`, jt, { passive: !1 }),
        d.addEventListener(`touchend`, Mt),
        d.addEventListener(`touchcancel`, Mt),
        e.addEventListener(`keydown`, Nt));
      let Rt = null;
      typeof IntersectionObserver < `u` &&
        ((Rt = new IntersectionObserver(
          (e) => {
            ((Ze = e[0].isIntersecting && !$e), it());
          },
          { threshold: 0.4 }
        )),
        Rt.observe(e));
      let zt = d.setInterval(() => {
          if (!g || !Ze || $e || document.hidden || s.matches || gt || G()) return;
          let e = Date.now();
          at() && e - Ye > 6e3 && e - Xe > b * 1e3 && ct(X + f.S, 2200, R);
        }, 250),
        Bt = ve.current,
        Vt = Bt?.querySelector(`[data-loop-num]`),
        Ht = Bt ? Array.from(Bt.querySelectorAll(`[data-loop-tick]`)) : [],
        Ut = Bt?.querySelector(`[data-loop-arc]`),
        Wt = Bt?.querySelector(`[data-loop-dot]`),
        Gt = 0,
        Kt = 0,
        qt = -1,
        Jt = ``,
        Yt = Math.PI * 2,
        Xt = (e) => (e / u) * Yt - Math.PI / 2,
        Zt = (e) => {
          if (((Gt = 0), Qe && Bt && u)) {
            if (e - Kt > 32) {
              Kt = e;
              let t = G() || $e ? `0` : `1`;
              t !== Jt && ((Jt = t), (Bt.style.opacity = t));
              let n = I(J / f.S, u),
                r = I(Math.round(J / f.S), u);
              r !== qt &&
                ((qt = r),
                Vt && (Vt.textContent = String(r + 1).padStart(2, `0`)),
                Ht.forEach((e, t) => {
                  (e.setAttribute(`stroke-opacity`, t === r ? `1` : `0.3`),
                    e.setAttribute(`stroke-width`, t === r ? `2` : `1.2`));
                }));
              let i = Xt(n);
              Wt &&
                (Wt.setAttribute(`cx`, (30 + Math.cos(i) * 24).toFixed(2)),
                Wt.setAttribute(`cy`, (30 + Math.sin(i) * 24).toFixed(2)));
              let a = 0;
              if (g && !s.matches && at() && !gt) {
                let e = Date.now(),
                  t = Math.max(Xe, Ye),
                  n = Math.max(Xe + b * 1e3, Ye + 6e3);
                a = F((e - t) / Math.max(1, n - t), 0, 1);
              }
              if (Ut) {
                if (a > 0.002) {
                  let e = Xt(r),
                    t = e + (a / u) * Yt;
                  Ut.setAttribute(
                    `d`,
                    `M ${(30 + Math.cos(e) * 24).toFixed(2)} ${(30 + Math.sin(e) * 24).toFixed(2)} A 24 24 0 0 1 ${(30 + Math.cos(t) * 24).toFixed(2)} ${(30 + Math.sin(t) * 24).toFixed(2)}`
                  );
                } else Ut.setAttribute(`d`, ``);
              }
            }
            Ze && !document.hidden && (Gt = requestAnimationFrame(Zt));
          }
        },
        Qt = () => {
          !Gt && Bt && Qe && (Gt = requestAnimationFrame(Zt));
        },
        $t = d.setInterval(Qt, 500);
      return (
        Qt(),
        () => {
          ((Qe = !1),
            pt && pt.remove(),
            Q && cancelAnimationFrame(Q),
            Ft && cancelAnimationFrame(Ft),
            Pe.delete(Lt),
            d.clearInterval(zt),
            d.clearInterval($t),
            Gt && cancelAnimationFrame(Gt),
            d.clearTimeout(mt),
            ft && ft.disconnect(),
            Rt && Rt.disconnect(),
            e.removeEventListener(`click`, Pt),
            document.getElementById("msf-hall-sound-btn")?.remove(),
            __disposeHallVideoCache(__hallVidCache),
            (__activeHallVid = null),
            e.removeEventListener(`wheel`, ht),
            e.removeEventListener(`pointerdown`, Dt),
            e.removeEventListener(`pointermove`, Ot),
            d.removeEventListener(`pointerup`, kt),
            d.removeEventListener(`pointercancel`, kt),
            e.removeEventListener(`touchstart`, At),
            e.removeEventListener(`touchmove`, jt),
            d.removeEventListener(`touchend`, Mt),
            d.removeEventListener(`touchcancel`, Mt),
            e.removeEventListener(`keydown`, Nt),
            (i.textContent = ``));
        }
      );
    }, [Me, de, g, b, w, A, j, M, r, a, o, t, re]));
  let G = U[ye] || U[0] || {},
    Ne = G.title || ``,
    Fe = G.link
      ? /*#__PURE__*/ s(`a`, {
          href: G.link,
          style: { color: `inherit`, textDecoration: `none` },
          children: Ne,
        })
      : Ne,
    Ie = P && !U.length && f.current() === f.canvas,
    Le = r && !de && Ae.on && Ae.phase !== `inside`;
  return /*#__PURE__*/ c(`div`, {
    ref: fe,
    tabIndex: 0,
    role: `region`,
    "aria-roledescription": `carousel`,
    "aria-label": `Selected work. Use the arrow keys to walk the hall.`,
    style: {
      ...le,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      overflow: `hidden`,
      contain: `layout style`,
      isolation: `isolate`,
      background: A,
      touchAction: `pan-y`,
      userSelect: `none`,
      cursor: `grab`,
      outline: `none`,
    },
    children: [
      /*#__PURE__*/ s(`div`, {
        ref: pe,
        style: { position: `absolute`, inset: 0, transformOrigin: `50% 50%`, background: A, backfaceVisibility: `hidden`, WebkitBackfaceVisibility: `hidden` },
        children: /*#__PURE__*/ s(`div`, {
          ref: me,
          style: {
            position: `absolute`,
            left: `50%`,
            top: `46%`,
            width: 0,
            height: 0,
            transformStyle: `preserve-3d`,
            willChange: `transform`,
          },
        }),
      }),
      /*#__PURE__*/ s(`div`, {
        ref: ge,
        "aria-hidden": `true`,
        style: { position: `absolute`, inset: 0, pointerEvents: `none`, display: `none` },
      }),
      /*#__PURE__*/ s(`div`, {
        ref: he,
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          inset: 0,
          pointerEvents: `none`,
          background: A,
          opacity: r && !de && Ae.on && Ae.phase !== `inside` ? 0.96 : 0,
        },
      }),
      /*#__PURE__*/ s(`div`, {
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          left: 0,
          right: 0,
          bottom: 0,
          height: `30%`,
          pointerEvents: `none`,
          opacity: N,
          background: `linear-gradient(0deg, ${A}, transparent)`,
        },
      }),
      re &&
        U.length > 0 &&
        /*#__PURE__*/ c(`div`, {
          ref: ve,
          "aria-hidden": `true`,
          style: {
            position: `absolute`,
            ...(String(oe).toLowerCase().startsWith(`l`)
              ? { left: ce }
              : String(oe).toLowerCase().startsWith(`r`)
                ? { right: ce }
                : { left: `50%` }),
            ...(String(se).toLowerCase().startsWith(`t`) ? { top: ce } : { bottom: ce }),
            transform: String(oe).toLowerCase().startsWith(`c`) ? `translateX(-50%)` : void 0,
            flexDirection: String(oe).toLowerCase().startsWith(`r`) ? `row-reverse` : `row`,
            display: `flex`,
            alignItems: `center`,
            gap: 12,
            pointerEvents: `none`,
            color: k,
            opacity: +!Le,
            transition: `opacity .8s ease`,
          },
          children: [
            /*#__PURE__*/ c(`div`, {
              style: { position: `relative`, width: 60, height: 60, flex: `none` },
              children: [
                /*#__PURE__*/ c(`svg`, {
                  width: `60`,
                  height: `60`,
                  viewBox: `0 0 60 60`,
                  style: { position: `absolute`, inset: 0, overflow: `visible` },
                  children: [
                    /*#__PURE__*/ s(`circle`, {
                      cx: `30`,
                      cy: `30`,
                      r: `24`,
                      fill: `none`,
                      stroke: k,
                      strokeOpacity: 0.14,
                    }),
                    U.map((e, t) => {
                      let n = (t / U.length) * Math.PI * 2 - Math.PI / 2;
                      return /*#__PURE__*/ s(
                        `line`,
                        {
                          "data-loop-tick": ``,
                          x1: 30 + Math.cos(n) * 20,
                          y1: 30 + Math.sin(n) * 20,
                          x2: 30 + Math.cos(n) * 28,
                          y2: 30 + Math.sin(n) * 28,
                          stroke: k,
                          strokeOpacity: t === 0 ? 1 : 0.3,
                          strokeWidth: t === 0 ? 2 : 1.2,
                        },
                        t
                      );
                    }),
                    /*#__PURE__*/ s(`path`, {
                      "data-loop-arc": ``,
                      d: ``,
                      fill: `none`,
                      stroke: ie,
                      strokeWidth: 1.6,
                      strokeLinecap: `round`,
                    }),
                    /*#__PURE__*/ s(`circle`, {
                      "data-loop-dot": ``,
                      cx: `30`,
                      cy: `6`,
                      r: `2.4`,
                      fill: ie,
                    }),
                  ],
                }),
                /*#__PURE__*/ s(`span`, {
                  "data-loop-num": ``,
                  style: {
                    position: `absolute`,
                    inset: 0,
                    display: `grid`,
                    placeItems: `center`,
                    ...E,
                    fontSize: 18,
                    lineHeight: 1,
                    letterSpacing: 0,
                    color: k,
                    fontVariantNumeric: `tabular-nums`,
                  },
                  children: `01`,
                }),
              ],
            }),
            /*#__PURE__*/ c(`span`, {
              style: {
                fontSize: 12,
                lineHeight: `1.2em`,
                ...ae,
                color: k,
                opacity: 0.55,
                whiteSpace: `nowrap`,
              },
              children: [`of `, String(U.length).padStart(2, `0`)],
            }),
          ],
        }),
      /*#__PURE__*/ c(`div`, {
        ref: _e,
        "aria-live": `polite`,
        style: {
          position: `absolute`,
          left: 0,
          top: xe * 100 + `%`,
          width: 1,
          height: 1,
          overflow: `hidden`,
          clipPath: `inset(50%)`,
          whiteSpace: `nowrap`,
          opacity: U.length && !Le ? 1 : 0,
        },
        children: [
          /*#__PURE__*/ s(`span`, { children: Fe }),
          ` `,
          /*#__PURE__*/ s(`span`, { children: G.line || `` }),
        ],
      }),
      !de &&
        /*#__PURE__*/ s(`div`, {
          "aria-hidden": `true`,
          style: {
            position: `absolute`,
            left: 0,
            top: 0,
            width: 1,
            height: 1,
            overflow: `hidden`,
            opacity: 0,
            pointerEvents: `none`,
          },
          children: U.map((e, t) =>
            e.link
              ? /*#__PURE__*/ s(
                  h,
                  {
                    href: e.link,
                    children: /*#__PURE__*/ s(`a`, { "data-hall-go": t, tabIndex: -1 }),
                  },
                  t
                )
              : null
          ),
        }),
      Ie &&
        /*#__PURE__*/ s(`div`, {
          style: {
            position: `absolute`,
            left: `50%`,
            top: `50%`,
            transform: `translate(-50%, -50%)`,
            width: `80%`,
            maxWidth: 420,
            textAlign: `center`,
            color: k,
            opacity: 0.7,
            font: `14px/1.4 sans-serif`,
          },
          children: `Works From is set to CMS. Put a CMS list of Hall Work items in the same section as the hall.`,
        }),
    ],
  });
}
function N(e) {
  let {
      image: t,
      video: n = ``,
      title: r = ``,
      line: a = ``,
      link: o = ``,
      ratio: c = ``,
      services: d = ``,
      style: f,
    } = e,
    p = u(null),
    [m] = l(() => B++),
    h = t && t.src ? t.src : ``,
    g = t && t.alt ? t.alt : ``,
    _ = t && t.srcSet ? t.srcSet : ``;
  return (
    i(() => {
      (De.set(m, {
        el: p.current,
        work: {
          image: h ? { src: h, srcSet: _, alt: g } : void 0,
          video: n || void 0,
          title: r,
          line: a,
          link: o,
          ratio: c || void 0,
          services: d,
        },
      }),
        b());
    }, [m, h, _, g, n, r, a, o, c, d]),
    i(
      () => () => {
        (De.delete(m), b());
      },
      [m]
    ),
    /*#__PURE__*/ s(`div`, {
      ref: p,
      "aria-hidden": `true`,
      style: { ...f, position: `relative`, width: `100%`, height: `100%` },
    })
  );
}
function ne(e) {
  if (Ie !== null) return Ie;
  let t = ``;
  try {
    let e = document.createElement(`canvas`);
    e.width = e.height = 256;
    let n = e.getContext(`2d`);
    if (n) {
      let r = 19,
        i = () => (r = (r * 16807) % 0x7fffffff) / 0x7fffffff,
        a = (e) => {
          let t = Array.from({ length: e * e }, i),
            n = (n, r) => t[((r + e) % e) * e + ((n + e) % e)],
            r = (e) => e * e * (3 - 2 * e);
          return (t, i) => {
            let a = (t / 256) * e,
              o = (i / 256) * e,
              s = Math.floor(a),
              c = Math.floor(o),
              l = r(a - s),
              u = r(o - c),
              d = n(s, c) + (n(s + 1, c) - n(s, c)) * l;
            return d + (n(s, c + 1) + (n(s + 1, c + 1) - n(s, c + 1)) * l - d) * u;
          };
        },
        o = [
          [3, 0.55],
          [7, 0.3],
          [17, 0.15],
        ].map(([e, t]) => [a(e), t]),
        s = n.createImageData(256, 256);
      for (let e = 0; e < 256; e++)
        for (let t = 0; t < 256; t++) {
          let n = 0;
          for (let [r, i] of o) n += r(t, e) * i;
          let r = (n - 0.5) * 2 * 0.6,
            i = (e * 256 + t) * 4;
          r >= 0
            ? ((s.data[i] = 82),
              (s.data[i + 1] = 107),
              (s.data[i + 2] = 62),
              (s.data[i + 3] = Math.round(r * 9)))
            : (s.data[i + 3] = Math.round(-r * 40));
        }
      (n.putImageData(s, 0, 0), (t = e.toDataURL(`image/png`)));
    }
  } catch {}
  return ((Ie = t), t);
}
function re(e) {
  let t = Math.round(F(e, 0.1, 1) * 20) / 20,
    n = Le.get(t);
  if (n !== void 0) return n;
  let r = ``;
  try {
    let e = document.createElement(`canvas`);
    ((e.width = 304), (e.height = 560));
    let n = e.getContext(`2d`);
    if (n) {
      n.filter = `blur(10px)`;
      let i = n.createLinearGradient(0, 536, 0, 24);
      (i.addColorStop(0, `rgba(0,0,0,0.62)`),
        i.addColorStop(0.45, `rgba(0,0,0,0.3)`),
        i.addColorStop(1, `rgba(0,0,0,0.08)`),
        (n.fillStyle = i));
      let a = 256 * t;
      (n.beginPath(),
        n.moveTo(24, 24),
        n.lineTo(280, 24),
        n.lineTo(24 + (256 + a) / 2, 536),
        n.lineTo(24 + (256 - a) / 2, 536),
        n.closePath(),
        n.fill(),
        (r = e.toDataURL(`image/png`)));
    }
  } catch {}
  return (Le.set(t, r), r);
}
function ie(e, t, n, r, i, a = !1, o = 0) {
  let s = e < 810,
    c = Math.max(e, t) * (s ? 1.1 : 0.9),
    l = F(i, 0.6, 0.95),
    u = c * F((l - 0.5) / 0.53 - 1, -0.6, 0.3),
    d = (c + u) / c,
    f = s ? 0.02 : -0.03,
    p = t * 0.62,
    m = Math.max(((l - 0.5) * t) / d, p - 2 * t * f),
    h = !s && e < 1200,
    g = s ? e - 40 : Math.min(t * 0.7 * (4 / 3), e * (h ? 0.7 : 0.56)),
    _ = s ? e * 0.24 : h ? e * 0.3 : Math.max(300, e * 0.24),
    v = e * 0.35,
    y = [],
    b = v;
  n.forEach((e, n) => {
    let i = r[n] || 1,
      a = g * i,
      o = a / e,
      c = (s ? t * 0.62 : e < 1 ? Math.max(g * 0.75, t * 0.78) : g * 0.75) * i;
    o > c && ((o = c), (a = o * e));
    let l = p - t * f;
    (y.push({ cx: b + a / 2, cy: l, w: a, h: o }), (b += a + _));
  });
  let x = null;
  if (a) {
    let n = s ? e * 0.6 : Math.min(t * 0.46, e * (h ? 0.3 : 0.24)),
      r = n * (s ? 0.3 : 0.7),
      i = n * 2 + r,
      a = Math.min(m + t * (s ? 0.06 : 0.14), n * 2.4);
    ((x = { cx: b + i / 2, w: i, dw: n, dh: a, gapD: r }), (b += i + _));
  }
  let S = Math.max(b - _ + v, e * 1.5),
    C = S * d,
    w = c / Math.max((e * (s ? 0.88 : 0.78)) / C, (t * (s ? 0.3 : 0.38)) / ((p + m) * d)) - c,
    T = w + c * 1.15 + e * 0.5,
    E = y.map((e) => (e.cx - S / 2) * d);
  x && E.push((x.cx - S / 2) * d);
  let D = (m * d) / 1.6,
    O = Math.max(0, o) * D;
  return {
    W: e,
    H: t,
    phone: s,
    p: c,
    dEnd: u,
    dWork: u + O,
    D: O,
    q: O > 0 ? (c + u + O) / Math.max(1, c + u) : 1,
    metre: D,
    S: d,
    C: p,
    F: m,
    Lw: S,
    LW: C,
    CW: p * d,
    FW: m * d,
    items: y,
    stops: E,
    dist0: T,
    dist1: w,
    end: x,
  };
}
function ae() {
  if (typeof document > `u` || document.getElementById(`lq-gallery-css`)) return;
  let e = document.createElement(`style`);
  ((e.id = `lq-gallery-css`),
    (e.textContent = `.lq-gw-ln{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}.lq-gw-li{display:inline-block;white-space:nowrap;transform:translateY(110%);transition:transform .9s cubic-bezier(.22,1,.36,1)}.lq-gw-in .lq-gw-li{transform:none}.lq-gw-out .lq-gw-li{transform:translateY(-110%);transition:transform .5s cubic-bezier(.55,0,.45,1)}.lq-gw-now .lq-gw-li{transition:none!important}@media (prefers-reduced-motion: reduce){.lq-gw-li{transition:none!important}}.lq-gw-neon{text-align:center;white-space:nowrap;cursor:pointer;will-change:transform,opacity}.lq-gw-neon .b{display:inline-block;position:relative}.lq-gw-neon .t{display:block;color:color-mix(in srgb,var(--neon) 82%,transparent);text-shadow:0 0 18px color-mix(in srgb,var(--neon) 45%,transparent),0 2px 18px rgba(7,9,7,.72);transition:color .24s,text-shadow .24s}.lq-gw-neon .tb{display:block;width:min(44px,38%);height:2px;min-height:2px;margin:.16em auto 0;border-radius:2px;background:color-mix(in srgb,#8BA76A 70%,transparent);transition:background .24s,box-shadow .24s,width .24s}.lq-gw-neon .gl{position:absolute;left:-45%;right:-45%;top:-90%;bottom:-140%;background:radial-gradient(closest-side,color-mix(in srgb,var(--accent) 14%,transparent),transparent);opacity:.55;transition:opacity .45s;pointer-events:none}.lq-gw-neon.on .t{color:var(--neon);text-shadow:0 0 22px color-mix(in srgb,var(--neon) 55%,transparent),0 0 44px color-mix(in srgb,var(--accent) 28%,transparent),0 2px 22px rgba(7,9,7,.78)}.lq-gw-neon.on .tb{width:min(54px,46%);background:var(--accent);box-shadow:0 0 12px color-mix(in srgb,var(--accent) 60%,transparent),0 0 28px color-mix(in srgb,var(--accent) 30%,transparent)}.lq-gw-neon.on .gl{opacity:.85}.lq-gw-neon.on.hot .t{color:var(--neon);text-shadow:0 0 26px color-mix(in srgb,var(--neon) 65%,transparent),0 0 52px color-mix(in srgb,var(--accent) 35%,transparent),0 2px 24px rgba(7,9,7,.85)}.lq-gw-neon.on.hot .tb{width:min(54px,46%);background:var(--accent);box-shadow:0 0 12px color-mix(in srgb,var(--accent) 55%,transparent)}.lq-gw-neon.flick{animation:lq-gw-flick 1.2s steps(1,end) both}@keyframes lq-gw-flick{0%{opacity:.78}18%{opacity:1}32%{opacity:.86}55%,100%{opacity:1}}@media (prefers-reduced-motion: reduce){.lq-gw-neon.flick{animation:none}}.lq-gw-door{display:block;cursor:pointer;outline:none}.lq-gw-door:focus-visible{box-shadow:0 0 0 2px var(--accent)}`),
    document.head.appendChild(e));
}
function oe(e, t) {
  if (t)
    for (let [n, r] of Object.entries(t))
      r != null &&
        (e.style[n] =
          typeof r == `number` && n !== `fontWeight` && n !== `lineHeight` ? r + `px` : String(r));
}
function se(e, t) {
  let n = e.getAttribute(`data-text`) || ``;
  e.textContent = ``;
  let r = n.split(` `).map((t, n, r) => {
      let i = document.createElement(`span`);
      return ((i.textContent = t + (n < r.length - 1 ? ` ` : ``)), e.appendChild(i), i);
    }),
    i = [],
    a = null;
  return (
    r.forEach((e) => {
      (e.offsetTop !== a && (i.push(``), (a = e.offsetTop)),
        (i[i.length - 1] += e.textContent || ``));
    }),
    (e.textContent = ``),
    i.forEach((n, r) => {
      let i = document.createElement(`span`);
      i.className = `lq-gw-ln`;
      let a = document.createElement(`span`);
      ((a.className = `lq-gw-li`),
        (a.style.transitionDelay = (0.08 + (t + r) * 0.06).toFixed(2) + `s`),
        (a.textContent = n),
        i.appendChild(a),
        e.appendChild(i));
    }),
    i.length
  );
}
function ce(e) {
  let {
      entrance: t = !0,
      source: r = `list`,
      works: a,
      scrollToWalk: o = !0,
      titleFont: p,
      textFont: m,
      textColor: g = `#F5F5F3`,
      background: b = `#070907`,
      wall: w = `#131713`,
      light: E = `#F5F5F3`,
      strength: O = 1,
      doorways: k = !0,
      door1Label: A = `More work`,
      door1Link: j = `/work`,
      door2Label: M = `About us`,
      door2Link: N = `/about`,
      signFont: ce,
      neon: le = `#F5F5F3`,
      accent: P = `#A8EA18`,
      float: ue = 6,
      style: de,
    } = e,
    fe = k
      ? [
          { label: A, link: j },
          { label: M, link: N },
        ]
      : [],
    pe = r === `cms`,
    me = (a && a.length ? a : Se).map((e, t) => ({
      ...e,
      image: e.image && e.image.src ? e.image : Se[t % Se.length].image,
    })),
    he = _(),
    ge = u(null),
    _e = u(null),
    ve = u(null),
    ye = u(null),
    [be, xe] = l(0),
    [Ce, we] = l([]),
    Te = n(
      x,
      () => Oe,
      () => 0
    ),
    I = D(),
    R = pe ? Ce : me,
    Ee =
      V(R) +
      `#` +
      R.map((e) => e.services || ``).join(`|`) +
      JSON.stringify([p, m, g, b, w, E, O, fe, ce, le, P, ue]);
  (i(() => {
    if (!pe) return;
    let e = ge.current;
    if (!e) return;
    let t = Array.from(De.values()).filter(
        (e) => e.el && e.el.isConnected && e.work.image && e.work.image.src
      ),
      n = e.parentElement,
      r = [];
    for (; n && !r.length; ) {
      let e = n;
      ((r = t.filter((t) => e.contains(t.el))), (n = n.parentElement));
    }
    r.sort((e, t) =>
      e.el.compareDocumentPosition(t.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
    let i = r.map((e) => e.work);
    we((e) =>
      V(e) + JSON.stringify(e.map((e) => e.services)) ===
      V(i) + JSON.stringify(i.map((e) => e.services))
        ? e
        : i
    );
  }, [Te, pe]),
    i(() => {
      let e = ge.current,
        n = _e.current;
      if (!e || !n || d === void 0) return;
      ae();
      let r = d.matchMedia(`(prefers-reduced-motion: reduce)`),
        __gwReduced = r,
        i = R.length,
        a = t && !he && i >= 1;
      he || T({ on: t, swing: !0 });
      let s = d.matchMedia(`(pointer: coarse)`).matches || d.innerWidth < 700,
        c = R.map((e) => v(e.ratio, 4 / 3)),
        l = R.map((e) => Re(e.size || e.ratio)),
        u = (e, t, n) => `color-mix(in srgb, ${e} ${t}%, ${n})`,
        f = (e) => `color-mix(in srgb, ${E} ${Math.round(F(e, 0, 1) * 100)}%, transparent)`,
        h = !0,
        _ = (e, t, n) => {
          let r = e,
            i = (r._gw ||= {});
          i[t] !== n && ((i[t] = n), (e.style[t] = n));
        },
        x = (e, t) => {
          let n = document.createElement(`div`);
          return (Object.assign(n.style, t), e.appendChild(n), n);
        },
        D = (e) => e.toFixed(2) + `px`,
        k = ie(1e3, 800, c, l, 0.8, fe.length > 0, ue),
        A = `free`,
        j = 0,
        M = 0,
        N = 0,
        de = !1,
        pe = [],
        me = 0,
        be = !1,
        Se = -1,
        Ce = [],
        we = null,
        Te = 0,
        I = 0,
        Ee = !1,
        De = () =>
          Math.max(
            k.dEnd,
            k.p * ((k.F * k.S) / (k.H * (k.phone ? 0.34 : k.H > k.W ? 0.38 : 0.42)) - 1)
          ),
        z = 0,
        Oe = 0,
        B = 0,
        ke = 0,
        V = 0,
        H = 0,
        Ae = 0,
        je = 0,
        U = 0,
        Me = `full`,
        G = 0,
        Ne = 99,
        Fe = 1,
        Ie = 0,
        Le = !1,
        Ue = 0,
        We = 0,
        Ge = 0,
        Ke = `mouse`,
        q = 0,
        J = !1,
        Y = [],
        X = [],
        __gwVidCache = /* @__PURE__ */ new Map(),
        __gwEnterDoneAt = 0,
        Z = null,
        Q = null,
        qe = /* @__PURE__ */ new Map(),
        Je = !1,
        Ye =
          e.closest(`[data-framer-name^="Section"]`) ||
          (e.parentElement && e.parentElement.parentElement),
        Xe = () => (k.stops.length > 1 ? Math.abs(k.stops[1] - k.stops[0]) : k.W * k.S),
        Ze = (e) => {
          let t = 0;
          return (
            k.stops.forEach((n, r) => {
              Math.abs(n - e) < Math.abs(k.stops[t] - e) && (t = r);
            }),
            t
          );
        },
        Qe = () => {
          let t = Math.max(1, e.offsetWidth),
            n = Math.max(1, e.offsetHeight),
            r = e.getBoundingClientRect(),
            i = r.width ? t / r.width : 1,
            a = 0.8;
          return (
            qe.clear(),
            (Je = t > 1 && n > 1 && r.width > 0),
            Ye &&
              Ye.querySelectorAll(`[data-lq-door]`).forEach((e) => {
                let t = e.previousElementSibling;
                t && !K.has(t) && K.set(t, e.getAttribute(`data-lq-door`) === `-1` ? -1 : 1);
              }),
            K.forEach((e, t) => {
              if (!Je || !t.isConnected || !Ye || !Ye.contains(t)) return;
              let o = t.style.transform;
              t.style.transform = `none`;
              let s = t.getBoundingClientRect();
              ((t.style.transform = o),
                s.height <= 0 ||
                  ((a = ((s.bottom - r.top) * i) / n),
                  qe.set(t, {
                    x: (s.left - r.left) * i,
                    y: (s.top - r.top) * i,
                    w: s.width * i,
                    side: e,
                  })));
            }),
            a
          );
        },
        $e = () => {
          let t = Qe();
          ((k = ie(
            Math.max(1, e.offsetWidth),
            Math.max(1, e.offsetHeight),
            c,
            l,
            t,
            fe.length > 0,
            ue
          )),
            (e.style.perspective = k.p + `px`),
            Ce.forEach((e) => d.clearTimeout(e)),
            (Ce = []),
            (pe = []),
            (be = !1),
            (n.textContent = ``));
          let { S: r, LW: i, CW: a, FW: o, Lw: s, C: h, F: _ } = k,
            v = (e, t, r, i, a = 0) =>
              x(n, {
                position: `absolute`,
                left: D(a),
                top: `0px`,
                width: D(e),
                height: D(t),
                transformOrigin: r,
                background: i,
                willChange: `transform`,
                pointerEvents: `none`,
              });
          Q = {
            floor: v(
              i / 4,
              250,
              `50% 0`,
              `linear-gradient(${u(w, 96, E)}, ${u(w, 55, b)} 30%, ${b})`,
              -i / 8
            ),
            ceil: v(
              i / 4,
              250,
              `50% 0`,
              `linear-gradient(${u(w, 70, b)}, ${u(w, 35, b)} 35%, ${b})`,
              -i / 8
            ),
            sideL: v(250, (a + o) / 4, `0 0`, `linear-gradient(90deg, ${u(w, 85, b)}, ${b})`),
            sideR: v(250, (a + o) / 4, `0 0`, `linear-gradient(90deg, ${u(w, 85, b)}, ${b})`),
            ceilLights: v(i / 4, 250, `50% 0`, `transparent`, -i / 8),
            floorLights: v(i / 4, 250, `50% 0`, `transparent`, -i / 8),
          };
          let S =
              (k.stops.length > 1
                ? Math.abs(k.stops[k.stops.length - 1] - k.stops[0]) / (k.stops.length - 1)
                : k.W * r) / 4,
            C = (((i / 8 - S / 2) % S) + S) % S,
            T = `linear-gradient(to right, transparent 0%, ${f(0.04)} 34%, ${f(0.12)} 46%, ${f(0.85)} 49.3%, ${E} 50%, ${f(0.85)} 50.7%, ${f(0.12)} 54%, ${f(0.04)} 66%, transparent 100%)`,
            O = `linear-gradient(to right, transparent 0%, ${f(0.02)} 30%, ${f(0.05)} 45%, ${f(0.09)} 50%, ${f(0.05)} 55%, ${f(0.02)} 70%, transparent 100%)`;
          for (let [e, t] of [
            [Q.ceilLights, T],
            [Q.floorLights, O],
          ])
            Object.assign(e.style, {
              backgroundImage: t,
              backgroundSize: `${D(S)} 100%`,
              backgroundRepeat: `repeat-x`,
              backgroundPosition: `${D(C)} 0px`,
              opacity: `0`,
            });
          let ee = x(n, {
            position: `absolute`,
            left: `0px`,
            top: `0px`,
            width: D(s),
            height: D(h + _),
            transformOrigin: `0 0`,
            transform: `translate3d(${D(-i / 2)}, ${D(-a)}, 0px) scale(${r})`,
          });
          (x(ee, {
            position: `absolute`,
            left: `0px`,
            top: `0px`,
            width: D(s / 4),
            height: D((h + _) / 4),
            transformOrigin: `0 0`,
            transform: `scale(4)`,
            background: w,
            willChange: `transform`,
            pointerEvents: `none`,
          }),
            x(ee, {
              position: `absolute`,
              left: `0px`,
              top: D(h + _ - k.H * 0.05),
              width: D(s / 4),
              height: D((k.H * 0.05) / 4),
              transformOrigin: `0 0`,
              transform: `scale(4)`,
              background: `linear-gradient(transparent, ${f(0.035)})`,
              borderBottom: `0.25px solid ${f(0.07)}`,
              willChange: `transform`,
              pointerEvents: `none`,
            }));
          let A = h + _,
            te = ne(`plaster`);
          te &&
            x(ee, {
              position: `absolute`,
              left: `0px`,
              top: `0px`,
              width: D(s / 2),
              height: D(A / 2),
              transformOrigin: `0 0`,
              transform: `scale(2)`,
              backgroundImage: `url(${te})`,
              backgroundSize: `128px 128px`,
              opacity: `0.55`,
              willChange: `transform`,
              pointerEvents: `none`,
            });
          let j = k.items.map((e) => ({ cx: e.cx, w: e.w }));
          k.end && j.push({ cx: k.end.cx, w: k.end.w });
          let M = [];
          if (
            (j.forEach((e, t) => {
              let n = j[t + 1];
              n && M.push((e.cx + e.w / 2 + n.cx - n.w / 2) / 2);
            }),
            j.length)
          ) {
            let e = j[0],
              t = j[j.length - 1],
              n = M.length > 0 ? M[0] - e.cx : e.w;
            (M.unshift(e.cx - n),
              M.push(k.end ? t.cx + t.w / 2 + n - e.w / 2 : t.cx + n),
              k.end && M.push(k.end.cx));
          }
          ((X = M.map((e) => ({
            el: x(ee, {
              position: `absolute`,
              left: D(e - 3),
              top: `0px`,
              width: `6px`,
              height: D(A),
              background: `linear-gradient(90deg, rgba(0,0,0,.75), rgba(0,0,0,.45) 70%, ${f(0.07)})`,
              pointerEvents: `none`,
            }),
            x: (e - s / 2) * r,
            vis: !0,
          }))),
            x(ee, {
              position: `absolute`,
              left: `0px`,
              top: D(A - k.H * 0.09),
              width: D(s),
              height: `5px`,
              background: `linear-gradient(rgba(0,0,0,.7), ${f(0.05)})`,
              pointerEvents: `none`,
            }));
          let N = (Z =
              k.D > 0
                ? x(n, {
                    position: `absolute`,
                    left: `0px`,
                    top: `0px`,
                    width: D(s),
                    height: D(h + _),
                    transformOrigin: `0 0`,
                    transform: `translate3d(${D(-i / 2)}, ${D(-a)}, ${D(k.D)}) scale(${r})`,
                    transformStyle: `preserve-3d`,
                    backfaceVisibility: `hidden`,
                    pointerEvents: `none`,
                  })
                : null),
            ae = N || ee,
            se = k.q,
            de = (e) => h + (e - h) * se,
            me = 0.035 * k.metre;
          if (
            ((Y = k.items.map((e, t) => {
              let i = R[t],
                a = e.cy + e.h * 0.8 - 0 - 20,
                c = e.w * 1.9,
                l = (Math.atan(c / 2 / a) * 180) / Math.PI,
                d = `linear-gradient(rgba(0,0,0,.55), #000 22%, #000 62%, transparent)`,
                v = x(ae, {
                  position: `absolute`,
                  left: D(e.cx - c / 2),
                  top: D(20),
                  width: D(c / 4),
                  height: D(a / 4),
                  transformOrigin: `0 0`,
                  transform: N ? `translateZ(-2px) scale(4)` : `scale(4)`,
                  opacity: `0`,
                  willChange: `transform, opacity`,
                  pointerEvents: `none`,
                  background: `conic-gradient(from 180deg at 50% 0%, ${f(0.08)} 0deg, ${f(0.045)} ${(l * 0.5).toFixed(1)}deg, transparent ${l.toFixed(1)}deg, transparent ${(360 - l).toFixed(1)}deg, ${f(0.045)} ${(360 - l * 0.5).toFixed(1)}deg, ${f(0.08)} 360deg)`,
                  maskImage: d,
                  WebkitMaskImage: d,
                }),
                S = 4 * Math.max(1, Math.round(se)),
                C = e.w * 2.2 * se,
                T = e.h * 2.3 * se,
                O = x(ee, {
                  position: `absolute`,
                  left: D(e.cx - C / 2),
                  top: D(de(e.cy) - T * 0.5),
                  width: D(C / S),
                  height: D(T / S),
                  transformOrigin: `0 0`,
                  transform: `scale(${S})`,
                  background: `radial-gradient(ellipse 50% 50% at 50% 44%, ${f(0.12)}, ${f(0.05)} 42%, ${f(0.015)} 64%, transparent 76%)`,
                  opacity: `0`,
                  willChange: `transform, opacity`,
                  pointerEvents: `none`,
                }),
                A = null,
                te = null;
              if (N) {
                let t = _ / 1.6,
                  i = (h + _) / t,
                  a = (h + _ - (e.cy - e.h / 2)) / t,
                  c = (h + _ - (e.cy + e.h / 2)) / t,
                  l = k.D / k.metre,
                  u = 2.4,
                  d = (e) => (i - e) / u,
                  f = (e) => (d(e) > 0.01 ? e / d(e) : 1 / 0),
                  p = f(c),
                  m = f(a),
                  g = (n) => ((e.w / t) * (u + n)) / u;
                if (p < l) {
                  let t = Math.min(m, l),
                    i = g(p) * k.metre,
                    a = g(t) * k.metre,
                    c = (t - p) * k.metre,
                    u = re(i / a);
                  if (u && c > 4) {
                    let i = a * 1.1875,
                      l = c * 1.09375,
                      d = k.D - t * k.metre - (24 / 512) * c;
                    te = x(n, {
                      position: `absolute`,
                      left: D(-i / 8),
                      top: `0px`,
                      width: D(i / 4),
                      height: D(l / 4),
                      transformOrigin: `50% 0`,
                      transform: `translate3d(${D((e.cx - s / 2) * r)}, ${D(o - 1.5)}, ${D(d)}) rotateX(90deg) scale(4)`,
                      backgroundImage: `url(${u})`,
                      backgroundSize: `100% 100%`,
                      opacity: `0`,
                      willChange: `transform, opacity`,
                      pointerEvents: `none`,
                    });
                  }
                }
                if (d(a) > 0.01 && m > l) {
                  let n = a - d(a) * l,
                    r = Math.max(0, c - d(c) * l);
                  if (n > 0.02) {
                    let i = g(l) * t * 1.15,
                      a = (n - r) * t * 1.3,
                      o = h + _ - r * t - a;
                    A = x(ee, {
                      position: `absolute`,
                      left: D(e.cx - i / 2),
                      top: D(o),
                      width: D(i / S),
                      height: D(a / S),
                      transformOrigin: `0 0`,
                      transform: `scale(${S})`,
                      background: `radial-gradient(50% 100% at 50% 100%, rgba(0,0,0,.26), rgba(0,0,0,.1) 55%, transparent)`,
                      opacity: `0`,
                      willChange: `transform, opacity`,
                      pointerEvents: `none`,
                    });
                  }
                }
              }
              let j = x(ae, {
                  position: `absolute`,
                  left: D(e.cx - 9),
                  top: D(0),
                  width: `18px`,
                  height: `26px`,
                  borderRadius: `0 0 9px 9px`,
                  background: u(w, 75, `#000`),
                  pointerEvents: `none`,
                }),
                M = x(j, {
                  position: `absolute`,
                  left: `3px`,
                  right: `3px`,
                  bottom: `0px`,
                  height: `3px`,
                  borderRadius: `3px`,
                  background: E,
                  boxShadow: `0 0 12px ${f(0.9)}`,
                  opacity: `0`,
                  willChange: `opacity`,
                }),
                ne = x(ae, {
                  position: `absolute`,
                  left: D(e.cx - e.w / 2),
                  top: D(e.cy - e.h / 2),
                  width: D(e.w),
                  height: D(e.h),
                  background: b,
                  boxShadow: N ? `none` : `0 26px 60px rgba(0,0,0,.7)`,
                  opacity: `0.16`,
                  willChange: `transform, opacity`,
                  backfaceVisibility: `hidden`,
                  cursor: `grab`,
                  overflow: `hidden`,
                  pointerEvents: `auto`,
                });
              ne.setAttribute(`data-gw-work`, String(t));
              let ie = N
                  ? [-1, 1].map((t) =>
                      x(ae, {
                        position: `absolute`,
                        left: D(t < 0 ? e.cx - e.w / 2 : e.cx + e.w / 2 - me),
                        top: D(e.cy - e.h / 2),
                        width: D(me),
                        height: D(e.h),
                        transformOrigin: t < 0 ? `0 0` : `100% 0`,
                        transform: `rotateY(${t < 0 ? 90 : -90}deg)`,
                        background: `linear-gradient(${t < 0 ? 90 : 270}deg, ${f(0.32)}, ${f(0.12)} 55%, ${f(0.05)})`,
                        opacity: `0.16`,
                        willChange: `transform, opacity`,
                        pointerEvents: `none`,
                      })
                    )
                  : [],
                ce = N
                  ? x(ae, {
                      position: `absolute`,
                      left: D(e.cx - e.w / 2),
                      top: D(e.cy - e.h / 2),
                      width: D(e.w),
                      height: D(e.h),
                      background: b,
                      transform: `translateZ(-1px)`,
                      willChange: `transform`,
                      pointerEvents: `none`,
                    })
                  : null,
                le = [0.16, 0.84].map((t) =>
                  x(ae, {
                    position: `absolute`,
                    left: D(e.cx - e.w / 2 + e.w * t - 0.5),
                    top: `0px`,
                    width: `1px`,
                    height: D(Math.max(0, e.cy - e.h / 2)),
                    background: `linear-gradient(to bottom, ${f(0)}, ${f(0.1)} 30%, ${f(0.26)} 75%, ${f(0.4)})`,
                    willChange: `opacity`,
                    pointerEvents: `none`,
                  })
                ),
                P = null;
              (!i.video || he || __gwReduced.matches) &&
                i.image &&
                i.image.src &&
                ((P = document.createElement(`img`)),
                (P.src = y(i.image.src, 1024)),
                (P.alt = i.image.alt || i.title || ``),
                (P.decoding = `async`),
                (P.draggable = !1),
                Object.assign(P.style, {
                  display: `block`,
                  width: `100%`,
                  height: `100%`,
                  objectFit: `cover`,
                  pointerEvents: `none`,
                }),
                ne.appendChild(P));
              let ue = null;
              if (i.video && !he && !__gwReduced.matches) {
                let e = __getOrCreateHallVideo(
                    __gwVidCache,
                    i.video,
                    P,
                    `auto`,
                    `opacity .4s ease`
                  );
                ne.appendChild(e);
                ne.appendChild(__createCardSoundBtn(e));
                ue = e;
              }
              let fe = x(ae, {
                position: `absolute`,
                left: D(e.cx - e.w / 2),
                top: D(e.cy + e.h / 2 + 8),
                width: D(e.w),
                color: g,
                willChange: `transform`,
                pointerEvents: `none`,
                display: `grid`,
                gridTemplateColumns: `1fr`,
                alignItems: `start`,
              });
              fe.setAttribute(`aria-hidden`, `true`);
              let pe = (e, t, n) => {
                let r = x(fe, { opacity: n, minWidth: `0px` });
                return (
                  oe(r, t),
                  (r.style.textAlign = `left`),
                  r.setAttribute(`data-text`, e),
                  (r.textContent = e),
                  r
                );
              };
              (pe(i.title || ``, p, `1`),
                pe(i.services || ``, m, `0.5`),
                (fe.style.visibility = `hidden`));
              let ge = k.p * 0.45,
                _e = x(n, {
                  position: `absolute`,
                  left: D((-e.w * r * 1.8) / 8),
                  top: `0px`,
                  width: D((e.w * r * 1.8) / 4),
                  height: D(ge / 4),
                  transformOrigin: `50% 0`,
                  transform: `translate3d(${D((e.cx - s / 2) * r)}, ${D(o - 2)}, ${D(N ? k.D : 0)}) rotateX(90deg) scale(4)`,
                  background: `radial-gradient(50% 100% at 50% 0%, ${f(0.1)}, transparent)`,
                  opacity: `0`,
                  willChange: `transform, opacity`,
                  pointerEvents: `none`,
                }),
                ve = null;
              if (!k.phone && i.image && i.image.src) {
                let t = e.h * r * 0.9;
                ve = x(n, {
                  position: `absolute`,
                  left: D((-e.w * r) / 8),
                  top: `0px`,
                  width: D((e.w * r) / 4),
                  height: D(t / 4),
                  transformOrigin: `50% 0`,
                  overflow: `hidden`,
                  transform: `translate3d(${D((e.cx - s / 2) * r)}, ${D(o - 1)}, ${D(N ? k.D : 0)}) rotateX(90deg) scale(4)`,
                  maskImage: `linear-gradient(#000, transparent)`,
                  WebkitMaskImage: `linear-gradient(#000, transparent)`,
                  opacity: `0`,
                  pointerEvents: `none`,
                });
                let a = document.createElement(`img`);
                ((a.src = y(i.image.src, 512)),
                  (a.alt = ``),
                  (a.decoding = `async`),
                  Object.assign(a.style, {
                    display: `block`,
                    width: `100%`,
                    height: `100%`,
                    objectFit: `cover`,
                    transform: `scaleY(-1)`,
                    opacity: `0.18`,
                  }),
                  ve.appendChild(a));
              }
              return {
                work: ne,
                img: P,
                vid: ue,
                cone: v,
                halo: O,
                dot: M,
                fix: j,
                wires: le,
                pool: _e,
                refl: ve,
                text: fe,
                edges: ie,
                shadow: A,
                fshadow: te,
                back: ce,
                shown: !1,
                split: !1,
                vis: !0,
                visW: !0,
              };
            })),
            k.end)
          ) {
            let e = k.end,
              t = h + _,
              Dcol = P || `#A8EA18`,
              Mcol = `#8BA76A`,
              Fcol = `#526B3E`,
              df = (e) => `color-mix(in srgb, ${Dcol} ${Math.round(F(e, 0, 1) * 100)}%, transparent)`,
              mf = (e) => `color-mix(in srgb, ${Mcol} ${Math.round(F(e, 0, 1) * 100)}%, transparent)`;
            if (fe.length >= 2) {
              let lcx = e.cx - (e.dw + e.gapD) / 2,
                rcx = e.cx + (e.dw + e.gapD) / 2,
                alcLeft = lcx - e.dw * 0.95,
                alcRight = rcx + e.dw * 0.95;
              [lcx, e.cx, rcx].forEach((sx, si) => {
                x(ee, {
                  position: `absolute`,
                  left: D(sx - e.dw * 0.72),
                  top: `4px`,
                  width: D(e.dw * 1.44),
                  height: D(e.dh * 1.05),
                  background: `radial-gradient(ellipse 36% 78% at 50% 0%, ${mf(si === 1 ? 0.24 : 0.28)}, color-mix(in srgb, ${Fcol} 12%, transparent) 46%, transparent 78%)`,
                  pointerEvents: `none`,
                });
                x(ee, {
                  position: `absolute`,
                  left: D(sx - 5),
                  top: `3px`,
                  width: `10px`,
                  height: `4px`,
                  borderRadius: `5px`,
                  background: `color-mix(in srgb, #F5F5F3 88%, ${Mcol})`,
                  boxShadow: `0 2px 10px ${mf(0.65)}`,
                  pointerEvents: `none`,
                });
              });
              [alcLeft, alcRight].forEach((ax, ai) => {
                x(ee, {
                  position: `absolute`,
                  left: D(ai === 0 ? ax - e.dw * 0.45 : ax),
                  top: `0px`,
                  width: D(e.dw * 0.45),
                  height: D(t),
                  background: `linear-gradient(${ai === 0 ? 90 : 270}deg, transparent, color-mix(in srgb, ${Fcol} 16%, transparent) 85%, ${mf(0.28)})`,
                  pointerEvents: `none`,
                });
                x(ee, {
                  position: `absolute`,
                  left: D(ax - 0.5),
                  top: `2%`,
                  bottom: `0px`,
                  width: `1px`,
                  background: `linear-gradient(to bottom, ${mf(0.42)}, color-mix(in srgb, ${Fcol} 22%, transparent) 60%, ${mf(0.32)})`,
                  pointerEvents: `none`,
                });
              });
            }
            fe.forEach((i, a) => {
              let c = e.cx + (a ? 1 : -1) * ((e.dw + e.gapD) / 2),
                l = c - e.dw / 2,
                d = t - e.dh,
                p = x(ee, {
                  position: `absolute`,
                  left: D(c - e.dw * 1.4),
                  top: D(d - e.dh * 0.22),
                  width: D((e.dw * 2.8) / 4),
                  height: D((e.dh * 1.4) / 4),
                  transformOrigin: `0 0`,
                  transform: `scale(4)`,
                  background: `radial-gradient(closest-side, ${mf(0.14)}, color-mix(in srgb, ${Fcol} 5%, transparent) 52%, transparent)`,
                  opacity: `0.002`,
                  transition: `opacity .45s ease`,
                  willChange: `transform, opacity`,
                  pointerEvents: `none`,
                }),
                m = document.createElement(`a`);
              ((m.className = `lq-gw-door`),
                (m.href = i.link || `#`),
                m.setAttribute(`data-gw-door`, String(a)),
                m.setAttribute(`aria-label`, i.label),
                (m.draggable = !1),
                Object.assign(m.style, {
                  position: `absolute`,
                  left: D(l),
                  top: D(d),
                  width: D(e.dw),
                  height: D(e.dh),
                  overflow: `hidden`,
                  background: u(b, 75, `#000`),
                  boxShadow: `0 0 0 4px #070907, 0 0 0 5px rgba(48, 58, 44, 0.34), 0 18px 42px rgba(0, 0, 0, 0.85)`,
                }),
                m.style.setProperty(`--neon`, le),
                m.style.setProperty(`--accent`, Dcol),
                ee.appendChild(m));
              let h = x(m, {
                  position: `absolute`,
                  left: `0px`,
                  top: `0px`,
                  width: `100%`,
                  height: `100%`,
                  opacity: `0.002`,
                  transition: `opacity .45s ease`,
                  willChange: `opacity`,
                  pointerEvents: `none`,
                }),
                g = (e) =>
                  x(h, {
                    position: `absolute`,
                    left: `0px`,
                    top: `0px`,
                    width: `100%`,
                    height: `100%`,
                    ...e,
                  });
              g({
                background: `linear-gradient(${u(w, 72, `#000`)} 0%, ${u(Fcol, 24, w)} 18%, ${u(Mcol, 48, w)} 42%, ${u(Dcol, 62, Fcol)} 62%, ${u(Mcol, 52, w)} 78%, ${u(Fcol, 38, w)} 100%)`,
              });
              let _ = a ? 1 : -1;
              x(h, {
                position: `absolute`,
                top: `0px`,
                bottom: `0px`,
                [_ < 0 ? `right` : `left`]: `0px`,
                width: `60%`,
                background: `linear-gradient(${_ < 0 ? 270 : 90}deg, ${u(w, 40, `transparent`)}, transparent)`,
              });
              let v = 4.8;
              (g({
                clipPath:
                  _ < 0
                    ? `polygon(0 0, ${v}% 3%, ${v}% 97%, 0 100%)`
                    : `polygon(100% 0, 95.2% 3%, 95.2% 97%, 100% 100%)`,
                background: `linear-gradient(${_ < 0 ? 90 : 270}deg, ${u(w, 90, `#000`)}, ${u(Fcol, 42, w)})`,
              }),
                g({
                  clipPath:
                    _ < 0
                      ? `polygon(0 0, 100% 0, 100% 2.6%, ${v}% 3%)`
                      : `polygon(0 0, 100% 0, 95.2% 3%, 0 2.6%)`,
                  background: u(w, 70, `#000`),
                }),
                g({
                  clipPath:
                    _ < 0
                      ? `polygon(${v}% 97%, 100% 97.6%, 100% 100%, 0 100%)`
                      : `polygon(0 97.6%, 95.2% 97%, 100% 100%, 0 100%)`,
                  background: u(Fcol, 45, w),
                }),
                (m.style.perspective = D(e.dw * 3.4)));
              let y = [-1, 1].map((t) => {
                  let n = x(m, {
                    position: `absolute`,
                    top: `0px`,
                    bottom: `0px`,
                    width: `50%`,
                    [t < 0 ? `left` : `right`]: `0px`,
                    transformOrigin: t < 0 ? `0 50%` : `100% 50%`,
                    background: `radial-gradient(80% 45% at ${t < 0 ? 100 : 0}% 0%, rgba(139, 167, 106, 0.11), transparent 72%), linear-gradient(90deg, #161B16, #0F130F)`,
                    boxShadow: `inset 0 0 0 1px rgba(48, 58, 44, 0.22), inset 0 16px 28px rgba(7, 9, 7, 0.55)`,
                    willChange: `transform`,
                    pointerEvents: `none`,
                  });
                  return (
                    x(n, {
                      position: `absolute`,
                      left: `13%`,
                      right: `13%`,
                      top: `7%`,
                      bottom: `9%`,
                      border: `1px solid rgba(48, 58, 44, 0.28)`,
                      boxShadow: `inset 0 1px 0 rgba(245, 245, 243, 0.04)`,
                    }),
                    n
                  );
                }),
                S = x(m, {
                  position: `absolute`,
                  left: `50%`,
                  top: `1%`,
                  bottom: `0px`,
                  width: D(Math.max(1.5, e.dw * 0.01)),
                  transform: `translateX(-50%)`,
                  background: `linear-gradient(to bottom, ${mf(0.85)}, color-mix(in srgb, #F5F5F3 78%, ${Dcol}) 45%, ${Dcol} 72%, ${Mcol} 90%, ${Dcol})`,
                  boxShadow: `0 0 6px 1px ${df(0.45)}, 0 0 18px 5px ${mf(0.26)}, 0 0 42px 10px ${mf(0.14)}`,
                  opacity: `0.92`,
                  pointerEvents: `none`,
                }),
                C = x(m, {
                  position: `absolute`,
                  left: `2%`,
                  right: `2%`,
                  bottom: `0px`,
                  height: `3px`,
                  background: `linear-gradient(90deg, transparent, ${mf(0.55)} 25%, ${Dcol} 50%, ${mf(0.55)} 75%, transparent)`,
                  filter: `blur(1px)`,
                  boxShadow: `0 0 12px 3px ${mf(0.4)}`,
                  opacity: `0.65`,
                  pointerEvents: `none`,
                }),
                T = x(ee, {
                  position: `absolute`,
                  left: D(c - e.dw * 1.6),
                  top: D(d - k.H * (k.phone ? 0.035 : 0.05)),
                  width: D(e.dw * 3.2),
                  transform: `translateY(-100%)`,
                });
              ((T.className = `lq-gw-neon`),
                T.setAttribute(`data-gw-door`, String(a)),
                T.setAttribute(`aria-hidden`, `true`),
                T.style.setProperty(`--neon`, le),
                T.style.setProperty(`--accent`, Dcol),
                oe(T, ce),
                (T.style.textAlign = `center`));
              let O = document.createElement(`span`);
              O.className = `b`;
              let A = document.createElement(`span`);
              A.className = `gl`;
              let te = document.createElement(`span`);
              ((te.className = `t`), (te.textContent = i.label));
              let j = document.createElement(`span`);
              ((j.className = `tb`), O.append(A, te, j), T.appendChild(O));
              let M = x(n, {
                position: `absolute`,
                left: D((-e.dw * r * 2.5) / 8),
                top: `0px`,
                width: D((e.dw * r * 2.5) / 4),
                height: D((k.p * 0.56) / 4),
                transformOrigin: `50% 0`,
                transform: `translate3d(${D((c - s / 2) * r)}, ${D(o - 2)}, 0px) rotateX(90deg) scale(4)`,
                background: `radial-gradient(50% 100% at 50% 0%, ${df(0.28)}, ${mf(0.16)} 40%, color-mix(in srgb, ${Fcol} 6%, transparent) 72%, transparent)`,
                opacity: `0.002`,
                transition: `opacity .45s ease`,
                willChange: `transform, opacity`,
                pointerEvents: `none`,
              });
              pe.push({
                door: m,
                room: h,
                sign: T,
                spill: M,
                halo: p,
                x: (c - s / 2) * r,
                leaves: y,
                seam: S,
                under: C,
                ang: 0,
              });
            });
          }
        },
        et = (e, t) => {
          let n = e.vid;
          if (!n || n.hasAttribute(`data-failed`)) return;
          if (t && !r.matches) {
            __playHallVideo(n, true, true);
          }
        },
        tt = (e, t, n) => {
          if (e.shown === t) return;
          ((e.shown = t), et(e, t));
          let r = e.text;
          if (t) {
            if (!e.split) {
              let t = 0;
              (Array.from(r.children).forEach((e) => (t += se(e, t))), (e.split = !0));
            }
            (r.classList.add(`lq-gw-now`),
              r.classList.remove(`lq-gw-in`, `lq-gw-out`),
              (r.style.visibility = `inherit`),
              r.offsetWidth,
              n || r.classList.remove(`lq-gw-now`),
              r.classList.add(`lq-gw-in`));
          } else (r.classList.remove(`lq-gw-now`, `lq-gw-in`), r.classList.add(`lq-gw-out`));
        },
        nt = () => {
          let e = Math.max(0, k.dist0 - B);
          qe.forEach((t, n) => {
            let r = e > k.p * 0.9;
            if ((_(n, `visibility`, r ? `hidden` : `visible`), r)) return;
            let i = t.side < 0 ? H : -H;
            if (Math.abs(i) < 0.01 && e < 0.5 && Math.abs(Oe) < 0.01)
              return _(n, `transform`, `none`);
            let a = k.W / 2 - t.x,
              o = k.H / 2 - t.y,
              s = t.side < 0 ? 0 : t.w;
            _(
              n,
              `transform`,
              `translate(${D(a)}, ${D(o)}) perspective(${k.p}px) translate(${D(-a)}, ${D(-o)}) translate3d(${D(s)}, ${D(-Oe)}, ${D(e)}) rotateY(${i.toFixed(3)}deg) translateX(${D(-s)})`
            );
          });
        },
        rt = () => {
          if (!Q) return;
          let { LW: e, CW: t, FW: r, p: i } = k,
            a = Math.max(B + i * 0.5, (B + i) * 0.4) / 250;
          (_(
            Q.floor,
            `transform`,
            `translate3d(0px, ${D(r)}, 0px) rotateX(90deg) scale(4, ${a.toFixed(4)})`
          ),
            _(
              Q.ceil,
              `transform`,
              `translate3d(0px, ${D(-t)}, 0px) rotateX(90deg) scale(4, ${a.toFixed(4)})`
            ),
            _(
              Q.ceilLights,
              `transform`,
              `translate3d(0px, ${D(-t + 1)}, 0px) rotateX(90deg) scale(4, ${a.toFixed(4)})`
            ),
            _(
              Q.floorLights,
              `transform`,
              `translate3d(0px, ${D(r - 1)}, 0px) rotateX(90deg) scale(4, ${a.toFixed(4)})`
            ),
            _(
              Q.sideL,
              `transform`,
              `translate3d(${D(-e / 2)}, ${D(-t)}, 0px) rotateY(-90deg) scale(${a.toFixed(4)}, 4)`
            ),
            _(
              Q.sideR,
              `transform`,
              `translate3d(${D(e / 2)}, ${D(-t)}, 0px) rotateY(-90deg) scale(${a.toFixed(4)}, 4)`
            ),
            _(
              n,
              `transform`,
              `translateZ(${i}px) rotateY(${ke.toFixed(4)}deg) translateZ(${-i}px) translate3d(${D(-z)}, ${D(-Oe)}, ${D(-B)})`
            ),
            _(n, `visibility`, s && A === `intro` && qe.size > 0 && !W.warm ? `hidden` : `visible`),
            nt());
        },
        it = () => ze[Me === `simple` ? `simple` : `full`],
        at = () => {
          let e = !1,
            t = Xe(),
            n = it(),
            i = (e) => F(e, 0.002, 1).toFixed(3);
          if (Q) {
            let e = A === `intro` ? 0 : L((Ne - 0.1) / 0.5);
            (_(Q.ceilLights, `opacity`, i(e * O * (k.D > 0 ? 0.55 : 1))),
              _(Q.floorLights, `opacity`, i(e * O)));
          }
          let a = ve.current,
            o = ye.current;
          if (a && o && A !== `door`) {
            let e = A === `entering` ? Ne : A === `intro` ? 0 : 99,
              t = A === `intro` ? 0 : L(e / 0.3) * (1 - L((e - 0.5) / 0.9));
            (_(o, `opacity`, t.toFixed(3)),
              _(a, `opacity`, (A === `intro` ? 0 : 0.6 * (1 - L((e - 0.1) / 1.4))).toFixed(3)));
          }
          let s = Math.min(1.45, Math.atan(k.W / 2 / k.p) + (Math.abs(ke) * Math.PI) / 180),
            c = (k.p + Math.max(0, B)) * Math.tan(s) + t * 1.2,
            l = (e, t) => Math.abs(e - z) < c + t;
          X.forEach((e) => {
            let t = l(e.x, 6);
            t !== e.vis && ((e.vis = t), (e.el.style.display = t ? `` : `none`));
          });
          let u = k.D > 0 ? (k.p + Math.max(0, B - k.D)) * Math.tan(s) + t * 1.2 : c,
            f = k.D <= 0 || k.p + B - k.D > k.p * 0.12;
          if (
            (Z && _(Z, `visibility`, f ? `visible` : `hidden`),
            ((__gwNeedTick) => {
            Y.forEach((e, r) => {
              let a = k.items[r].w * k.S * 1.2,
                o = he || Math.abs(k.stops[r] - z) < u + a;
              k.D > 0 &&
                (_(e.pool, `visibility`, f ? `visible` : `hidden`),
                e.refl && _(e.refl, `visibility`, f ? `visible` : `hidden`),
                e.fshadow && _(e.fshadow, `visibility`, f ? `visible` : `hidden`));
              let s = he || l(k.stops[r], a * k.q);
              if (o !== e.vis) {
                e.vis = o;
                for (let t of [
                  e.work,
                  e.cone,
                  e.fix,
                  e.text,
                  e.pool,
                  e.refl,
                  e.back,
                  ...e.wires,
                  ...e.edges,
                ])
                  t && (t.style.display = o ? `` : `none`);
                !o && e.vid && __playHallVideo(e.vid, false, false);
              }
              if (e.vid) {
                let dStop = Math.abs(k.stops[r] - z),
                  approaching = he || dStop < u + a + t * 1.15,
                  focused = A === `free` && dStop < t * 0.35;
                if (A === `intro` || A === `entering`) {
                  // Preload all gallery videos so every panel visible through the opening
                  // doors shows a real decoded video frame (no black panels, no static posters).
                  if (e.vid.preload !== `auto`) e.vid.preload = `auto`;
                  if (!e.vid.paused || e.vid._msfWanted) __playHallVideo(e.vid, false, false);
                } else if (o) {
                  let distIdx = Math.abs(r - G),
                    elapsed = performance.now() - __gwEnterDoneAt,
                    readyAt = distIdx === 0 ? 0 : Math.min(distIdx, 4) * 180;
                  if (elapsed >= readyAt) {
                    __playHallVideo(e.vid, true, focused);
                  } else {
                    if (e.vid.preload !== `auto` && distIdx <= 1) e.vid.preload = `auto`;
                    __gwNeedTick.v = !0;
                  }
                } else {
                  if (approaching && e.vid.preload !== `auto`) e.vid.preload = `auto`;
                  if (e.vid._msfWanted || !e.vid.paused) __playHallVideo(e.vid, false, false);
                }
              }
              if (s !== e.visW) {
                e.visW = s;
                for (let t of [e.halo, e.shadow, e.fshadow])
                  t && (t.style.display = s ? `` : `none`);
              }
              let c = A === `intro` ? 0 : L((Ne - n.lights - r * n.lightStep) / 0.4),
                d = F(1.15 - Math.abs(z - k.stops[r]) / t, 0, 1),
                p = c * ((1 - Fe) * 0.8 + Fe * (0.28 + 0.72 * d)),
                m = i(p * O);
              (_(e.cone, `opacity`, m),
                _(e.halo, `opacity`, m),
                _(e.pool, `opacity`, m),
                e.refl && _(e.refl, `opacity`, i(c * O)),
                e.shadow && _(e.shadow, `opacity`, i(p)),
                e.fshadow && _(e.fshadow, `opacity`, i(p)),
                _(e.dot, `opacity`, i(p)));
              let h = (0.16 + 0.84 * p).toFixed(3);
              _(e.work, `opacity`, h);
              for (let t of e.edges) _(t, `opacity`, h);
              let g = (0.3 + 0.7 * p).toFixed(2);
              for (let t of e.wires) _(t, `opacity`, g);
              let v = Math.abs(z - k.stops[r]);
              A === `free` && v < t * 0.3
                ? tt(e, !0, !1)
                : e.shown && (A !== `free` || v > t * 0.5) && tt(e, !1, !1);
            });
            if (__gwNeedTick.v) e = !0;
            })({ v: !1 }),
            pe.length)
          ) {
            let a = k.stops.length - 1,
              o = A === `intro` ? 0 : L((Ne - n.lights - Y.length * n.lightStep) / 0.4),
              s = F(1.15 - Math.abs(z - k.stops[a]) / t, 0, 1),
              c = o * (0.1 + 0.9 * L(s));
            pe.forEach((e, t) => {
              let n = Se === t ? 1 : 0.84;
              (_(e.room, `opacity`, i(c * (A === `door` ? 1 : n))),
                _(e.spill, `opacity`, i(c * O * n)),
                _(e.halo, `opacity`, i(c * O * n)));
            });
            let l = (A === `free` || A === `door`) && Math.abs(z - k.stops[a]) < t * 0.3;
            if (l !== be) {
              ((be = l), Ce.forEach((e) => d.clearTimeout(e)), (Ce = []));
              let e = l && Ee;
              ((Ee = !1),
                pe.forEach((t, n) => {
                  if (!l) return t.sign.classList.remove(`on`, `flick`);
                  if (e) return ((t.ang = Ve), t.sign.classList.add(`on`));
                  Ce.push(
                    d.setTimeout(
                      () => {
                        (t.sign.classList.remove(`flick`),
                          t.sign.offsetWidth,
                          t.sign.classList.add(`on`),
                          r.matches || t.sign.classList.add(`flick`));
                      },
                      150 + n * 380
                    )
                  );
                }));
            }
            let u = performance.now(),
              f = me ? Math.min(0.05, (u - me) / 1e3) : 0;
            ((me = u),
              pe.forEach((t, n) => {
                let i = A === `door` && we && we.i === n ? 82 : l ? (Se === n ? 24 : Ve) : 0;
                (r.matches || !f
                  ? (t.ang = i)
                  : (t.ang +=
                      (i - t.ang) *
                      (1 - Math.exp(-f * (i > t.ang ? (A === `door` ? 5 : 3.5) : 5)))),
                  Math.abs(i - t.ang) < 0.05 ? (t.ang = i) : (e = !0),
                  _(t.leaves[0], `transform`, `rotateY(${t.ang.toFixed(2)}deg)`),
                  _(t.leaves[1], `transform`, `rotateY(${(-t.ang).toFixed(2)}deg)`));
                let a = ((0.3 + 0.7 * c) * (1 - L(t.ang / 45))).toFixed(3);
                (_(t.seam, `opacity`, a), _(t.under, `opacity`, a));
              }));
          }
          return e;
        },
        ot = null,
        st = ``,
        ct = (e) => {
          let t = [k.dist0, k.dWork, e].join(`|`);
          if (ot && st === t) return ot;
          let n = k.dist0 - k.dWork,
            r = [
              [0, k.dist0],
              [0, k.dist0 - n * 0.3],
              [e, k.dWork + n * 0.4],
              [e, k.dWork],
            ],
            i = [],
            a = [],
            o = [],
            s = 0;
          for (let e = 0; e <= 96; e++) {
            let t = e / 96,
              n = 1 - t,
              c = [n * n * n, 3 * n * n * t, 3 * n * t * t, t * t * t],
              l = c[0] * r[0][0] + c[1] * r[1][0] + c[2] * r[2][0] + c[3] * r[3][0],
              u = c[0] * r[0][1] + c[1] * r[1][1] + c[2] * r[2][1] + c[3] * r[3][1];
            (e && (s += Math.hypot(l - i[e - 1], u - a[e - 1])), i.push(l), a.push(u), o.push(s));
          }
          return ((ot = { x: i, z: a, at: o.map((e) => e / (s || 1)) }), (st = t), ot);
        },
        lt = (e, t) => {
          let n = 1;
          for (; n < e.at.length - 1 && e.at[n] < t; ) n++;
          let r = e.at[n - 1],
            i = e.at[n],
            a = i > r ? F((t - r) / (i - r), 0, 1) : 0;
          return [e.x[n - 1] + (e.x[n] - e.x[n - 1]) * a, e.z[n - 1] + (e.z[n] - e.z[n - 1]) * a];
        },
        ut = 0,
        dt = (e) => {
          let t = F((M - j) * 5.5, -0.34, 0.34);
          ((ut += (t - ut) * (1 - Math.exp(-e * 6))),
            (j = F(j + ut * e, 0, 1)),
            Math.abs(M - j) < 5e-4 && Math.abs(ut) < 0.01 && ((j = M), (ut = 0)));
          let n = k.stops[0] || 0,
            r = 1 - j,
            [i, a] = lt(ct(n), r);
          ((z = i), (B = a), (Oe = 0));
          let o = L((r - 0.1) / 0.3);
          ((ke = F((Math.atan((n - i) / Math.max(1, B + k.p)) * 180) / Math.PI, -28, 28) * o),
            (Fe = L((r - 0.5) / 0.5)));
        },
        ft = 0,
        pt = 0,
        mt = -1,
        ht = (t) => {
          if (((ft = 0), !h || J)) return;
          let n = pt ? Math.min(0.05, (t - pt) / 1e3) : 1 / 60;
          pt = t;
          let i = !1;
          if (A === `intro`) {
            let e = W.ajar ? 7 : 0;
            ((Ae += ((e - H) * 140 - Ae * 16) * n),
              (H += Ae * n),
              (i = Math.abs(e - H) > 0.02 || Math.abs(Ae) > 0.05),
              i || (H = e));
          } else if (A === `entering`) {
            let e = (t - U) / 1e3,
              n = it();
            H = je + (86 - je) * (1 - (1 - F(e / n.doors, 0, 1)) ** 2.2);
            let r = F(e / n.walk, 0, 1),
              [a, o] = Be(r),
              s = k.stops[G] || 0,
              [c, l] = lt(ct(s), a);
            B = l;
            let u = e * Math.PI * 1.85;
            z = c + (Me === `full` ? Math.sin(u / 2) * k.H * 0.0022 * o : 0);
            let d = L((a - 0.1) / 0.3);
            ((ke = F((Math.atan((s - c) / Math.max(1, B + k.p)) * 180) / Math.PI, -28, 28) * d),
              (Oe = Me === `full` ? -Math.abs(Math.sin(u)) * k.H * 0.006 * o : 0),
              (Ne = e),
              (Fe = L((a - 0.5) / 0.5)),
              (i = !0),
              r >= 1 && _t(G));
          } else if (A === `out`)
            ((Ie += n),
              !Le && Ie > 0.45 && (M = q < 0 ? +(M > 0.2) : M < 0.75 ? 0 : 1),
              dt(n),
              (H += (86 - H) * (1 - Math.exp(-n * 5))),
              W.phase === `leaving` && H > 80 && T({ phase: `inside` }),
              (i = !0),
              j === 0 && M === 0
                ? _t(0)
                : j > 0.96 &&
                  M >= 1 &&
                  ((A = `closing`), (N = t), (je = H), T({ phase: `leaving`, ajar: !1 })));
          else if (A === `closing`) {
            dt(n);
            let e = r.matches ? 1 : F((t - N) / 1e3 / (Me === `simple` ? 1.1 : 1.3), 0, 1),
              a = e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
            ((H = je * (1 - a)),
              (i = !0),
              e >= 1 &&
                ((A = `intro`),
                (H = Ae = 0),
                (z = 0),
                (B = k.dist0),
                (Ne = 0),
                (Fe = 0),
                (G = 0),
                (j = M = ut = 0),
                de && ((de = !1), Ht()),
                ee(),
                (i = !1)));
          } else if (A === `door` && we) {
            let n = we,
              r = F((t - n.t0) / 1e3 / 1.25, 0, 1),
              a = r < 0.5 ? 4 * r * r * r : 1 - (-2 * r + 2) ** 3 / 2;
            ((z = n.x0 + (n.x1 - n.x0) * a), (Oe = n.y1 * a), (B = n.d0 + (n.d1 - n.d0) * a));
            let o = ve.current;
            if (
              (o && _(o, `opacity`, L((r - 0.45) / 0.55).toFixed(3)),
              (i = !n.gone),
              r >= 1 && !n.gone)
            ) {
              n.gone = !0;
              let t = e.querySelector(`[data-gw-doorgo="${n.i}"]`),
                r = fe[n.i] && fe[n.i].link;
              (t ? t.click() : r && d.location.assign(r),
                (Te = d.setTimeout(() => {
                  h &&
                    ((A = `free`),
                    (we = null),
                    (Oe = 0),
                    (B = k.dWork),
                    o && ((o.style.background = b), _(o, `opacity`, `0`)),
                    gt());
                }, 2500)));
            }
          } else {
            if (((Ie += n), !Le && Ie > 0.45)) {
              let e = k.stops[Ze(V + q * Xe() * 0.35)];
              ((V += (e - V) * (1 - Math.exp(-n * 4))), Math.abs(e - V) < 0.5 && (V = e));
            }
            if (
              ((z += (V - z) * (1 - Math.exp(-n * 5.5))),
              Math.abs(V - z) < 0.3 && !Le && V === k.stops[Ze(V)] ? (z = V) : (i = !0),
              k.end)
            ) {
              let e = +(Math.abs(z - k.stops[k.stops.length - 1]) < Xe() * 0.35);
              ((I += (e - I) * (1 - Math.exp(-n * (e ? 1.9 : 3.2)))),
                Math.abs(e - I) < 0.001 ? (I = e) : (i = !0),
                (B = k.dWork + (De() - k.dWork) * L(I)));
            }
            let e = Ze(z);
            e !== mt && ((mt = e), xe(e));
          }
          (rt(), at() && (i = !0), i ? (ft = requestAnimationFrame(ht)) : (pt = 0));
        },
        gt = () => {
          !ft && h && !J && Je && (ft = requestAnimationFrame(ht));
        },
        _t = (e) => {
          ((A = `free`),
            (__gwEnterDoneAt = performance.now()),
            (z = V = k.stops[e] || 0),
            (B = k.dWork),
            (ke = 0),
            (Oe = 0),
            (H = 86),
            (Ne = 99),
            (Fe = 1),
            (Ie = 0),
            k.end && e === k.stops.length - 1 && ((I = 1), (B = De()), (Ee = !0)));
          Y[e] && tt(Y[e], !0, !0);
        },
        vt = () => {
          A === `intro` &&
            ((Me = W.mode),
            Me === `fade` || r.matches
              ? _t(G)
              : ((A = `entering`), (U = performance.now()), (je = H)),
            gt());
        };
      ($e(),
        (G = he ? 0 : C(k.stops.length)),
        a && W.phase !== `inside`
          ? ((A = `intro`), (B = k.dist0), (Ne = 0), (Fe = 0), W.phase === `entering` && vt())
          : _t(G),
        he && Y[0] && tt(Y[0], !0, !0),
        rt(),
        at() && gt(),
        Je && (He = gt));
      let yt = performance.now(),
        bt = 0,
        xt = () => {
          if (!h || W.ready || W.phase !== `intro`) return;
          let e = Y[G] && Y[G].img,
            t = performance.now() - yt;
          ((!e || (e.complete && e.naturalWidth > 0)) && t > 800) || t > 3e3
            ? T({ progress: 1, ready: !0 })
            : (bt = d.setTimeout(xt, 120));
        };
      a && xt();
      let St = () => {
        ((W.phase === `entering` || (W.phase === `inside` && A === `intro`)) && vt(), gt());
      };
      Pe.add(St);
      let Ct = () => [k.stops[0] || 0, k.stops[k.stops.length - 1] || 0],
        wt = (e) => {
          let [t, n] = Ct();
          ((V = F(V + e, t, n)), e && (q = e > 0 ? 1 : -1), (Ie = 0), gt());
        },
        Tt = (e) => {
          ((M = F(M - e / Math.max(1, Xe() * 1.5), 0, 1)),
            e && (q = e > 0 ? 1 : -1),
            (Ie = 0),
            gt());
        },
        Et = () =>
          a &&
          A === `free` &&
          W.on &&
          V <= Ct()[0] + 0.5 &&
          e.getBoundingClientRect().top > -2 &&
          !d.__lqZoom,
        Dt = () => {
          (document.documentElement.classList.contains(`lq-inside`) &&
            document.documentElement.classList.remove(`lq-inside`),
            qe.size || (Qe(), (de = qe.size > 0)),
            (A = `out`),
            (j = M = ut = 0),
            (z = V = k.stops[0] || 0));
        },
        Ot = () => {
          ((A = `out`), (M = j), (ut = 0));
        },
        kt = (e) =>
          A === `closing`
            ? (e > 0 && (Ot(), Tt(e)), !0)
            : A === `out`
              ? (Tt(e), !0)
              : e < 0 && Et()
                ? (Dt(), Tt(e), !0)
                : !1,
        $ = (e) => {
          if (!o || (A !== `free` && A !== `out` && A !== `closing`)) return;
          let t =
            (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) *
            (e.deltaMode === 1 ? 16 : 1);
          if (kt(t * k.S * 0.9)) return e.preventDefault();
          let [n, r] = Ct();
          (t > 0 && V >= r - 0.5) ||
            (t < 0 && V <= n + 0.5) ||
            (e.preventDefault(), wt(t * k.S * 0.9));
        },
        At = (t) => {
          (A === `free` || A === `out`) &&
            ((Le = !0),
            (Ue = 0),
            (We = t.clientX),
            (Ge = t.clientY),
            (Ke = t.pointerType),
            (e.style.cursor = `grabbing`));
        },
        jt = (e) => {
          if (!Le) return;
          let t = e.clientX - We,
            n = e.clientY - Ge;
          ((We = e.clientX), (Ge = e.clientY), (Ue += Math.abs(t) + Math.abs(n)));
          let r = Ke === `mouse` || Math.abs(t) > Math.abs(n) ? -t : -n;
          kt(r * k.S * 1.4) || wt(r * k.S * 1.4);
        },
        Mt = () => {
          Le && ((Le = !1), (Ie = 0), (e.style.cursor = `grab`), gt());
        },
        Pt = (e) => {
          if (A !== `free` || !k.end || !pe[e] || d.__lqZoom) return;
          let t = k.stops.length - 1;
          if (Ze(z) !== t || Math.abs(z - k.stops[t]) > Xe() * 0.25) return wt(k.stops[t] - V);
          let n = k.end,
            r = Math.max(-k.p * 0.95, k.p * ((n.dw * k.S) / (1.1 * k.W) - 1));
          ((we = {
            i: e,
            t0: performance.now(),
            x0: z,
            d0: B,
            x1: pe[e].x,
            y1: (k.F - n.dh / 2) * k.S,
            d1: r,
            gone: !1,
          }),
            S(t));
          let i = ve.current;
          (i && ((i.style.background = b), _(i, `opacity`, `0`)), (A = `door`), gt());
        },
        Ft = (e) => {
          let t = e.target instanceof Element ? e.target.closest(`[data-gw-door]`) : null;
          if (t) {
            if ((e.preventDefault(), Ue > 6)) return;
            Pt(parseInt(t.getAttribute(`data-gw-door`) || `0`, 10));
            return;
          }
          if (A !== `free` || Ue > 6) return;
          let n = e.target instanceof Element ? e.target.closest(`[data-gw-work]`) : null;
          if (!n) return;
          // Glide to the chosen work, or open full-screen video player when it has a video.
          let r = parseInt(n.getAttribute(`data-gw-work`) || `-1`, 10);
          if (r >= 0 && R[r]?.video) {
            openVideoModal(R[r].video, R[r].title, R[r].line);
            return;
          }
          r < 0 || wt(k.stops[r] - V);
        },
        It = (e) => {
          if (e.key === `ArrowRight` || e.key === `ArrowLeft`) {
            let t = e.key === `ArrowLeft`;
            if (A === `out` || A === `closing` || (t && Ze(V) === 0 && Et())) {
              if ((e.preventDefault(), A === `closing`)) {
                if (!t) Ot();
                else return;
              } else A === `free` && Dt();
              return ((M = +!!t), (q = t ? -1 : 1), (Ie = 0), gt());
            }
          }
          if (A !== `free`) return;
          let t = Ze(V);
          if (e.key === `ArrowRight` || e.key === `ArrowLeft`) {
            e.preventDefault();
            let n = F(t + (e.key === `ArrowRight` ? 1 : -1), 0, k.stops.length - 1);
            wt(k.stops[n] - V);
          }
        },
        Lt = (e) => {
          e !== Se &&
            ((Se = e), pe.forEach((t, n) => t.sign.classList.toggle(`hot`, n === e)), gt());
        },
        Rt = (e) => {
          if (e.pointerType !== `mouse` || !pe.length) return;
          let t = e.target instanceof Element ? e.target.closest(`[data-gw-door]`) : null;
          Lt(t ? parseInt(t.getAttribute(`data-gw-door`) || `-1`, 10) : -1);
        },
        zt = () => Lt(-1),
        Bt = null,
        Vt = ``;
      he ||
        (e.addEventListener(`pointerover`, Rt),
        e.addEventListener(`pointerleave`, zt),
        e.addEventListener(`wheel`, $, { passive: !1 }),
        e.addEventListener(`pointerdown`, At),
        d.addEventListener(`pointermove`, jt),
        d.addEventListener(`pointerup`, Mt),
        d.addEventListener(`pointercancel`, Mt),
        e.addEventListener(`click`, Ft),
        e.addEventListener(`keydown`, It));
      let Ht = () => {
        if (!h) return;
        let e = Ze(z);
        ($e(),
          A === `free`
            ? ((z = V = k.stops[e] || 0),
              (B = k.end ? k.dWork + (De() - k.dWork) * L(I) : k.dWork),
              Y[e] && tt(Y[e], !0, !0))
            : A === `intro` && (B = k.dist0),
          rt(),
          at() && gt(),
          Je && (He = gt));
      };
      typeof ResizeObserver < `u` &&
        ((Bt = new ResizeObserver(() => {
          let t = e.offsetWidth + `x` + e.offsetHeight;
          if (t === Vt) return;
          let n = !Vt;
          ((Vt = t), n || Ht());
        })),
        Bt.observe(e));
      let Ut = () => (Ye ? Ye.querySelectorAll(`[data-lq-door]`).length : 0),
        Wt = Ut(),
        Gt = d.setInterval(() => {
          let e = Ut();
          e !== Wt && ((Wt = e), Ht());
        }, 250);
      return (
        d.setTimeout(() => d.clearInterval(Gt), 4e3),
        () => {
          ((h = !1),
            ft && cancelAnimationFrame(ft),
            d.clearTimeout(bt),
            d.clearInterval(Gt),
            He === gt && (He = null),
            Pe.delete(St),
            Bt && Bt.disconnect(),
            Ce.forEach((e) => d.clearTimeout(e)),
            d.clearTimeout(Te),
            e.removeEventListener(`pointerover`, Rt),
            e.removeEventListener(`pointerleave`, zt),
            e.removeEventListener(`wheel`, $),
            e.removeEventListener(`pointerdown`, At),
            d.removeEventListener(`pointermove`, jt),
            d.removeEventListener(`pointerup`, Mt),
            d.removeEventListener(`pointercancel`, Mt),
            e.removeEventListener(`click`, Ft),
            document.getElementById("msf-hall-sound-btn")?.remove(),
            __disposeHallVideoCache(__gwVidCache),
            (__activeHallVid = null),
            e.removeEventListener(`keydown`, It),
            qe.forEach((e, t) => {
              ((t.style.transform = ``), (t.style.visibility = ``));
            }),
            (n.textContent = ``),
            he || T({ swing: !1 }));
        }
      );
    }, [Ee, he, t, o]));
  let z =
      fe.length > 0 && be >= R.length
        ? { title: fe.map((e) => e.label).join(`, `) }
        : R[be] || R[0] || {},
    B = pe && !R.length && f.current() === f.canvas,
    ke = t && !he && I.on && I.phase !== `inside`;
  return /*#__PURE__*/ c(`div`, {
    ref: ge,
    tabIndex: 0,
    role: `region`,
    "aria-roledescription": `carousel`,
    "aria-label": `Selected work. Use the arrow keys to walk along the wall.`,
    style: {
      ...de,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      overflow: `hidden`,
      background: b,
      touchAction: `none`,
      userSelect: `none`,
      cursor: `grab`,
      outline: `none`,
      perspectiveOrigin: `50% 50%`,
      WebkitTapHighlightColor: `transparent`,
    },
    children: [
      /*#__PURE__*/ s(`div`, {
        ref: _e,
        style: {
          position: `absolute`,
          left: `50%`,
          top: `50%`,
          width: 0,
          height: 0,
          transformStyle: `preserve-3d`,
        },
      }),
      /*#__PURE__*/ s(`div`, {
        ref: ve,
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          inset: 0,
          pointerEvents: `none`,
          background: b,
          opacity: 0,
          willChange: `opacity`,
        },
      }),
      /*#__PURE__*/ s(`div`, {
        ref: ye,
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          inset: 0,
          pointerEvents: `none`,
          background: `radial-gradient(34% 58% at 50% 44%, color-mix(in srgb, #526B3E 14%, transparent), color-mix(in srgb, #263322 5%, transparent) 55%, transparent)`,
          opacity: 0,
          willChange: `opacity`,
        },
      }),
      /*#__PURE__*/ c(`div`, {
        "aria-live": `polite`,
        style: {
          position: `absolute`,
          left: 0,
          top: 0,
          width: 1,
          height: 1,
          overflow: `hidden`,
          clipPath: `inset(50%)`,
          whiteSpace: `nowrap`,
          opacity: R.length && !ke ? 1 : 0,
        },
        children: [
          /*#__PURE__*/ s(`span`, { children: z.title || `` }),
          ` `,
          /*#__PURE__*/ s(`span`, { children: z.services || `` }),
        ],
      }),
      !he &&
        /*#__PURE__*/ c(`div`, {
          "aria-hidden": `true`,
          style: {
            position: `absolute`,
            left: 0,
            top: 0,
            width: 1,
            height: 1,
            overflow: `hidden`,
            opacity: 0,
            pointerEvents: `none`,
          },
          children: [
            fe.map((e, t) =>
              e.link
                ? /*#__PURE__*/ s(
                    h,
                    {
                      href: e.link,
                      children: /*#__PURE__*/ s(`a`, { "data-gw-doorgo": t, tabIndex: -1 }),
                    },
                    `door` + t
                  )
                : null
            ),
          ],
        }),
      B &&
        /*#__PURE__*/ s(`div`, {
          style: {
            position: `absolute`,
            left: `50%`,
            top: `50%`,
            transform: `translate(-50%, -50%)`,
            width: `80%`,
            maxWidth: 420,
            textAlign: `center`,
            color: g,
            opacity: 0.7,
            font: `14px/1.4 sans-serif`,
          },
          children: `Works From is set to CMS. Put a CMS list of Hall Work items in the same section as the wall.`,
        }),
    ],
  });
}
function le() {
  if (typeof document > `u` || document.getElementById(`hall-entrance-kf`)) return;
  let e = document.createElement(`style`);
  ((e.id = `hall-entrance-kf`),
    (e.textContent = `@keyframes hall-in{from{opacity:0}}@keyframes hall-out{to{opacity:0}}`),
    document.head.appendChild(e));
}
function P(e) {
  return function (t) {
    let n = D(),
      r = t.style || {},
      i = n.on && n.phase === `intro`;
    return /*#__PURE__*/ s(e, {
      ...t,
      onClick: i ? O : void 0,
      onMouseMove: i
        ? (e) => {
            let t = Ue(e);
            t !== !!W.ajar && T({ ajar: t });
          }
        : void 0,
      onMouseLeave: i ? () => T({ ajar: !1 }) : void 0,
      onPointerDown: i
        ? (e) => {
            e.pointerType !== `mouse` &&
              (T({ warm: !0 }),
              d.setTimeout(() => {
                W.phase === `intro` && T({ warm: !1 });
              }, 1200));
          }
        : void 0,
      style: {
        ...r,
        WebkitTapHighlightColor: `transparent`,
        cursor: i ? `pointer` : r.cursor,
        pointerEvents: i ? r.pointerEvents : `none`,
        visibility: n.on && n.phase !== `inside` ? `visible` : `hidden`,
      },
    });
  };
}
function ue({ Component: e, props: t, delay: n }) {
  let r = D(),
    [a, o] = l(!1);
  if (
    (i(() => {
      let e = requestAnimationFrame(() => o(!0));
      return () => cancelAnimationFrame(e);
    }, []),
    !r.on)
  )
    return /*#__PURE__*/ s(e, { ...t });
  let c = t.style || {},
    u = Ne(),
    d = a && r.phase !== `inside`,
    f = u
      ? `opacity 0.3s ease`
      : `transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + n}s, opacity 0.7s ease ${0.2 + n}s`;
  return /*#__PURE__*/ s(e, {
    ...t,
    style: {
      ...c,
      transform: d || u ? c.transform : `translateY(calc(100% + 12px))`,
      opacity: d ? c.opacity : 0,
      transition: r.phase === `inside` || r.phase === `leaving` || r.back ? `none` : f,
    },
  });
}
function de({ Component: e, props: t, side: n }) {
  let r = D(),
    a = u(null);
  i(
    () => (
      We++,
      () => {
        (We--, a.current && K.delete(a.current));
      }
    ),
    []
  );
  let l = (e) => {
      a.current !== e &&
        (a.current && K.delete(a.current), (a.current = e), e && K.set(e, n), He && He());
    },
    d = t.style || {};
  if (!r.on) return /*#__PURE__*/ s(e, { ...t, style: { ...d, visibility: `hidden` } });
  let f = r.phase !== `intro`,
    p = r.mode === `fade` || Ne();
  if (r.swing && !(f && p))
    return /*#__PURE__*/ c(o, {
      children: [
        /*#__PURE__*/ s(e, {
          ...t,
          style: {
            ...d,
            transformOrigin: `0 0`,
            visibility: r.phase === `inside` ? `hidden` : `visible`,
            transition: `none`,
            willChange: `transform`,
          },
        }),
        /*#__PURE__*/ s(`span`, {
          "data-lq-door": n,
          "aria-hidden": `true`,
          style: { display: `none` },
          ref: (e) => {
            let t = e ? e.previousElementSibling : null;
            t && l(t);
          },
        }),
      ],
    });
  let m = f ? `${n * 101}%` : r.ajar ? `${n * 10}px` : `0px`,
    h =
      r.phase === `inside`
        ? `none`
        : f
          ? p
            ? `opacity 0.35s ease`
            : r.mode === `simple`
              ? `transform 1s cubic-bezier(0.7, 0, 0.2, 1)`
              : `transform 1.3s cubic-bezier(0.7, 0, 0.2, 1)`
          : `transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)`;
  return /*#__PURE__*/ s(e, {
    ...t,
    style: {
      ...d,
      transform: f && p ? d.transform : `translateX(${m})`,
      opacity: f && p ? 0 : d.opacity,
      visibility: r.phase === `inside` ? `hidden` : `visible`,
      transition: h,
      willChange: `transform`,
    },
  });
}
function fe(e) {
  return function (t) {
    return /*#__PURE__*/ s(de, { Component: e, props: t, side: -1 });
  };
}
function pe(e) {
  return function (t) {
    return /*#__PURE__*/ s(de, { Component: e, props: t, side: 1 });
  };
}
function me(e) {
  let t = e.toFixed(3);
  Ge.forEach((e) => {
    e.style.opacity !== t && (e.style.opacity = t);
  });
}
function he() {
  if (typeof document > `u` || document.getElementById(`lq-door-light-kf`)) return;
  let e = document.createElement(`style`);
  ((e.id = `lq-door-light-kf`),
    (e.textContent = `@keyframes lq-dl-breathe{0%{opacity:1}50%{opacity:.8}100%{opacity:1}}@keyframes lq-dl-core{0%{opacity:.92}35%{opacity:1}60%{opacity:.84}100%{opacity:.92}}@keyframes lq-dl-flare{0%{opacity:1;transform:scaleX(1)}22%{opacity:1;transform:scaleX(1.7)}100%{opacity:0;transform:scaleX(2.6)}}`),
    document.head.appendChild(e));
}
function ge(e) {
  let { color: t = `#8BA76A`, strength: n = 1, style: r } = e,
    a = D(),
    o = _(),
    l = u(null);
  (i(() => he(), []),
    i(() => {
      let e = l.current;
      if (e)
        return (
          Ge.add(e),
          () => {
            Ge.delete(e);
          }
        );
    }, []));
  let d = Ne(),
    f = F(n, 0, 2),
    p = (e) => `color-mix(in srgb, ${t} ${Math.round(F(e * f, 0, 1) * 100)}%, transparent)`,
    m = o || (a.on && a.phase !== `inside`),
    h = !o && a.on && a.phase === `entering`,
    g = !o && a.on && a.phase === `leaving`,
    v = !o && a.on && a.phase === `intro` && !!a.ajar,
    y = !o && !d,
    b = y && a.mode === `full`,
    x = `linear-gradient(to bottom, transparent 2%, #000 34%, #000 66%, transparent 98%)`,
    S = (e, t, n) => ({
      position: `absolute`,
      left: `50%`,
      top: 0,
      bottom: 0,
      width: e,
      transform: `translateX(-50%)`,
      background: t,
      WebkitMaskImage: x,
      maskImage: x,
      pointerEvents: `none`,
      ...n,
    }),
    C = y && !h ? `lq-dl-breathe 5.2s ease-in-out infinite` : void 0;
  return /*#__PURE__*/ s(`div`, {
    "aria-hidden": `true`,
    style: {
      ...r,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      overflow: `hidden`,
      pointerEvents: `none`,
      visibility: m ? `visible` : `hidden`,
    },
    children: /*#__PURE__*/ s(`div`, {
      ref: l,
      style: { position: `absolute`, inset: 0 },
      children: /*#__PURE__*/ c(`div`, {
        style: {
          position: `absolute`,
          inset: 0,
          transformOrigin: `50% 50%`,
          animation: h && b ? `lq-dl-flare 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards` : void 0,
          opacity: (h && !b) || g ? 0 : 1,
          transition: h ? (b ? void 0 : `opacity 0.4s ease`) : g ? `none` : `opacity 0.8s ease`,
        },
        children: [
          /*#__PURE__*/ s(`div`, {
            style: {
              position: `absolute`,
              left: `50%`,
              top: 0,
              width: `100%`,
              height: `58%`,
              transform: `translateX(-50%)`,
              background: `radial-gradient(64% 100% at 50% 0%, ${p(0.36)}, ${p(0.14)} 50%, transparent 82%)`,
              opacity: v ? 1 : 0.88,
              transition: `opacity 0.6s ease`,
              animation: C,
            },
          }),
          /*#__PURE__*/ s(`div`, {
            style: {
              position: `absolute`,
              left: `50%`,
              top: `-10%`,
              width: `72%`,
              height: `120%`,
              transform: `translateX(-50%)`,
              background: `radial-gradient(closest-side, ${p(0.1)}, ${p(0.04)} 45%, transparent)`,
              opacity: v ? 1 : 0.8,
              transition: `opacity 0.6s ease`,
              animation: C,
            },
          }),
          /*#__PURE__*/ s(`div`, {
            style: S(
              `min(220px, 15%)`,
              `linear-gradient(90deg, transparent, ${p(0.16)}, transparent)`,
              { opacity: v ? 1 : 0.75, transition: `opacity 0.6s ease`, animation: C }
            ),
          }),
          /*#__PURE__*/ s(`div`, {
            style: S(
              v ? `min(34px, 5%)` : `min(16px, 3%)`,
              `linear-gradient(90deg, transparent, ${p(0.42)}, transparent)`,
              { transition: `width 0.6s cubic-bezier(0.22, 1, 0.36, 1)`, animation: C }
            ),
          }),
          /*#__PURE__*/ s(`div`, {
            style: S(`1.5px`, `linear-gradient(to bottom, transparent, color-mix(in srgb, #F5F5F3 94%, #A8EA18) 26%, #FFFFFF 50%, color-mix(in srgb, #F5F5F3 90%, #A8EA18) 74%, transparent)`, { opacity: v ? 0.35 : 1, transition: `opacity 0.6s ease` }),
          }),
          /*#__PURE__*/ s(`div`, {
            style: {
              position: `absolute`,
              left: `50%`,
              top: `50%`,
              width: `min(300px, 22%)`,
              height: `1px`,
              transform: `translate(-50%, -50%)`,
              background: `linear-gradient(90deg, transparent, ${p(0.09)}, transparent)`,
              pointerEvents: `none`,
            },
          }),
        ],
      }),
    }),
  });
}
function _e(e) {
  let {
      color: t = `#8BA76A`,
      shadow: n = `#070907`,
      strength: r = 1,
      walker: a = !0,
      every: o = 11,
      style: l,
    } = e,
    f = D(),
    p = _(),
    m = u(null),
    h = u([]),
    g = u(null),
    v = F(r, 0, 2),
    y = (e) => `color-mix(in srgb, ${t} ${Math.round(F(e * v, 0, 1) * 100)}%, transparent)`,
    b = !p && f.on && f.phase === `intro` && !!f.ajar,
    x = !p && f.on && f.phase === `intro` && a;
  i(() => {
    let e = m.current;
    if (!x || !e || Ne()) return;
    let t = h.current,
      n = g.current,
      r = 6.5,
      i = 48,
      a = Math.max(r + 4, o),
      s = 0.3,
      c = !0,
      l = 0,
      u = 0,
      f = 1,
      p = 0,
      _ = () => {
        (t.forEach((e) => {
          e && (e.style.opacity = `0`);
        }),
          n && (n.style.opacity = `0`),
          me(1));
      },
      v = (o) => {
        let c = (o - p) / 1e3;
        if (c > r) {
          ((l = 0), _(), (f = -f), (u = d.setTimeout(y, (a - r) * 1e3)));
          return;
        }
        let m = e.clientWidth,
          h = (s + (1.08 - s) * (c / r)) * m,
          g = Math.min(1, c / 0.5),
          b = h / i;
        t.forEach((e, t) => {
          if (!e) return;
          let n = (b - t) / 2,
            r = Math.floor(n),
            a = n - r,
            o = (2 * r + t) * i,
            s = 0;
          if (a >= 0.5) {
            let e = (a - 0.5) * 2;
            ((o += 2 * i * (e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2)),
              (s = Math.sin(Math.PI * e)));
          }
          let c = f > 0 ? o : m - o;
          ((e.style.transform = `translateX(${c.toFixed(1)}px)`),
            (e.style.opacity = (g * (1 - 0.45 * s)).toFixed(3)));
        });
        let x = f > 0 ? h : m - h;
        n && ((n.style.transform = `translateX(${x.toFixed(1)}px)`), (n.style.opacity = `1`));
        let S = Math.abs(x - m / 2) / (m * 0.12);
        (me(1 - 0.5 * (S >= 1 ? 0 : (1 - S * S) * (1 - S * S))), (l = requestAnimationFrame(v)));
      },
      y = () => {
        let t = e.clientWidth;
        ((i = Math.max(48, t * 0.06)),
          (s = c ? 0.3 : -0.08),
          (c = !1),
          (r = ((1.08 - s) * t * 0.62) / i),
          (a = Math.max(r + 4, o)),
          (p = performance.now()),
          (l = requestAnimationFrame(v)));
      };
    return (
      (u = d.setTimeout(y, 400)),
      () => {
        (d.clearTimeout(u), l && cancelAnimationFrame(l), _());
      }
    );
  }, [x, o]);
  let S = `color-mix(in srgb, ${n} 88%, transparent)`;
  return /*#__PURE__*/ c(`div`, {
    ref: m,
    "aria-hidden": `true`,
    style: {
      ...l,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      overflow: `hidden`,
      pointerEvents: `none`,
    },
    children: [
      /*#__PURE__*/ s(`div`, {
        style: {
          position: `absolute`,
          top: 0,
          left: `6%`,
          right: `6%`,
          height: `84%`,
          background: `radial-gradient(55% 100% at 50% 0%, ${y(0.14)}, transparent 72%)`,
          opacity: b ? 1 : 0.75,
          transition: `opacity 0.6s ease`,
        },
      }),
      /*#__PURE__*/ s(`div`, {
        style: {
          position: `absolute`,
          top: 0,
          left: `15%`,
          right: `15%`,
          height: 14,
          background: `linear-gradient(to bottom, ${y(0.16)}, transparent)`,
          WebkitMaskImage: `linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent)`,
          maskImage: `linear-gradient(90deg, transparent, #000 30%, #000 70%, transparent)`,
        },
      }),
      /*#__PURE__*/ s(`div`, {
        style: {
          position: `absolute`,
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent 6%, ${y(0.34)} 26%, ${y(0.86)} 50%, ${y(0.34)} 74%, transparent 94%)`,
          opacity: b ? 1 : 0.9,
          transition: `opacity 0.6s ease`,
        },
      }),
      /*#__PURE__*/ s(`div`, {
        ref: g,
        style: {
          position: `absolute`,
          top: 0,
          left: -90,
          width: 180,
          height: `70%`,
          background: `radial-gradient(50% 100% at 50% 0%, color-mix(in srgb, ${n} 45%, transparent), transparent)`,
          opacity: 0,
          transition: `opacity 0.6s ease`,
        },
      }),
      [0, 1].map((e) =>
        /*#__PURE__*/ s(
          `div`,
          {
            ref: (t) => {
              h.current[e] = t;
            },
            style: {
              position: `absolute`,
              top: -1,
              left: -15,
              width: 30,
              height: 4,
              borderRadius: 2,
              background: n,
              opacity: 0,
            },
            children: /*#__PURE__*/ s(`div`, {
              style: {
                position: `absolute`,
                top: 4,
                left: -8,
                width: 46,
                height: 120,
                background: `linear-gradient(${S}, transparent)`,
                clipPath: `polygon(18% 0, 82% 0, 100% 100%, 0 100%)`,
              },
            }),
          },
          e
        )
      ),
    ],
  });
}
function ve(e) {
  return function (t) {
    let n = D(),
      r = t.style || {};
    if (!n.on) return /*#__PURE__*/ s(e, { ...t, style: { ...r, visibility: `hidden` } });
    let i = n.phase !== `intro` && n.phase !== `leaving`,
      a = n.mode === `fade` || Ne();
    return /*#__PURE__*/ s(e, {
      ...t,
      style: {
        ...r,
        opacity: i ? 0 : r.opacity,
        visibility: n.phase === `inside` ? `hidden` : `inherit`,
        transition:
          n.phase === `entering`
            ? a || n.swing
              ? `opacity 0.35s ease`
              : `opacity 0.6s ease 0.15s`
            : n.phase === `leaving`
              ? `opacity 0.9s ease 0.2s`
              : `none`,
        willChange: `transform`,
      },
    });
  };
}
function ye(e) {
  return function (t) {
    return /*#__PURE__*/ s(ue, { Component: e, props: t, delay: 0 });
  };
}
function be(e) {
  return function (t) {
    let n = D();
    i(le, []);
    let r = t.style || {},
      a = n.on && n.phase === `intro`,
      o = n.on && n.phase === `entering`;
    return /*#__PURE__*/ s(e, {
      ...t,
      role: a ? `button` : void 0,
      tabIndex: a ? 0 : -1,
      "aria-hidden": !a || void 0,
      onClick: a ? O : void 0,
      onFocus: a ? () => T({ ajar: !0 }) : void 0,
      onBlur: a ? () => T({ ajar: !1 }) : void 0,
      onMouseEnter: a ? () => T({ ajar: !0 }) : void 0,
      onKeyDown: a
        ? (e) => {
            (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), O());
          }
        : void 0,
      style: {
        ...r,
        WebkitTapHighlightColor: `transparent`,
        cursor: a ? `pointer` : r.cursor,
        pointerEvents: a ? r.pointerEvents : `none`,
        visibility: a || o ? `visible` : `hidden`,
        animation: o
          ? `hall-out 0.25s ease forwards`
          : a && n.back
            ? `hall-in 0.6s ease 0.15s both`
            : void 0,
      },
    });
  };
}
function xe(e) {
  return function (t) {
    let n = D(),
      r = t.style || {};
    if (!n.on) return /*#__PURE__*/ s(e, { ...t });
    let i = t.variant === Ke || t.variant === q,
      a = n.phase === `intro` && n.ajar ? (i ? q : `Open`) : t.variant;
    return /*#__PURE__*/ s(e, {
      ...t,
      variant: a,
      style: { ...r, opacity: n.ready ? r.opacity : 0, transition: `opacity 0.4s ease` },
    });
  };
}
var Se,
  Ce,
  we,
  Te,
  F,
  I,
  L,
  R,
  Ee,
  De,
  z,
  Oe,
  B,
  ke,
  V,
  H,
  Ae,
  je,
  U,
  Me,
  W,
  G,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  K,
  He,
  Ue,
  We,
  Ge,
  Ke,
  q;
function J() {
  return (J = e(() => {
    (t(),
      a(),
      m(),
      r(),
      (Se = [
        {
          image: {
            src: `https://framerusercontent.com/images/5lIwLyx1HCzH5AuwYYSi5NxnJf8.jpg`,
            alt: `Amber perfume bottles in low light`,
          },
          title: `Maison Arden`,
          line: `a new identity for a Paris perfumer`,
        },
        {
          image: {
            src: `https://framerusercontent.com/images/JmSNinPz7ChSrxLTPltQkSxs.jpg`,
            alt: `Black box with a white monogram`,
          },
          title: `Quay Rooms`,
          line: `monogram and room keys for a harbour hotel`,
        },
        {
          image: {
            src: `https://framerusercontent.com/images/8KXrnuVixqiREqw7JB0sg7nsa8.jpg`,
            alt: `Dark metallic can`,
          },
          title: `Corvo Tonic`,
          line: `a name and a can for a Porto tonic`,
        },
        {
          image: {
            src: `https://framerusercontent.com/images/1jP8L8whHi8cQVdJGJMLWIC1QFk.jpg`,
            alt: `Amber bottle on black`,
          },
          title: `Saint Bruno`,
          line: `labels for a natural wine bar`,
        },
        {
          image: {
            src: `https://framerusercontent.com/images/HOTEet2DNIEfwZcUNJR6YblvYwY.jpg`,
            alt: `Black box with an orange mark`,
          },
          title: `Ostra`,
          line: `packaging for a skincare line`,
        },
      ]),
      (Ce = {
        VW: 1440,
        VH: 900,
        P: 900,
        eye: 0.46,
        hw: 760,
        ch: 620,
        fh: 486,
        L: 3e3,
        D: 540,
        sw: 460,
        sh: 300,
        shMax: 380,
        sy: -40,
        fw: 1320,
        fH: 742,
        fHmax: 860,
        R0: 700,
        fy: -70,
        S: 1500,
        NS: 10,
        cap: 0.66,
        GC: 10,
        GW: 2,
        LZ: 230,
        LW: 1100,
        LH: 320,
        TF: 92,
        ST: 1.6,
      }),
      (we = 2.4),
      (Te = {
        VW: 600,
        VH: 750,
        P: 620,
        eye: 0.4,
        hw: 640,
        ch: 540,
        fh: 470,
        L: 2200,
        D: 420,
        sw: 280,
        sh: 186,
        shMax: 320,
        sy: -20,
        fw: 600,
        fH: 400,
        fHmax: 880,
        R0: 120,
        fy: -10,
        S: 900,
        NS: 10,
        cap: 0.6,
        GC: 12,
        GW: 1.5,
        LZ: 110,
        LW: 620,
        LH: 220,
        TF: 56,
        ST: 1.6,
      }),
      (F = (e, t, n) => Math.max(t, Math.min(n, e))),
      (I = (e, t) => ((e % t) + t) % t),
      (L = (e) => {
        let t = F(e, 0, 1);
        return t * t * (3 - 2 * t);
      }),
      (R = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2)),
      (Ee = (e) => 1 - (1 - e) ** 3),
      (De = /* @__PURE__ */ new Map()),
      (z = /* @__PURE__ */ new Set()),
      (Oe = 0),
      (B = 1),
      (ke = !1),
      (V = (e) =>
        e
          .map((e) =>
            [
              e.image ? e.image.src : ``,
              e.video || ``,
              e.title,
              e.line,
              e.link,
              e.ratio || ``,
              e.size || ``,
            ].join(`~`)
          )
          .join(`|`)),
      (H = `lacquer-hall-entered`),
      (Ae = `lacquer-hall-at`),
      (je = { full: 1400, simple: 1e3, fade: 0 }),
      (U = { full: 1600, simple: 1150, fade: 400 }),
      (Me = w()),
      (W = { phase: Me ? `inside` : `intro`, on: !0, mode: `full`, progress: +!!Me, ready: Me }),
      (G = { phase: `intro`, on: !0, mode: `full`, progress: 0, ready: !1 }),
      (Ne = () => d !== void 0 && d.matchMedia(`(prefers-reduced-motion: reduce)`).matches),
      (Pe = /* @__PURE__ */ new Set()),
      (Fe = 1700),
      (Ie = null),
      (Le = /* @__PURE__ */ new Map()),
      (Re = (e) => (/small/i.test(String(e || ``)) ? Math.SQRT1_2 : 1)),
      (ze = {
        full: { doors: 1.35, lights: 0.9, lightStep: 0.12, walk: 5.2 },
        simple: { doors: 1.2, lights: 0.75, lightStep: 0.1, walk: 4.4 },
      }),
      (Be = (e) => {
        let t = 0.22,
          n = 0.34,
          r = 1 / (1 - t / 2 - n / 2);
        if (e <= 0) return [0, 0];
        if (e >= 1) return [1, 0];
        if (e < t) return [(r * e * e) / (2 * t), e / t];
        if (e < 0.6599999999999999) return [r * (t / 2 + e - t), 1];
        let i = 1 - e;
        return [1 - (r * i * i) / (2 * n), i / n];
      }),
      (Ve = 15),
      (K = /* @__PURE__ */ new Map()),
      (He = null),
      (Ue = (e) => {
        let t = e.currentTarget.getBoundingClientRect();
        return Math.abs(e.clientX - (t.left + t.width / 2)) < t.width * 0.2;
      }),
      (We = 0),
      (Ge = /* @__PURE__ */ new Set()),
      (Ke = `wu0_ZPv_a`),
      (q = `O4EWYSnah`),
      p(ge, {
        color: { type: g.Color, title: `Light`, defaultValue: `#FCFCFC` },
        strength: {
          type: g.Number,
          title: `Strength`,
          defaultValue: 1,
          min: 0.3,
          max: 1.6,
          step: 0.05,
        },
      }),
      p(_e, {
        color: { type: g.Color, title: `Light`, defaultValue: `#FCFCFC` },
        shadow: { type: g.Color, title: `Shadow`, defaultValue: `#080808` },
        strength: {
          type: g.Number,
          title: `Strength`,
          defaultValue: 1,
          min: 0.3,
          max: 1.6,
          step: 0.05,
        },
        walker: { type: g.Boolean, title: `Someone Walks`, defaultValue: !0 },
        every: {
          type: g.Number,
          title: `Every`,
          defaultValue: 11,
          min: 8,
          max: 40,
          step: 1,
          unit: `s`,
          hidden: (e) => !e.walker,
        },
      }),
      p(N, {
        image: { type: g.ResponsiveImage, title: `Image` },
        video: { type: g.File, title: `Video`, allowedFileTypes: [`mp4`, `webm`, `mov`] },
        title: { type: g.String, title: `Title`, defaultValue: `Client` },
        line: { type: g.String, title: `Line`, defaultValue: `what we made for them` },
        link: { type: g.Link, title: `Link` },
        ratio: {
          type: g.String,
          title: `Poster`,
          defaultValue: `Default`,
          description: `Bind it to the CMS Poster. Its numbers are the board's shape (Reel 9:16 for a vertical film); Small hangs it a size down on the Gallery Wall. Default uses the hall's Board Ratio.`,
        },
        services: {
          type: g.String,
          title: `Services`,
          defaultValue: ``,
          description: `Gallery Wall only: the caption beside the title.`,
        },
      }),
      p(ce, {
        entrance: {
          type: g.Boolean,
          title: `Click to Enter`,
          defaultValue: !0,
          description: `First visit of a session: the wall waits behind the intro's doors until a click, then you walk in. The doors swing open on their hinges.`,
        },
        source: {
          type: g.Enum,
          title: `Works From`,
          options: [`list`, `cms`],
          optionTitles: [`List`, `CMS`],
          defaultValue: `list`,
          displaySegmentedControl: !0,
        },
        works: {
          type: g.Array,
          title: `Works`,
          hidden: (e) => e.source === `cms`,
          control: {
            type: g.Object,
            controls: {
              image: { type: g.ResponsiveImage, title: `Image` },
              title: { type: g.String, title: `Title`, defaultValue: `Client` },
              line: { type: g.String, title: `Line`, defaultValue: `what we made for them` },
              services: { type: g.String, title: `Services`, defaultValue: `` },
              link: { type: g.Link, title: `Link` },
              ratio: {
                type: g.Enum,
                title: `Poster`,
                options: [
                  `Ultrawide 21:9`,
                  `Widescreen 16:9`,
                  `Large 4:3`,
                  `Small 4:3`,
                  `Square 1:1`,
                  `Portrait 4:5`,
                  `Traditional 3:4`,
                  `Reel 9:16`,
                ],
                defaultValue: `Large 4:3`,
              },
            },
          },
          defaultValue: Se.map((e) => ({ title: e.title, line: e.line })),
          maxCount: 24,
        },
        scrollToWalk: { type: g.Boolean, title: `Scroll to Walk`, defaultValue: !0 },
        titleFont: {
          type: g.Font,
          title: `Title Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `12px`, lineHeight: `1.2em`, letterSpacing: `-0.01em` },
          description: `The work's title in the caption under it.`,
        },
        textFont: {
          type: g.Font,
          title: `Text Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `12px`, lineHeight: `1.2em`, letterSpacing: `-0.01em` },
          description: `The services, from the work's middle (under the title on phones), at half strength.`,
        },
        textColor: { type: g.Color, title: `Text`, defaultValue: `#FCFCFC` },
        background: { type: g.Color, title: `Background`, defaultValue: `#080808` },
        wall: { type: g.Color, title: `Wall`, defaultValue: `#131713` },
        light: { type: g.Color, title: `Light`, defaultValue: `#FCFCFC` },
        strength: {
          type: g.Number,
          title: `Light Strength`,
          defaultValue: 1,
          min: 0.3,
          max: 2,
          step: 0.05,
        },
        float: {
          type: g.Number,
          title: `Wall Distance`,
          defaultValue: 6,
          min: 0,
          max: 8,
          step: 0.5,
          unit: `m`,
          description: `How far in front of the wall the works hang, in metres: out in the room, they slide past the wall as you walk. 0 hangs them on the wall.`,
        },
        doorways: {
          type: g.Boolean,
          title: `Doorways`,
          defaultValue: !0,
          description: `The walk ends at two doorways with a neon sign over each; a click walks you through and opens the page.`,
        },
        door1Label: {
          type: g.String,
          title: `Door 1`,
          defaultValue: `More work`,
          hidden: (e) => e.doorways === !1,
        },
        door1Link: {
          type: g.Link,
          title: `Door 1 Link`,
          defaultValue: `/work`,
          hidden: (e) => e.doorways === !1,
        },
        door2Label: {
          type: g.String,
          title: `Door 2`,
          defaultValue: `About us`,
          hidden: (e) => e.doorways === !1,
        },
        door2Link: {
          type: g.Link,
          title: `Door 2 Link`,
          defaultValue: `/about`,
          hidden: (e) => e.doorways === !1,
        },
        signFont: {
          type: g.Font,
          title: `Sign Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `64px`, lineHeight: `1em`, letterSpacing: `-0.04em` },
          hidden: (e) => e.doorways === !1,
        },
        neon: {
          type: g.Color,
          title: `Neon`,
          defaultValue: `#F5F5F3`,
          hidden: (e) => e.doorways === !1,
        },
        accent: {
          type: g.Color,
          title: `Neon Line`,
          defaultValue: `#A8EA18`,
          hidden: (e) => e.doorways === !1,
        },
      }),
      p(M, {
        entrance: {
          type: g.Boolean,
          title: `Click to Enter`,
          defaultValue: !0,
          description: `First visit of a session: the hall waits behind the headline until a click. Put the Hall Headline, Hall Entry and Hall Hint overrides on those layers.`,
        },
        ratio: {
          type: g.Enum,
          title: `Board Ratio`,
          options: [`16:10`, `16:9`, `3:2`, `4:3`, `1:1`, `4:5`, `9:16`],
          optionTitles: [`16:10`, `16:9`, `3:2`, `4:3`, `1:1`, `4:5`, `9:16`],
          defaultValue: `16:10`,
        },
        introBlur: {
          type: g.Number,
          title: `Intro Blur`,
          defaultValue: 6,
          min: 0,
          max: 20,
          step: 0.5,
          unit: `px`,
          hidden: (e) => e.entrance === !1,
        },
        introDim: {
          type: g.Number,
          title: `Intro Dim`,
          defaultValue: 0.8,
          min: 0,
          max: 0.95,
          step: 0.01,
          hidden: (e) => e.entrance === !1,
        },
        source: {
          type: g.Enum,
          title: `Works From`,
          options: [`list`, `cms`],
          optionTitles: [`List`, `CMS`],
          defaultValue: `list`,
          displaySegmentedControl: !0,
        },
        works: {
          type: g.Array,
          title: `Works`,
          hidden: (e) => e.source === `cms`,
          control: {
            type: g.Object,
            controls: {
              image: { type: g.ResponsiveImage, title: `Image` },
              video: { type: g.File, title: `Video`, allowedFileTypes: [`mp4`, `webm`, `mov`] },
              title: { type: g.String, title: `Title`, defaultValue: `Client` },
              line: { type: g.String, title: `Line`, defaultValue: `what we made for them` },
              link: { type: g.Link, title: `Link` },
              ratio: {
                type: g.Enum,
                title: `Ratio`,
                options: [`Default`, `16:9`, `9:16`, `4:5`, `1:1`, `3:2`, `4:3`],
                defaultValue: `Default`,
              },
            },
          },
          defaultValue: Se.map((e) => ({ title: e.title, line: e.line })),
          maxCount: 12,
        },
        autoWalk: { type: g.Boolean, title: `Walk on Its Own`, defaultValue: !0 },
        interval: {
          type: g.Number,
          title: `Seconds per Work`,
          defaultValue: 5,
          min: 3,
          max: 12,
          step: 0.5,
          unit: `s`,
          hidden: (e) => e.autoWalk === !1,
        },
        scrollToWalk: { type: g.Boolean, title: `Scroll to Walk`, defaultValue: !0 },
        titleFont: {
          type: g.Font,
          title: `Title Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `26px`,
            variant: `Bold`,
            letterSpacing: `-0.03em`,
            lineHeight: `1em`,
          },
        },
        upperTitle: { type: g.Boolean, title: `Capital Titles`, defaultValue: !0 },
        overviewFont: {
          type: g.Font,
          title: `Overview Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: `14px`, lineHeight: `1.25em` },
          description: `The work's Line, painted under its floor title (its size follows the title).`,
        },
        textColor: { type: g.Color, title: `Text`, defaultValue: `#F5F5F3` },
        background: { type: g.Color, title: `Background`, defaultValue: `#070907` },
        grid: { type: g.Color, title: `Floor Grid`, defaultValue: `#8BA76A` },
        gridOpacity: {
          type: g.Number,
          title: `Grid Opacity`,
          defaultValue: 0.16,
          min: 0,
          max: 1,
          step: 0.01,
        },
        shade: {
          type: g.Number,
          title: `Bottom Shade`,
          defaultValue: 0.85,
          min: 0,
          max: 1,
          step: 0.05,
        },
        counter: {
          type: g.Boolean,
          title: `Loop Counter`,
          defaultValue: !0,
          description: `A ring of ticks at the bottom: which work is in front, of how many, and the wait until the hall walks on.`,
        },
        counterAccent: {
          type: g.Color,
          title: `Counter Accent`,
          defaultValue: `#A8EA18`,
          hidden: (e) => e.counter === !1,
        },
        counterFont: {
          type: g.Font,
          title: `Counter Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 12, lineHeight: `1.2em` },
          hidden: (e) => e.counter === !1,
        },
        counterX: {
          type: g.Enum,
          title: `Counter Align`,
          options: [`Left`, `Center`, `Right`],
          defaultValue: `Center`,
          displaySegmentedControl: !0,
          hidden: (e) => e.counter === !1,
        },
        counterY: {
          type: g.Enum,
          title: `Counter Edge`,
          options: [`Top`, `Bottom`],
          defaultValue: `Bottom`,
          displaySegmentedControl: !0,
          hidden: (e) => e.counter === !1,
        },
        counterInset: {
          type: g.Number,
          title: `Counter Inset`,
          defaultValue: 28,
          min: 0,
          max: 300,
          step: 1,
          unit: `px`,
          description: `Distance from the edges it sits at.`,
          hidden: (e) => e.counter === !1,
        },
      }));
  }))();
}
export {
  M as a,
  fe as c,
  P as d,
  ye as f,
  _e as i,
  pe as l,
  ce as n,
  J as o,
  xe as p,
  N as r,
  ve as s,
  ge as t,
  be as u,
};
//# sourceMappingURL=WalkTheHall.NVzvNtHh.mjs.map
