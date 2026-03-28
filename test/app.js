// ============================================
// SHOE LOOKBOOK PRO: SUMMARY + ENGLISH PROMPT OUTPUT
// ============================================

const MODULE_KEYS = ['shoes', 'mood', 'outfit', 'model', 'env', 'pose'];
const OUTFIT_SEASONS = ['ALL', 'SPRING', 'SUMMER', 'AUTUMN', 'WINTER'];
const OUTPUT_VERSION = 'shoe-lookbook-v26-prompt-reverse-env';
const IMPORT_DEBOUNCE_MS = 220;
const AUTO_BOOT_BUNDLED_PRESET = true;

const LOCK_LOGIC = `[Shoes (CRITICAL PRIORITY - ABSOLUTE GEOMETRIC LOCK)]
Use the provided shoe reference image as the GROUND TRUTH. 100% fidelity to the reference shoes is mandatory.
1. Geometry: Preserve the exact toe box shape, sole thickness, heel height, and arch curvature. Do not streamline, taper, or modify the silhouette.
2. Details: Replicate every stitch, seam, buckle, strap, and lace pattern exactly. Zero hallucination of new details.
3. Structure: No warping, no melting. Even in the sitting pose, the shoes must look structurally rigid and identical to the product photo.`;

const BASE_HEADER = `“Reference (Model & Mood Only): Use the FIRST reference image for the model’s facial identity. Use the SHOE reference image as the GROUND TRUTH for footwear.”

A hyper-realistic minimalist editorial fashion photography indistinguishable from real analog photography.`;

const CAMERA_BLOCK = `[Camera & Framing]
Ground-level or knee-level shot, tilting slightly upwards. Shallow depth of field. Focus locked on the shoes.`;

const MODULE_NAME_KR = {
    shoes: '타겟 신발',
    mood: '무드 & 톤',
    outfit: '의상 스타일',
    model: '모델',
    env: '배경',
    pose: '포즈'
};

const QUICK_REFERENCE_CONFIG = {
    shoes: { label: '첨부한 신발 사진', targetLabel: '첨부한 신발 사진 사용', status: 'SHOE REF LINKED' },
    model: { label: '첨부한 모델 사진', targetLabel: '첨부한 모델 사진 사용', status: 'MODEL REF LINKED' }
};

let appState = createDefaultState();
let currentModule = 'shoes';
let DB = null;
let outputSyncTimer = null;
let outfitSeasonFilter = 'ALL';
let bundledPresets = Array.isArray(window.BUNDLED_PRESETS) ? window.BUNDLED_PRESETS : [];
let activeBundledPresetId = '';

function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

function createDefaultState() {
    return {
        shoes: '',
        mood: '',
        outfit: '',
        model: '',
        env: '',
        pose: ''
    };
}

function normalizeText(value) {
    return String(value || '')
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
        .toLowerCase();
}

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function validateDBShape() {
    assert(DB && typeof DB === 'object', 'Database is missing or invalid.');

    MODULE_KEYS.forEach((key) => {
        const moduleData = DB[key];
        assert(moduleData, `Missing DB module: ${key}`);
        assert(typeof moduleData.title === 'string' && moduleData.title.trim(), `Invalid title for module: ${key}`);
        assert(Array.isArray(moduleData.items) && moduleData.items.length > 0, `Module ${key} must contain at least one item.`);

        moduleData.items.forEach((item, index) => {
            assert(item && typeof item.label === 'string' && item.label.trim(), `Invalid label in ${key}[${index}]`);
            assert(typeof item.desc === 'string', `Invalid description in ${key}[${index}]`);
            assert(typeof item.val === 'string' && item.val.trim(), `Invalid value in ${key}[${index}]`);

            if (key === 'outfit') {
                assert(Array.isArray(item.seasons) && item.seasons.length > 0, `Outfit ${item.label} must define seasons.`);
                assert(typeof item.paletteName === 'string' && item.paletteName.trim(), `Outfit ${item.label} must define a palette name.`);
                assert(Array.isArray(item.colors) && item.colors.length >= 3, `Outfit ${item.label} must define at least 3 fixed colors.`);
            }
        });
    });
}

