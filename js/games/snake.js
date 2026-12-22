/* LEARN & FUN — playable Snake. Mounted on the Python Snake project page.
   Controls: arrow keys or WASD while the game has focus, swipe on touch screens, or the on-screen buttons. */
(function () {
  const N = 18, C = 26, W = N * C, H = N * C;

  function mount(host) {
    host.innerHTML = `<canvas class="gcanvas" width="${W}" height="${H}" tabindex="0" aria-label="Snake game. Use the arrow keys or swipe to steer."></canvas>
      <div class="pad" aria-label="Snake controls">
        <button type="button" data-d="0,-1" aria-label="Up">▲</button>
        <button type="button" data-d="-1,0" aria-label="Left">◀</button>
        <button type="button" data-d="0,1" aria-label="Down">▼</button>
        <button type="button" data-d="1,0" aria-label="Right">▶</button>
      </div>`;
    const cv = host.querySelector("canvas"), ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let best = 0; try { best = +localStorage.getItem("lf-snake-best") || 0; } catch { }
    let state = "ready", snake, prev, dir, queue, apple, score, step, acc, raf = 0, last = 0, t = 0, parts = [], overAt = 0, paused = false;

    function freeCell() {
      let c;
      do c = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; while (snake.some(s => s.x === c.x && s.y === c.y));
      return c;
    }
    function reset() {
      snake = [{ x: 7, y: 9 }, { x: 6, y: 9 }, { x: 5, y: 9 }, { x: 4, y: 9 }];
      prev = snake.map(s => ({ ...s })); dir = { x: 1, y: 0 }; queue = []; score = 0; step = .13; acc = 0; parts = [];
      apple = freeCell();
    }
    function turn(x, y) {
      if (state === "ready") state = "play";
      if (state === "over") { if (performance.now() - overAt > 400) { reset(); state = "play"; } else return; }
      paused = false;
      const lastDir = queue.length ? queue[queue.length - 1] : dir;
      if ((x === -lastDir.x && y === -lastDir.y) || (x === lastDir.x && y === lastDir.y)) return;
      if (queue.length < 3) queue.push({ x, y });
    }
    function tick() {
      if (queue.length) dir = queue.shift();
      prev = snake.map(s => ({ ...s }));
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      const grow = head.x === apple.x && head.y === apple.y;
      const body = grow ? snake : snake.slice(0, -1);
      if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || body.some(s => s.x === head.x && s.y === head.y)) {
        state = "over"; overAt = performance.now();
        if (score > best) { best = score; try { localStorage.setItem("lf-snake-best", best); } catch { } }
        return;
      }
      snake = [head, ...body];
      if (grow) {
        prev.push({ ...prev[prev.length - 1] });
        score++; step = Math.max(.065, step * .965);
        for (let i = 0; i < 14; i++) { const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 120; parts.push({ x: apple.x * C + C / 2, y: apple.y * C + C / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .6 }); }
        apple = freeCell();
      }
    }

    function text(s, x, y, size, fill, weight) {
      ctx.font = `${weight || 800} ${size}px "Inter Tight", Inter, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = fill; ctx.fillText(s, x, y);
    }
    function draw(k) {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { ctx.fillStyle = (x + y) % 2 ? "#a2d149" : "#aad751"; ctx.fillRect(x * C, y * C, C, C); }
      // apple
      const bob = Math.sin(t * 5) * 1.5, ax = apple.x * C + C / 2, ay = apple.y * C + C / 2 + bob;
      ctx.fillStyle = "rgba(0,0,0,.15)"; ctx.beginPath(); ctx.ellipse(ax, apple.y * C + C - 3, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e7471d"; ctx.beginPath(); ctx.arc(ax, ay, C * .38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.arc(ax - 3, ay - 3, 3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#5a3a12"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ay - 8); ctx.lineTo(ax + 1, ay - 12); ctx.stroke();
      ctx.fillStyle = "#3a9d23"; ctx.beginPath(); ctx.ellipse(ax + 5, ay - 12, 5, 2.5, -.5, 0, Math.PI * 2); ctx.fill();
      // snake, smoothly between the last cell and the next
      const pts = snake.map((s, i) => { const p = prev[i] || s; return { x: (p.x + (s.x - p.x) * k) * C + C / 2, y: (p.y + (s.y - p.y) * k) * C + C / 2 }; });
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(0,0,0,.14)"; ctx.lineWidth = C * .78; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x + 2, p.y + 3) : ctx.moveTo(p.x + 2, p.y + 3)); ctx.stroke();
      for (let i = pts.length - 1; i > 0; i--) {
        const f = i / pts.length;
        ctx.strokeStyle = `rgb(${Math.round(70 + f * 30)},${Math.round(118 - f * 20)},${Math.round(240 - f * 40)})`;
        ctx.lineWidth = C * (.78 - f * .22);
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[i - 1].x, pts[i - 1].y); ctx.stroke();
      }
      const h = pts[0];
      ctx.fillStyle = "#4f7ff0"; ctx.beginPath(); ctx.arc(h.x, h.y, C * .44, 0, Math.PI * 2); ctx.fill();
      const ex = dir.y ? 1 : 0, ey = dir.x ? 1 : 0;
      for (const s of [-1, 1]) {
        const x = h.x + dir.x * 5 + ex * s * 6, y = h.y + dir.y * 5 + ey * s * 6;
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(x + dir.x * 1.5, y + dir.y * 1.5, 2, 0, Math.PI * 2); ctx.fill();
      }
      for (const p of parts) { ctx.fillStyle = `rgba(255,${120 + p.life * 200},60,${p.life * 1.6})`; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill(); }
      // score chip
      ctx.fillStyle = "rgba(30,60,20,.75)"; ctx.beginPath(); ctx.roundRect(10, 10, 150, 34, 17); ctx.fill();
      ctx.fillStyle = "#e7471d"; ctx.beginPath(); ctx.arc(30, 27, 7, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = "left"; ctx.font = `800 17px "Inter Tight", Inter, sans-serif`; ctx.fillStyle = "#fff"; ctx.textBaseline = "middle"; ctx.fillText(`${score}`, 44, 28);
      ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.font = `600 13px Inter, sans-serif`; ctx.fillText(`Best ${best}`, 84, 28);
      if (state !== "play" || paused) {
        ctx.fillStyle = "rgba(11,16,32,.55)"; ctx.fillRect(0, 0, W, H);
        if (state === "ready") { text("Snake", W / 2, H / 2 - 50, 52, "#fff"); text("Press an arrow key or swipe to start", W / 2, H / 2 + 10, 17, "#fff", 600); }
        else if (state === "over") { text("Game over", W / 2, H / 2 - 54, 46, "#fff"); text(`Score ${score}  ·  Best ${best}`, W / 2, H / 2, 20, "#fff", 600); if (score && score >= best) text("New best!", W / 2, H / 2 + 34, 17, "#ffd447"); text("Press an arrow key or swipe to play again", W / 2, H / 2 + 72, 15, "#dfe6ff", 500); }
        else text("Paused", W / 2, H / 2, 40, "#fff");
      }
    }

    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      if (!document.hidden) {
        t += dt;
        if (state === "play" && !paused) { acc += dt; while (acc >= step && state === "play") { acc -= step; tick(); } }
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
        parts = parts.filter(p => p.life > 0);
        draw(state === "play" && !paused ? Math.min(1, acc / step) : 1);
      }
      raf = requestAnimationFrame(loop);
    }

    const KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] };
    const onKey = e => {
      if (KEYS[e.key]) { e.preventDefault(); turn(...KEYS[e.key]); }
      else if ((e.key === " " || e.key === "p" || e.key === "P") && state === "play") { e.preventDefault(); paused = !paused; }
    };
    let sx = 0, sy = 0;
    const onDown = e => { cv.focus({ preventScroll: true }); sx = e.clientX; sy = e.clientY; };
    const onUp = e => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) { if (state !== "play") turn(dir.x || 1, dir.y); return; }
      Math.abs(dx) > Math.abs(dy) ? turn(Math.sign(dx), 0) : turn(0, Math.sign(dy));
    };
    const onPad = e => { const b = e.target.closest("button[data-d]"); if (!b) return; const [x, y] = b.dataset.d.split(",").map(Number); turn(x, y); };
    cv.style.touchAction = "none";
    cv.addEventListener("keydown", onKey);
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointerup", onUp);
    host.querySelector(".pad").addEventListener("click", onPad);
    reset(); raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); cv.removeEventListener("keydown", onKey); cv.removeEventListener("pointerdown", onDown); cv.removeEventListener("pointerup", onUp); };
  }
  (window.GAMES = window.GAMES || {}).snake = { mount, hint: "Click the board, then steer with the arrow keys or WASD. Swipe or use the buttons on a phone. Space pauses." };
})();
