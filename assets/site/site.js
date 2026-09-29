(function () {
  var root = document.documentElement;

  // Theme toggle (dark is the default; see head.html)
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Rotating portraits. The random start is chosen inline (photo_stack.html)
  // to avoid a flash; here we cycle through the rest in random order, and
  // each swap is rendered as a diffusion process on a canvas:
  //   forward: x_t = sqrt(a_t) * x_0 + sqrt(1 - a_t) * eps   (current -> noise)
  //   reverse: the same noise is denoised into the next portrait, coarse
  //            structure first and fine detail last.
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NOISE_MS = 1100;   // current portrait -> pure noise
  var DENOISE_MS = 2000; // pure noise -> next portrait

  var coverCrop = function (img, W, H) {
    // Matches `object-fit: cover; object-position: 50% 14%` on the <img>.
    var w = img.naturalWidth, h = img.naturalHeight, k = Math.max(W / w, H / h);
    var sw = W / k, sh = H / k;
    return { sx: (w - sw) * 0.5, sy: (h - sh) * 0.14, sw: sw, sh: sh };
  };

  // Image -> Float32 RGB in [-1, 1]. `down` > 1 gives a low-pass (coarse) copy.
  var toSignal = function (img, W, H, down) {
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var ctx = c.getContext("2d", { willReadFrequently: true });
    var r = coverCrop(img, W, H);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    if (down > 1) {
      var t = document.createElement("canvas");
      t.width = Math.max(2, Math.round(W / down)); t.height = Math.max(2, Math.round(H / down));
      t.getContext("2d").drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, t.width, t.height);
      ctx.drawImage(t, 0, 0, W, H);
    } else {
      ctx.drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, W, H);
    }
    var d = ctx.getImageData(0, 0, W, H).data, out = new Float32Array(W * H * 3);
    for (var i = 0, j = 0; i < d.length; i += 4, j += 3) {
      out[j] = d[i] / 127.5 - 1; out[j + 1] = d[i + 1] / 127.5 - 1; out[j + 2] = d[i + 2] / 127.5 - 1;
    }
    return out;
  };

  var gaussian = function (n) {
    var g = new Float32Array(n);
    for (var i = 0; i < n; i += 2) {
      var u = Math.random() || 1e-9, v = Math.random(), m = Math.sqrt(-2 * Math.log(u));
      g[i] = m * Math.cos(2 * Math.PI * v);
      if (i + 1 < n) g[i + 1] = m * Math.sin(2 * Math.PI * v);
    }
    return g;
  };

  var diffuse = function (stack, fromImg, toImg) {
    return new Promise(function (resolve) {
      var canvas = stack.querySelector("canvas");
      if (!canvas) { canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); stack.appendChild(canvas); }
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var W = Math.min(420, Math.round(stack.clientWidth * dpr)) || 200;
      var H = Math.round(W * stack.clientHeight / stack.clientWidth) || 250;
      canvas.width = W; canvas.height = H;
      var ctx = canvas.getContext("2d");
      var frame = ctx.createImageData(W, H), px = frame.data, n = W * H * 3;

      var A = { sharp: toSignal(fromImg, W, H, 1), coarse: toSignal(fromImg, W, H, 14) };
      var B = { sharp: toSignal(toImg, W, H, 1), coarse: toSignal(toImg, W, H, 14) };
      var eps = gaussian(n);            // shared noise: the "latent" both images pass through
      var fresh = gaussian(n + 4096);   // small per-step stochasticity, like a sampler

      var render = function (x0, nu) {
        // nu: noise level in [0, 1]; cosine schedule for alpha-bar.
        var abar = Math.pow(Math.cos(nu * Math.PI / 2), 2);
        var sa = Math.sqrt(abar), sn = Math.sqrt(1 - abar);
        var detail = Math.pow(1 - nu, 2); // fine detail only resolves at low noise
        var off = (Math.random() * 4096) | 0;
        for (var j = 0, i = 0; j < n; j += 3, i += 4) {
          for (var c = 0; c < 3; c++) {
            var k = j + c;
            var x = x0.coarse[k] + detail * (x0.sharp[k] - x0.coarse[k]);
            var e = 0.9 * eps[k] + 0.436 * fresh[k + off];
            px[i + c] = (sa * x + sn * e + 1) * 127.5;
          }
          px[i + 3] = 255;
        }
        ctx.putImageData(frame, 0, 0);
      };

      render(A, 0);
      canvas.classList.add("running");
      var start = performance.now(), swapped = false;
      var tick = function (now) {
        var t = now - start;
        if (t < NOISE_MS) {
          render(A, t / NOISE_MS);
        } else if (t < NOISE_MS + DENOISE_MS) {
          if (!swapped) { fromImg.classList.remove("is-active"); toImg.classList.add("is-active"); swapped = true; }
          render(B, 1 - (t - NOISE_MS) / DENOISE_MS);
        } else {
          render(B, 0);
          canvas.classList.remove("running");
          return resolve();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  var stacks = document.querySelectorAll(".photo-stack");
  Array.prototype.forEach.call(stacks, function (stack) {
    var imgs = stack.querySelectorAll("img");
    var interval = parseInt(stack.getAttribute("data-interval"), 10) || 6000;
    if (imgs.length < 2 || reduceMotion) return;

    var load = function (img) {
      if (!img.getAttribute("src")) img.src = img.getAttribute("data-src");
      return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
    };
    var current = function () {
      for (var i = 0; i < imgs.length; i++) if (imgs[i].classList.contains("is-active")) return i;
      return 0;
    };
    var bag = [];
    var nextIndex = function (cur) {
      // Shuffle-bag: every portrait shows once per round, never twice in a row.
      if (!bag.length) {
        for (var i = 0; i < imgs.length; i++) if (i !== cur) bag.push(i);
        for (var j = bag.length - 1; j > 0; j--) {
          var k = Math.floor(Math.random() * (j + 1)), t = bag[j]; bag[j] = bag[k]; bag[k] = t;
        }
      }
      var n = bag.shift();
      return n === cur ? nextIndex(cur) : n;
    };

    var upcoming = nextIndex(current());
    load(imgs[upcoming]); // preload the first swap
    var step = function () {
      if (document.hidden) return setTimeout(step, interval);
      var cur = current(), nxt = upcoming;
      Promise.all([load(imgs[cur]), load(imgs[nxt])])
        .then(function () { return diffuse(stack, imgs[cur], imgs[nxt]); })
        .catch(function () { imgs[cur].classList.remove("is-active"); imgs[nxt].classList.add("is-active"); })
        .then(function () {
          upcoming = nextIndex(nxt);
          load(imgs[upcoming]);
          setTimeout(step, interval);
        });
    };
    setTimeout(step, interval);
  });

  // Home: the portrait shrinks into the nav bar as you scroll, and back out.
  // Scroll-linked, so it reverses naturally; the diffusion keeps running.
  var slot = document.querySelector(".nav-avatar-slot");
  var holder = document.querySelector(".portrait-slot");
  var portrait = holder && holder.querySelector(".portrait");
  if (slot && portrait) {
    var docked = false, ticking = false;
    var dock = function () {
      ticking = false;
      var n = holder.getBoundingClientRect();           // untransformed home of the portrait
      var t = slot.getBoundingClientRect();             // target in the (sticky) nav
      var navH = document.querySelector(".site-nav").offsetHeight;
      var docTop = n.top + window.scrollY;
      // 0 while the hero is untouched, 1 once the portrait's middle reaches the nav.
      var p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, docTop + n.height * 0.5 - navH)));
      var e = p * p * (3 - 2 * p);                      // smoothstep
      var k = 1 + e * (t.width / n.width - 1);          // scale to the slot width
      var dx = e * (t.left - n.left), dy = e * (t.top - n.top);
      var r = 14 + e * (n.width / 2 - 14);              // rounded rect -> circle (pre-scale px)
      var cut = e * (n.height - n.width);               // crop 4:5 -> square, keeping the face
      portrait.style.transform = e ? "translate(" + dx + "px," + dy + "px) scale(" + k + ")" : "";
      portrait.style.clipPath = e ? "inset(0 0 " + cut + "px 0 round " + r + "px)" : "";
      root.style.setProperty("--dock", e.toFixed(3));
      var nowDocked = e > 0.98;
      if (nowDocked !== docked) {
        docked = nowDocked;
        portrait.classList.toggle("docked", docked);
        portrait.setAttribute("title", docked ? "Back to top" : "");
      }
    };
    var queue = function () { if (!ticking) { ticking = true; requestAnimationFrame(dock); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    portrait.addEventListener("click", function () { if (docked) window.scrollTo({ top: 0, behavior: "smooth" }); });
    dock();
  }

  // Hairline under the nav once the page scrolls
  var nav = document.querySelector(".site-nav");
  var onScroll = function () { nav && nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
