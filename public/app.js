import {
  HK_DISTRICTS,
  STYLE_OPTIONS,
  RANDOMNESS_LEVELS,
  AI_MODELS,
  resolveDistrict,
  timeToMinutes,
  calculateRecommendedStopCount,
  getChineseWeekday,
  generateLocalDemoItinerary,
} from './data/hkData.js';

const STORAGE_KEY = 'hk_random_itinerary_saved_v1';
const QUOTA_STORAGE_KEY = 'hk_random_itinerary_quota_v1';
const DAILY_NEURONS_LIMIT = 10000;
const MODEL_NEURON_COST = {
  '@cf/openai/gpt-oss-120b': 125,
  '@cf/qwen/qwen3.8-27b': 50,
  '@cf/google/gemma-4-26b-a4b-it': 35,
};

const state = {
  selectedStyles: new Set(['chill', 'arts']),
  currentTrip: null,
  currentRequestMeta: null,
  lockedStopIds: new Set(),
  revealedStopIds: new Set(),
  historyPlaces: [],
  isLoading: false,
};

// DOM References
const el = {
  form: document.getElementById('planner-form'),
  districtSelect: document.getElementById('district-select'),
  randomChips: document.querySelectorAll('.chip-random'),
  dateInput: document.getElementById('date-input'),
  weekdayDisplay: document.getElementById('weekday-display'),
  startTime: document.getElementById('start-time'),
  endTime: document.getElementById('end-time'),
  durationSummary: document.getElementById('duration-summary'),
  timeError: document.getElementById('time-error'),
  styleGrid: document.getElementById('style-grid'),
  customNote: document.getElementById('custom-note'),
  randomnessSlider: document.getElementById('randomness-slider'),
  randomnessBadge: document.getElementById('randomness-badge'),
  randomnessDesc: document.getElementById('randomness-desc'),
  surpriseToggle: document.getElementById('surprise-toggle'),
  modelSelect: document.getElementById('model-select'),
  btnGenerate: document.getElementById('btn-generate'),
  quotaBox: document.getElementById('ai-quota-box'),
  quotaRemaining: document.getElementById('ai-quota-remaining'),
  quotaFill: document.getElementById('ai-quota-fill'),
  quotaMeta: document.getElementById('ai-quota-meta'),

  emptyState: document.getElementById('empty-state'),
  loadingState: document.getElementById('loading-state'),
  loadingTitle: document.getElementById('loading-title'),
  errorState: document.getElementById('error-state'),
  errorMessage: document.getElementById('error-message'),
  btnErrorRetry: document.getElementById('btn-error-retry'),
  resultView: document.getElementById('result-view'),

  resultDistrictBadge: document.getElementById('result-district-badge'),
  resultDateBadge: document.getElementById('result-date-badge'),
  resultEngineBadge: document.getElementById('result-engine-badge'),
  resultTitle: document.getElementById('result-title'),
  resultSummary: document.getElementById('result-summary'),
  btnFullRoute: document.getElementById('btn-full-route'),
  btnRerollAll: document.getElementById('btn-reroll-all'),
  btnCopyText: document.getElementById('btn-copy-text'),
  btnSaveTrip: document.getElementById('btn-save-trip'),
  timelineContainer: document.getElementById('timeline-container'),

  btnOpenSaved: document.getElementById('btn-open-saved'),
  btnCloseSaved: document.getElementById('btn-close-saved'),
  savedCount: document.getElementById('saved-count'),
  savedDrawer: document.getElementById('saved-drawer'),
  savedBackdrop: document.getElementById('saved-drawer-backdrop'),
  savedList: document.getElementById('saved-list'),
  toast: document.getElementById('toast'),
};

// Google Maps URL Builders (100% Free, No API Key Required — Option 1)
function buildSinglePlaceUrl(mapQuery) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
}