function validateBundledPresetShape() {
    if (!Array.isArray(bundledPresets)) {
        bundledPresets = [];
        return;
    }

    bundledPresets.forEach((preset, index) => {
        assert(preset && typeof preset === 'object', `Invalid bundled preset at index ${index}.`);
        assert(typeof preset.id === 'string' && preset.id.trim(), `Bundled preset ${index} is missing id.`);
        assert(typeof preset.label === 'string' && preset.label.trim(), `Bundled preset ${preset.id} is missing label.`);
        assert(preset.payload && typeof preset.payload === 'object', `Bundled preset ${preset.id} is missing payload.`);
    });
}

function getModuleData(key) {
    const moduleData = DB[key];
    assert(moduleData, `Unknown module key: ${key}`);
    return moduleData;
}

function getDefaultValueForModule(key) {
    return getModuleData(key).items[0].val;
}

function getBundledPresetById(presetId) {
    return bundledPresets.find((preset) => preset.id === presetId) || null;
}

function setStatus(text, tone = 'ready') {
    const el = document.getElementById('system-status');
    if (!el) return;

    const palette = {
        ready: '#40c057',
        sync: '#4dabf7',
        warn: '#fab005',
        error: '#ff6b6b'
    };

    el.textContent = text;
    el.style.color = palette[tone] || palette.ready;
}

function setBundleReferenceStatus(text, tone = 'linked') {
    const el = document.getElementById('bundle-reference-status');
    if (!el) return;

    const palette = {
        linked: { color: '#93c5fd', border: 'rgba(96, 165, 250, 0.32)', bg: 'rgba(37, 99, 235, 0.14)' },
        sync: { color: '#86efac', border: 'rgba(34, 197, 94, 0.32)', bg: 'rgba(22, 163, 74, 0.14)' },
        warn: { color: '#fde68a', border: 'rgba(250, 204, 21, 0.32)', bg: 'rgba(202, 138, 4, 0.14)' },
        error: { color: '#fca5a5', border: 'rgba(248, 113, 113, 0.32)', bg: 'rgba(220, 38, 38, 0.14)' }
    };

    const picked = palette[tone] || palette.linked;
    el.textContent = text;
    el.style.color = picked.color;
    el.style.borderColor = picked.border;
    el.style.background = picked.bg;
}

function findBestItemMatch(key, rawValue, selectedLabel) {
    const moduleData = getModuleData(key);
    const normalizedValue = normalizeText(rawValue);
    const normalizedLabel = normalizeText(selectedLabel);

    if (selectedLabel) {
        const labelMatch = moduleData.items.find((item) => normalizeText(item.label) === normalizedLabel);
        if (labelMatch) return labelMatch;
    }

    if (rawValue) {
        const exactValueMatch = moduleData.items.find((item) => normalizeText(item.val) === normalizedValue);
        if (exactValueMatch) return exactValueMatch;

        const containsMatch = moduleData.items.find((item) => normalizedValue.includes(normalizeText(item.val)) || normalizeText(item.val).includes(normalizedValue));
        if (containsMatch) return containsMatch;
    }

    return null;
}

function formatColorList(colors) {
    return colors.map((color) => `- ${color}`).join('\n');
}

function buildOutfitBlock(state) {
    const matchedItem = findBestItemMatch('outfit', state.outfit, '');
    if (!matchedItem) {
        return state.outfit;
    }

    const seasonLine = matchedItem.seasons.join(', ');
    const colorBlock = `[Fixed Outfit Color Palette - Mandatory]
Palette Name: ${matchedItem.paletteName}
Season Scope: ${seasonLine}
Allowed Garment Colors Only:
${formatColorList(matchedItem.colors)}
Color Rule: Do not randomize, swap, reinterpret, or invent outfit colors. Keep every garment, sock, hosiery, knit, skirt, trouser, and outerwear color strictly inside this palette.`;

    return `${matchedItem.val}\n\n${colorBlock}`.trim();
}

