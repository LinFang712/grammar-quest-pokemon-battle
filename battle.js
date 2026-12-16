"use strict";
/* Pokémon-style battle UI + cosmetics shop. Loads after game.js and hooks into it via window.Battle. */
(() => {
  const OUTFITS = [
    { id: "starter", name: "Học viên", price: 0, shirt: "#4f7cff" },
    { id: "hoodie", name: "Hoodie đỏ", price: 30, shirt: "#e5484d", hat: "cap" },
    { id: "ninja", name: "Ninja", price: 60, shirt: "#1f2937", hat: "band" },
    { id: "wizard", name: "Pháp sư", price: 90, shirt: "#7c3aed", hat: "wizard", cape: "#4c1d95" },
    { id: "knight", name: "Hiệp sĩ", price: 120, shirt: "#94a3b8", hat: "helmet" },
    { id: "hero", name: "Siêu anh hùng", price: 160, shirt: "#f59e0b", hat: "mask", cape: "#dc2626" }
  ];
  // 90 sprite companions cropped from the user's sheet (assets/creatures/NN.webp); the row decides the element.
  const sprite = (n) => `<img class="cr" src="assets/creatures/${String(n).padStart(2, "0")}.webp" alt="" draggable="false">`;
  const EL = [["Hỏa", "🔥", "#ff6b3d"], ["Thủy", "💧", "#4aa8ff"], ["Mộc", "🍃", "#4ecb71"], ["Điện", "⚡", "#ffd93d"], ["Vũ trụ", "✨", "#b57cff"], ["Thần thoại", "🌑", "#8a7cff"]];
  const elOf = (n) => EL[Math.floor((n - 1) / 15)];
  const BOSSES = [3, 5, 7, 10, 18, 40, 44, 56, 59, 60, 67, 68, 77, 85, 86, 87, 88];
  const FINALS = [60, 77, 87, 88, 68];
  const ALL = Array.from({ length: 90 }, (_, i) => i + 1);
  const PETS = [[17, "Axolo", 0], [33, "Bunnie", 30], [19, "Pengu", 50], [36, "Squirl", 70], [42, "Kitty", 90], [72, "Pandu", 120]]
    .map(([n, name, price]) => ({ id: "s" + n, name, icon: sprite(n), price }));
  const MOVES = [["🔥", "#ff6b3d"], ["💧", "#4aa8ff"], ["🍃", "#4ecb71"], ["⚡", "#ffd93d"]];
  const ACCS = [
    { id: "none", name: "Không có", icon: "✖", price: 0, slot: "none" },
    { id: "flower", name: "Hoa", icon: "🌸", price: 25, slot: "head" }, { id: "bow", name: "Nơ", icon: "🎀", price: 20, slot: "head" },
    { id: "glasses", name: "Kính râm", icon: "🕶️", price: 30, slot: "face" }, { id: "scarf", name: "Khăn", icon: "🧣", price: 40, slot: "neck" },
    { id: "tophat", name: "Mũ lễ", icon: "🎩", price: 50, slot: "head" }, { id: "medal", name: "Huy chương", icon: "🏅", price: 60, slot: "neck" },
    { id: "crown", name: "Vương miện", icon: "👑", price: 80, slot: "head" }
  ];
  const find = (list, id) => list.find((x) => x.id === id) || list[0];
  const $ = (id) => document.getElementById(id);
  let tab = "outfit", fxTimer = null, state = null;
  let lastMove = 0;
  let soundEnabled = localStorage.getItem("gqSoundEnabled") !== "false";
  let audioContext = null;
  function updateSoundButton() {
    const button = $("soundToggle");
    if (button) button.textContent = soundEnabled ? "🔊 Âm thanh: Bật" : "🔇 Âm thanh: Tắt";
  }
  function ensureSoundButton() {
    let button = $("soundToggle");
    if (!button) {
      button = document.createElement("button");
      button.id = "soundToggle"; button.type = "button"; button.className = "sound-toggle";
      button.setAttribute("aria-label", "Bật hoặc tắt hiệu ứng âm thanh");
      const header = document.querySelector(".quiz-header");
      if (header) header.appendChild(button);
      button.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem("gqSoundEnabled", String(soundEnabled));
        updateSoundButton();
        if (soundEnabled && state) playElementSound(state.id, "select");
      });
    }
    updateSoundButton();
  }
  function playElementSound(monsterId, action = "hit") {
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioContext ||= new Ctx();
      if (audioContext.state === "suspended") audioContext.resume();
      const ctx = audioContext, now = ctx.currentTime;
      const element = Math.floor((monsterId - 1) / 15);
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.055, now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + (action === "intro" ? 0.75 : 0.48));
      master.connect(ctx.destination);
      const tone = (freq, type, start, duration, volume = 0.22, endFreq = null) => {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = type; osc.frequency.setValueAtTime(freq, now + start);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), now + start + duration);
        gain.gain.setValueAtTime(volume, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain); gain.connect(master); osc.start(now + start); osc.stop(now + start + duration);
      };
      const noise = (filterType, frequency, start, duration, volume = 0.25) => {
        const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
        src.buffer = buffer; filter.type = filterType; filter.frequency.value = frequency;
        gain.gain.setValueAtTime(volume, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        src.connect(filter); filter.connect(gain); gain.connect(master); src.start(now + start);
      };
      // Hỏa: lửa tí tách; Thủy: sóng nước; Mộc: lá xào xạc;
      // Phong: gió; Huyền: chuông pha lê; Ảnh: âm trầm huyền bí.
      if (element === 0) { noise("highpass", 1800, 0, .32, .45); tone(180, "sawtooth", .02, .28, .12, 75); }
      else if (element === 1) { noise("lowpass", 850, 0, .42, .48); tone(260, "sine", .04, .36, .15, 150); }
      else if (element === 2) { noise("bandpass", 2400, 0, .42, .38); tone(720, "sine", .08, .22, .08, 540); }
      else if (element === 3) { noise("highpass", 650, 0, .46, .5); tone(420, "sine", .02, .3, .08, 180); }
      else if (element === 4) { tone(880, "sine", 0, .42, .25, 1320); tone(1320, "sine", .12, .42, .13, 1760); }
      else { tone(110, "triangle", 0, .48, .24, 55); tone(165, "sine", .06, .34, .1, 82); }
    } catch (_) { /* Audio is optional; gameplay continues if the browser blocks it. */ }
  }

  function ensure() {
    progress.owned = progress.owned || {};
    progress.owned.outfit = progress.owned.outfit || ["starter"];
    progress.owned.pet = progress.owned.pet || [];
    progress.owned.acc = progress.owned.acc || ["none"];
    progress.equipped = { outfit: "starter", pet: PETS[0].id, acc: "none", ...(progress.equipped || {}) };
    if (!PETS.some((p) => p.id === progress.equipped.pet)) progress.equipped.pet = PETS[0].id;
    if (!progress.owned.pet.includes(PETS[0].id)) progress.owned.pet.push(PETS[0].id);
  }

  function avatarSVG(o) {
    const hats = {
      cap: `<path d="M31 30 Q50 6 69 30Z" fill="${o.shirt}"/><rect x="31" y="28" width="48" height="5" rx="2" fill="${o.shirt}"/>`,
      wizard: `<path d="M50 -4 L74 30 H26 Z" fill="#6d28d9"/><rect x="22" y="28" width="56" height="6" rx="3" fill="#4c1d95"/>`,
      helmet: `<path d="M31 36 Q31 8 50 8 Q69 8 69 36Z" fill="#cbd5e1"/><rect x="46" y="8" width="8" height="24" fill="#94a3b8"/>`,
      band: `<rect x="32" y="26" width="36" height="6" fill="#dc2626"/>`,
      mask: `<rect x="33" y="36" width="34" height="8" rx="4" fill="#111827"/>`
    };
    return `<svg viewBox="0 -8 100 128" class="avatar" aria-hidden="true">${o.cape ? `<path d="M28 62 L72 62 L84 116 L16 116Z" fill="${o.cape}"/>` : ""}
      <rect x="38" y="92" width="10" height="22" rx="3" fill="#1e293b"/><rect x="52" y="92" width="10" height="22" rx="3" fill="#1e293b"/>
      <rect x="24" y="62" width="10" height="26" rx="5" fill="${o.shirt}"/><rect x="66" y="62" width="10" height="26" rx="5" fill="${o.shirt}"/>
      <rect x="34" y="60" width="32" height="36" rx="8" fill="${o.shirt}"/><circle cx="50" cy="40" r="18" fill="#f5c9a0"/>
      <path d="M32 38 Q32 20 50 20 Q68 20 68 38 Q50 30 32 38Z" fill="#3b2a20"/>
      <circle cx="43" cy="42" r="2" fill="#222"/><circle cx="57" cy="42" r="2" fill="#222"/><path d="M45 49 Q50 53 55 49" stroke="#8a4b2d" stroke-width="2" fill="none"/>${hats[o.hat] || ""}</svg>`;
  }
  function petHTML() {
    const p = find(PETS, progress.equipped.pet), a = find(ACCS, progress.equipped.acc);
    return `<span class="pet-body">${p.icon}</span>${a.slot !== "none" ? `<span class="pet-acc slot-${a.slot}">${a.icon}</span>` : ""}`;
  }
  function drawCharacter(avatarEl, petEl) {
    ensure();
    avatarEl.innerHTML = avatarSVG(find(OUTFITS, progress.equipped.outfit));
    petEl.innerHTML = petHTML();
  }

  function renderChip() {
    ensure();
    $("headerCoins").textContent = progress.coins;
  }

  function start(r) {
    ensureSoundButton();
    const exam = r.mode === "exam", boss = r.mode !== "chapter";
    $("arena").hidden = false;
    $("arena").classList.toggle("is-exam", exam);
    $("quizScreen").classList.add("is-battle");
    drawCharacter($("plAvatar"), $("plPet"));
    const pool = !boss ? ALL.filter((x) => !BOSSES.includes(x) && !FINALS.includes(x)) : exam ? FINALS : BOSSES;
    let n; do { n = pool[Math.floor(Math.random() * pool.length)]; } while (state && n === state.id && pool.length > 1);
    const el = elOf(n);
    state = { id: n, el };
    $("enSprite").innerHTML = `<div class="body">${sprite(n)}</div>` + [0, 1, 2, 3, 4].map((i) => `<s style="--i:${i}">${el[1]}</s>`).join("");
    $("enSprite").className = `sprite enemy el-${Math.floor((n - 1) / 15)}${boss ? " boss" : ""} enter`;
    $("enSprite").style.setProperty("--g", el[2]);
    $("arena").style.setProperty("--tint", el[2] + "88");
    $("enName").textContent = `${exam ? "MEGA BOSS" : boss ? "BOSS" : "LINH THÚ"} ${el[0].toUpperCase()} #${n}`;
    $("enLv").textContent = exam ? "Lv.??" : `Lv.${r.chapterId || r.reviewEndId}`;
    $("plLv").textContent = `Lv.${getLevel()}`;
    playElementSound(n, "intro");
  }

  function sync() {
    if (!run) return;
    const total = run.questions.length, left = Math.max(0, total - run.correct);
    $("enHp").style.width = `${left / total * 100}%`;
    $("enHpText").textContent = `HP ${left}/${total}`;
    $("plHp").style.width = `${run.hp / run.maxHp * 100}%`;
    $("plHp").classList.toggle("low", run.hp / run.maxHp <= 0.34);
    $("plHpText").textContent = `HP ${run.hp}/${run.maxHp}`;
    $("arScore").textContent = `★ ${run.score}`;
    $("enSprite").classList.toggle("faint", left === 0);
    if (run.mode === "exam") return;
    $("plAvatar").parentElement.classList.toggle("faint", run.hp <= 0);
    const hint = run.answers[run.index] === null ? "Chọn chiêu thức (đáp án) để tấn công!" : "Đọc giải thích rồi tiếp tục.";
    $("quizHint").textContent = run.outOfHp ? "Bạn đã gục! Xem kết quả." : hint;
  }

  function hit(correct, opt = 0) {
    if (!run) return;
    playElementSound(state?.id || 1, "hit");
    const arena = $("arena"), fx = $("fx"), [icon, col] = MOVES[opt % 4];
    const cls = correct ? ["atk-player", "hurt-enemy"] : ["atk-enemy", "hurt-player"];
    arena.classList.remove("atk-player", "hurt-enemy", "atk-enemy", "hurt-player");
    void arena.offsetWidth;
    arena.classList.add(...cls);
    const sparks = Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg;--c:${correct ? col : state.el[2]}"></i>`).join("");
    fx.innerHTML = `<span class="name-banner" style="--c:${col}">${correct ? `${icon} Chiêu ${QUESTION_LABELS[opt]}!` : `${state.el[1]} Phản đòn hệ ${state.el[0]}!`}</span>
      <span class="proj ${correct ? "go-enemy" : "go-player"}" style="--c:${correct ? col : state.el[2]}">${correct ? icon : state.el[1]}</span>
      <span class="burst ${correct ? "at-enemy" : "at-player"}">${sparks}</span><span class="flash" style="--c:${correct ? col : state.el[2]}"></span>
      <span class="dmg ${correct ? "to-enemy good" : "to-player bad"}">${correct ? (run.correct >= run.questions.length ? "K.O.!" : "Hiệu quả! -1") : "-1 HP 💔"}</span>`;
    const hb = $("plHp").parentElement; hb.classList.remove("shake"); if (!correct) { void hb.offsetWidth; hb.classList.add("shake"); }
    clearTimeout(fxTimer);
    fxTimer = setTimeout(() => { arena.classList.remove(...cls); fx.innerHTML = ""; }, 1250);
  }

  // ---------- Shop ----------
  function listFor(t) { return t === "outfit" ? OUTFITS : t === "pet" ? PETS : ACCS; }
  function renderShop() {
    ensure();
    $("shopCoins").textContent = progress.coins;
    drawCharacter($("pvAvatar"), $("pvPet"));
    document.querySelectorAll("#shopTabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
    $("shopGrid").innerHTML = listFor(tab).map((it) => {
      const owned = progress.owned[tab].includes(it.id), worn = progress.equipped[tab] === it.id;
      const thumb = tab === "outfit" ? avatarSVG(it) : tab === "pet" ? it.icon : `<span class="thumb-emoji">${it.icon}</span>`;
      const label = worn ? "Đang dùng ✓" : owned ? "Mặc" : `🪙 ${it.price}`;
      const dis = worn || (!owned && progress.coins < it.price);
      return `<button class="shop-item ${worn ? "worn" : ""}" data-id="${it.id}" ${dis ? "disabled" : ""} type="button"><div class="thumb">${thumb}</div><strong>${it.name}</strong><span class="price ${owned ? "own" : ""}">${label}</span></button>`;
    }).join("");
  }
  function openShop() { tab = "outfit"; renderShop(); showScreen("shopScreen"); }
  function clickItem(id) {
    const it = find(listFor(tab), id);
    if (!progress.owned[tab].includes(id)) {
      if (progress.coins < it.price) return notify("Chưa đủ xu. Hãy chiến đấu thêm nhé!");
      progress.coins -= it.price;
      progress.owned[tab].push(id);
      notify(`Đã mua ${it.name}!`);
    }
    progress.equipped[tab] = id;
    saveState();
    renderChip();
    renderShop();
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("shopButtonTop").addEventListener("click", openShop);
    $("shopBack").addEventListener("click", () => { renderHome(); showScreen("homeScreen"); });
    $("shopTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; renderShop(); } });
    $("shopGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) clickItem(b.dataset.id); });
    renderChip();
    const ha = document.querySelector(".hero-art");
    if (ha) {
      const pick = [BOSSES[Math.floor(Math.random() * BOSSES.length)], 1 + Math.floor(Math.random() * 45), 46 + Math.floor(Math.random() * 44)];
      ha.innerHTML = '<div class="hero-orbit orbit-a"></div><div class="hero-orbit orbit-b"></div>' + pick.map((n, i) => sprite(n).replace('class="cr"', `class="cr ha ha${i + 1}"`)).join("") + `<div class="hero-art-label">LINH THÚ ${elOf(pick[0])[0].toUpperCase()} <b>#${pick[0]}</b></div>`;
    }
    const sb = document.querySelector(".stat-grid");
    if (sb) {
      const strip = ALL.map((n) => sprite(n)).join("");
      sb.insertAdjacentHTML("beforebegin", `<section class="parade" aria-label="90 linh thú"><div class="track">${strip}${strip}</div></section>`);
    }
  });

  window.Battle = { start, sync, hit, renderChip, openShop };
})();