function buildFullWalkingRouteUrl(stops) {
  if (!stops || stops.length === 0) return '#';
  if (stops.length === 1) return buildSinglePlaceUrl(stops[0].mapQuery);

  const origin = encodeURIComponent(stops[0].mapQuery);
  const destination = encodeURIComponent(stops[stops.length - 1].mapQuery);
  const middle = stops
    .slice(1, -1)
    .slice(0, 9) // Google Maps URL supports up to ~9 waypoints on mobile
    .map((s) => encodeURIComponent(s.mapQuery))
    .join('|');

  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=walking`;
  if (middle) {
    url += `&waypoints=${middle}`;
  }
  return url;
}

function buildTransitSegmentUrl(fromStop, toStop) {
  const origin = encodeURIComponent(fromStop.mapQuery);
  const destination = encodeURIComponent(toStop.mapQuery);
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=transit`;
}

// Toast Helper
let toastTimer = null;
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2600);
}

// Initialize Form Controls
function initDistrictSelect() {
  HK_DISTRICTS.forEach((group) => {
    const optgroup = document.createElement('optgroup');
    optgroup.label = `${group.region}（${group.districts.length} 區）`;
    group.districts.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      optgroup.appendChild(opt);
    });
    el.districtSelect.appendChild(optgroup);
  });
}

function initStyleGrid() {
  el.styleGrid.innerHTML = '';
  STYLE_OPTIONS.forEach((style) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `style-chip${state.selectedStyles.has(style.id) ? ' selected' : ''}`;
    btn.dataset.styleId = style.id;
    btn.innerHTML = `
      <span class="style-chip-title">${style.label}</span>
      <span class="style-chip-desc">${style.desc}</span>
    `;
    btn.addEventListener('click', () => {
      if (state.selectedStyles.has(style.id)) {
        if (state.selectedStyles.size > 1) {
          state.selectedStyles.delete(style.id);
        } else {
          showToast('請至少保留 1 個行程風格');
          return;
        }
      } else {
        if (state.selectedStyles.size >= 2) {
          const oldest = state.selectedStyles.values().next().value;
          state.selectedStyles.delete(oldest);
        }
        state.selectedStyles.add(style.id);
      }
      initStyleGrid();
    });
    el.styleGrid.appendChild(btn);
  });
}

function initModels() {
  el.modelSelect.innerHTML = '';
  AI_MODELS.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.label;
    el.modelSelect.appendChild(opt);
  });
}

function initDateDefaults() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  el.dateInput.value = `${yyyy}-${mm}-${dd}`;
  updateDateAndDurationUI();
}

function updateDateAndDurationUI() {
  const weekday = getChineseWeekday(el.dateInput.value);
  el.weekdayDisplay.textContent = weekday;

  const startMin = timeToMinutes(el.startTime.value);
  const endMin = timeToMinutes(el.endTime.value);
  const diff = endMin - startMin;

  if (diff < 90) {
    el.timeError.hidden = false;
    el.durationSummary.textContent = '請檢查時間';
    return false;
  }

  el.timeError.hidden = true;
  const hours = (diff / 60).toFixed(1).replace(/\.0$/, '');
  const stops = calculateRecommendedStopCount(diff);
  el.durationSummary.textContent = `${hours} 小時・約 ${stops} 站`;
  return true;
}

function updateRandomnessUI() {
  const level = Number(el.randomnessSlider.value) || 3;
  const info = RANDOMNESS_LEVELS[level];
  el.randomnessBadge.textContent = info.label;
  el.randomnessDesc.textContent = info.desc;
}

function syncRandomChipState() {
  const val = el.districtSelect.value;
  el.randomChips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.district === val);
  });
}

// View Switching
function setCanvasView(viewName) {
  el.emptyState.hidden = viewName !== 'empty';
  el.loadingState.hidden = viewName !== 'loading';
  el.errorState.hidden = viewName !== 'error';
  el.resultView.hidden = viewName !== 'result';
}

