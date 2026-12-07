// ---------- Dados 3D: faces e rotações ----------
const PIPS = {
  1: ["p-c"],
  2: ["p-tr", "p-bl"],
  3: ["p-tr", "p-c", "p-bl"],
  4: ["p-tl", "p-tr", "p-bl", "p-br"],
  5: ["p-tl", "p-tr", "p-c", "p-bl", "p-br"],
  6: ["p-tl", "p-tr", "p-ml", "p-mr", "p-bl", "p-br"],
};

const FACE_ROTATION = {
  1: { x: 0, y: 0 },
  2: { x: 0, y: -90 },
  3: { x: -90, y: 0 },
  4: { x: 90, y: 0 },
  5: { x: 0, y: 90 },
  6: { x: 0, y: 180 },
};

function buildDieFaces(el) {
  el.innerHTML = [1, 2, 3, 4, 5, 6]
    .map(
      (face) =>
        `<div class="die-face" data-face="${face}">${PIPS[face]
          .map((cls) => `<span class="pip ${cls}"></span>`)
          .join("")}</div>`
    )
    .join("");
}

const dieAngles = new WeakMap();

function setDieValue(el, value, extraSpins = 0) {
  el.dataset.v = value;
  const target = FACE_ROTATION[value];
  const prev = dieAngles.get(el) || { x: 0, y: 0 };

  const baseX = prev.x - (prev.x % 360) + extraSpins * 360;
  const baseY = prev.y - (prev.y % 360) + extraSpins * 360;
  const next = {
    x: baseX + target.x,
    y: baseY + target.y,
  };

  dieAngles.set(el, next);
  el.style.transform = `rotateX(${next.x}deg) rotateY(${next.y}deg)`;
}

function rollOne() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return (buf[0] % 6) + 1;
}

// ---------- Simulador de uma rodada (aposta na Pass Line) ----------
const els = {
  sim: document.getElementById("simulador"),
  d1: document.getElementById("die1"),
  d2: document.getElementById("die2"),
  roll: document.getElementById("roll"),
  result: document.getElementById("result"),
  puck: document.getElementById("puck"),
  phase: document.getElementById("phase"),
  wins: document.getElementById("wins"),
  losses: document.getElementById("losses"),
  history: document.getElementById("history"),
  numbers: document.querySelectorAll(".numbers li"),
};

const state = { point: null, wins: 0, losses: 0, rolling: false };
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setPoint(n) {
  state.point = n;
  els.numbers.forEach((li) => li.classList.toggle("is-point", Number(li.dataset.n) === n));
  els.puck.textContent = n ? "ON" : "OFF";
  els.puck.classList.toggle("on", Boolean(n));
  els.phase.textContent = n ? `Point: ${n}` : "Come-out roll";
}

function judge(a, b) {
  const sum = a + b;
  const hard = a === b && [4, 6, 8, 10].includes(sum) ? " (hard)" : "";

  if (state.point === null) {
    if (sum === 7 || sum === 11) {
      return { sum, tone: "win", text: `${a} + ${b} = ${sum}. Natural: a Pass Line ganha. Nova come-out com o mesmo shooter.` };
    }
    if (sum === 2 || sum === 3 || sum === 12) {
      return { sum, tone: "lose", text: `${a} + ${b} = ${sum}. Craps: a Pass Line perde. Nova come-out com o mesmo shooter.` };
    }
    setPoint(sum);
    return { sum, tone: "", text: `${a} + ${b} = ${sum}${hard}. O point agora é ${sum}. Ele precisa sair antes de um 7.` };
  }

  if (sum === state.point) {
    setPoint(null);
    return { sum, tone: "win", text: `${a} + ${b} = ${sum}${hard}. Saiu o point: a Pass Line ganha. Nova come-out.` };
  }
  if (sum === 7) {
    setPoint(null);
    return { sum, tone: "lose", text: `${a} + ${b} = 7. Seven-out: a Pass Line perde e os dados passam ao próximo shooter.` };
  }
  return { sum, tone: "", text: `${a} + ${b} = ${sum}${hard}. Não decide a Pass Line. O point continua ${state.point}; lance de novo.` };
}

function addHistory(sum, tone) {
  const li = document.createElement("li");
  li.textContent = sum;
  if (tone) li.className = tone;
  els.history.prepend(li);
  while (els.history.children.length > 12) els.history.lastElementChild.remove();
}

function popCounter(el, value) {
  el.textContent = value;
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}

function flashTable(tone) {
  els.sim.classList.remove("flash-win", "flash-lose");
  if (!tone) return;
  void els.sim.offsetWidth;
  els.sim.classList.add(tone === "win" ? "flash-win" : "flash-lose");
  setTimeout(() => els.sim.classList.remove("flash-win", "flash-lose"), 750);
}

// Fichas voando da arena no resultado
const burstHost = document.createElement("div");
burstHost.className = "burst";
document.querySelector(".dice-arena").appendChild(burstHost);

