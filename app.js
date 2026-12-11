const STORAGE_KEY = "playfest_session_v1";
const DEFAULT_THEME_KEY = "personalizado";

const DEFAULT_THEME_META = {
  label: "Padrão",
  svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2 2"/></svg>`
};

const THEMES_META = {
  natal: {
    label: "Natal",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 .9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3Z"/><path d="M12 7 7 13h3l-4 5h12l-4-5h3Z"/><path d="M12 18v4"/></svg>`
  },
  "ano-novo": {
    label: "Ano Novo",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/><circle cx="12" cy="12" r="2.2"/></svg>`
  },
  carnaval: {
    label: "Carnaval",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10c2-3 5-4 8-2l2 1.5L14 8c3-2 6-1 8 2-1 5-3.5 8-6.5 8-1.8 0-2.8-1-3.5-2.5C11.3 17 10.3 18 8.5 18 5.5 18 3 15 2 10Z"/><path d="M6.5 11.5h2"/><path d="M15.5 11.5h2"/></svg>`
  },
  pascoa: {
    label: "Páscoa",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V4.5a2 2 0 0 1 3.8-.8"/><path d="M15 11V4.5a2 2 0 0 0-3.8-.8"/><path d="M12 21c4.2 0 7-2.6 7-6 0-3-2.4-5-7-5s-7 2-7 5c0 3.4 2.8 6 7 6Z"/><circle cx="9.5" cy="14.5" r=".6" fill="currentColor"/><circle cx="14.5" cy="14.5" r=".6" fill="currentColor"/><path d="M11 17h2l-1 1Z"/></svg>`
  },
  aniversario: {
    label: "Aniversário",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M12 11V7"/><path d="M12 4.5a1.5 1.5 0 0 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>`
  },
  "festa-junina": {
    label: "Festa Junina",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 2.5 4 4.5 4 7.5a4 4 0 1 1-8 0c0-2 1-3.8 2-5.2.5 1.2 1.2 2 2 2.2 0-1.5 0-3 0-4.5Z"/><path d="m5 21 14-4"/><path d="m5 17 14 4"/></svg>`
  },
  halloween: {
    label: "Halloween",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5V3c0-1 .8-1.5 1.8-1.5"/><path d="M12 20c5 0 8.5-3 8.5-7s-3.5-7-8.5-7-8.5 3-8.5 7 3.5 7 8.5 7Z"/><path d="m8.5 11.5 1.5-1.5 1 1.5Z" fill="currentColor"/><path d="m13 11.5 1-1.5 1.5 1.5Z" fill="currentColor"/><path d="M8.5 15.5c1.2 1.2 5.8 1.2 7 0"/></svg>`
  },
  personalizado: {
    label: "Personalizado",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".7" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".7" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".7" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".7" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`
  }
};

const createInitialState = () => ({
  isEventActive: false,
  eventTitle: "PlayFest",
  theme: DEFAULT_THEME_KEY,
  customColors: { primary: "#6c5ce7", accent: "#fd79a8", bg: "#f5f6fa" },
  boardSize: 1,
  participants: [],
  roundPlayedParticipants: [],
  mainChallenges: [],
  secondaryChallenges: [],
  boardCards: [],
  selectedParticipant: null,
  hasPickedCardInTurn: false,
  activeScreen: "setup"
});

let state = loadState();
let drawAnimationTimer = null;
const dom = {};

// ==================== ALERTAS NA TELA ====================
const ALERT_ICONS = {
  warning: `<svg class="icon screen-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  error: `<svg class="icon screen-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`,
  success: `<svg class="icon screen-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  info: `<svg class="icon screen-alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
};

function showAlert(message, type = "info", duration = 5000) {
  const container = dom.screenAlertContainer;
  if (!container) return;

  const alertEl = document.createElement("div");
  alertEl.className = `screen-alert alert-${type}`;
  alertEl.setAttribute("role", "alert");
  alertEl.innerHTML = `
    <div class="screen-alert-body">
      ${ALERT_ICONS[type] || ALERT_ICONS.info}
      <span>${escapeHtml(message)}</span>
    </div>
    <button type="button" class="screen-alert-close" aria-label="Fechar aviso">&times;</button>
  `;

  const dismiss = () => alertEl.remove();
  alertEl.querySelector(".screen-alert-close").addEventListener("click", dismiss);

  container.appendChild(alertEl);
  if (duration > 0) {
    setTimeout(dismiss, duration);
  }
}

// ==================== PERSISTÊNCIA (SESSION STORAGE) ====================
function saveState() {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    return { ...createInitialState(), ...JSON.parse(raw) };
  } catch {
    return createInitialState();
  }
}

