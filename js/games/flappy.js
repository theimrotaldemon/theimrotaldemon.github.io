/* LEARN & FUN — playable Flappy Bird. Mounted on the Python Flappy Bird project page.
   Controls: click / tap the game, or Space / Up arrow while it has focus. */
(function () {
  const W = 400, H = 600, GROUND = 520;
  const G = 1500, FLAP = -430, SPEED = 165, GAP = 160, PW = 66, EVERY = 1.45;

  function mount(host) {
    host.innerHTML = `<canvas class="gcanvas" width="${W}" height="${H}" tabindex="0" aria-label="Flappy Bird game. Click, tap or press Space to flap."></canvas>`;
    const cv = host.querySelector("canvas"), ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let best = 0; try { best = +localStorage.getItem("lf-flappy-best") || 0; } catch { }
    let state = "ready", bird, pipes, score, t, spawn, ground, overAt, raf = 0, last = 0, flash = 0;
    const clouds = Array.from({ length: 5 }, (_, i) => ({ x: i * 110 + Math.random() * 60, y: 60 + Math.random() * 160, s: .6 + Math.random() * .7 }));

    function reset() { bird = { y: 260, v: 0, a: 0 }; pipes = []; score = 0; t = 0; spawn = .6; ground = 0; flash = 0; }
    function flap() {
      if (state === "ready") { state = "play"; }
      if (state === "play") { bird.v = FLAP; return; }
      if (state === "over" && performance.now() - overAt > 500) { reset(); state = "ready"; }
    }
    function die() {
      if (state !== "play") return;
      state = "over"; overAt = performance.now(); flash = 1;
      if (score > best) { best = score; try { localStorage.setItem("lf-flappy-best", best); } catch { } }
    }

    function update(dt) {
      t += dt;
      for (const c of clouds) { c.x -= dt * 14 * c.s; if (c.x < -90) c.x = W + 40; }
      if (state !== "over") ground = (ground + SPEED * dt) % 24;
      if (state === "ready") { bird.y = 260 + Math.sin(t * 4) * 8; bird.a = 0; return; }
      if (state === "play") {
        spawn -= dt;
        if (spawn <= 0) { spawn = EVERY; pipes.push({ x: W + 10, gy: 110 + Math.random() * (GROUND - 220 - GAP), passed: false }); }
        for (const p of pipes) {
          p.x -= SPEED * dt;
          if (!p.passed && p.x + PW < 110) { p.passed = true; score++; }
        }
        pipes = pipes.filter(p => p.x > -PW - 10);
      }
      bird.v += G * dt; bird.y += bird.v * dt;
      bird.a = Math.max(-0.45, Math.min(1.3, bird.v / 600));
      if (bird.y < 14) { bird.y = 14; bird.v = 0; }
      if (bird.y > GROUND - 16) { bird.y = GROUND - 16; bird.v = 0; die(); }
      for (const p of pipes) {
        if (130 + 16 > p.x && 130 - 16 < p.x + PW && (bird.y - 13 < p.gy || bird.y + 13 > p.gy + GAP)) die();
      }
      flash = Math.max(0, flash - dt * 3);
    }

    function rr(x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }
    function text(s, x, y, size, fill, stroke) {
      ctx.font = `800 ${size}px "Inter Tight", Inter, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      if (stroke) { ctx.lineWidth = size / 6; ctx.strokeStyle = stroke; ctx.lineJoin = "round"; ctx.strokeText(s, x, y); }
      ctx.fillStyle = fill; ctx.fillText(s, x, y);
    }
    function drawPipe(x, top, h, capDown) {
      const g = ctx.createLinearGradient(x, 0, x + PW, 0);
      g.addColorStop(0, "#4aa82c"); g.addColorStop(.3, "#7fe356"); g.addColorStop(1, "#3c8f22");
      ctx.fillStyle = g; ctx.fillRect(x, top, PW, h);
      ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(x + PW - 8, top, 8, h);
      const cy = capDown ? top + h - 26 : top;
      const g2 = ctx.createLinearGradient(x - 6, 0, x + PW + 6, 0);
      g2.addColorStop(0, "#56b934"); g2.addColorStop(.3, "#93ef66"); g2.addColorStop(1, "#43982a");
      rr(x - 6, cy, PW + 12, 26, 4, g2);
      ctx.strokeStyle = "#2f6d1a"; ctx.lineWidth = 2; ctx.strokeRect(x - 6, cy, PW + 12, 26); ctx.strokeRect(x, top, PW, h);
    }
    function drawBird() {
      ctx.save(); ctx.translate(130, bird.y); ctx.rotate(bird.a);
      const wing = Math.sin(t * (state === "play" ? 22 : 10)) * 6;
      ctx.fillStyle = "#f8c630"; ctx.beginPath(); ctx.ellipse(0, 0, 20, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.ellipse(-4, 6, 11, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fbe27a"; ctx.strokeStyle = "#c78f1a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-10, wing * .4, 10, 6, -.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(8, -6, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(10, -6, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f2702b"; ctx.beginPath(); ctx.moveTo(13, 1); ctx.lineTo(28, 3); ctx.lineTo(14, 9); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    function draw() {
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
      sky.addColorStop(0, "#3fb4d6"); sky.addColorStop(1, "#9ee3e8");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const c of clouds) { ctx.beginPath(); ctx.ellipse(c.x, c.y, 46 * c.s, 18 * c.s, 0, 0, Math.PI * 2); ctx.ellipse(c.x + 24 * c.s, c.y - 10 * c.s, 30 * c.s, 18 * c.s, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = "#8fd16f";
      ctx.beginPath(); ctx.moveTo(0, GROUND);
      for (let x = 0; x <= W + 40; x += 40) ctx.quadraticCurveTo(x + 20 - (ground * .5 % 40), GROUND - 46, x + 40 - (ground * .5 % 40), GROUND);
      ctx.fill();
      for (const p of pipes) { drawPipe(p.x, -4, p.gy + 4, true); drawPipe(p.x, p.gy + GAP, GROUND - p.gy - GAP, false); }
      ctx.fillStyle = "#ded895"; ctx.fillRect(0, GROUND, W, H - GROUND);
      ctx.fillStyle = "#5bbf3a"; ctx.fillRect(0, GROUND, W, 12);
      ctx.fillStyle = "#73d64e";
      for (let x = -ground; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, GROUND + 12); ctx.lineTo(x + 12, GROUND); ctx.lineTo(x + 24, GROUND); ctx.lineTo(x + 12, GROUND + 12); ctx.fill(); }
      ctx.fillStyle = "#c9c27a"; ctx.fillRect(0, GROUND + 12, W, 3);
      drawBird();
      if (state === "play") text(String(score), W / 2, 70, 56, "#fff", "#2b1d08");
      if (state === "ready") {
        text("Flappy Bird", W / 2, 140, 44, "#fff", "#2b1d08");
        rr(W / 2 - 120, 360, 240, 56, 28, "rgba(11,16,32,.78)");
        text("Click, tap or Space", W / 2, 388, 20, "#fff");
        if (best) text(`Best ${best}`, W / 2, 450, 20, "#fff", "#2b1d08");
      }
      if (state === "over") {
        text("Game over", W / 2, 150, 46, "#fff", "#2b1d08");
        rr(W / 2 - 110, 200, 220, 130, 16, "#fff7e0");
        ctx.strokeStyle = "#c78f1a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(W / 2 - 110, 200, 220, 130, 16); ctx.stroke();
        text("Score", W / 2 - 50, 230, 16, "#b06d10"); text(String(score), W / 2 - 50, 270, 40, "#2b1d08");
        text("Best", W / 2 + 50, 230, 16, "#b06d10"); text(String(best), W / 2 + 50, 270, 40, "#2b1d08");
        if (score && score >= best) text("New best!", W / 2, 312, 15, "#e8336d");
        rr(W / 2 - 110, 360, 220, 52, 26, "rgba(11,16,32,.78)");
        text("Tap to play again", W / 2, 386, 19, "#fff");
      }
      if (flash) { ctx.fillStyle = `rgba(255,255,255,${flash * .7})`; ctx.fillRect(0, 0, W, H); }
    }

    function loop(now) {
      const dt = Math.min(.033, (now - last) / 1000 || 0); last = now;
      if (!document.hidden) { update(dt); draw(); }
      raf = requestAnimationFrame(loop);
    }

    const onDown = e => { e.preventDefault(); cv.focus({ preventScroll: true }); flap(); };
    const onKey = e => { if (e.code === "Space" || e.key === "ArrowUp" || e.key === "w") { e.preventDefault(); flap(); } };
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("keydown", onKey);
    reset(); raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener("pointerdown", onDown); cv.removeEventListener("keydown", onKey); };
  }
  (window.GAMES = window.GAMES || {}).flappy = { mount, hint: "Click, tap or press Space to flap. Fly through the gaps." };
})();