function getSelectedItemMeta(key) {
    const currentValue = appState[key];
    const matchedItem = findBestItemMatch(key, currentValue, '');

    const meta = {
        title: getModuleData(key).title,
        selectedLabel: matchedItem ? matchedItem.label : '커스텀',
        description: matchedItem ? matchedItem.desc : '직접 입력한 사용자 텍스트',
        value: currentValue
    };

    if (key === 'outfit' && matchedItem) {
        meta.seasons = matchedItem.seasons;
        meta.paletteName = matchedItem.paletteName;
        meta.fixedColors = matchedItem.colors;
        meta.appliedSeasonFilter = outfitSeasonFilter;
    }

    return meta;
}

function buildPrompt(state) {
    const shoeBlock = `${LOCK_LOGIC}\n(Focus Details: ${state.shoes})`;

    return [
        BASE_HEADER,
        state.model,
        state.pose,
        buildOutfitBlock(state),
        shoeBlock,
        state.env,
        state.mood,
        CAMERA_BLOCK
    ].filter(Boolean).join('\n\n').trim();
}

function buildOutputPayload(state) {
    const modules = {};
    MODULE_KEYS.forEach((key) => {
        modules[key] = getSelectedItemMeta(key);
    });

    return {
        version: OUTPUT_VERSION,
        type: 'prompt_bundle',
        lock: 'absolute_geometric_lock',
        ui: {
            outfitSeasonFilter,
            activeBundledPresetId
        },
        modules,
        prompt: buildPrompt(state)
    };
}

function renderSummary(payload) {
    const view = document.getElementById('selection-summary');
    if (!view) return;

    const sections = MODULE_KEYS.map((key) => {
        const meta = payload.modules[key];
        const lines = [];
        lines.push(`<div class="summary-title">${escapeHtml(MODULE_NAME_KR[key])}</div>`);
        lines.push(`<div class="summary-label">${escapeHtml(meta.selectedLabel || '커스텀')}</div>`);
        lines.push(`<div class="summary-desc">${escapeHtml(meta.description || '')}</div>`);

        if (key === 'outfit') {
            const seasonText = Array.isArray(meta.seasons) && meta.seasons.length ? meta.seasons.join(', ') : '-';
            const paletteText = meta.paletteName || '-';
            const filterText = meta.appliedSeasonFilter || outfitSeasonFilter || 'ALL';
            const colors = Array.isArray(meta.fixedColors) ? meta.fixedColors : [];
            lines.push(`<div class="summary-meta"><span>계절 적용</span><strong>${escapeHtml(seasonText)}</strong></div>`);
            lines.push(`<div class="summary-meta"><span>현재 필터</span><strong>${escapeHtml(filterText)}</strong></div>`);
            lines.push(`<div class="summary-meta"><span>고정 팔레트</span><strong>${escapeHtml(paletteText)}</strong></div>`);
            if (colors.length) {
                lines.push(`<div class="summary-tags">${colors.map((color) => `<span class="summary-tag">${escapeHtml(color)}</span>`).join('')}</div>`);
            }
        }

        return `<section class="summary-block">${lines.join('')}</section>`;
    }).join('');

    const presetInfo = activeBundledPresetId
        ? `<div class="summary-banner">현재 ZIP 프리셋: <strong>${escapeHtml((getBundledPresetById(activeBundledPresetId) || {}).label || activeBundledPresetId)}</strong></div>`
        : `<div class="summary-banner">현재 상태: <strong>수동 선택 / 편집 중</strong></div>`;

    view.innerHTML = `${presetInfo}${sections}`;
}

function refreshOutputs() {
    const payload = buildOutputPayload(appState);
    const prompt = payload.prompt;

    const jsonEl = document.getElementById('final-json');
    const promptEl = document.getElementById('final-prompt');
    if (jsonEl) jsonEl.value = JSON.stringify(payload, null, 2);
    if (promptEl) promptEl.value = prompt;

    renderSummary(payload);
    renderOutfitInspector();
    renderReferenceQuickActions();
}

function getItemByLabel(key, label) {
    return getModuleData(key).items.find((item) => normalizeText(item.label) === normalizeText(label)) || null;
}