// ==================== CONFETES LEVES ====================
function launchConfetti() {
  const canvas = dom.confettiCanvas;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const styles = getComputedStyle(document.body);
  const colors = [
    styles.getPropertyValue("--primary").trim() || "#6c5ce7",
    styles.getPropertyValue("--accent").trim() || "#fd79a8",
    "#ffd166",
    "#06d6a0",
    "#ffffff"
  ];

  const pieces = Array.from({ length: 75 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 180,
    y: canvas.height * 0.42,
    vx: (Math.random() - 0.5) * 14,
    vy: Math.random() * -12 - 4,
    size: Math.random() * 7 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    alpha: 1
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let hasActivePieces = false;
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.38;
      p.rot += p.vRot;
      p.alpha -= 0.012;
      if (p.alpha > 0) {
        hasActivePieces = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });
    if (hasActivePieces) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  requestAnimationFrame(frame);
}

// ==================== EMBARALHAMENTO (SHUFFLE-BAG) ====================
function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildBalancedList(sourceList, targetCount) {
  if (!sourceList.length) return Array(targetCount).fill("Desafio livre!");
  const result = [];
  let bag = [];
  while (result.length < targetCount) {
    if (bag.length === 0) bag = shuffleArray(sourceList);
    result.push(bag.pop());
  }
  return result;
}

function generateBoardCards(size, mainList, secondaryList) {
  const filledMain = buildBalancedList(mainList, size);
  const filledSecondary = buildBalancedList(secondaryList, size);

  const pairs = Array.from({ length: size }, (_, idx) => ({
    mainChallenge: filledMain[idx],
    secondaryChallenge: filledSecondary[idx]
  }));

  return shuffleArray(pairs).map((pair, idx) => ({
    number: idx + 1,
    mainChallenge: pair.mainChallenge,
    secondaryChallenge: pair.secondaryChallenge,
    isOpened: false,
    openedBy: null
  }));
}

function isBoardCompleted() {
  return state.boardCards.length > 0 && state.boardCards.every((card) => card.isOpened);
}

// ==================== TEMAS ====================
function applyTheme() {
  document.body.setAttribute("data-theme", state.theme);

  if (state.theme === "personalizado") {
    document.body.style.setProperty("--primary", state.customColors.primary);
    document.body.style.setProperty("--accent", state.customColors.accent);
    document.body.style.setProperty("--bg", state.customColors.bg);
  } else {
    document.body.style.removeProperty("--primary");
    document.body.style.removeProperty("--accent");
    document.body.style.removeProperty("--bg");
  }

  const themeMeta = THEMES_META[state.theme] || DEFAULT_THEME_META;
  dom.themeIconBadge.innerHTML = themeMeta.svg;
  dom.headerThemeLabel.textContent = `Tema: ${themeMeta.label}`;
  dom.headerEventTitle.textContent = state.eventTitle || "PlayFest";

  dom.customThemePanel.classList.toggle("hidden", state.theme !== "personalizado");
}

// ==================== RENDERIZAÇÃO DE TELAS ====================
function renderApp() {
  if (state.activeScreen === "board" && !state.selectedParticipant) {
    state.activeScreen = state.isEventActive ? "draw" : "setup";
    saveState();
  }

  dom.screenSetup.classList.toggle("hidden", state.activeScreen !== "setup");
  dom.screenDraw.classList.toggle("hidden", state.activeScreen !== "draw");
  dom.screenBoard.classList.toggle("hidden", state.activeScreen !== "board");
  dom.topbarLiveActions.classList.toggle("hidden", !state.isEventActive);

  applyTheme();
  renderSetupScreen();
  renderDrawScreen();
  renderBoardScreen();
}

function renderSetupScreen() {
  dom.inputEventTitle.value = state.eventTitle;
  dom.inputBoardSize.value = state.boardSize;
  dom.selectTheme.value = state.theme;
  dom.inputCustomPrimary.value = state.customColors.primary;
  dom.inputCustomAccent.value = state.customColors.accent;
  dom.inputCustomBg.value = state.customColors.bg;

  dom.setupParticipantsCount.textContent = state.participants.length;
  dom.liveParticipantsCount.textContent = state.participants.length;
  dom.countMainChallenges.textContent = state.mainChallenges.length;
  dom.limitMainChallenges.textContent = state.boardSize;
  if (dom.hintLimitMainChallenges) {
    dom.hintLimitMainChallenges.textContent = state.boardSize;
  }
  dom.countSecondaryChallenges.textContent = state.secondaryChallenges.length;

  dom.setupParticipantsList.innerHTML = state.participants
    .map(
      (name, index) => `
      <li class="chip-item">
        <span>${escapeHtml(name)}</span>
        <button type="button" class="remove-btn" data-action="remove-participant" data-index="${index}" aria-label="Remover participante">&times;</button>
      </li>`
    )
    .join("");

  const buildChallengeItems = (items, type) =>
    items
      .map(
        (text, index) => `
        <li>
          <span>${escapeHtml(text)}</span>
          <button type="button" class="remove-btn" data-action="remove-challenge" data-type="${type}" data-index="${index}" aria-label="Remover desafio">&times;</button>
        </li>`
      )
      .join("");

  dom.listMainChallenges.innerHTML = buildChallengeItems(state.mainChallenges, "main");
  dom.listSecondaryChallenges.innerHTML = buildChallengeItems(state.secondaryChallenges, "secondary");
}

function renderDrawScreen() {
  const openedCount = state.boardCards.filter((c) => c.isOpened).length;
  dom.openedCardsCount.textContent = openedCount;
  dom.totalCardsCount.textContent = state.boardCards.length;

  const boardDone = isBoardCompleted();
  dom.gameOverBanner.classList.toggle("hidden", !boardDone);
  dom.drawActiveArea.classList.toggle("hidden", boardDone);

  if (boardDone) {
    dom.drawRoundBadge.textContent = "Todas as cartas foram reveladas — Fim de jogo";
    return;
  }

  const remaining = state.participants.filter((p) => !state.roundPlayedParticipants.includes(p));
  dom.drawRoundBadge.textContent = `Faltam ${remaining.length} de ${state.participants.length} participantes nesta rodada`;

  if (state.selectedParticipant) {
    dom.drawResultName.textContent = state.selectedParticipant;
    dom.drawDisplayBox.classList.add("winner");
    dom.drawPostActions.classList.remove("hidden");
    dom.btnDrawParticipant.classList.add("hidden");
  } else {
    dom.drawResultName.textContent = "Clique para sortear";
    dom.drawDisplayBox.classList.remove("winner");
    dom.drawPostActions.classList.add("hidden");
    dom.btnDrawParticipant.classList.remove("hidden");
  }
}

function renderBoardScreen() {
  dom.boardActiveParticipant.textContent = state.selectedParticipant || "—";
  dom.boardHeading.textContent = state.hasPickedCardInTurn
    ? "Quadro atual de desafios"
    : "Escolha um número do quadro";
  dom.boardTurnNotice.classList.toggle("hidden", !state.hasPickedCardInTurn);

  dom.btnBackToDraw.classList.toggle("btn-primary", state.hasPickedCardInTurn);
  dom.btnBackToDraw.classList.toggle("btn-secondary", !state.hasPickedCardInTurn);

  dom.boardCardsGrid.innerHTML = state.boardCards
    .map((card) => {
      if (card.isOpened) {
        return `
          <div class="board-card opened" data-card-number="${card.number}">
            <span class="card-num">#${card.number}</span>
            <span class="card-owner">${escapeHtml(card.openedBy || "")}</span>
            <span class="card-status">${escapeHtml(card.mainChallenge)} / ${escapeHtml(card.secondaryChallenge)}</span>
          </div>`;
      }
      const lockedClass = state.hasPickedCardInTurn ? "locked" : "";
      const subLabel = state.hasPickedCardInTurn ? "Bloqueada" : "Virar carta";
      return `
        <div class="board-card closed ${lockedClass}" data-card-number="${card.number}">
          <span class="card-num">${card.number}</span>
          <small>${subLabel}</small>
        </div>`;
    })
    .join("");
}

function renderLiveParticipantsModal() {
  dom.liveParticipantsList.innerHTML = state.participants
    .map(
      (name, index) => `
      <li class="chip-item">
        <span>${escapeHtml(name)}</span>
        <button type="button" class="remove-btn" data-action="remove-participant" data-index="${index}" aria-label="Remover participante">&times;</button>
      </li>`
    )
    .join("");
}

// ==================== AÇÕES DE DADOS ====================
function addParticipant(name) {
  const clean = name.trim();
  if (!clean) return;
  if (!state.participants.includes(clean)) {
    state.participants.push(clean);
    saveState();
  }
}

function removeParticipant(index) {
  const removed = state.participants.splice(index, 1)[0];
  state.roundPlayedParticipants = state.roundPlayedParticipants.filter((name) => name !== removed);
  if (state.selectedParticipant === removed) {
    state.selectedParticipant = null;
    state.hasPickedCardInTurn = false;
  }
  saveState();
  renderApp();
  renderLiveParticipantsModal();
}

function addChallenge(type, text, silentLimit = false) {
  const clean = text.trim();
  if (!clean) return false;

  if (type === "main") {
    if (state.mainChallenges.length >= state.boardSize) {
      if (!silentLimit) {
        showAlert(
          `A quantidade de desafios principais não pode ser maior que os ${state.boardSize} números disponíveis no quadro.`,
          "warning"
        );
      }
      return false;
    }
    state.mainChallenges.push(clean);
  } else {
    state.secondaryChallenges.push(clean);
  }

  saveState();
  return true;
}

function removeChallenge(type, index) {
  if (type === "main") state.mainChallenges.splice(index, 1);
  else state.secondaryChallenges.splice(index, 1);
  saveState();
  renderSetupScreen();
}

// ==================== LEITURA DE EXCEL (SHEETJS) ====================
function readExcelRows(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: "array" });
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" });
    callback(rows);
  };
  reader.readAsArrayBuffer(file);
}

