// Animated favicon: a small spiral galaxy that swirls in and settles into the
// "RS" star formation, then hands back to the static favicon.svg (same stars).
// Runs on load and again when you return to the tab. Browsers that don't
// animate favicons (Safari) just show the static SVG.
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // x,y (in a 256 box), size index, colour index — generated alongside favicon.svg.
  var DATA = "41,73,0,0;206,149,2,1;85,124,1,1;163,153,1,2;43,158,2,1;138,111,1,1;214,101,2,1;192,170,1,2;151,87,1,1;208,157,1,0;211,132,2,0;199,180,2,0;163,165,0,2;161,109,2,2;106,81,2,1;57,120,2,0;104,150,2,1;152,109,1,2;169,174,1,1;82,141,1,2;222,147,2,1;148,165,2,0;68,84,2,0;58,172,2,0;56,137,2,0;86,132,2,2;53,129,1,0;100,132,2,0;77,133,2,1;103,142,2,1;221,103,1,2;167,74,2,0;80,73,2,1;40,152,2,1;163,183,2,0;96,140,2,2;177,184,2,1;54,88,1,1;41,164,2,0;90,144,2,0;147,154,2,1;51,94,2,0;106,168,1,1;100,125,2,1;97,96,2,1;31,89,0,2;81,83,2,0;84,89,2,1;95,110,2,0;107,130,2,1;203,133,1,1;157,159,1,1;117,159,2,1;123,175,1,1;203,165,2,0;175,132,2,1;63,131,1,0;216,166,2,1;149,149,2,1;74,144,1,0;206,138,2,1;200,101,1,0;35,154,2,1;105,97,0,0;43,176,2,0;195,93,2,1;98,115,2,0;53,153,2,1;206,98,2,1;51,124,2,1;204,171,2,2;185,82,1,1;104,174,2,1;36,174,1,1;33,162,1,0;107,181,2,2;171,88,2,2;206,80,2,1;155,97,2,0;91,78,2,0;58,161,2,1;200,125,2,1;179,88,2,1;216,148,2,2;214,89,2,0;41,100,2,0;53,82,1,0;226,159,1,0;219,94,1,0;181,75,2,0;35,126,2,0;71,137,2,0;36,112,0,0;160,87,1,1;168,161,2,0;101,159,2,0;34,142,2,0;122,103,2,0;69,127,2,0;91,95,2,1;178,121,1,0;153,131,2,0;121,151,2,0;45,182,0,0;150,93,2,1;119,168,2,1;185,125,1,2;217,157,1,2;47,131,2,1;110,102,1,0;97,84,2,1;99,146,2,0;188,137,2,0;200,152,2,0;198,146,2,2;197,173,0,0;91,129,2,1;40,90,1,0;225,142,1,2;157,177,1,2;172,70,2,2;55,182,2,0;196,138,1,0;57,99,1,0;39,79,1,1;211,106,2,0;43,136,2,0;158,73,1,1;114,118,2,2;92,123,1,2;62,72,2,1;138,102,0,1;122,183,2,1;139,164,2,0;37,105,1,0;191,78,2,1;151,123,2,0;170,125,0,2;31,117,1,0;147,176,2,1;113,178,2,1;142,116,1,1;207,179,2,1;47,81,2,0;200,159,2,1;50,178,2,2;142,94,2,1;165,117,2,0;181,166,1,1;222,168,1,0;200,86,2,0;65,90,2,1;110,125,2,0;116,144,2,1;212,96,1,1;95,151,2,2;117,111,2,0;48,118,2,0;155,149,2,1;77,90,2,0;167,111,2,0;55,166,1,2;36,181,2,1;197,185,1,0;197,165,1,2;151,117,0,2;50,160,1,1;159,120,1,0;106,109,2,1;219,136,2,0;32,77,2,0;197,72,2,1;98,166,1,2;34,72,0,1;158,169,2,1;54,146,1,2;156,126,2,2;52,171,2,1;121,116,1,0;192,86,1,1;167,131,1,1;196,80,0,0;34,135,1,1;91,89,2,1;209,144,2,0;103,104,2,1;189,184,2,0;206,109,2,0;215,175,2,0;153,81,1,0;41,122,1,1;31,107,1,0;187,88,2,1;109,136,2,0;49,144,1,0;118,88,2,0;107,120,2,0;90,137,2,0;112,148,2,1;60,126,2,1;184,171,2,2;118,99,2,1;76,139,0,1;46,102,2,2;191,179,2,1;172,186,2,2;64,77,2,1;205,88,2,2;33,148,2,1;159,102,1,0;163,95,2,1;39,130,2,1;115,172,2,2;174,81,2,0;180,129,2,1;67,143,2,0;37,118,1,0;192,128,1,0;33,99,1,2;97,78,2,1;31,170,2,0;164,81,2,1;60,92,1,0;44,170,2,0;53,75,2,0;114,166,2,0;74,85,2,0;97,183,2,1;208,125,2,2;72,73,1,1;55,107,0,1;122,161,1,1;137,152,2,0;80,122,2,0;111,86,2,0;173,178,2,1;143,100,2,2;189,72,1,1;163,175,2,0;110,94,2,1;130,237,3,1;146,214,3,1;166,238,3,1;120,204,3,0;80,216,3,0;86,26,3,0;240,61,3,1;186,202,3,1;54,225,3,0;187,15,3,0;74,181,3,0;22,215,3,1;108,228,3,0;217,192,3,1;22,241,3,1;115,25,3,0;14,136,3,1;51,24,3,0";
  var SIZES = [1, 0.62, 0.42, 0.3];
  var COLORS = [[255, 255, 255], [190, 215, 255], [255, 200, 150]];
  var PX = 64, K = PX / 256, DURATION = 1900, FRAME_MS = 45, REPLAY_GAP = 20000;

  var canvas = document.createElement("canvas");
  canvas.width = canvas.height = PX;
  var ctx = canvas.getContext("2d");
  if (!ctx || !canvas.toDataURL) return;

  var stars = DATA.split(";").map(function (t) {
    var a = t.split(",").map(Number);
    return { x: a[0], y: a[1], s: SIZES[a[2]], c: COLORS[a[3]].join(","), dust: a[2] === 3 };
  });

  var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  var tile = function () {
    var g = ctx.createRadialGradient(PX * 0.5, PX * 0.45, 0, PX * 0.5, PX * 0.5, PX * 0.75);
    g.addColorStop(0, "#141a2a"); g.addColorStop(1, "#07090f");
    ctx.fillStyle = g;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, PX, PX, PX * 0.22); else ctx.rect(0, 0, PX, PX);
    ctx.fill();
  };

  var star = function (x, y, s, c, alpha) {
    var gr = Math.max(1.1, 11 * K) * s, core = Math.max(0.5, 3.4 * K) * s + 0.15;
    var g = ctx.createRadialGradient(x, y, 0, x, y, gr);
    g.addColorStop(0, "rgba(" + c + "," + (0.35 * s + 0.12) * alpha + ")");
    g.addColorStop(1, "rgba(" + c + ",0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, gr, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(" + c + "," + alpha + ")"; ctx.beginPath(); ctx.arc(x, y, core, 0, 6.2832); ctx.fill();
  };

  var saved = null, anim = null, running = false, lastRun = -Infinity;

  var begin = function () {
    saved = Array.prototype.slice.call(document.querySelectorAll('link[rel~="icon"]'));
    saved.forEach(function (l) { l.parentNode.removeChild(l); });
    anim = document.createElement("link");
    anim.rel = "icon"; anim.type = "image/png";
    document.head.appendChild(anim);
  };
  var end = function () {
    if (anim && anim.parentNode) anim.parentNode.removeChild(anim);
    saved.forEach(function (l) { document.head.appendChild(l); });
    anim = null; running = false;
  };

  var play = function () {
    if (running || document.hidden) return;
    running = true; lastRun = performance.now();

    // Each star starts on a two-armed spiral and is pulled into its place.
    var spin = Math.random() * 6.2832;
    stars.forEach(function (st, i) {
      var t = Math.random();
      st.r0 = 8 + t * 105;
      st.a0 = (i % 2) * Math.PI + t * 5.4 + (Math.random() - 0.5) * 0.5 + spin;
      st.delay = t * 0.35; // the core settles first
    });

    begin();
    var start = performance.now(), last = 0;
    var frame = function (now) {
      var p = Math.min(1, (now - start) / DURATION);
      if (now - last >= FRAME_MS || p === 1) {
        last = now;
        ctx.clearRect(0, 0, PX, PX);
        tile();
        ctx.globalCompositeOperation = "lighter";
        var coreA = Math.max(0, 1 - p * 1.6); // bright galactic core that fades as letters form
        if (coreA > 0) star(PX / 2, PX / 2, 1.6, "255,235,210", coreA * 0.8);
        stars.forEach(function (st) {
          var q = ease(Math.min(1, Math.max(0, (p - st.delay) / (1 - st.delay))));
          var ang = st.a0 + (1 - q) * 2.2 * p; // still rotating while it gathers
          var sx = 128 + Math.cos(ang) * st.r0, sy = 128 + Math.sin(ang) * st.r0 * 0.8;
          star((sx + (st.x - sx) * q) * K, (sy + (st.y - sy) * q) * K, st.s, st.c,
               st.dust ? 0.6 * q : 0.55 + 0.45 * q);
        });
        ctx.globalCompositeOperation = "source-over";
        try { anim.href = canvas.toDataURL("image/png"); } catch (err) { p = 1; }
      }
      if (p < 1) requestAnimationFrame(frame); else setTimeout(end, 150);
    };
    requestAnimationFrame(frame);
  };

  if (document.readyState === "complete") play(); else window.addEventListener("load", play);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && performance.now() - lastRun > REPLAY_GAP) play();
  });
})();