function applyQuickReference(key) {
    const config = QUICK_REFERENCE_CONFIG[key];
    assert(config, `Quick reference config is missing for ${key}.`);
    const item = getItemByLabel(key, config.targetLabel);
    assert(item, `Reference preset not found for ${key}.`);

    appState[key] = item.val;
    activeBundledPresetId = '';
    const editor = document.getElementById('smart-editor');
    if (editor) editor.value = item.val;
    refreshOutputs();
    renderChips(key);
    renderReferenceQuickActions();
    setStatus(config.status, 'sync');
}

function renderReferenceQuickActions() {
    const container = document.getElementById('reference-quick-actions');
    if (!container) return;

    container.innerHTML = '';
    const config = QUICK_REFERENCE_CONFIG[currentModule];
    if (!config) {
        container.style.display = 'none';
        return;
    }

    container.style.display = 'flex';
    const item = getItemByLabel(currentModule, config.targetLabel);
    const activeItem = findBestItemMatch(currentModule, appState[currentModule], '');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `reference-quick-btn${activeItem && item && normalizeText(activeItem.val) === normalizeText(item.val) ? ' active' : ''}`;
    button.innerHTML = `<span class="reference-quick-title">${escapeHtml(config.label)}</span><span class="reference-quick-desc">현재 대화에 첨부한 참조 이미지를 그대로 사용</span>`;
    button.addEventListener('click', () => applyQuickReference(currentModule));
    container.appendChild(button);
}

function renderNavigation() {
    const navList = document.getElementById('nav-list');
    navList.innerHTML = '';

    MODULE_KEYS.forEach((key) => {
        const item = document.createElement('li');
        item.className = 'nav-item';
        item.id = `nav-${key}`;
        item.innerHTML = `
            <span>${getModuleData(key).title}</span>
            <span style="opacity:0.3">›</span>
        `;
        item.addEventListener('click', () => setModule(key));
        navList.appendChild(item);
    });
}

function syncSeasonToolbarVisibility() {
    const controls = document.getElementById('outfit-season-controls');
    const wrapper = document.querySelector('.workspace-controls');
    if (!controls || !wrapper) return;

    const hasQuickReference = Boolean(QUICK_REFERENCE_CONFIG[currentModule]);
    const visible = currentModule === 'outfit' || hasQuickReference;
    controls.style.display = currentModule === 'outfit' ? 'flex' : 'none';
    wrapper.style.display = visible ? 'flex' : 'none';
}

function getVisibleItems(key) {
    const items = getModuleData(key).items;
    if (key !== 'outfit' || outfitSeasonFilter === 'ALL') {
        return items;
    }
    return items.filter((item) => Array.isArray(item.seasons) && item.seasons.includes(outfitSeasonFilter));
}

function setModule(key) {
    assert(MODULE_KEYS.includes(key), `Cannot activate unknown module: ${key}`);
    currentModule = key;

    document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
    const activeNav = document.getElementById(`nav-${key}`);
    if (activeNav) activeNav.classList.add('active');

    document.getElementById('workspace-title').innerText = getModuleData(key).title;
    document.getElementById('editor-label').innerText = `EDITING: ${key.toUpperCase()}`;
    document.getElementById('smart-editor').value = appState[key];
    syncSeasonToolbarVisibility();
    renderSeasonToolbar();
    renderReferenceQuickActions();
    renderChips(key);
    renderOutfitInspector();
}

function renderSeasonToolbar() {
    const container = document.getElementById('outfit-season-controls');
    if (!container) return;

    container.innerHTML = '';
    if (currentModule !== 'outfit') {
        return;
    }

    OUTFIT_SEASONS.forEach((season) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `season-chip${outfitSeasonFilter === season ? ' active' : ''}`;
        button.textContent = season;
        button.addEventListener('click', () => {
            outfitSeasonFilter = season;
            renderSeasonToolbar();
            renderChips('outfit');
            refreshOutputs();
            setStatus(`FILTER ${season}`, 'sync');
        });
        container.appendChild(button);
    });
}