function burstChips(tone) {
  if (prefersReducedMotion) return;
  burstHost.textContent = "";
  for (let i = 0; i < 16; i++) {
    const chip = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.5;
    const dist = 70 + Math.random() * 100;
    chip.style.setProperty("--x", `${Math.cos(angle) * dist}px`);
    chip.style.setProperty("--y", `${Math.sin(angle) * dist * 0.7 - 20}px`);
    chip.style.animationDelay = `${Math.random() * 90}ms`;
    chip.style.background = tone === "win" ? "#4ade80" : "#fb7185";
    chip.style.color = chip.style.background;
    burstHost.appendChild(chip);
  }
  setTimeout(() => { burstHost.textContent = ""; }, 1100);
}

els.roll.addEventListener("click", () => {
  if (state.rolling) return;
  state.rolling = true;
  els.roll.disabled = true;

  const a = rollOne();
  const b = rollOne();
  const scenes = [els.d1.parentElement, els.d2.parentElement];

  scenes.forEach((s) => s.classList.add("is-rolling"));
  setDieValue(els.d1, a, prefersReducedMotion ? 0 : 2);
  setDieValue(els.d2, b, prefersReducedMotion ? 0 : 3);

  const settleMs = prefersReducedMotion ? 0 : 680;
  setTimeout(() => {
    scenes.forEach((s) => s.classList.remove("is-rolling"));
    const r = judge(a, b);
    if (r.tone === "win") popCounter(els.wins, ++state.wins);
    if (r.tone === "lose") popCounter(els.losses, ++state.losses);

    els.result.textContent = r.text;
    els.result.className = `result ${r.tone}`;
    void els.result.offsetWidth;
    els.result.classList.add("animate-in");
    flashTable(r.tone);
    burstChips(r.tone);
    addHistory(r.sum, r.tone);

    state.rolling = false;
    els.roll.disabled = false;
  }, settleMs);
});

buildDieFaces(els.d1);
buildDieFaces(els.d2);
setDieValue(els.d1, 3, 0);
setDieValue(els.d2, 4, 0);
setPoint(null);

// ---------- Gráfico: combinações por soma ----------
(function drawChart() {
  const host = document.getElementById("chart");
  if (!host) return;

  const pairsBySum = {};
  for (let s = 2; s <= 12; s++) pairsBySum[s] = [];
  for (let d1 = 1; d1 <= 6; d1++) {
    for (let d2 = 1; d2 <= 6; d2++) {
      pairsBySum[d1 + d2].push(`${d1}+${d2}`);
    }
  }

  const rows = [];
  for (let s = 2; s <= 12; s++) rows.push({ soma: s, combos: 6 - Math.abs(7 - s), pairs: pairsBySum[s] });
  const total = 36;
  const peak = 6;

  const W = 760, H = 315, left = 20, right = 20, base = 276, top = 58;
  const band = (W - left - right) / rows.length;
  const bw = Math.min(44, band * 0.7);
  const x = (i) => left + i * band + (band - bw) / 2;
  const y = (v) => base - (v / peak) * (base - top);
  const pct = (r) => ((r.combos / total) * 100).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const bars = rows.map((r, i) => {
    const cx = x(i) + bw / 2;
    const delay = i * 45;
    return `
      <g>
        <rect class="bar${r.soma === 7 ? " seven" : ""}" style="--d:${delay}ms"
          x="${x(i)}" y="${y(r.combos)}" width="${bw}" height="${base - y(r.combos)}" rx="5"
          data-soma="${r.soma}" data-pairs="${r.pairs.join(", ")}" data-pct="${pct(r)}" tabindex="0">
          <title>Soma ${r.soma}: ${r.combos} de ${total} combinações (${pct(r)}%)</title>
        </rect>
        <text class="val" x="${cx}" y="${y(r.combos) - 22}">${r.combos}/${total}</text>
        <text class="pct" x="${cx}" y="${y(r.combos) - 8}">${pct(r)}%</text>
        <text class="axis" x="${cx}" y="${base + 25}">${r.soma}</text>
      </g>`;
  }).join("");

  host.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chance de cada soma com dois dados. O 7 sai em 6 de 36 combinações.">
      ${bars}
      <line class="base" x1="${left}" x2="${W - right}" y1="${base}" y2="${base}"/>
    </svg>
    <div class="chart-tooltip" id="chart-tooltip" aria-live="polite">Soma 7: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1 (16,7%)</div>`;

  const tip = document.getElementById("chart-tooltip");
  host.querySelectorAll(".bar").forEach((bar) => {
    const show = () => {
      tip.textContent = `Soma ${bar.dataset.soma}: ${bar.dataset.pairs} (${bar.dataset.pct}%)`;
    };
    bar.addEventListener("mouseenter", show);
    bar.addEventListener("focus", show);
  });
})();

// ---------- Barra de progresso e animações ao rolar ----------
(function setupScrollEffects() {
  const progress = document.getElementById("scroll-progress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));

    const navLinks = document.querySelectorAll(".toc a");
    const sections = document.querySelectorAll("main > section[id]");
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navIo.observe(sec));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();

// ---------- Acabamento: spotlight, stagger e topbar ----------
(function polish() {
  document
    .querySelectorAll(".role-card, .phase-card, .glossary-item, .payouts li")
    .forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

  document
    .querySelectorAll(".card-grid, .phase-cards, .glossary, .payouts")
    .forEach((group) => {
      [...group.children].forEach((child, i) => child.style.setProperty("--i", i));
    });

  const topbar = document.querySelector(".topbar");
  const onScroll = () => topbar && topbar.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