// Core Generation Flow
async function generateItinerary({ reroll = false, rerollIndex = -1 } = {}) {
  if (state.isLoading) return;
  if (!updateDateAndDurationUI()) {
    showToast('結束時間需比開始時間至少晚 1.5 小時');
    return;
  }

  const startMin = timeToMinutes(el.startTime.value);
  const endMin = timeToMinutes(el.endTime.value);
  const durationMinutes = endMin - startMin;
  const stopCount = calculateRecommendedStopCount(durationMinutes);
  const weekday = getChineseWeekday(el.dateInput.value);

  // If rerolling a single stop or keeping locked stops, preserve current district
  const hasLocked = state.lockedStopIds.size > 0 && state.currentTrip;
  const district =
    (rerollIndex >= 0 || (reroll && hasLocked)) && state.currentTrip
      ? state.currentTrip.district
      : resolveDistrict(el.districtSelect.value);

  const selectedStyleLabels = STYLE_OPTIONS.filter((s) => state.selectedStyles.has(s.id)).map(
    (s) => s.label
  );

  const lockedStops = [];
  if (state.currentTrip && (reroll || rerollIndex >= 0)) {
    state.currentTrip.stops.forEach((stop, idx) => {
      if (state.lockedStopIds.has(stop.id) && idx !== rerollIndex) {
        lockedStops.push({ ...stop, index: idx });
      }
    });
  }

  const payload = {
    district,
    date: el.dateInput.value,
    weekday,
    startTime: el.startTime.value,
    endTime: el.endTime.value,
    durationMinutes,
    stopCount,
    styles: selectedStyleLabels,
    styleIds: Array.from(state.selectedStyles),
    customNote: el.customNote.value.trim(),
    randomness: Number(el.randomnessSlider.value) || 3,
    surprise: el.surpriseToggle.checked,
    model: el.modelSelect.value,
    excludePlaces: reroll || rerollIndex >= 0 ? state.historyPlaces.slice(-18) : [],
    lockedStops,
    rerollIndex,
  };

  state.isLoading = true;
  el.btnGenerate.disabled = true;
  el.loadingTitle.textContent =
    rerollIndex >= 0
      ? `正在為你重抽「${district}」第 ${rerollIndex + 1} 站…`
      : `正在為你探索「${district}」隨機行程…`;
  setCanvasView('loading');

  try {
    let data = null;
    let resp = null;
    try {
      resp = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (networkErr) {
      // Only fall back to local demo when /api/generate itself is unreachable (e.g., opened as local static file)
      console.warn('API unreachable, using local demo engine:', networkErr);
      data = { mode: 'demo_required' };
    }

    if (resp) {
      let json = null;
      try {
        json = await resp.json();
      } catch {
        // Non-JSON response (e.g., 404 on static hosting without Pages Functions)
        if (resp.status === 404 || resp.status === 405) {
          data = { mode: 'demo_required' };
        } else {
          throw new Error(`伺服器回應異常 (${resp.status})`);
        }
      }

      if (json) {
        if (!resp.ok) {
          throw new Error(json.error || `Cloudflare AI 錯誤 (${resp.status})`);
        }
        data = json;
      }
    }

    if (!data || data.mode === 'demo_required') {
      // Slight natural delay for smooth UX transition
      await new Promise((r) => setTimeout(r, 450));
      data = generateLocalDemoItinerary({
        ...payload,
        styles: payload.styleIds,
      });
    }

    if (data.mode === 'cloudflare_ai') {
      recordAiQuotaUsage(data.modelUsed || payload.model);
    }

    state.currentTrip = data.itinerary;
    state.currentRequestMeta = {
      date: payload.date,
      weekday: payload.weekday,
      startTime: payload.startTime,
      endTime: payload.endTime,
      mode: data.mode,
      modelUsed: data.modelUsed,
    };

    // Track shown places so next re-roll avoids duplicates
    data.itinerary.stops.forEach((s) => {
      if (!state.historyPlaces.includes(s.name)) {
        state.historyPlaces.push(s.name);
      }
    });

    // Preserve locks for kept stops, reset revealed state for newly generated surprise stops
    const nextLocked = new Set();
    data.itinerary.stops.forEach((s) => {
      if (state.lockedStopIds.has(s.id)) nextLocked.add(s.id);
    });
    state.lockedStopIds = nextLocked;
    if (rerollIndex < 0) {
      state.revealedStopIds.clear();
    }

    renderItinerary();
    setCanvasView('result');

    if (window.innerWidth <= 960) {
      el.resultView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } catch (err) {
    const msg = err?.message || '暫時無法生成行程，請稍後再試。';
    if (/429|limit|quota|neuron/i.test(msg)) {
      markQuotaExhausted();
    }
    el.errorMessage.textContent = msg;
    setCanvasView('error');
  } finally {
    state.isLoading = false;
    el.btnGenerate.disabled = false;
  }
}

// Render Timeline & Map Links
function renderItinerary() {
  const trip = state.currentTrip;
  const meta = state.currentRequestMeta;
  if (!trip || !meta) return;

  el.resultDistrictBadge.textContent = trip.district;
  el.resultDateBadge.textContent = `${meta.date}（${meta.weekday}）${meta.startTime}–${meta.endTime}`;
  el.resultEngineBadge.textContent =
    meta.mode === 'cloudflare_ai'
      ? `Cloudflare AI・${meta.modelUsed.split('/').pop()}`
      : '本地示範模式（部署 Cloudflare 即啟用 AI）';

  el.resultTitle.textContent = trip.title;
  el.resultSummary.textContent = trip.summary;
  el.btnFullRoute.href = buildFullWalkingRouteUrl(trip.stops);

  el.timelineContainer.innerHTML = '';

  trip.stops.forEach((stop, index) => {
    // Transit connector between consecutive stops (Option 1: Per-segment MTR/Bus transit link)
    if (index > 0) {
      const prevStop = trip.stops[index - 1];
      const connector = document.createElement('div');
      connector.className = 'transit-connector';
      const prevHidden = prevStop.isSurprise && !state.revealedStopIds.has(prevStop.id);
      const currHidden = stop.isSurprise && !state.revealedStopIds.has(stop.id);
      if (prevHidden || currHidden) {
        connector.innerHTML = `
          <span class="transit-info">↓ ${escapeHtml(stop.travelFromPrev || '前往下一站')}</span>
          <span class="transit-info" style="font-size:0.76rem;color:var(--accent-surprise);">揭曉驚喜後顯示搭車路線</span>
        `;
      } else {
        const transitUrl = buildTransitSegmentUrl(prevStop, stop);
        connector.innerHTML = `
          <span class="transit-info">↓ ${escapeHtml(stop.travelFromPrev || '前往下一站')}</span>
          <a href="${transitUrl}" target="_blank" rel="noopener noreferrer" class="btn-transit-link">
            <span>搭車去下一站（港鐵／巴士）</span>
          </a>
        `;
      }
      el.timelineContainer.appendChild(connector);
    }

    const row = document.createElement('div');
    row.className = 'stop-row';

    const isLocked = state.lockedStopIds.has(stop.id);
    const isMysteryHidden = stop.isSurprise && !state.revealedStopIds.has(stop.id);

    const rail = document.createElement('div');
    rail.className = 'stop-rail';
    rail.innerHTML = `<div class="stop-index${stop.isSurprise ? ' surprise' : ''}">${String(
      index + 1
    ).padStart(2, '0')}</div>`;
    row.appendChild(rail);

    const card = document.createElement('div');
    card.className = `stop-card${isLocked ? ' locked' : ''}${
      isMysteryHidden ? ' surprise-mystery' : ''
    }`;

    if (isMysteryHidden) {
      card.innerHTML = `
        <div class="stop-card-top">
          <span class="stop-time-slot">${escapeHtml(stop.startTime)} – ${escapeHtml(stop.endTime)}</span>
          <div class="stop-badges">
            <span class="tag-surprise">條件內驚喜盲盒</span>
            <span class="tag-hours">營業 ${escapeHtml(stop.openTime)}–${escapeHtml(stop.closeTime)}</span>
          </div>
        </div>
        <h3 class="stop-name">神秘驚喜站點 #${index + 1}</h3>
        <p class="mystery-hint">${escapeHtml(stop.surpriseHint || '符合條件的隱藏彩蛋，點擊揭曉神秘好去處！')}</p>
        <div class="stop-actions">
          <button type="button" class="btn-reveal" data-action="reveal" data-stop-id="${escapeHtml(stop.id)}">
            揭曉驚喜站點
          </button>
          <button type="button" class="btn-card-action" data-action="reroll-one" data-index="${index}">
            換另一個驚喜
          </button>
        </div>
      `;
    } else {
      const mapUrl = buildSinglePlaceUrl(stop.mapQuery);
      card.innerHTML = `
        <div class="stop-card-top">
          <span class="stop-time-slot">${escapeHtml(stop.startTime)} – ${escapeHtml(stop.endTime)}</span>
          <div class="stop-badges">
            ${stop.isSurprise ? '<span class="tag-surprise">驚喜站點</span>' : ''}
            <span class="tag-category">${escapeHtml(stop.category)}</span>
            <span class="tag-hours">營業 ${escapeHtml(stop.openTime)}–${escapeHtml(stop.closeTime)}</span>
          </div>
        </div>
        <h3 class="stop-name">${escapeHtml(stop.name)}</h3>
        <p class="stop-reason">${escapeHtml(stop.reason)}</p>
        <p class="stop-address">地址：${escapeHtml(stop.address)} · ${escapeHtml(stop.hoursNote || '')}</p>
        <div class="stop-actions">
          <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-map">
            Google Maps 查看
          </a>
          <button type="button" class="btn-card-action${isLocked ? ' active-lock' : ''}" data-action="lock" data-stop-id="${escapeHtml(stop.id)}">
            ${isLocked ? '已鎖定此站' : '鎖定此站'}
          </button>
          <button type="button" class="btn-card-action" data-action="reroll-one" data-index="${index}">
            只重抽這站
          </button>
        </div>
      `;
    }

    row.appendChild(card);
    el.timelineContainer.appendChild(row);
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Copy Itinerary Text (WhatsApp friendly)
async function copyTripText() {
  const trip = state.currentTrip;
  const meta = state.currentRequestMeta;
  if (!trip || !meta) return;

  const lines = [
    `【隨機行程】${trip.title}`,
    `地區：香港 ${trip.district}`,
    `時間：${meta.date}（${meta.weekday}）${meta.startTime}–${meta.endTime}`,
    '',
  ];

  trip.stops.forEach((s, i) => {
    lines.push(
      `${i + 1}. ${s.startTime}–${s.endTime}｜${s.name}（${s.category}${s.isSurprise ? '・驚喜站' : ''}）`
    );
    lines.push(`   營業時間：${s.openTime}–${s.closeTime}`);
    lines.push(`   推介原因：${s.reason}`);
    lines.push(`   地圖：${buildSinglePlaceUrl(s.mapQuery)}`);
  });

  lines.push('');
  lines.push(`完整路線：${buildFullWalkingRouteUrl(trip.stops)}`);

  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    showToast('已複製行程文字，可直接貼去 WhatsApp！');
  } catch {
    showToast('複製失敗，請手動選取複製');
  }
}

// LocalStorage Saved Trips
function getSavedTrips() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setSavedTrips(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch {
    // ignore storage quota errors
  }
  updateSavedCount();
}

function updateSavedCount() {
  el.savedCount.textContent = String(getSavedTrips().length);
}

function saveCurrentTrip() {
  if (!state.currentTrip || !state.currentRequestMeta) return;
  const list = getSavedTrips();
  const entry = {
    savedId: `trip-${Date.now()}`,
    savedAt: new Date().toLocaleString('zh-HK'),
    trip: state.currentTrip,
    meta: state.currentRequestMeta,
  };
  list.unshift(entry);
  setSavedTrips(list);
  showToast('已收藏到本機紀錄！');
}

function renderSavedDrawer() {
  const list = getSavedTrips();
  el.savedList.innerHTML = '';

  if (list.length === 0) {
    el.savedList.innerHTML =
      '<p style="color:var(--ink-muted);font-size:0.88rem;text-align:center;margin-top:32px;">暫時未有收藏行程，抽到心水路線時按「收藏行程」即可保存。</p>';
    return;
  }

  list.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'saved-item';
    card.innerHTML = `
      <h3 class="saved-item-title">${escapeHtml(item.trip.title)}</h3>
      <p class="saved-item-meta">${escapeHtml(item.trip.district)} · ${escapeHtml(item.meta.date)} ${escapeHtml(item.meta.startTime)}–${escapeHtml(item.meta.endTime)} · ${item.trip.stops.length} 站</p>
      <div class="saved-item-actions">
        <button type="button" class="btn-secondary" data-saved-load="${escapeHtml(item.savedId)}">開啟查看</button>
        <button type="button" class="btn-card-action" data-saved-delete="${escapeHtml(item.savedId)}">刪除</button>
      </div>
    `;
    el.savedList.appendChild(card);
  });
}

function toggleSavedDrawer(open) {
  el.savedDrawer.hidden = !open;
  el.savedBackdrop.hidden = !open;
  if (open) renderSavedDrawer();
}

// AI Daily Quota Tracker (resets daily at 00:00 UTC = 08:00 Hong Kong Time)
let memoryQuota = null;

function getUtcDayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getQuotaState() {
  const todayUtc = getUtcDayKey();
  if (memoryQuota && memoryQuota.utcDay === todayUtc) {
    return { ...memoryQuota };
  }
  try {
    const raw = localStorage.getItem(QUOTA_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.utcDay === todayUtc) {
        memoryQuota = {
          utcDay: todayUtc,
          usedNeurons: Math.max(0, Number(parsed.usedNeurons) || 0),
          usedCalls: Math.max(0, Number(parsed.usedCalls) || 0),
        };
        return { ...memoryQuota };
      }
    }
  } catch {
    // ignore storage errors (e.g., Safari Private Browsing)
  }
  memoryQuota = { utcDay: todayUtc, usedNeurons: 0, usedCalls: 0 };
  return { ...memoryQuota };
}

function saveQuotaState(quota) {
  memoryQuota = { ...quota };
  try {
    localStorage.setItem(QUOTA_STORAGE_KEY, JSON.stringify(quota));
  } catch {
    // ignore storage errors
  }
}

function recordAiQuotaUsage(modelId) {
  const quota = getQuotaState();
  const cost = MODEL_NEURON_COST[modelId] || 100;
  quota.usedNeurons = Math.min(DAILY_NEURONS_LIMIT, quota.usedNeurons + cost);
  quota.usedCalls += 1;
  saveQuotaState(quota);
  updateQuotaUI();
}

function markQuotaExhausted() {
  const quota = getQuotaState();
  quota.usedNeurons = DAILY_NEURONS_LIMIT;
  saveQuotaState(quota);
  updateQuotaUI();
}

function updateQuotaUI() {
  if (!el.quotaBox || !el.quotaRemaining || !el.quotaFill || !el.quotaMeta) return;
  const quota = getQuotaState();
  const selectedModel = el.modelSelect.value || '@cf/openai/gpt-oss-120b';
  const costPerCall = MODEL_NEURON_COST[selectedModel] || 125;
  const remainingNeurons = Math.max(0, DAILY_NEURONS_LIMIT - quota.usedNeurons);
  const remainingCalls = Math.floor(remainingNeurons / costPerCall);
  const pct = Math.max(0, Math.min(100, Math.round((remainingNeurons / DAILY_NEURONS_LIMIT) * 100)));

  el.quotaRemaining.textContent =
    remainingCalls > 0 ? `約 ${remainingCalls} 次` : '今日額度已用盡';
  el.quotaFill.style.width = `${pct}%`;
  el.quotaBox.classList.toggle('low', pct <= 20);

  el.quotaMeta.textContent = `今日已用 ${quota.usedCalls} 次 · 剩約 ${remainingNeurons.toLocaleString()} / 10,000 Neurons（08:00 重置）`;
}

// Event Bindings
function bindEvents() {
  el.randomChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      el.districtSelect.value = chip.dataset.district;
      syncRandomChipState();
    });
  });

  el.districtSelect.addEventListener('change', syncRandomChipState);
  el.dateInput.addEventListener('change', updateDateAndDurationUI);
  el.startTime.addEventListener('change', updateDateAndDurationUI);
  el.endTime.addEventListener('change', updateDateAndDurationUI);
  el.randomnessSlider.addEventListener('input', updateRandomnessUI);
  el.modelSelect.addEventListener('change', updateQuotaUI);

  el.form.addEventListener('submit', (e) => {
    e.preventDefault();
    state.lockedStopIds.clear();
    generateItinerary({ reroll: false });
  });

  el.btnRerollAll.addEventListener('click', () => {
    generateItinerary({ reroll: true });
  });

  el.btnErrorRetry.addEventListener('click', () => {
    generateItinerary({ reroll: false });
  });

  el.btnCopyText.addEventListener('click', copyTripText);
  el.btnSaveTrip.addEventListener('click', saveCurrentTrip);

  el.timelineContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'reveal') {
      const stopId = btn.dataset.stopId;
      state.revealedStopIds.add(stopId);
      renderItinerary();
      showToast('驚喜站點已揭曉！');
    } else if (action === 'lock') {
      const stopId = btn.dataset.stopId;
      if (state.lockedStopIds.has(stopId)) {
        state.lockedStopIds.delete(stopId);
        showToast('已解除鎖定');
      } else {
        state.lockedStopIds.add(stopId);
        showToast('已鎖定此站，按「再抽一次」會保留它');
      }
      renderItinerary();
    } else if (action === 'reroll-one') {
      const idx = Number(btn.dataset.index);
      generateItinerary({ reroll: true, rerollIndex: idx });
    }
  });

  el.btnOpenSaved.addEventListener('click', () => toggleSavedDrawer(true));
  el.btnCloseSaved.addEventListener('click', () => toggleSavedDrawer(false));
  el.savedBackdrop.addEventListener('click', () => toggleSavedDrawer(false));

  el.savedList.addEventListener('click', (e) => {
    const loadBtn = e.target.closest('button[data-saved-load]');
    if (loadBtn) {
      const id = loadBtn.dataset.savedLoad;
      const found = getSavedTrips().find((x) => x.savedId === id);
      if (found) {
        state.currentTrip = found.trip;
        state.currentRequestMeta = found.meta;
        state.lockedStopIds.clear();
        state.revealedStopIds = new Set(found.trip.stops.map((s) => s.id));
        renderItinerary();
        setCanvasView('result');
        toggleSavedDrawer(false);
        showToast('已載入收藏行程');
      }
      return;
    }

    const delBtn = e.target.closest('button[data-saved-delete]');
    if (delBtn) {
      const id = delBtn.dataset.savedDelete;
      const next = getSavedTrips().filter((x) => x.savedId !== id);
      setSavedTrips(next);
      renderSavedDrawer();
      showToast('已刪除收藏');
    }
  });
}

// Boot
initDistrictSelect();
initStyleGrid();
initModels();
initDateDefaults();
updateRandomnessUI();
updateSavedCount();
updateQuotaUI();
bindEvents();