function renderOutfitInspector() {
    const inspector = document.getElementById('outfit-inspector');
    if (!inspector) return;

    if (currentModule !== 'outfit') {
        inspector.style.display = 'none';
        inspector.innerHTML = '';
        return;
    }

    inspector.style.display = 'block';
    const activeItem = findBestItemMatch('outfit', appState.outfit, '');

    if (!activeItem) {
        inspector.innerHTML = `
            <div class="inspector-title">OUTFIT LOCK</div>
            <div class="inspector-text">현재는 커스텀 편집 상태입니다. DB 의상 칩을 선택하면 계절과 고정 색상 팔레트가 자동으로 연결됩니다.</div>
        `;
        return;
    }

    inspector.innerHTML = `
        <div class="inspector-title">OUTFIT LOCK</div>
        <div class="inspector-row"><span>Palette</span><strong>${escapeHtml(activeItem.paletteName)}</strong></div>
        <div class="inspector-row"><span>Season</span><strong>${escapeHtml(activeItem.seasons.join(', '))}</strong></div>
        <div class="inspector-colors">${activeItem.colors.map((color) => `<span class="color-tag">${escapeHtml(color)}</span>`).join('')}</div>
        <div class="inspector-text">현재 의상은 위 팔레트 안에서만 색을 사용하도록 프롬프트에 고정 규칙이 삽입됩니다.</div>
    `;
}

function renderChips(key) {
    const container = document.getElementById('chip-container');
    container.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'chip-grid';

    const activeItem = findBestItemMatch(key, appState[key], '');
    const hasKnownMatch = Boolean(activeItem);

    const customChip = document.createElement('div');
    customChip.className = `chip chip-custom${hasKnownMatch ? '' : ' active'}`;
    customChip.innerHTML = `
        <div class="chip-label">✨ Custom</div>
        <div class="chip-desc">현재 에디터 텍스트 유지</div>
    `;
    customChip.addEventListener('click', () => {
        document.getElementById('smart-editor').focus();
        renderChips(key);
        renderOutfitInspector();
    });
    grid.appendChild(customChip);

    const visibleItems = getVisibleItems(key);
    visibleItems.forEach((item) => {
        const chip = document.createElement('div');
        chip.className = 'chip';
        if (activeItem && normalizeText(activeItem.val) === normalizeText(item.val)) {
            chip.classList.add('active');
        }

        const extraMeta = key === 'outfit'
            ? `<div class="chip-meta">${escapeHtml(item.seasons.join(' · '))}</div><div class="chip-palette">${escapeHtml(item.paletteName)}</div><div class="chip-color-list">${escapeHtml(item.colors.slice(0, 4).join(' / '))}</div>`
            : '';

        chip.innerHTML = `
            <div class="chip-label">${escapeHtml(item.label)}</div>
            <div class="chip-desc">${escapeHtml(item.desc)}</div>
            ${extraMeta}
        `;

        chip.addEventListener('click', () => {
            appState[key] = item.val;
            document.getElementById('smart-editor').value = item.val;
            if (key === 'outfit' && Array.isArray(item.seasons) && item.seasons.length === 1) {
                outfitSeasonFilter = item.seasons[0];
                renderSeasonToolbar();
            }
            refreshOutputs();
            renderChips(key);
            renderOutfitInspector();
            setStatus('SYNCED', 'sync');
        });

        grid.appendChild(chip);
    });

    if (key === 'outfit' && visibleItems.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.textContent = '선택한 계절 필터에 맞는 의상 모듈이 없습니다.';
        container.appendChild(empty);
    }

    container.appendChild(grid);
}

function onEditorChange() {
    const editor = document.getElementById('smart-editor');
    appState[currentModule] = editor.value;
    activeBundledPresetId = '';
    refreshOutputs();
    renderChips(currentModule);
    renderOutfitInspector();
    renderReferenceQuickActions();
    renderBundledPresetPanel();
    setStatus('SYNCED', 'sync');
}

