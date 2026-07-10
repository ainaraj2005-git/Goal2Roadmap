/**
 * script.js - Main Application Logic
 * Handles UI rendering, events, state management, and alarm functionality
 */

// ----- DOM References -----
const goalInput = document.getElementById('goalInput');
const generateBtn = document.getElementById('generateBtn');
const resetBtn = document.getElementById('resetBtn');
const exportBtn = document.getElementById('exportBtn');
const stepList = document.getElementById('stepList');
const roadmapTitle = document.getElementById('roadmapTitle');
const totalDaysDisplay = document.getElementById('totalDaysDisplay');
const totalStepsDisplay = document.getElementById('totalStepsDisplay');
const alarmToast = document.getElementById('alarmToast');

// ----- Application State -----
let currentGoal = '';
let steps = [];

// ----- Toast Functions -----
function showToast(message, title = 'Alarm', icon = 'bell') {
  const toast = alarmToast;
  const toastIcon = toast.querySelector('.toast-icon i');
  const toastTitle = toast.querySelector('.toast-title');
  const toastMessage = toast.querySelector('.toast-message');
  
  toastIcon.className = `fas fa-${icon}`;
  toastTitle.textContent = title;
  toastMessage.textContent = message;
  
  toast.classList.add('show');
  
  // Auto hide after 5 seconds
  clearTimeout(toast._hideTimeout);
  toast._hideTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 5000);
}

// ----- Calculation Functions -----
function calculateTotalDays() {
  return steps.reduce((sum, step) => sum + (Number(step.days) || 0), 0);
}

function calculateTotalHours() {
  return steps.reduce((sum, step) => sum + (Number(step.days) || 0) * (Number(step.hoursPerDay) || 0), 0);
}

// ----- UI Update Functions -----
function updateStepStatus(idx) {
  const card = document.querySelector(`.step-card[data-index="${idx}"]`);
  if (!card) return;
  
  const statusSpan = card.querySelector('.step-status');
  const days = steps[idx]?.days || 0;
  if (statusSpan) {
    statusSpan.textContent = days > 0 ? `${days}d` : '–';
  }
}

function updateStats() {
  const totalDays = calculateTotalDays();
  const totalSteps = steps.length;
  
  totalDaysDisplay.innerHTML = `
    <i class="fas fa-calendar-day"></i>
    <span>${totalDays} days</span>
  `;
  
  totalStepsDisplay.innerHTML = `
    <i class="fas fa-list-check"></i>
    <span>${totalSteps} steps</span>
  `;
}

