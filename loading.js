const loadingScreen = document.getElementById('loadingScreen');
const loadingText = document.getElementById('loadingText');
const loadingActions = document.getElementById('loadingActions');
const retryBtn = document.getElementById('retryBtn');
const appRoot = document.getElementById('appRoot');

let receivedAnyStatus = false;
let readyDispatched = false;

// The startup funnel, in order. Each map key matches a <li data-step="…">
// in the loading screen markup.
const STEP_ORDER = ['check', 'server', 'wait', 'models'];
const stepEls = {};
document.querySelectorAll('#loadingSteps li').forEach((li) => {
  stepEls[li.dataset.step] = li;
});

function setStep(stepId, state) {
  const el = stepEls[stepId];
  if (el) el.dataset.state = state;
}

// Marks every step before `stepId` as done and makes `stepId` active.
// Steps already flagged as errored are left untouched so an error stays
// visible instead of being overwritten by a later progress update.
function advanceTo(stepId) {
  const idx = STEP_ORDER.indexOf(stepId);
  if (idx === -1) return;
  STEP_ORDER.forEach((id, i) => {
    if (i < idx && stepEls[id] && stepEls[id].dataset.state !== 'error') {
      stepEls[id].dataset.state = 'done';
    }
  });
  if (stepEls[stepId] && stepEls[stepId].dataset.state !== 'done') {
    stepEls[stepId].dataset.state = 'active';
  }
}

function dispatchReady() {
  if (readyDispatched) return;
  readyDispatched = true;
  window.dispatchEvent(new CustomEvent('ollama-ready'));
}

function showApp() {
  clearWatchdog();
  stepEls.models && (stepEls.models.dataset.state = 'done');
  loadingScreen.classList.add('hide');
  appRoot.classList.remove('hidden');
  setTimeout(() => {
    loadingScreen.style.display = 'none';
  }, 300);
}

function showStuckError() {
  loadingText.textContent =
    "Nothing's happening — the app may have failed to start its background checks. Try Retry, or restart the app.";
  loadingScreen.classList.add('error');
  loadingActions.classList.add('show');
}

// If we never hear back from the main process at all, don't leave the
// screen frozen forever. Kept longer than waitForServer's own ~30s
// timeout in main.js so this doesn't false-trigger during a normal wait.
let watchdog = null;
function armWatchdog(ms = 35000) {
  clearWatchdog();
  watchdog = setTimeout(showStuckError, ms);
}
function clearWatchdog() {
  if (watchdog) clearTimeout(watchdog);
  watchdog = null;
}

// Safety net for the "Loading your models" step: model listing is a quick
// local call, but if it ever stalls we still reveal the app rather than
// leaving the user staring at a spinner forever.
let modelsTimeout = null;
function armModelsTimeout(ms = 15000) {
  if (modelsTimeout) clearTimeout(modelsTimeout);
  modelsTimeout = setTimeout(finishLoading, ms);
}

// Called by the renderer (chatbot.js) once it has finished listing models.
function finishLoading() {
  if (modelsTimeout) clearTimeout(modelsTimeout);
  modelsTimeout = null;
  showApp();
}
window.__finishLoading = finishLoading;

function applyStatus(data) {
  receivedAnyStatus = true;
  clearWatchdog();
  if (loadingText && data.message) loadingText.textContent = data.message;

  if (data.step) advanceTo(data.step);

  if (data.error) {
    if (data.step) setStep(data.step, 'error');
    loadingScreen.classList.add('error');
    loadingActions.classList.add('show');
    return;
  }

  loadingScreen.classList.remove('error');
  loadingActions.classList.remove('show');

  if (data.ready) {
    // Server is up. Kick off model loading in the renderer; the app is
    // revealed once that finishes (finishLoading) or the safety net fires.
    advanceTo('models');
    dispatchReady();
    armModelsTimeout();
  } else {
    // Still in progress — re-arm in case the next step stalls too.
    armWatchdog();
  }
}
window.__applyOllamaStatus = applyStatus;

retryBtn.addEventListener('click', () => {
  loadingScreen.classList.remove('error');
  loadingActions.classList.remove('show');
  STEP_ORDER.forEach((id) => setStep(id, 'pending'));
  readyDispatched = false;
  loadingText.textContent = 'Checking again…';
  if (window.ollamaBridge) {
    armWatchdog();
    window.ollamaBridge.retry();
  } else {
    // No bridge — nothing we can trigger from here, just wait and see
    // if a status shows up (e.g. via the injection fallback again).
    armWatchdog(8000);
  }
});

if (window.ollamaBridge) {
  armWatchdog();
  window.ollamaBridge.onStatus(applyStatus);
} else {
  // Bridge missing could mean: (a) this page is open directly in a
  // regular browser tab with no Electron at all, or (b) we're in
  // Electron but the preload script failed — in which case main.js's
  // executeJavaScript fallback should still call applyStatus shortly.
  // Give it a moment before assuming we're truly outside Electron.
  armWatchdog(6000);
  setTimeout(() => {
    if (!receivedAnyStatus) {
      dispatchReady();
      showApp();
    }
  }, 1500);
}