function applyImportedModules(modules) {
    assert(modules && typeof modules === 'object', 'The JSON must contain a modules object.');

    MODULE_KEYS.forEach((key) => {
        const moduleData = modules[key];
        assert(moduleData && typeof moduleData === 'object', `Missing imported module block: ${key}`);

        const importedValue = typeof moduleData.value === 'string' ? moduleData.value : '';
        const importedLabel = typeof moduleData.selectedLabel === 'string' ? moduleData.selectedLabel : '';
        const matchedItem = findBestItemMatch(key, importedValue, importedLabel);

        if (matchedItem) {
            appState[key] = matchedItem.val;
            if (key === 'outfit' && typeof moduleData.appliedSeasonFilter === 'string' && OUTFIT_SEASONS.includes(moduleData.appliedSeasonFilter)) {
                outfitSeasonFilter = moduleData.appliedSeasonFilter;
            }
            return;
        }

        assert(importedValue.trim(), `Imported module ${key} has no usable value.`);
        appState[key] = importedValue;
    });
}

function tryExtractLegacyBlocks(promptText) {
    const extracted = createDefaultState();
    const patterns = {
        model: /\[Model\]\s*([\s\S]*?)(?=\n\s*\[[^\]]+\]|$)/i,
        pose: /\[POSE[^\]]*\]\s*([\s\S]*?)(?=\n\s*\[[^\]]+\]|$)/i,
        outfit: /\[OUTFIT[^\]]*\]\s*([\s\S]*?)(?=\n\s*\[[^\]]+\]|$)/i,
        env: /\[Environment\]\s*([\s\S]*?)(?=\n\s*\[[^\]]+\]|$)/i,
        mood: /\[Mood & Tone\]\s*([\s\S]*?)(?=\n\s*\[[^\]]+\]|$)/i
    };

    Object.entries(patterns).forEach(([key, regex]) => {
        const match = promptText.match(regex);
        if (match && match[0]) {
            extracted[key] = match[0].trim();
        }
    });

    const shoeMatch = promptText.match(/\(Focus Details:\s*([\s\S]*?)\)\s*(?=\n\s*\[[^\]]+\]|$)/i);
    if (shoeMatch && shoeMatch[1]) {
        extracted.shoes = shoeMatch[1].trim();
    }

    return extracted;
}

function importFromJSONText(rawText) {
    assert(typeof rawText === 'string' && rawText.trim(), '번들 JSON 또는 EN 프롬프트를 붙여넣어 주세요.');

    let parsed;
    try {
        parsed = JSON.parse(rawText);
    } catch (error) {
        throw new Error('INVALID_JSON_FALLBACK_TO_PROMPT');
    }

    if (parsed.ui && typeof parsed.ui === 'object' && typeof parsed.ui.outfitSeasonFilter === 'string') {
        assert(OUTFIT_SEASONS.includes(parsed.ui.outfitSeasonFilter), 'Imported outfitSeasonFilter is invalid.');
        outfitSeasonFilter = parsed.ui.outfitSeasonFilter;
    }

    if (parsed.modules) {
        applyImportedModules(parsed.modules);
        const importedOutfit = parsed.modules.outfit;
        if (importedOutfit && typeof importedOutfit.appliedSeasonFilter === 'string' && OUTFIT_SEASONS.includes(importedOutfit.appliedSeasonFilter)) {
            outfitSeasonFilter = importedOutfit.appliedSeasonFilter;
        }
        activeBundledPresetId = typeof parsed.ui?.activeBundledPresetId === 'string' ? parsed.ui.activeBundledPresetId : '';
        return;
    }

    if (typeof parsed.prompt === 'string' && parsed.prompt.trim()) {
        const legacyBlocks = tryExtractLegacyBlocks(parsed.prompt);
        const hasAnyBlock = Object.values(legacyBlocks).some((value) => String(value || '').trim());
        assert(hasAnyBlock, 'Legacy prompt detected, but no module blocks could be restored.');

        MODULE_KEYS.forEach((key) => {
            if (legacyBlocks[key]) {
                const matchedItem = findBestItemMatch(key, legacyBlocks[key], '');
                appState[key] = matchedItem ? matchedItem.val : legacyBlocks[key];
            }
        });
        activeBundledPresetId = '';
        return;
    }

    throw new Error('Unsupported JSON format. Expected modules or prompt.');
}