// ----- Main Render Function -----
function renderRoadmap() {
  if (!steps || steps.length === 0) {
    stepList.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-rocket empty-icon"></i>
        <h3>Ready to build your roadmap</h3>
        <p>Enter your goal above and click "Generate" to get started</p>
      </div>
    `;
    roadmapTitle.innerHTML = `<i class="fas fa-map-signs"></i> Your Roadmap`;
    updateStats();
    exportBtn.style.display = 'none';
    return;
  }

  // Update header
  roadmapTitle.innerHTML = `
    <i class="fas fa-bullseye" style="color: var(--primary);"></i>
    ${currentGoal}
  `;
  
  updateStats();
  exportBtn.style.display = 'inline-flex';

  // Generate step cards
  let html = '';
  steps.forEach((step, idx) => {
    const days = Number(step.days) || 0;
    const hours = Number(step.hoursPerDay) || 0;
    const alarmActive = step.alarmActive || false;

    html += `
      <div class="step-card" data-index="${idx}">
        <div class="step-index">${idx + 1}</div>
        <div class="step-title">${step.title || 'Step'}</div>
        <div class="step-controls">
          <div class="control-group">
            <label>Days</label>
            <input type="number" min="1" max="365" value="${days}" class="days-input" data-idx="${idx}">
          </div>
          <div class="control-group">
            <label>Hrs/Day</label>
            <input type="number" min="0.5" max="16" step="0.5" value="${hours}" class="hours-input" data-idx="${idx}">
          </div>
          <button class="alarm-btn ${alarmActive ? 'active' : ''}" data-idx="${idx}">
            <i class="fas fa-${alarmActive ? 'bell' : 'bell-slash'}"></i>
            ${alarmActive ? 'Alarm ON' : 'Alarm OFF'}
          </button>
          <span class="step-status">${days > 0 ? `${days}d` : '–'}</span>
        </div>
      </div>
    `;
  });
  stepList.innerHTML = html;

  // ----- Attach Event Listeners -----
  
  // Days input
  document.querySelectorAll('.days-input').forEach(inp => {
    inp.addEventListener('change', function() {
      const idx = parseInt(this.dataset.idx);
      let val = parseInt(this.value) || 1;
      if (val < 1) { val = 1; this.value = 1; }
      steps[idx].days = val;
      updateStepStatus(idx);
      updateStats();
      showToast(`Step ${idx+1} days updated to ${val}`, 'Updated', 'check-circle');
    });
  });

  // Hours input
  document.querySelectorAll('.hours-input').forEach(inp => {
    inp.addEventListener('change', function() {
      const idx = parseInt(this.dataset.idx);
      let val = parseFloat(this.value) || 1;
      if (val < 0.5) { val = 0.5; this.value = 0.5; }
      if (val > 16) { val = 16; this.value = 16; }
      steps[idx].hoursPerDay = val;
      showToast(`Step ${idx+1} hours updated to ${val}/day`, 'Updated', 'check-circle');
    });
  });

  // Alarm button
  document.querySelectorAll('.alarm-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const idx = parseInt(this.dataset.idx);
      steps[idx].alarmActive = !steps[idx].alarmActive;
      
      if (steps[idx].alarmActive) {
        showToast(`Alarm activated for "${steps[idx].title}"`, 'Alarm ON', 'bell');
      } else {
        showToast(`Alarm deactivated for "${steps[idx].title}"`, 'Alarm OFF', 'bell-slash');
      }
      
      renderRoadmap();
    });
  });
}

// ----- Generate Roadmap -----
function generateRoadmap(goal) {
  if (!goal || goal.trim() === '') {
    showToast('Please enter a learning goal', 'Error', 'exclamation-circle');
    return;
  }

  currentGoal = goal.trim();

  // Get AI-generated roadmap
  const aiSteps = getAIRoadmap(currentGoal);

  // Initialize with alarmActive = false
  steps = aiSteps.map(step => ({
    title: step.title,
    days: step.days,
    hoursPerDay: step.hoursPerDay,
    alarmActive: false,
    completed: false
  }));

  renderRoadmap();
  showToast(`Roadmap generated for "${currentGoal}"`, 'Success', 'check-circle');
}

// ----- Reset Function -----
function resetRoadmap() {
  steps = [];
  currentGoal = '';
  goalInput.value = '';
  renderRoadmap();
  showToast('Roadmap has been reset', 'Reset', 'rotate-left');
}

// ----- Export Function -----
function exportRoadmap() {
  if (!steps || steps.length === 0) {
    showToast('No roadmap to export', 'Export', 'exclamation-circle');
    return;
  }

  let text = '=== ROADMAP GENERATOR ===\n';
  text += `Goal: ${currentGoal}\n`;
  text += `Total Duration: ${calculateTotalDays()} days\n`;
  text += `Total Hours: ${calculateTotalHours()} hours\n`;
  text += '='.repeat(50) + '\n\n';

  steps.forEach((step, idx) => {
    text += `STEP ${idx + 1}: ${step.title}\n`;
    text += `  Days: ${step.days} days\n`;
    text += `  Hours per day: ${step.hoursPerDay} hrs\n`;
    text += `  Alarm: ${step.alarmActive ? 'ON' : 'OFF'}\n`;
    text += '-' .repeat(30) + '\n';
  });

  text += '\n' + '='.repeat(50) + '\n';
  text += 'Generated with AI-Powered Roadmap Generator\n';

  // Create download
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `roadmap_${currentGoal.toLowerCase().replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('Roadmap exported successfully!', 'Export', 'download');
}

// ----- Alarm Check (simulated) -----
function checkAlarms() {
  if (!steps || steps.length === 0) return;

  let anyAlarmActive = false;
  let activeStepTitles = [];
  
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    if (step.alarmActive && Number(step.days) > 0 && Number(step.hoursPerDay) > 0) {
      anyAlarmActive = true;
      activeStepTitles.push(step.title);
    }
  }

  if (anyAlarmActive) {
    const message = activeStepTitles.length > 1 
      ? `Complete today's targets for: ${activeStepTitles.join(', ')}`
      : `Complete today's target for: ${activeStepTitles[0]}`;
    showToast(message, '⏰ Alarm Reminder', 'bell');
  }
}

// ----- Event Listeners -----

// Generate button click
generateBtn.addEventListener('click', function() {
  generateRoadmap(goalInput.value);
});

// Reset button click
resetBtn.addEventListener('click', resetRoadmap);

// Export button click
exportBtn.addEventListener('click', exportRoadmap);

// Enter key press on goal input
goalInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    generateRoadmap(goalInput.value);
  }
});

// ----- Auto Alarm Check (every 25 seconds) -----
setInterval(checkAlarms, 25000);

// ----- Initial Render (empty state) -----
renderRoadmap();

// ----- (Optional) Auto-generate demo on load -----
setTimeout(() => {
  generateRoadmap('Full Stack Developer');
}, 300);