// ==================== SORTEIO & CARTAS ====================
function startDrawAnimation() {
  if (isBoardCompleted()) {
    showAlert("Todas as cartas de desafio já acabaram! A brincadeira foi encerrada.", "info");
    renderDrawScreen();
    return;
  }

  if (state.participants.length === 0) {
    showAlert("Adicione pelo menos 1 participante para sortear!", "warning");
    return;
  }

  let pool = state.participants.filter((p) => !state.roundPlayedParticipants.includes(p));
  if (pool.length === 0) {
    state.roundPlayedParticipants = [];
    pool = [...state.participants];
  }

  dom.drawDisplayBox.classList.remove("winner");
  dom.drawDisplayBox.classList.add("spinning");

  let ticks = 0;
  clearInterval(drawAnimationTimer);
  drawAnimationTimer = setInterval(() => {
    const randomName = state.participants[Math.floor(Math.random() * state.participants.length)];
    dom.drawResultName.textContent = randomName;
    ticks++;

    if (ticks >= 18) {
      clearInterval(drawAnimationTimer);
      dom.drawDisplayBox.classList.remove("spinning");
      state.selectedParticipant = pool[Math.floor(Math.random() * pool.length)];
      state.hasPickedCardInTurn = false;
      saveState();
      renderDrawScreen();
      launchConfetti();
    }
  }, 75);
}