function findBestPromptCoverageMatch(key, promptText) {
    const normalizedPrompt = normalizeText(promptText);
    let bestItem = null;
    let bestScore = 0;

    getModuleData(key).items.forEach((item) => {
        const itemValue = normalizeText(item.val);
        const firstLine = normalizeText(String(item.val || '').split('\n').slice(0, 2).join(' '));
        const label = normalizeText(item.label);
        let score = 0;

        if (itemValue && normalizedPrompt.includes(itemValue)) {
            score = itemValue.length + 1000;
        } else if (firstLine && normalizedPrompt.includes(firstLine)) {
            score = firstLine.length + 250;
        } else if (label && normalizedPrompt.includes(label)) {
            score = label.length + 25;
        }

        if (score > bestScore) {
            bestScore = score;
            bestItem = item;
        }
    });

    return bestScore > 0 ? bestItem : null;
}

function importFromPromptText(rawText) {
    const promptText = String(rawText || '').trim();
    assert(promptText, '번들 JSON 또는 EN 프롬프트를 붙여넣어 주세요.');

    const extractedBlocks = tryExtractLegacyBlocks(promptText);
    let matchedCount = 0;

    MODULE_KEYS.forEach((key) => {
        const extractedValue = extractedBlocks[key];
        const blockMatch = extractedValue ? findBestItemMatch(key, extractedValue, '') : null;
        const coverageMatch = findBestPromptCoverageMatch(key, promptText);
        const resolvedItem = blockMatch || coverageMatch;

        if (resolvedItem) {
            appState[key] = resolvedItem.val;
            matchedCount += 1;
            return;
        }

        if (typeof extractedValue === 'string' && extractedValue.trim()) {
            appState[key] = extractedValue.trim();
        }
    });

    const activeOutfitItem = findBestItemMatch('outfit', appState.outfit, '');
    if (activeOutfitItem && Array.isArray(activeOutfitItem.seasons) && activeOutfitItem.seasons.length === 1) {
        outfitSeasonFilter = activeOutfitItem.seasons[0];
    }

    activeBundledPresetId = '';
    assert(matchedCount >= 2 || Object.values(extractedBlocks).some((value) => String(value || '').trim()), '프롬프트 역복원에 실패했습니다. 이 앱이 생성한 영어 프롬프트 또는 모듈형 JSON을 넣어 주세요.');
}

function importFromAnyText(rawText) {
    const inputText = String(rawText || '').trim();
    assert(inputText, '번들 JSON 또는 EN 프롬프트를 붙여넣어 주세요.');

    try {
        importFromJSONText(inputText);
    } catch (error) {
        if (error && error.message !== 'INVALID_JSON_FALLBACK_TO_PROMPT' && error.message !== 'Unsupported JSON format. Expected modules or prompt.') {
            throw error;
        }
        importFromPromptText(inputText);
    }
}

function handleOutputImport() {
    try {
        importFromAnyText(document.getElementById('final-json').value);
        setModule(currentModule);
        refreshOutputs();
        renderBundledPresetPanel();
        setStatus('IMPORTED', 'sync');
    } catch (error) {
        setStatus('IMPORT ERROR', 'error');
        setBundleReferenceStatus('IMPORT ERROR', 'error');
        alert(error.message);
    }
}

function handleOutputInput() {
    clearTimeout(outputSyncTimer);
    outputSyncTimer = setTimeout(() => {
        const value = document.getElementById('final-json').value.trim();
        if (!value) {
            setStatus('READY', 'ready');
            return;
        }

        try {
            importFromAnyText(value);
            setModule(currentModule);
            refreshOutputs();
            renderBundledPresetPanel();
            setStatus('AUTO-RESTORED', 'sync');
        } catch (error) {
            setStatus('WAITING INPUT', 'warn');
            setBundleReferenceStatus('WAITING', 'warn');
        }
    }, IMPORT_DEBOUNCE_MS);
}

function fallbackCopyText(value) {
    const temp = document.createElement('textarea');
    temp.value = value;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
}

