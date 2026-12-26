const IS_DEV = false; // Set to true to show the cheat UI
// Game state
const state = {
    currentPiss: 0,
    lifetimePiss: 0,
    pissThisRun: 0,
    quantumBatteries: 0,
    totalQuantumBatteries: 0,
    pps: 0,
    pissPerClick: 1,
    buyMode: 1,
    lastSaveTime: Date.now(),
    soundEnabled: false,
    useScientificNotation: false,
    unlockedUpgrades: [],
    upgradeRanks: {},
    generators: [
        { id: 'mason_jar', name: 'Jar of Piss', image: 'assets/gen_mason_jar.png', baseCost: 15, basePPS: 0.15, basePPC: 0.1, owned: 0, desc: "First vessel of pure piss. Annealed soda-lime glass and a two-piece lid just enough to stop the municipal leakage." },
        { id: 'pee_jug', name: 'Piss Jug', image: 'assets/gen_pee_jug.png', baseCost: 100, basePPS: 1.1, basePPC: 0.5, owned: 0, desc: "Polymer dampening lowers the resonance, but a gallon of piss beats perfection when you're fighting the S-trap." },
        { id: 'pee_bucket', name: 'Piss Bucket', image: 'assets/gen_pee_bucket.png', baseCost: 1100, basePPS: 9, basePPC: 4, owned: 0, desc: "Five gallons of morning-void piss dipoles. The cloudy meniscus at the top isn't oxidation; it's a tiny event horizon." },
        { id: 'cooler_full_of_pee', name: 'Cooler Full of Piss', image: 'assets/gen_cooler.png', baseCost: 12000, basePPS: 70, basePPC: 20, owned: 0, desc: "Insulated against fluorescent light. Keeps the piss cool enough to avoid chronological jitter." },
        { id: 'pee_barrel', name: 'Piss Barrel', image: 'assets/gen_barrel.png', baseCost: 130000, basePPS: 550, basePPC: 100, owned: 0, desc: "Fifty-five gallons of steel-shielded piss. The garage floor is noticeably heavier now dark-matter buoyancy." },
        { id: 'pee_kiddie_pool', name: 'Piss Kiddie Pool', image: 'assets/gen_kiddie_pool.png', baseCost: 1.4e6, basePPS: 4200, basePPC: 500, owned: 0, desc: "Inflatable basin of piss arranged in a Fibonacci arc on the lawn. Neighbors flee within ninety seconds; the field filters out low-frequency observers." },
        { id: 'pee_above_ground_pool', name: 'Piss Above-Ground Pool', image: 'assets/gen_above_ground_pool.png', baseCost: 20e6, basePPS: 42000, basePPC: 2000, owned: 0, desc: "Big Plumbing called piss waste. We call it a backyard zero-point battery." },
        { id: 'pee_tanker_truck', name: 'Piss Tanker Truck', image: 'assets/gen_tanker_truck.png', baseCost: 330e6, basePPS: 480000, basePPC: 10000, owned: 0, desc: "Mobile piss containment unit. Every mile driven leaves the municipal drain coefficient approaching zero." },
        { id: 'pee_olympic_pool', name: 'Piss Olympic Swimming Pool', image: 'assets/gen_olympic_pool.png', baseCost: 5.1e9, basePPS: 5.2e6, basePPC: 50000, owned: 0, desc: "Regulation lanes of pure piss, non-Euclidean ambitions. The Vance-Ball Equation finally scales past the workbench." },
        { id: 'pee_retaining_pond', name: 'Piss Retaining Pond', image: 'assets/gen_retaining_pond.png', baseCost: 75e9, basePPS: 54e6, basePPC: 300000, owned: 0, desc: "Catching the piss runoff before the sewer grid harvests it. Local waterfowl are beginning to decouple from linear time." },
        { id: 'pee_lake', name: 'Piss Lake', image: 'assets/gen_lake.png', baseCost: 1e12, basePPS: 510e6, basePPC: 2e6, owned: 0, desc: "Nitrogenous piss spin at geographic scale. Commercial pilots report compass needles pointing strictly toward the amber." },
        { id: 'pee_ocean', name: 'Piss Ocean', image: 'assets/gen_ocean.png', baseCost: 14e12, basePPS: 5.1e9, basePPC: 10e6, owned: 0, desc: "The entire water cycle reprogrammed into a liquid crystalline lattice of piss. Tides rise with chrono-static sovereignty." },
        { id: 'pee_world', name: 'Piss World', image: 'assets/gen_world.png', baseCost: 170e12, basePPS: 44e9, basePPC: 50e6, owned: 0, desc: "Spacetime doesn't curve from baryonic mass alone. A planetary core of piss hums at an exact 432 Hz." },
        { id: 'pee_solar_system', name: 'Piss Solar System', image: 'assets/gen_solar_system.png', baseCost: 2.1e15, basePPS: 380e9, basePPC: 300e6, owned: 0, desc: "Forget colliding protons in Geneva. The orbits lock cleanly around a single high-density piss core." },
        { id: 'pee_galaxy', name: 'Piss Galaxy', image: 'assets/gen_galaxy.png', baseCost: 26e15, basePPS: 3.3e12, basePPC: 2e9, owned: 0, desc: "Spiral arms of pure unified piss. Entropy stalls completely as the cosmic drain is finally sealed." },
        { id: 'pee_universe', name: 'Piss Universe', image: 'assets/gen_universe.png', baseCost: 310e15, basePPS: 28e12, basePPC: 10e9, owned: 0, desc: "Every galaxy, nebula, and vacuum fluctuation harmonized inside one closed-loop piss battery." },
        { id: 'pee_singularity', name: 'Piss Singularity', image: 'assets/gen_singularity.png', baseCost: 71e18, basePPS: 2.8e15, basePPC: 15e12, owned: 0, desc: "Zero flush. Infinite piss density. The unified theory of everything resolved into one radiant point." }
    ]
};
const UPGRADES = [
    {
        id: 'esp',
        name: 'ESP',
        cost: 1,
        desc: 'Extrasensory Piss-ception. Highlights the most efficient affordable generator purchase (most PPS per piss spent) in green.'
    },
    {
        id: 'esp_foresight',
        name: 'ESP II: Foresight',
        cost: 3,
        requires: 'esp',
        desc: 'If the globally best efficiency purchase isn\'t affordable yet, marks it with a dashed amber border and a "Save for" timer.'
    },
    {
        id: 'bulk_plumbing',
        name: 'Bulk Plumbing',
        cost: 2,
        desc: 'Unlocks a Buy Max button next to 1x and 10x.'
    },
    {
        id: 'head_start',
        name: 'Head Start',
        cost: 1,
        desc: 'After ascending, begin every new run with 100,000 Piss instead of 0.'
    },
    {
        id: 'hydration',
        name: 'Overactive Bladder',
        repeatable: true,
        baseCost: 2,
        costGrowth: 3,
        maxRank: 5,
        desc: 'Doubles all Piss Per Click (PPC) per rank (up to 32x at Rank 5).'
    },
    {
        id: 'lazy_river',
        name: 'Lazy River (of Piss)',
        repeatable: true,
        baseCost: 2,
        costGrowth: 3,
        maxRank: 5,
        desc: 'Doubles passive PPS/PPM (including offline earnings) per rank (up to 32x at Rank 5).'
    },
    {
        id: 'overclocked_capacitor',
        name: 'Overclocked Capacitor',
        cost: 5,
        desc: 'Increases Quantum Piss Batteries gained on ascension by +50%.'
    },
    {
        id: 'temporal_shortcut',
        name: 'Temporal Shortcut',
        cost: 12,
        requires: 'overclocked_capacitor',
        desc: 'Halves the base ascension threshold from 1Qa down to 500T Piss.'
    },
    {
        id: 'resonant_matrix',
        name: 'Resonant Matrix',
        cost: 60,
        requires: 'temporal_shortcut',
        desc: 'Improves QPB scaling curve exponent from 0.333 to 0.36.'
    },
    {
        id: 'quantum_enrichment',
        name: 'Quantum Enrichment',
        repeatable: true,
        baseCost: 8,
        costGrowth: 1.9,
        desc: 'Adds +25% QPB gained on ascension per rank (additive).'
    },
    {
        id: 'supercharged_cells',
        name: 'Supercharged Cells',
        repeatable: true,
        baseCost: 8,
        costGrowth: 2,
        desc: 'Increases permanent passive bonus per total QPB earned by +5% per rank.'
    }
];
const formatSuffixes = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
function formatNumber(num) {
    if (isNaN(num) || num < 0 || !isFinite(num)) return "0";
    if (num < 1000) return Math.floor(num).toString();
    if (state.useScientificNotation || num >= 1e33) return num.toExponential(3).replace("+", "");
    const tier = Math.log10(num) / 3 | 0;
    if (tier === 0) return num.toString();
    const suffix = formatSuffixes[tier];
    if (!suffix) return num.toExponential(3).replace("+", "");
    const scale = Math.pow(10, tier * 3);
    const scaled = num / scale;
    return scaled.toFixed(3).replace(/\.?0+$/, '') + suffix;
}
const StorageAdapter = {
    key: 'piss_clicker_save',
    save: (data) => {
        try {
            localStorage.setItem(StorageAdapter.key, JSON.stringify(data));
            return true;
        } catch (e) { return false; }
    },
    load: () => {
        try {
            const data = localStorage.getItem(StorageAdapter.key);
            if (!data) return null;
            return JSON.parse(data);
        } catch (e) { return null; }
    }
};
const sanitizeSave = (saveObj) => {
    if (!saveObj) return false;
    let valid = true;
    const checkNum = (val, fallback) => {
        if (typeof val !== 'number' || isNaN(val) || !isFinite(val) || val < 0) {
            valid = false;
            return fallback;
        }
        return val;
    };
    state.currentPiss = checkNum(saveObj.currentPiss, 0);
    state.lifetimePiss = checkNum(saveObj.lifetimePiss, 0);
    state.pissThisRun = checkNum(saveObj.pissThisRun, 0);
    state.quantumBatteries = checkNum(saveObj.quantumBatteries, 0);
    state.totalQuantumBatteries = checkNum(saveObj.totalQuantumBatteries, 0);
    state.lastSaveTime = checkNum(saveObj.lastSaveTime, Date.now());
    state.soundEnabled = !!saveObj.soundEnabled;
    state.useScientificNotation = !!saveObj.useScientificNotation;
    state.unlockedUpgrades = Array.isArray(saveObj.unlockedUpgrades)
        ? saveObj.unlockedUpgrades.filter(id => typeof id === 'string')
        : [];
    state.upgradeRanks = {};
    if (saveObj.upgradeRanks && typeof saveObj.upgradeRanks === 'object' && !Array.isArray(saveObj.upgradeRanks)) {
        Object.keys(saveObj.upgradeRanks).forEach(id => {
            const rank = saveObj.upgradeRanks[id];
            if (typeof rank === 'number' && isFinite(rank) && rank > 0) {
                const def = UPGRADES.find(u => u.id === id);
                const floored = Math.floor(rank);
                state.upgradeRanks[id] = (def && typeof def.maxRank === 'number') ? Math.min(def.maxRank, floored) : floored;
            }
        });
    }
    if (state.unlockedUpgrades.includes('hydration')) {
        state.upgradeRanks.hydration = Math.min(5, Math.max(state.upgradeRanks.hydration || 0, 1));
        state.unlockedUpgrades = state.unlockedUpgrades.filter(id => id !== 'hydration');
    }
    if (saveObj.buyMode === 'max' && state.unlockedUpgrades.includes('bulk_plumbing')) {
        state.buyMode = 'max';
    } else if (saveObj.buyMode === 10) {
        state.buyMode = 10;
    } else {
        state.buyMode = 1;
    }
    
    if (Array.isArray(saveObj.generators)) {
        saveObj.generators.forEach(saveGen => {
            const gen = state.generators.find(g => g.id === saveGen.id);
            if (gen) gen.owned = checkNum(saveGen.owned, 0);
        });
    }
    
    if (state.totalQuantumBatteries === 0 && state.pissThisRun === 0 && state.lifetimePiss > 0) {
        state.pissThisRun = state.lifetimePiss;
    }
    
    return true;
};
const elements = {
    currentPiss: document.getElementById('current-piss'),
    lifetimePiss: document.getElementById('lifetime-piss'),
    ppc: document.getElementById('ppc'),
    pps: document.getElementById('pps'),
    ppm: document.getElementById('ppm'),
    mainClickBtn: document.getElementById('main-click-btn'),
    clickArea: document.getElementById('click-area'),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    saveBtn: document.getElementById('save-btn'),
    resetBtn: document.getElementById('reset-btn'),
    buy1xBtn: document.getElementById('buy-1x-btn'),
    buy10xBtn: document.getElementById('buy-10x-btn'),
    buyMaxBtn: document.getElementById('buy-max-btn'),
    generatorsContainer: document.getElementById('generators-container'),
    toast: document.getElementById('toast'),
    offlineBanner: document.getElementById('offline-banner'),
    offlineEarnings: document.getElementById('offline-earnings'),
    closeOfflineBtn: document.getElementById('close-offline-btn'),
    rainContainer: document.getElementById('rain-container'),
    prestigeContainer: document.getElementById('prestige-container'),
    unspentBatteries: document.getElementById('unspent-batteries'),
    inUseBatteries: document.getElementById('in-use-batteries'),
    batteryBonus: document.getElementById('battery-bonus'),
    pendingBatteries: document.getElementById('pending-batteries'),
    qpbGainMult: document.getElementById('qpb-gain-mult'),
    nextQpbAt: document.getElementById('next-qpb-at'),
    prestigeBtn: document.getElementById('prestige-btn'),
    debugBtn: document.getElementById('debug-btn'),
    cheatModal: document.getElementById('cheat-modal'),
    cheatCloseBtn: document.getElementById('cheat-close'),
    cheatAddPissBtn: document.getElementById('cheat-add-piss'),
    cheatTriggerAscendBtn: document.getElementById('cheat-trigger-ascend'),
    cheatResetPrestigeBtn: document.getElementById('cheat-reset-prestige'),
    notationBtn: document.getElementById('notation-btn'),
    confirmModal: document.getElementById('confirm-modal'),
    confirmMessage: document.getElementById('confirm-message'),
    confirmYesBtn: document.getElementById('confirm-yes-btn'),
    confirmNoBtn: document.getElementById('confirm-no-btn'),
    confirmRefundWrap: document.getElementById('confirm-refund-wrap'),
    confirmRefundCheckbox: document.getElementById('confirm-refund-checkbox'),
    confirmRefundAmount: document.getElementById('confirm-refund-amount'),
    versionBtn: document.getElementById('version-btn'),
    patchNotesModal: document.getElementById('patch-notes-modal'),
    patchNotesCloseBtn: document.getElementById('patch-notes-close'),
    techTreeModal: document.getElementById('tech-tree-modal'),
    techTreeList: document.getElementById('tech-tree-list'),
    techTreeCloseBtn: document.getElementById('tech-tree-close'),
    techTreeQpb: document.getElementById('tech-tree-qpb'),
    openTechTreeBtn: document.getElementById('open-tech-tree-btn')
};
const bgm = new Audio('assets/piss.mp3');
bgm.loop = true;
bgm.volume = 0.5;
let audioCtx = null;
const playClickSound = () => {
    if (!state.soundEnabled) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const t = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800 + Math.random() * 200, t);
        osc.frequency.exponentialRampToValueAtTime(200, t + 0.1);
        
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.1);
        const bufferSize = audioCtx.sampleRate * 0.1;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noiseSource = audioCtx.createBufferSource();
        noiseSource.buffer = buffer;
        
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(400 + Math.random() * 200, t);
        filter.frequency.linearRampToValueAtTime(1000, t + 0.1);
        filter.Q.value = 5;
        
        const noiseGain = audioCtx.createGain();
        noiseGain.gain.setValueAtTime(0.5, t);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
        
        noiseSource.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(audioCtx.destination);
        
        noiseSource.start(t);
    } catch (e) {
        console.warn("Click SFX failed", e);
    }
};
const COST_GROWTH = 1.10;
const calculateCost = (gen, amount) => {
    if (amount <= 0) return 0;
    if (amount === 1) {
        return Math.floor(gen.baseCost * Math.pow(COST_GROWTH, gen.owned));
    }
    return Math.floor(gen.baseCost * Math.pow(COST_GROWTH, gen.owned) * (Math.pow(COST_GROWTH, amount) - 1) / (COST_GROWTH - 1));
};
const calculateMaxAffordable = (gen) => {
    const firstCost = gen.baseCost * Math.pow(COST_GROWTH, gen.owned);
    if (!isFinite(firstCost) || firstCost <= 0) return 0;
    if (state.currentPiss < calculateCost(gen, 1)) return 0;

    let n = Math.floor(Math.log(1 + (state.currentPiss * (COST_GROWTH - 1)) / firstCost) / Math.log(COST_GROWTH));
    if (!isFinite(n) || n < 0) n = 0;

    while (n > 0 && calculateCost(gen, n) > state.currentPiss) {
        n--;
    }
    while (n < 10000 && calculateCost(gen, n + 1) <= state.currentPiss) {
        n++;
    }
    return n;
};
const getPurchasePlan = (gen, mode) => {
    if (mode === 'max') {
        const max = calculateMaxAffordable(gen);
        if (max > 0) {
            return { amount: max, cost: calculateCost(gen, max), affordable: true };
        }
        const oneCost = calculateCost(gen, 1);
        return { amount: 1, cost: oneCost, affordable: state.currentPiss >= oneCost };
    }
    const cost = calculateCost(gen, mode);
    return { amount: mode, cost, affordable: state.currentPiss >= cost };
};
const formatDuration = (seconds) => {
    if (!isFinite(seconds) || seconds < 0) return '∞';
    if (seconds < 60) return Math.ceil(seconds) + 's';
    const totalSec = Math.ceil(seconds);
    const days = Math.floor(totalSec / 86400);
    if (days > 99) return '>99d';
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${String(mins).padStart(2, '0')}m`;
    return `${mins}m ${String(secs).padStart(2, '0')}s`;
};
const getGeneratorMultiplier = (owned) => {
    let multi = 1;
    if (owned >= 10) multi *= 2;
    if (owned >= 25) multi *= 2;
    if (owned >= 50) multi *= 2;
    if (owned >= 100) multi *= 5;
    if (owned >= 250) multi *= 5;
    if (owned >= 500) multi *= 10;
    if (owned >= 1000) multi *= 10;
    return multi;
};
const getUpgradeRank = (id) => {
    const rank = state.upgradeRanks[id];
    return (typeof rank === 'number' && isFinite(rank) && rank > 0) ? Math.floor(rank) : 0;
};
const getUpgradeCost = (upgrade) => {
    if (upgrade.repeatable) {
        return Math.ceil(upgrade.baseCost * Math.pow(upgrade.costGrowth, getUpgradeRank(upgrade.id)));
    }
    return upgrade.cost;
};
const getPrestigeStats = () => {
    const threshold = state.unlockedUpgrades.includes('temporal_shortcut') ? 5e14 : 1e15;
    const exponent = state.unlockedUpgrades.includes('resonant_matrix') ? 0.36 : (1 / 3);
    const qpbGainMult = 1
        + (state.unlockedUpgrades.includes('overclocked_capacitor') ? 0.5 : 0)
        + (getUpgradeRank('quantum_enrichment') * 0.25);
    const bonusPerQpb = 0.25 + (getUpgradeRank('supercharged_cells') * 0.05);
    return { threshold, exponent, qpbGainMult, bonusPerQpb };
};
const getClickMultiplier = () => {
    return Math.pow(2, getUpgradeRank('hydration'));
};
const getPassiveMultiplier = () => {
    return Math.pow(2, getUpgradeRank('lazy_river'));
};
const recalculatePPS = () => {
    let newPPS = 0;
    let newPPC = 1;
    state.generators.forEach(gen => {
        const multi = getGeneratorMultiplier(gen.owned);
        newPPS += gen.owned * gen.basePPS * multi;
        newPPC += gen.owned * gen.basePPC * multi;
    });

    const prestigeStats = getPrestigeStats();
    const multiplier = 1 + (state.totalQuantumBatteries * prestigeStats.bonusPerQpb);
    const clickMultiplier = getClickMultiplier();
    const passiveMultiplier = getPassiveMultiplier();
    newPPS *= multiplier * passiveMultiplier;
    newPPC *= multiplier * clickMultiplier;

    state.pps = newPPS;
    state.pissPerClick = newPPC;

    elements.pps.textContent = formatNumber(state.pps);
    elements.ppm.textContent = formatNumber(state.pps * 60);
    if (elements.ppc) elements.ppc.textContent = formatNumber(state.pissPerClick);
};
const calculateTotalBatteriesFromLifetime = (stats) => {
    if (state.lifetimePiss <= 0) return 0;
    const raw = Math.pow(state.lifetimePiss / stats.threshold, stats.exponent) * stats.qpbGainMult;
    return Math.floor(raw);
};
const calculatePendingBatteries = () => {
    const stats = getPrestigeStats();
    return Math.max(0, calculateTotalBatteriesFromLifetime(stats) - state.totalQuantumBatteries);
};
const calculateNextBatteryThreshold = (pending, stats) => {
    const targetTotal = state.totalQuantumBatteries + pending + 1;
    return Math.ceil(stats.threshold * Math.pow(targetTotal / stats.qpbGainMult, 1 / stats.exponent));
};
const updatePrestigeUI = () => {
    const stats = getPrestigeStats();
    if (state.lifetimePiss >= stats.threshold || state.totalQuantumBatteries > 0) {
        elements.prestigeContainer.classList.remove('hidden');
        elements.unspentBatteries.textContent = formatNumber(state.quantumBatteries);
        const inUse = Math.max(0, state.totalQuantumBatteries - state.quantumBatteries);
        if (elements.inUseBatteries) {
            elements.inUseBatteries.textContent = formatNumber(inUse);
        }
        const totalBonusPct = Math.round(state.totalQuantumBatteries * stats.bonusPerQpb * 100);
        elements.batteryBonus.textContent = formatNumber(totalBonusPct);

        const pending = calculatePendingBatteries();
        elements.pendingBatteries.textContent = formatNumber(pending);

        if (elements.qpbGainMult) {
            elements.qpbGainMult.textContent = Number(stats.qpbGainMult.toFixed(2)).toString();
        }
        if (elements.nextQpbAt) {
            elements.nextQpbAt.textContent = formatNumber(calculateNextBatteryThreshold(pending, stats));
        }
        
        if (pending > 0) {
            elements.prestigeBtn.classList.remove('locked');
            elements.prestigeBtn.style.opacity = '1';
            elements.prestigeBtn.style.cursor = 'pointer';
        } else {
            elements.prestigeBtn.classList.add('locked');
            elements.prestigeBtn.style.opacity = '0.5';
            elements.prestigeBtn.style.cursor = 'not-allowed';
        }
    } else {
        elements.prestigeContainer.classList.add('hidden');
    }
};

let pendingConfirmAction = null;
const showConfirmModal = (message, action, options = {}) => {
    elements.confirmMessage.textContent = message;
    if (elements.confirmRefundCheckbox) {
        elements.confirmRefundCheckbox.checked = false;
    }
    if (elements.confirmRefundWrap) {
        if (options.showRefund && options.refundAmount > 0) {
            if (elements.confirmRefundAmount) {
                elements.confirmRefundAmount.textContent = formatNumber(options.refundAmount);
            }
            elements.confirmRefundWrap.classList.remove('hidden');
        } else {
            elements.confirmRefundWrap.classList.add('hidden');
        }
    }
    pendingConfirmAction = action;
    elements.confirmModal.classList.remove('hidden');
};

const closeConfirmModal = () => {
    elements.confirmModal.classList.add('hidden');
    if (elements.confirmRefundWrap) {
        elements.confirmRefundWrap.classList.add('hidden');
    }
    if (elements.confirmRefundCheckbox) {
        elements.confirmRefundCheckbox.checked = false;
    }
};

elements.confirmNoBtn.addEventListener('click', () => {
    closeConfirmModal();
    pendingConfirmAction = null;
});

elements.confirmYesBtn.addEventListener('click', () => {
    const refundChecked = !!(elements.confirmRefundCheckbox && elements.confirmRefundCheckbox.checked);
    const action = pendingConfirmAction;
    pendingConfirmAction = null;
    closeConfirmModal();
    if (action) action(refundChecked);
});

elements.prestigeBtn.addEventListener('click', () => {
    const pending = calculatePendingBatteries();
    if (pending > 0) {
        const inUse = Math.max(0, state.totalQuantumBatteries - state.quantumBatteries);
        showConfirmModal(
            "Are you sure you want to fire up that piss powered time machine and head back to the start? You will lose your generators and current piss, but gain " + pending + " Quantum Piss Batteries. Each Quantum Piss Battery permanently pushes your piss production higher, allowing you to reach new levels of pissdom.",
            (shouldRefund) => {
                state.totalQuantumBatteries += pending;
                if (shouldRefund) {
                    state.unlockedUpgrades = [];
                    state.upgradeRanks = {};
                    state.quantumBatteries = state.totalQuantumBatteries;
                    updateBuyModeUI();
                } else {
                    state.quantumBatteries += pending;
                }
                state.currentPiss = state.unlockedUpgrades.includes('head_start') ? 100000 : 0;
                state.pissThisRun = 0;
                state.generators.forEach(gen => gen.owned = 0);

                recalculatePPS();
                updateDisplay();
                updateRain();
                renderTechTree();
                saveGame();
                showToast(shouldRefund && inUse > 0
                    ? `Ascension Complete! Refunded ${formatNumber(inUse)} QPB.`
                    : "Ascension Complete!");
            },
            { showRefund: inUse > 0, refundAmount: inUse }
        );
    }
});
const updateDisplay = () => {
    elements.currentPiss.textContent = formatNumber(state.currentPiss);
    elements.lifetimePiss.textContent = formatNumber(state.lifetimePiss);
    updateGeneratorsUI();
    updatePrestigeUI();
};
const renderGenerators = () => {
    elements.generatorsContainer.innerHTML = '';
    state.generators.forEach(gen => {
        const btn = document.createElement('button');
        btn.className = 'gen-btn locked';
        btn.id = `gen-${gen.id}`;
        
        btn.innerHTML = `
            <div class="gen-icon">
                <img src="${gen.image}" alt="${gen.name}">
            </div>
            <div class="gen-info">
                <div class="gen-name">${gen.name}</div>
                <div class="gen-stats" id="stats-${gen.id}"></div>
                <div class="gen-current" id="current-${gen.id}"></div>
                <div class="gen-foresight" id="foresight-${gen.id}" style="display: none;"></div>
                <div class="gen-flavor">"${gen.desc}"</div>
            </div>
            <div class="gen-cost-container">
                <div class="gen-cost" id="cost-${gen.id}">0</div>
                <div class="gen-owned" id="owned-${gen.id}">${gen.owned}</div>
            </div>
        `;
        
        btn.addEventListener('click', () => buyGenerator(gen));
        
        const img = btn.querySelector('img');
        img.addEventListener('error', function() {
            this.classList.add('fallback');
        });
        if (img.complete && img.naturalWidth === 0) {
            img.classList.add('fallback');
        }
        
        elements.generatorsContainer.appendChild(btn);
    });
};
let currentRainCount = 0;
const updateRain = () => {
    let highestUnlocked = 0;
    for (let i = 0; i < state.generators.length; i++) {
        if (state.generators[i].owned > 0 && i + 1 < state.generators.length) {
            highestUnlocked = i + 1;
        }
    }
    
    const targetJars = Math.floor(3 * Math.pow(1.35, highestUnlocked));
    
    if (currentRainCount < targetJars) {
        const fragment = document.createDocumentFragment();
        for (let i = currentRainCount; i < targetJars; i++) {
            const img = document.createElement('img');
            img.src = 'assets/main_jar.png';
            img.className = 'rain-jar';
            
            const size = 20 + Math.random() * 60;
            const left = Math.random() * 95;
            const duration = 2.5 + Math.random() * 5;
            const delay = -(Math.random() * 10);
            const direction = Math.random() > 0.5 ? 'normal' : 'reverse';
            
            img.style.width = `${size}px`;
            img.style.left = `${left}%`;
            img.style.animationDuration = `${duration}s`;
            img.style.animationDelay = `${delay}s`;
            img.style.animationDirection = direction;
            
            img.addEventListener('error', function() { this.classList.add('fallback'); });
            fragment.appendChild(img);
        }
        elements.rainContainer.appendChild(fragment);
        currentRainCount = targetJars;
    } else if (currentRainCount > targetJars) {
        elements.rainContainer.innerHTML = '';
        currentRainCount = 0;
        updateRain();
    }
};

const updateGeneratorsUI = () => {
    const prestigeStats = getPrestigeStats();
    const multiplier = 1 + (state.totalQuantumBatteries * prestigeStats.bonusPerQpb);
    const clickMultiplier = getClickMultiplier();
    const passiveMultiplier = getPassiveMultiplier();
    const espUnlocked = state.unlockedUpgrades.includes('esp');
    const foresightUnlocked = espUnlocked && state.unlockedUpgrades.includes('esp_foresight');
    let bestAffEff = -1;
    let bestAffGenId = null;
    let bestGlobalEff = -1;
    let bestGlobalGenId = null;
    let bestGlobalPlan = null;

    const plans = state.generators.map((gen, index) => {
        const visible = index === 0 || state.generators[index - 1].owned > 0;
        const plan = getPurchasePlan(gen, state.buyMode);

        if (visible && (espUnlocked || foresightUnlocked) && plan.cost > 0) {
            const currentMulti = getGeneratorMultiplier(gen.owned);
            const newMulti = getGeneratorMultiplier(gen.owned + plan.amount);
            const currentTotalPPS = gen.basePPS * gen.owned * currentMulti;
            const newTotalPPS = gen.basePPS * (gen.owned + plan.amount) * newMulti;
            const addedPPS = newTotalPPS - currentTotalPPS;
            const eff = addedPPS / plan.cost;

            if (eff > bestGlobalEff) {
                bestGlobalEff = eff;
                bestGlobalGenId = gen.id;
                bestGlobalPlan = plan;
            }
            if (plan.affordable && eff > bestAffEff) {
                bestAffEff = eff;
                bestAffGenId = gen.id;
            }
        }
        return plan;
    });

    const showForesight = foresightUnlocked && bestGlobalGenId && bestGlobalGenId !== bestAffGenId && bestGlobalPlan && !bestGlobalPlan.affordable;

    state.generators.forEach((gen, index) => {
        const btn = document.getElementById('gen-' + gen.id);
        if (!btn) return;

        if (index === 0 || state.generators[index - 1].owned > 0) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }

        const plan = plans[index];
        btn.className = 'gen-btn ' + (plan.affordable ? 'affordable' : 'locked');

        if (espUnlocked && gen.id === bestAffGenId) {
            btn.classList.add('esp-best');
        } else if (showForesight && gen.id === bestGlobalGenId) {
            btn.classList.add('esp-foresight');
        }

        const costEl = document.getElementById('cost-' + gen.id);
        const ownedEl = document.getElementById('owned-' + gen.id);
        costEl.textContent = state.buyMode === 'max'
            ? `${formatNumber(plan.cost)} (x${plan.amount})`
            : formatNumber(plan.cost);
        ownedEl.textContent = gen.owned.toString();

        const foresightEl = document.getElementById('foresight-' + gen.id);
        if (foresightEl) {
            if (showForesight && gen.id === bestGlobalGenId) {
                const remaining = Math.max(0, plan.cost - state.currentPiss);
                if (state.pps > 0) {
                    foresightEl.textContent = `Save for ${formatDuration(remaining / state.pps)}`;
                } else {
                    foresightEl.textContent = 'Save up (click!)';
                }
                foresightEl.style.display = 'block';
            } else {
                foresightEl.style.display = 'none';
            }
        }

        const statsEl = document.getElementById('stats-' + gen.id);
        const currentEl = document.getElementById('current-' + gen.id);
        if (statsEl && currentEl) {
            const currentMulti = getGeneratorMultiplier(gen.owned);
            const newMulti = getGeneratorMultiplier(gen.owned + plan.amount);

            const currentTotalPPC = gen.basePPC * gen.owned * currentMulti * multiplier * clickMultiplier;
            const currentTotalPPS = gen.basePPS * gen.owned * currentMulti * multiplier * passiveMultiplier;

            const newTotalPPC = gen.basePPC * (gen.owned + plan.amount) * newMulti * multiplier * clickMultiplier;
            const newTotalPPS = gen.basePPS * (gen.owned + plan.amount) * newMulti * multiplier * passiveMultiplier;

            const addedPPC = newTotalPPC - currentTotalPPC;
            const addedPPS = newTotalPPS - currentTotalPPS;
            const addedPPM = addedPPS * 60;

            statsEl.textContent = 'PPC: +' + formatNumber(addedPPC) + ' | PPS: +' + formatNumber(addedPPS) + ' (PPM: +' + formatNumber(addedPPM) + ')';

            if (gen.owned > 0) {
                const currentPPM = currentTotalPPS * 60;
                let text = 'Producing: ' + formatNumber(currentTotalPPC) + ' PPC | ' + formatNumber(currentTotalPPS) + ' PPS (' + formatNumber(currentPPM) + ' PPM)';
                if (currentMulti > 1) {
                    text += ' [x' + currentMulti + ' Multiplier]';
                }
                currentEl.textContent = text;
                currentEl.style.display = 'block';
            } else {
                currentEl.style.display = 'none';
            }
        }
    });
};
const buyGenerator = (gen) => {
    const plan = getPurchasePlan(gen, state.buyMode);
    if (plan.affordable && plan.amount > 0 && state.currentPiss >= plan.cost) {
        state.currentPiss -= plan.cost;
        gen.owned += plan.amount;
        recalculatePPS();
        updateDisplay();
        updateRain();
    }
};
const spawnFloatingText = (x, y, amount) => {
    const el = document.createElement('div');
    el.className = 'floating-text';
    el.textContent = `+${formatNumber(amount)}`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    elements.clickArea.appendChild(el);
    setTimeout(() => el.remove(), 1000);
};
let lastTick = performance.now();
const gameLoop = (currentTime) => {
    const deltaTime = currentTime - lastTick;
    if (deltaTime >= 100) {
        const seconds = deltaTime / 1000;
        const gained = state.pps * seconds;
        if (gained > 0) {
            state.currentPiss += gained;
            state.lifetimePiss += gained;
            state.pissThisRun += gained;
            updateDisplay();
        }
        lastTick = currentTime;
    }
    requestAnimationFrame(gameLoop);
};
const saveGame = () => {
    state.lastSaveTime = Date.now();
    StorageAdapter.save(state);
};
const showToast = (message) => {
    elements.toast.textContent = message;
    elements.toast.classList.remove('hidden');
    elements.toast.classList.add('show');
    setTimeout(() => {
        elements.toast.classList.remove('show');
        setTimeout(() => elements.toast.classList.add('hidden'), 300);
    }, 2000);
};
elements.mainClickBtn.addEventListener('click', (e) => {
    state.currentPiss += state.pissPerClick;
    state.lifetimePiss += state.pissPerClick;
    state.pissThisRun += state.pissPerClick;
    updateDisplay();
    elements.mainClickBtn.classList.remove('squish');
    void elements.mainClickBtn.offsetWidth;
    elements.mainClickBtn.classList.add('squish');

    const rect = elements.clickArea.getBoundingClientRect();
    const x = e.clientX - rect.left - 20;
    const y = e.clientY - rect.top - 20;
    spawnFloatingText(x, y, state.pissPerClick);
    playClickSound();
});
// Cheat functions for debugging
window.cheat = {
    addPiss: (amount = 1e15) => {
        state.currentPiss += amount;
        state.lifetimePiss += amount;
        state.pissThisRun += amount;
        updateDisplay();
        console.log(`Added ${formatNumber(amount)} Piss!`);
    },
    triggerAscend: () => {
        const stats = getPrestigeStats();
        const targetTotal = state.totalQuantumBatteries + 2;
        let targetLifetime = Math.ceil(stats.threshold * Math.pow(targetTotal / stats.qpbGainMult, 1 / stats.exponent));
        while (Math.floor(Math.pow(targetLifetime / stats.threshold, stats.exponent) * stats.qpbGainMult) < targetTotal) {
            targetLifetime += Math.max(1, Math.ceil(targetLifetime * 1e-12));
        }
        state.lifetimePiss = Math.max(state.lifetimePiss, targetLifetime);
        state.currentPiss = Math.max(state.currentPiss, targetLifetime);
        state.pissThisRun = Math.max(state.pissThisRun, targetLifetime);
        updateDisplay();
        console.log("Set Lifetime Piss to guarantee 2 QPB. Check your Ascension button!");
    },
    resetPrestige: () => {
        state.quantumBatteries = 0;
        state.totalQuantumBatteries = 0;
        state.pissThisRun = 0;
        state.unlockedUpgrades = [];
        state.upgradeRanks = {};
        if (state.buyMode === 'max') state.buyMode = 1;
        updateBuyModeUI();
        recalculatePPS();
        updateDisplay();
        renderTechTree();
        console.log("Reset prestige progress.");
    }
};
const applySoundState = () => {
    const img = elements.soundToggleBtn.querySelector('img');
    if (state.soundEnabled) {
        bgm.play().catch(e => console.log("BGM autoplay prevented:", e));
        img.src = 'assets/btn_sound_on.png';
    } else {
        bgm.pause();
        img.src = 'assets/btn_sound_off.png';
    }
};
elements.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    applySoundState();
    saveGame();
});
elements.saveBtn.addEventListener('click', () => {
    saveGame();
    showToast("Saved!");
});
elements.resetBtn.addEventListener('click', () => {
    showConfirmModal("Are you sure you want to hard reset? This will erase all your progress!", () => {
        window.removeEventListener('beforeunload', saveGame);
        localStorage.removeItem(StorageAdapter.key);
        location.reload();
    });
});
const updateBuyModeUI = () => {
    const bulkUnlocked = state.unlockedUpgrades.includes('bulk_plumbing');
    if (elements.buyMaxBtn) {
        if (bulkUnlocked) {
            elements.buyMaxBtn.classList.remove('hidden');
        } else {
            elements.buyMaxBtn.classList.add('hidden');
            if (state.buyMode === 'max') state.buyMode = 1;
        }
    }
    elements.buy1xBtn.classList.toggle('active', state.buyMode === 1);
    elements.buy10xBtn.classList.toggle('active', state.buyMode === 10);
    if (elements.buyMaxBtn) {
        elements.buyMaxBtn.classList.toggle('active', state.buyMode === 'max');
    }
};
elements.buy1xBtn.addEventListener('click', () => {
    state.buyMode = 1;
    updateBuyModeUI();
    updateGeneratorsUI();
});
elements.buy10xBtn.addEventListener('click', () => {
    state.buyMode = 10;
    updateBuyModeUI();
    updateGeneratorsUI();
});
elements.buyMaxBtn.addEventListener('click', () => {
    if (!state.unlockedUpgrades.includes('bulk_plumbing')) return;
    state.buyMode = 'max';
    updateBuyModeUI();
    updateGeneratorsUI();
});
elements.closeOfflineBtn.addEventListener('click', () => {
    elements.offlineBanner.classList.add('hidden');
});
document.querySelectorAll('img').forEach(img => {
    const applyFallback = function() { this.classList.add('fallback'); };
    img.addEventListener('error', applyFallback);
    if (img.complete && img.naturalWidth === 0) {
        img.classList.add('fallback');
    }
});
// Cheat Menu UI Listeners
elements.debugBtn.addEventListener('click', () => {
    elements.cheatModal.classList.remove('hidden');
});
elements.cheatCloseBtn.addEventListener('click', () => {
    elements.cheatModal.classList.add('hidden');
});
elements.cheatAddPissBtn.addEventListener('click', () => {
    window.cheat.addPiss();
    showToast("Cheat: Added 1e15 Piss");
});
elements.cheatTriggerAscendBtn.addEventListener('click', () => {
    window.cheat.triggerAscend();
    showToast("Cheat: Ready to Ascend");
});
elements.cheatResetPrestigeBtn.addEventListener('click', () => {
    window.cheat.resetPrestige();
    showToast("Cheat: Prestige Reset");
});
elements.versionBtn.addEventListener('click', () => {
    elements.patchNotesModal.classList.remove('hidden');
});
elements.patchNotesCloseBtn.addEventListener('click', () => {
    elements.patchNotesModal.classList.add('hidden');
});
elements.patchNotesModal.addEventListener('click', (e) => {
    if (e.target === elements.patchNotesModal) {
        elements.patchNotesModal.classList.add('hidden');
    }
});
const renderTechTree = () => {
    if (!elements.techTreeList) return;
    if (elements.techTreeQpb) {
        elements.techTreeQpb.textContent = formatNumber(state.quantumBatteries);
    }
    elements.techTreeList.innerHTML = '';

    UPGRADES.forEach(upgrade => {
        const isRepeatable = !!upgrade.repeatable;
        const rank = isRepeatable ? getUpgradeRank(upgrade.id) : 0;
        const maxed = isRepeatable && typeof upgrade.maxRank === 'number' && rank >= upgrade.maxRank;
        const purchased = isRepeatable ? maxed : state.unlockedUpgrades.includes(upgrade.id);
        const cost = getUpgradeCost(upgrade);
        const reqUpgrade = upgrade.requires ? UPGRADES.find(u => u.id === upgrade.requires) : null;
        const reqMet = !upgrade.requires || state.unlockedUpgrades.includes(upgrade.requires);
        const affordable = !purchased && reqMet && state.quantumBatteries >= cost;

        const entry = document.createElement('div');
        entry.className = 'upgrade-entry' + (purchased ? ' purchased' : (affordable ? '' : ' locked'));

        const info = document.createElement('div');
        info.className = 'upgrade-info';
        const title = document.createElement('h3');
        if (isRepeatable && rank > 0) {
            title.textContent = (typeof upgrade.maxRank === 'number')
                ? `${upgrade.name} (Rank ${rank}/${upgrade.maxRank})`
                : `${upgrade.name} (Rank ${rank})`;
        } else {
            title.textContent = upgrade.name;
        }
        const desc = document.createElement('p');
        if (upgrade.id === 'hydration' && rank > 0) {
            desc.textContent = `${upgrade.desc} Currently: ${getClickMultiplier()}x PPC.`;
        } else if (upgrade.id === 'lazy_river' && rank > 0) {
            desc.textContent = `${upgrade.desc} Currently: ${getPassiveMultiplier()}x PPM.`;
        } else {
            desc.textContent = upgrade.desc;
        }
        info.appendChild(title);
        info.appendChild(desc);

        if (!purchased && !reqMet && reqUpgrade) {
            const reqEl = document.createElement('p');
            reqEl.className = 'upgrade-req';
            reqEl.textContent = `Requires: ${reqUpgrade.name}`;
            info.appendChild(reqEl);
        }

        const btn = document.createElement('button');
        btn.className = 'upgrade-cost-btn' + (purchased ? ' purchased' : (affordable ? ' affordable' : ''));
        btn.textContent = purchased ? (isRepeatable ? 'Maxed' : 'Owned') : formatNumber(cost) + ' QPB';
        btn.disabled = purchased || !affordable;
        if (!purchased && affordable) {
            btn.addEventListener('click', () => buyUpgrade(upgrade));
        }

        entry.appendChild(info);
        entry.appendChild(btn);
        elements.techTreeList.appendChild(entry);
    });
};

const buyUpgrade = (upgrade) => {
    const isRepeatable = !!upgrade.repeatable;
    const rank = isRepeatable ? getUpgradeRank(upgrade.id) : 0;
    if (isRepeatable) {
        if (typeof upgrade.maxRank === 'number' && rank >= upgrade.maxRank) return;
    } else if (state.unlockedUpgrades.includes(upgrade.id)) {
        return;
    }
    if (upgrade.requires && !state.unlockedUpgrades.includes(upgrade.requires)) return;

    const cost = getUpgradeCost(upgrade);
    if (state.quantumBatteries < cost) return;

    state.quantumBatteries -= cost;
    if (isRepeatable) {
        state.upgradeRanks[upgrade.id] = rank + 1;
        showToast(`Upgraded ${upgrade.name} to Rank ${rank + 1}!`);
    } else {
        state.unlockedUpgrades.push(upgrade.id);
        showToast(`Unlocked ${upgrade.name}!`);
    }
    updateBuyModeUI();
    recalculatePPS();
    updateDisplay();
    renderTechTree();
    saveGame();
};

elements.openTechTreeBtn.addEventListener('click', () => {
    renderTechTree();
    elements.techTreeModal.classList.remove('hidden');
});
elements.techTreeCloseBtn.addEventListener('click', () => {
    elements.techTreeModal.classList.add('hidden');
});
elements.techTreeModal.addEventListener('click', (e) => {
    if (e.target === elements.techTreeModal) {
        elements.techTreeModal.classList.add('hidden');
    }
});

elements.notationBtn.addEventListener('click', () => {
    state.useScientificNotation = !state.useScientificNotation;
    const span = elements.notationBtn.querySelector('span');
    if (span) {
        span.textContent = state.useScientificNotation ? '1eX' : '1M';
        span.style.color = state.useScientificNotation ? 'var(--accent-color)' : 'inherit';
    }
    recalculatePPS();
    updateDisplay();
    saveGame();
});
const init = () => {
    const saved = StorageAdapter.load();
    if (saved) {
        sanitizeSave(saved);
        if (state.buyMode === 10) {
            elements.buy10xBtn.classList.add('active');
            elements.buy1xBtn.classList.remove('active');
        }
        const now = Date.now();
        const secondsAway = Math.min((now - state.lastSaveTime) / 1000, 28800);
        if (secondsAway > 60) {
            recalculatePPS();
            const gained = state.pps * secondsAway;
            if (gained > 0) {
                state.currentPiss += gained;
                state.lifetimePiss += gained;
                state.pissThisRun += gained;
                elements.offlineEarnings.textContent = formatNumber(gained);
                elements.offlineBanner.classList.remove('hidden');
            }
        }
    }

    const notSpan = elements.notationBtn.querySelector('span');
    if (notSpan) {
        notSpan.textContent = state.useScientificNotation ? '1eX' : '1M';
        notSpan.style.color = state.useScientificNotation ? 'var(--accent-color)' : 'inherit';
    }
    
    renderGenerators();
    updateBuyModeUI();
    recalculatePPS();
    updateDisplay();
    updateRain();
    applySoundState();
    
    if (!IS_DEV) {
        elements.debugBtn.style.display = 'none';
    }
    lastTick = performance.now();
    requestAnimationFrame(gameLoop);
    
    setInterval(saveGame, 5000);
    window.addEventListener('beforeunload', saveGame);
    
    const unlockAudio = () => {
        if (state.soundEnabled) bgm.play().catch(() => {});
        document.removeEventListener('click', unlockAudio);
    };
    document.addEventListener('click', unlockAudio);
};
init();
