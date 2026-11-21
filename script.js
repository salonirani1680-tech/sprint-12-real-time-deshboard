
// ====================================
// REAL-TIME SYSTEM MONITORING
// ====================================

const modules = {
  cpu: true,
  memory: true,
  network: true,
  security: true
};

let running = true;
let timer = null;

let stats = {
  cpu: 32,
  memory: 48,
  network: 24.5
};

// DOM elements
const cpuValue = document.getElementById("cpuValue");
const memoryValue = document.getElementById("memoryValue");
const networkValue = document.getElementById("networkValue");

const cpuBar = document.getElementById("cpuBar");
const memoryBar = document.getElementById("memoryBar");

const activeModules = document.getElementById("activeModules");
const logList = document.getElementById("logList");

const runStatus = document.getElementById("runStatus");

// ====================================
// CLOCK
// ====================================

function updateClock() {
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// ====================================
// ACTIVITY LOGS
// ====================================

function addLog(message, type = "INFO") {
  const empty = logList.querySelector(".empty-log");
  if (empty) empty.remove();

  const item = document.createElement("div");
  item.className = "log-item";

  const event = document.createElement("span");
  event.textContent = message;

  const time = document.createElement("span");
  time.className = "log-time";
  time.textContent = new Date().toLocaleTimeString();

  const category = document.createElement("span");
  category.className = `log-type ${type}`;
  category.textContent = type;

  item.append(event, time, category);
  logList.prepend(item);

  // Keep only latest 30 logs
  while (logList.children.length > 30) {
    logList.lastElementChild.remove();
  }
}

// ====================================
// UPDATE MODULE STATUS
// ====================================

function updateModuleStatus(name) {
  const card = document.getElementById(`module-${name}`);
  if (!card) return;

  const status = card.querySelector(".module-status");

  if (modules[name]) {
    status.textContent = "ONLINE";
    status.className = "module-status online";
  } else {
    status.textContent = "OFFLINE";
    status.className = "module-status offline";
  }

  updateActiveCount();
}

function updateActiveCount() {
  const count = Object.values(modules).filter(Boolean).length;

  activeModules.textContent = `${count}/4`;

  const systemStatus = document.getElementById("systemStatus");

  if (count === 4) {
    systemStatus.textContent = "● SYSTEM ONLINE";
    systemStatus.style.color = "#32d69b";
  } else if (count === 0) {
    systemStatus.textContent = "● SYSTEM OFFLINE";
    systemStatus.style.color = "#ff6278";
  } else {
    systemStatus.textContent = "● PARTIAL FAILURE";
    systemStatus.style.color = "#f3bb55";
  }
}

// ====================================
// INDEPENDENT MODULE UPDATES
// ====================================

function updateCPU() {
  if (!modules.cpu) return;

  stats.cpu = Math.floor(Math.random() * 75) + 10;

  cpuValue.textContent = stats.cpu + "%";
  cpuBar.style.width = stats.cpu + "%";

  document.getElementById("moduleCpu").textContent =
    stats.cpu + "%";
}

function updateMemory() {
  if (!modules.memory) return;

  stats.memory = Math.floor(Math.random() * 60) + 25;

  memoryValue.textContent = stats.memory + "%";
  memoryBar.style.width = stats.memory + "%";

  document.getElementById("moduleMemory").textContent =
    stats.memory + "%";
}

function updateNetwork() {
  if (!modules.network) return;

  stats.network = (Math.random() * 90 + 5).toFixed(1);

  networkValue.textContent = stats.network;

  document.getElementById("moduleNetwork").textContent =
    stats.network + " Mbps";
}

function updateSecurity() {
  if (!modules.security) return;

  // Independent security module heartbeat
}

// ====================================
// REAL-TIME ENGINE
// ====================================

function monitoringCycle() {
  if (!running) return;

  try {
    updateCPU();
  } catch (error) {
    addLog("CPU module update failed", "ERROR");
  }

  try {
    updateMemory();
  } catch (error) {
    addLog("Memory module update failed", "ERROR");
  }

  try {
    updateNetwork();
  } catch (error) {
    addLog("Network module update failed", "ERROR");
  }

  try {
    updateSecurity();
  } catch (error) {
    addLog("Security module update failed", "ERROR");
  }
}

// ====================================
// START MONITORING
// ====================================

function startMonitoring() {
  if (running) return;

  running = true;

  runStatus.textContent = "Monitoring active";

  addLog("Monitoring system started", "INFO");

  startTimer();
}

// ====================================
// PAUSE MONITORING
// ====================================

function pauseMonitoring() {
  if (!running) return;

  running = false;

  clearInterval(timer);
  timer = null;

  runStatus.textContent = "Monitoring paused";

  addLog("Monitoring paused by user", "WARNING");
}

// ====================================
// TIMER
// ====================================

function startTimer() {
  clearInterval(timer);

  timer = setInterval(monitoringCycle, 1500);
}

// ====================================
// ERROR SIMULATION
// ====================================

function simulateError(name) {
  if (!modules[name]) {
    addLog(`${name} module is already offline`, "WARNING");
    return;
  }

  modules[name] = false;

  updateModuleStatus(name);

  addLog(`${name.toUpperCase()} module failure detected`, "ERROR");
}

// ====================================
// MODULE RECOVERY
// ====================================

function recoverModule(name) {
  if (modules[name]) {
    addLog(`${name} module is already online`, "INFO");
    return;
  }

  modules[name] = true;

  updateModuleStatus(name);

  addLog(`${name.toUpperCase()} module recovered`, "INFO");

  if (running) {
    monitoringCycle();
  }
}

// ====================================
// RESET SYSTEM
// ====================================

function resetSystem() {
  running = false;

  clearInterval(timer);
  timer = null;

  Object.keys(modules).forEach(name => {
    modules[name] = true;
    updateModuleStatus(name);
  });

  stats = {
    cpu: 32,
    memory: 48,
    network: 24.5
  };

  running = true;

  monitoringCycle();

  runStatus.textContent = "Monitoring active";

  addLog("System reset completed", "INFO");

  startTimer();
}

// ====================================
// BUTTON EVENTS
// ====================================

document.getElementById("pauseBtn").addEventListener(
  "click", pauseMonitoring
);

document.getElementById("startBtn").addEventListener(
  "click", startMonitoring
);

document.getElementById("resetBtn").addEventListener(
  "click", resetSystem
);

document.getElementById("clearLogs").addEventListener(
  "click", () => {
    logList.innerHTML =
      '<div class="empty-log">Waiting for system events...</div>';

    addLog("Activity logs cleared", "INFO");
  }
);

// ====================================
// INITIALIZE APPLICATION
// ====================================

monitoringCycle();
startTimer();

addLog("System initialized successfully", "INFO");
addLog("All isolated modules are online", "INFO");
