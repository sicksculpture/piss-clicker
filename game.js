// Game state
const state = {
    currentPiss: 0,
    lifetimePiss: 0,
    pps: 0,
    pissPerClick: 1,
    buyMode: 1,
    lastSaveTime: Date.now(),
    soundEnabled: false,
            generators: [
        { id: 'mason_jar', name: 'Jar of Piss', image: 'assets/gen_mason_jar.png', baseCost: 15, basePPS: 0.1, basePPC: 0.1, owned: 0, desc: "First vessel of pure piss. Annealed soda-lime glass and a two-piece lid—just enough to stop the municipal leakage." },
        { id: 'pee_jug', name: 'Piss Jug', image: 'assets/gen_pee_jug.png', baseCost: 100, basePPS: 1, basePPC: 0.5, owned: 0, desc: "Polymer dampening lowers the resonance, but a gallon of piss beats perfection when you're fighting the S-trap." },
        { id: 'pee_bucket', name: 'Piss Bucket', image: 'assets/gen_pee_bucket.png', baseCost: 1100, basePPS: 8, basePPC: 4, owned: 0, desc: "Five gallons of morning-void piss dipoles. The cloudy meniscus at the top isn't oxidation; it's a tiny event horizon." },
        { id: 'cooler_full_of_pee', name: 'Cooler Full of Piss', image: 'assets/gen_cooler.png', baseCost: 12000, basePPS: 47, basePPC: 20, owned: 0, desc: "Insulated against fluorescent light. Keeps the piss cool enough to avoid chronological jitter." },
        { id: 'pee_barrel', name: 'Piss Barrel', image: 'assets/gen_barrel.png', baseCost: 130000, basePPS: 260, basePPC: 100, owned: 0, desc: "Fifty-five gallons of steel-shielded piss. The garage floor is noticeably heavier now—dark-matter buoyancy." },
        { id: 'pee_kiddie_pool', name: 'Piss Kiddie Pool', image: 'assets/gen_kiddie_pool.png', baseCost: 1.4e6, basePPS: 1400, basePPC: 500, owned: 0, desc: "Inflatable basin of piss arranged in a Fibonacci arc on the lawn. Neighbors flee within ninety seconds; the field filters out low-frequency observers." },
        { id: 'pee_above_ground_pool', name: 'Piss Above-Ground Pool', image: 'assets/gen_above_ground_pool.png', baseCost: 20e6, basePPS: 7800, basePPC: 2000, owned: 0, desc: "Big Plumbing called piss waste. We call it a backyard zero-point battery." },
        { id: 'pee_tanker_truck', name: 'Piss Tanker Truck', image: 'assets/gen_tanker_truck.png', baseCost: 330e6, basePPS: 44000, basePPC: 10000, owned: 0, desc: "Mobile piss containment unit. Every mile driven leaves the municipal drain coefficient approaching zero." },
        { id: 'pee_olympic_pool', name: 'Piss Olympic Swimming Pool', image: 'assets/gen_olympic_pool.png', baseCost: 5.1e9, basePPS: 260000, basePPC: 50000, owned: 0, desc: "Regulation lanes of pure piss, non-Euclidean ambitions. The Vance-Ball Equation finally scales past the workbench." },
        { id: 'pee_retaining_pond', name: 'Piss Retaining Pond', image: 'assets/gen_retaining_pond.png', baseCost: 75e9, basePPS: 1.6e6, basePPC: 300000, owned: 0, desc: "Catching the piss runoff before the sewer grid harvests it. Local waterfowl are beginning to decouple from linear time." },
        { id: 'pee_lake', name: 'Piss Lake', image: 'assets/gen_lake.png', baseCost: 1e12, basePPS: 10e6, basePPC: 2e6, owned: 0, desc: "Nitrogenous piss spin at geographic scale. Commercial pilots report compass needles pointing strictly toward the amber." },
        { id: 'pee_ocean', name: 'Piss Ocean', image: 'assets/gen_ocean.png', baseCost: 14e12, basePPS: 65e6, basePPC: 10e6, owned: 0, desc: "The entire water cycle reprogrammed into a liquid crystalline lattice of piss. Tides rise with chrono-static sovereignty." },
        { id: 'pee_world', name: 'Piss World', image: 'assets/gen_world.png', baseCost: 170e12, basePPS: 430e6, basePPC: 50e6, owned: 0, desc: "Spacetime doesn't curve from baryonic mass alone. A planetary core of piss hums at an exact 432 Hz." },
        { id: 'pee_solar_system', name: 'Piss Solar System', image: 'assets/gen_solar_system.png', baseCost: 2.1e15, basePPS: 2.9e9, basePPC: 300e6, owned: 0, desc: "Forget colliding protons in Geneva. The orbits lock cleanly around a single high-density piss core." },
        { id: 'pee_galaxy', name: 'Piss Galaxy', image: 'assets/gen_galaxy.png', baseCost: 26e15, basePPS: 21e9, basePPC: 2e9, owned: 0, desc: "Spiral arms of pure unified piss. Entropy stalls completely as the cosmic drain is finally sealed." },
        { id: 'pee_universe', name: 'Piss Universe', image: 'assets/gen_universe.png', baseCost: 310e15, basePPS: 150e9, basePPC: 10e9, owned: 0, desc: "Every galaxy, nebula, and vacuum fluctuation harmonized inside one closed-loop piss battery." },
        { id: 'pee_singularity', name: 'Piss Singularity', image: 'assets/gen_singularity.png', baseCost: 71e18, basePPS: 250e12, basePPC: 15e12, owned: 0, desc: "Zero flush. Infinite piss density. The unified theory of everything resolved into one radiant point." }
    ]
};