function copyString(value, successText) {
    assert(String(value || '').trim(), 'Nothing to copy.');

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value)
            .then(() => setStatus(successText, 'sync'))
            .catch(() => {
                fallbackCopyText(value);
                setStatus(successText, 'sync');
            });
        return;
    }

    fallbackCopyText(value);
    setStatus(successText, 'sync');
}

function copyPromptToClipboard() {
    copyString(document.getElementById('final-prompt').value, 'PROMPT COPIED');
}

function copyBundleToClipboard() {
    copyString(document.getElementById('final-json').value, 'BUNDLE COPIED');
}

function resetToDefaults() {
    MODULE_KEYS.forEach((key) => {
        appState[key] = getDefaultValueForModule(key);
    });
    outfitSeasonFilter = 'ALL';
    activeBundledPresetId = '';
    setModule('shoes');
    refreshOutputs();
    renderBundledPresetPanel();
    setStatus('RESET', 'warn');
}

function renderBundledPresetPanel() {
    const text = document.getElementById('bundle-reference-text');
    const actions = document.getElementById('bundle-reference-actions');
    if (!text || !actions) return;

    actions.innerHTML = '';

    if (!bundledPresets.length) {
        text.textContent = 'ZIP 내부 연결 프리셋을 찾지 못했습니다.';
        setBundleReferenceStatus('MISSING', 'error');
        return;
    }

    text.textContent = 'ZIP 안에 포함된 프리셋을 앱이 직접 참조합니다. 버튼 한 번으로 현재 선택 상태와 영어 프롬프트를 함께 복원합니다.';
    setBundleReferenceStatus(activeBundledPresetId ? 'SYNCED' : 'LINKED', activeBundledPresetId ? 'sync' : 'linked');

    bundledPresets.forEach((preset) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `bundle-preset-btn${activeBundledPresetId === preset.id ? ' active' : ''}`;
        button.innerHTML = `
            <span class="bundle-preset-name">${escapeHtml(preset.label)}</span>
            <span class="bundle-preset-meta">${escapeHtml(preset.source || 'bundled preset')} · ${escapeHtml(preset.description || 'Preset linked from this ZIP')}</span>
        `;
        button.addEventListener('click', () => applyBundledPreset(preset.id));
        actions.appendChild(button);
    });
}

function applyBundledPreset(presetId) {
    const preset = getBundledPresetById(presetId);
    assert(preset, `Unknown bundled preset id: ${presetId}`);

    const rawText = JSON.stringify(preset.payload, null, 2);
    importFromJSONText(rawText);
    activeBundledPresetId = preset.id;
    document.getElementById('final-json').value = rawText;
    setModule(currentModule);
    refreshOutputs();
    renderBundledPresetPanel();
    setStatus(`ZIP PRESET ${preset.label}`, 'sync');
}

function bindEvents() {
    document.getElementById('smart-editor').addEventListener('input', onEditorChange);
    document.getElementById('copy-prompt-btn').addEventListener('click', copyPromptToClipboard);
    document.getElementById('copy-json-btn').addEventListener('click', copyBundleToClipboard);
    document.getElementById('import-json-btn').addEventListener('click', handleOutputImport);
    document.getElementById('reset-default-btn').addEventListener('click', resetToDefaults);
    document.getElementById('final-json').addEventListener('input', handleOutputInput);
}

function initApp() {
    try {
        DB = window.PROMPT_DB || null;
        bundledPresets = Array.isArray(window.BUNDLED_PRESETS) ? window.BUNDLED_PRESETS : [];
        validateDBShape();
        validateBundledPresetShape();
        MODULE_KEYS.forEach((key) => {
            appState[key] = getDefaultValueForModule(key);
        });
        renderNavigation();
        bindEvents();
        setModule('shoes');
        refreshOutputs();
        renderBundledPresetPanel();

        if (AUTO_BOOT_BUNDLED_PRESET && bundledPresets.length > 0) {
            applyBundledPreset(bundledPresets[0].id);
        } else {
            setStatus('READY', 'ready');
        }
    } catch (error) {
        setStatus('ERROR', 'error');
        setBundleReferenceStatus('ERROR', 'error');
        alert(`CRITICAL ERROR: ${error.message}`);
    }
}

window.onload = initApp;