function openChallengeCard(cardNumber) {
  if (!state.selectedParticipant) {
    showAlert("Sorteie um participante primeiro antes de escolher uma carta!", "warning");
    state.activeScreen = "draw";
    saveState();
    renderApp();
    return;
  }

  const card = state.boardCards.find((c) => c.number === cardNumber);
  if (!card) return;

  if (!card.isOpened && state.hasPickedCardInTurn) {
    return;
  }

  if (!card.isOpened) {
    card.isOpened = true;
    card.openedBy = state.selectedParticipant;
    state.hasPickedCardInTurn = true;
    if (!state.roundPlayedParticipants.includes(state.selectedParticipant)) {
      state.roundPlayedParticipants.push(state.selectedParticipant);
    }
    saveState();
    renderBoardScreen();
  }

  dom.modalChallengeNumber.textContent = card.number;
  dom.modalParticipantName.textContent = card.openedBy || state.selectedParticipant;
  dom.modalMainChallengeText.textContent = card.mainChallenge;
  dom.modalSecondaryChallengeText.textContent = card.secondaryChallenge;
  dom.modalChallenge.classList.remove("hidden");
}

function openResetConfirmation() {
  dom.modalConfirmReset.classList.remove("hidden");
}

function executeResetEvent() {
  dom.modalConfirmReset.classList.add("hidden");
  sessionStorage.removeItem(STORAGE_KEY);
  state = createInitialState();
  renderApp();
  showAlert("Evento encerrado e configurações reiniciadas.", "info");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// ==================== INICIALIZAÇÃO & EVENTOS ====================
function cacheDomElements() {
  const ids = [
    "screenAlertContainer", "confettiCanvas", "themeIconBadge", "headerThemeLabel",
    "headerEventTitle", "topbarLiveActions", "btnManageParticipants", "liveParticipantsCount",
    "btnEndEvent", "screenSetup", "inputEventTitle", "inputBoardSize", "selectTheme",
    "customThemePanel", "inputCustomPrimary", "inputCustomAccent", "inputCustomBg",
    "setupParticipantsCount", "inputParticipantName", "btnAddParticipant", "inputParticipantsExcel",
    "setupParticipantsList", "countMainChallenges", "limitMainChallenges", "hintLimitMainChallenges",
    "countSecondaryChallenges", "tabMainChallenges", "tabSecondaryChallenges", "inputMainChallenge",
    "btnAddMainChallenge", "listMainChallenges", "inputSecondaryChallenge", "btnAddSecondaryChallenge",
    "listSecondaryChallenges", "inputChallengesExcel", "btnStartEvent", "screenDraw", "drawRoundBadge",
    "gameOverBanner", "btnEndEventFromDraw", "drawActiveArea", "drawDisplayBox", "drawResultName",
    "btnDrawParticipant", "drawPostActions", "btnRedrawParticipant", "btnOpenBoard",
    "openedCardsCount", "totalCardsCount", "screenBoard", "boardActiveParticipant", "boardHeading",
    "boardTurnNotice", "btnBackToDraw", "boardCardsGrid", "modalChallenge", "modalChallengeNumber",
    "btnCloseChallengeModal", "modalParticipantName", "modalMainChallengeText",
    "modalSecondaryChallengeText", "btnConfirmChallenge", "modalParticipants",
    "btnCloseParticipantsModal", "inputLiveParticipant", "btnAddLiveParticipant",
    "liveParticipantsList", "modalConfirmReset", "btnCancelResetModal", "btnCancelReset",
    "btnConfirmReset"
  ];
  ids.forEach((id) => {
    dom[id] = document.getElementById(id);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cacheDomElements();

  dom.inputEventTitle.addEventListener("input", (e) => {
    state.eventTitle = e.target.value;
    saveState();
    applyTheme();
  });

  dom.inputBoardSize.addEventListener("change", (e) => {
    state.boardSize = Math.max(1, Math.min(100, Number(e.target.value) || 12));
    saveState();
    renderSetupScreen();
  });

  dom.selectTheme.addEventListener("change", (e) => {
    state.theme = e.target.value;
    saveState();
    applyTheme();
  });

  [dom.inputCustomPrimary, dom.inputCustomAccent, dom.inputCustomBg].forEach((input) => {
    input.addEventListener("input", () => {
      state.customColors = {
        primary: dom.inputCustomPrimary.value,
        accent: dom.inputCustomAccent.value,
        bg: dom.inputCustomBg.value
      };
      saveState();
      applyTheme();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.tab;
      dom.tabMainChallenges.classList.toggle("hidden", tab !== "main");
      dom.tabSecondaryChallenges.classList.toggle("hidden", tab !== "secondary");
    });
  });

  const handleAddParticipant = () => {
    addParticipant(dom.inputParticipantName.value);
    dom.inputParticipantName.value = "";
    renderSetupScreen();
  };
  dom.btnAddParticipant.addEventListener("click", handleAddParticipant);
  dom.inputParticipantName.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAddParticipant();
  });

  const handleAddMainChallenge = () => {
    if (addChallenge("main", dom.inputMainChallenge.value)) {
      dom.inputMainChallenge.value = "";
    }
    renderSetupScreen();
  };
  dom.btnAddMainChallenge.addEventListener("click", handleAddMainChallenge);
  dom.inputMainChallenge.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAddMainChallenge();
  });

  const handleAddSecondaryChallenge = () => {
    addChallenge("secondary", dom.inputSecondaryChallenge.value);
    dom.inputSecondaryChallenge.value = "";
    renderSetupScreen();
  };
  dom.btnAddSecondaryChallenge.addEventListener("click", handleAddSecondaryChallenge);
  dom.inputSecondaryChallenge.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAddSecondaryChallenge();
  });

  document.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-action]");
    if (removeBtn) {
      const action = removeBtn.dataset.action;
      const index = Number(removeBtn.dataset.index);
      if (action === "remove-participant") removeParticipant(index);
      if (action === "remove-challenge") removeChallenge(removeBtn.dataset.type, index);
      return;
    }

    const boardCard = e.target.closest(".board-card[data-card-number]");
    if (boardCard) {
      openChallengeCard(Number(boardCard.dataset.cardNumber));
    }
  });

  dom.inputParticipantsExcel.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    readExcelRows(file, (rows) => {
      rows.forEach((row) => {
        const value = String(row[0] || "").trim();
        if (value && value.toLowerCase() !== "participante" && value.toLowerCase() !== "nome") {
          addParticipant(value);
        }
      });
      renderSetupScreen();
      e.target.value = "";
    });
  });

  dom.inputChallengesExcel.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    readExcelRows(file, (rows) => {
      let skippedMain = 0;
      rows.forEach((row, idx) => {
        const mainText = String(row[0] || "").trim();
        const secondaryText = String(row[1] || "").trim();
        if (idx === 0 && (mainText.toLowerCase().includes("principal") || secondaryText.toLowerCase().includes("secund"))) {
          return;
        }
        if (mainText && !addChallenge("main", mainText, true)) {
          skippedMain++;
        }
        if (secondaryText) {
          addChallenge("secondary", secondaryText);
        }
      });
      renderSetupScreen();
      if (skippedMain > 0) {
        showAlert(
          `Limite atingido: ${skippedMain} desafio(s) principal(is) da planilha foram ignorados porque o quadro possui apenas ${state.boardSize} número(s).`,
          "warning"
        );
      }
      e.target.value = "";
    });
  });

  dom.btnStartEvent.addEventListener("click", () => {
    if (state.participants.length === 0) {
      showAlert("Inclua pelo menos 1 participante antes de iniciar.", "warning");
      return;
    }
    if (state.mainChallenges.length === 0 && state.secondaryChallenges.length === 0) {
      showAlert("Inclua pelo menos 1 desafio antes de iniciar.", "warning");
      return;
    }
    if (state.mainChallenges.length > state.boardSize) {
      showAlert(
        `Você cadastrou ${state.mainChallenges.length} desafios principais, mas o quadro só tem ${state.boardSize} números. Aumente a quantidade no quadro ou remova os excedentes.`,
        "error"
      );
      return;
    }

    state.isEventActive = true;
    state.selectedParticipant = null;
    state.hasPickedCardInTurn = false;
    state.roundPlayedParticipants = [];
    state.boardCards = generateBoardCards(state.boardSize, state.mainChallenges, state.secondaryChallenges);
    state.activeScreen = "draw";
    saveState();
    renderApp();
  });

  dom.btnDrawParticipant.addEventListener("click", startDrawAnimation);
  dom.btnRedrawParticipant.addEventListener("click", startDrawAnimation);

  dom.btnOpenBoard.addEventListener("click", () => {
    if (!state.selectedParticipant) return;
    state.activeScreen = "board";
    saveState();
    renderApp();
  });

  dom.btnBackToDraw.addEventListener("click", () => {
    state.selectedParticipant = null;
    state.hasPickedCardInTurn = false;
    state.activeScreen = "draw";
    saveState();
    renderApp();
    if (isBoardCompleted()) {
      showAlert("Todas as cartas de desafio acabaram! A brincadeira foi encerrada.", "success");
    }
  });

  dom.btnCloseChallengeModal.addEventListener("click", () => {
    dom.modalChallenge.classList.add("hidden");
  });

  dom.btnConfirmChallenge.addEventListener("click", () => {
    dom.modalChallenge.classList.add("hidden");
    state.selectedParticipant = null;
    state.hasPickedCardInTurn = false;
    state.activeScreen = "draw";
    saveState();
    renderApp();

    if (isBoardCompleted()) {
      showAlert("Todas as cartas de desafio do quadro acabaram! Fim de jogo.", "success");
    }
  });

  dom.btnManageParticipants.addEventListener("click", () => {
    renderLiveParticipantsModal();
    dom.modalParticipants.classList.remove("hidden");
  });

  dom.btnCloseParticipantsModal.addEventListener("click", () => {
    dom.modalParticipants.classList.add("hidden");
  });

  const handleAddLiveParticipant = () => {
    addParticipant(dom.inputLiveParticipant.value);
    dom.inputLiveParticipant.value = "";
    renderSetupScreen();
    renderLiveParticipantsModal();
    renderDrawScreen();
  };
  dom.btnAddLiveParticipant.addEventListener("click", handleAddLiveParticipant);
  dom.inputLiveParticipant.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAddLiveParticipant();
  });

  dom.btnEndEvent.addEventListener("click", openResetConfirmation);
  dom.btnEndEventFromDraw.addEventListener("click", openResetConfirmation);

  const closeResetModal = () => dom.modalConfirmReset.classList.add("hidden");
  dom.btnCancelResetModal.addEventListener("click", closeResetModal);
  dom.btnCancelReset.addEventListener("click", closeResetModal);
  dom.btnConfirmReset.addEventListener("click", executeResetEvent);

  renderApp();
});