const formatSuffixes = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
function formatNumber(num) {
    if (isNaN(num) || num < 0 || !isFinite(num)) return "0";
    if (num < 1000) return Math.floor(num).toString();
    if (num >= 1e33) return num.toExponential(3).replace("+", "");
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
    state.lastSaveTime = checkNum(saveObj.lastSaveTime, Date.now());
    state.soundEnabled = !!saveObj.soundEnabled;
    state.buyMode = saveObj.buyMode === 10 ? 10 : 1;
    
    if (Array.isArray(saveObj.generators)) {
        saveObj.generators.forEach(saveGen => {
            const gen = state.generators.find(g => g.id === saveGen.id);
            if (gen) gen.owned = checkNum(saveGen.owned, 0);
        });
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
    exportBtn: document.getElementById('export-btn'),
    importBtn: document.getElementById('import-btn'),
    resetBtn: document.getElementById('reset-btn'),
    buy1xBtn: document.getElementById('buy-1x-btn'),
    buy10xBtn: document.getElementById('buy-10x-btn'),
    generatorsContainer: document.getElementById('generators-container'),
    toast: document.getElementById('toast'),
    offlineBanner: document.getElementById('offline-banner'),
    offlineEarnings: document.getElementById('offline-earnings'),
    closeOfflineBtn: document.getElementById('close-offline-btn'),
    rainContainer: document.getElementById('rain-container')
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

const calculateCost = (gen, amount) => {
    if (amount === 1) {
        return Math.floor(gen.baseCost * Math.pow(1.15, gen.owned));
    } else if (amount === 10) {
        return Math.floor(gen.baseCost * Math.pow(1.15, gen.owned) * (Math.pow(1.15, 10) - 1) / 0.15);
    }
    return 0;
};

const recalculatePPS = () => {
    let newPPS = 0;
    let newPPC = 1;
    state.generators.forEach(gen => {
        newPPS += gen.owned * gen.basePPS;
        newPPC += gen.owned * gen.basePPC;
    });
    state.pps = newPPS;
    state.pissPerClick = newPPC;

    elements.pps.textContent = formatNumber(state.pps);
    elements.ppm.textContent = formatNumber(state.pps * 60);
    if (elements.ppc) elements.ppc.textContent = formatNumber(state.pissPerClick);
};

const updateDisplay = () => {
    elements.currentPiss.textContent = formatNumber(state.currentPiss);
    elements.lifetimePiss.textContent = formatNumber(state.lifetimePiss);
    updateGeneratorsUI();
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
                <div class="gen-stats">PPC: +${formatNumber(gen.basePPC)} | PPS: ${formatNumber(gen.basePPS)} (PPM: ${formatNumber(gen.basePPS * 60)})</div>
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
    state.generators.forEach((gen, index) => {
        const btn = document.getElementById(`gen-${gen.id}`);
        if (!btn) return;
        
        if (index === 0 || state.generators[index - 1].owned > 0) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }
        
        const cost = calculateCost(gen, state.buyMode);
        const affordable = state.currentPiss >= cost;
        btn.className = `gen-btn ${affordable ? 'affordable' : 'locked'}`;
        
        const costEl = document.getElementById(`cost-${gen.id}`);
        const ownedEl = document.getElementById(`owned-${gen.id}`);
        costEl.textContent = formatNumber(cost);
        ownedEl.textContent = gen.owned.toString();
    });
};

const buyGenerator = (gen) => {
    const cost = calculateCost(gen, state.buyMode);
    if (state.currentPiss >= cost) {
        state.currentPiss -= cost;
        gen.owned += state.buyMode;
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

elements.exportBtn.addEventListener('click', () => {
    saveGame();
    const saveString = btoa(JSON.stringify(state));
    navigator.clipboard.writeText(saveString).then(() => {
        showToast("Save copied to clipboard!");
    }).catch(() => showToast("Failed to copy save."));
});

elements.importBtn.addEventListener('click', () => {
    const saveString = prompt("Paste your exported save data here:");
    if (!saveString) return;
    try {
        const decoded = JSON.parse(atob(saveString));
        if (sanitizeSave(decoded)) {
            recalculatePPS();
            updateDisplay();
            saveGame();
            showToast("Save imported!");
        } else {
            showToast("Invalid save data.");
        }
    } catch (e) {
        showToast("Error importing save.");
    }
});

elements.resetBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to hard reset? This will erase all your progress!")) {
        window.removeEventListener('beforeunload', saveGame);
        localStorage.removeItem(StorageAdapter.key);
        location.reload();
    }
});

elements.buy1xBtn.addEventListener('click', () => {
    state.buyMode = 1;
    elements.buy1xBtn.classList.add('active');
    elements.buy10xBtn.classList.remove('active');
    updateGeneratorsUI();
});

elements.buy10xBtn.addEventListener('click', () => {
    state.buyMode = 10;
    elements.buy10xBtn.classList.add('active');
    elements.buy1xBtn.classList.remove('active');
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
            let tempPPS = 0;
            state.generators.forEach(gen => tempPPS += gen.owned * gen.basePPS);
            const gained = tempPPS * secondsAway;
            if (gained > 0) {
                state.currentPiss += gained;
                state.lifetimePiss += gained;
                elements.offlineEarnings.textContent = formatNumber(gained);
                elements.offlineBanner.classList.remove('hidden');
            }
        }
    }
    
    renderGenerators();
    recalculatePPS();
    updateDisplay();
    updateRain();
    applySoundState();
    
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











