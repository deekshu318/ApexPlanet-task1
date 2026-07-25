// ==========================================================================
// JavaScript Logic & Interactivity - Task 1: Basics of Web Development
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Alert Triggers (Core Requirement) ---
  const heroAlertBtn = document.getElementById('heroAlertBtn');
  const nativeAlertBtn = document.getElementById('nativeAlertBtn');
  const customAlertBtn = document.getElementById('customAlertBtn');
  const alertStatus = document.getElementById('alertStatus');

  const customModal = document.getElementById('customModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // Trigger standard browser alert
  function triggerStandardAlert(sourceName) {
    const alertText = `Hello! This is a JavaScript alert message triggered from "${sourceName}".`;
    if (alertStatus) {
      alertStatus.textContent = `Status: Native alert triggered at ${new Date().toLocaleTimeString()} from [${sourceName}]`;
    }
    // Execute native JS alert
    alert(alertText);
  }

  // Trigger custom modal alert
  function triggerCustomModalAlert() {
    if (customModal) {
      customModal.classList.add('active');
      customModal.setAttribute('aria-hidden', 'false');
    }
    if (alertStatus) {
      alertStatus.textContent = `Status: Custom Modal Alert opened at ${new Date().toLocaleTimeString()}`;
    }
  }

  function closeCustomModalAlert() {
    if (customModal) {
      customModal.classList.remove('active');
      customModal.setAttribute('aria-hidden', 'true');
    }
  }

  // Event Listeners for Alerts
  if (heroAlertBtn) {
    heroAlertBtn.addEventListener('click', () => triggerStandardAlert('Hero CTA Button'));
  }

  if (nativeAlertBtn) {
    nativeAlertBtn.addEventListener('click', () => triggerStandardAlert('Step 3 Action Card'));
  }

  if (customAlertBtn) {
    customAlertBtn.addEventListener('click', triggerCustomModalAlert);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeCustomModalAlert);
  }

  // Close modal when clicking on overlay background
  if (customModal) {
    customModal.addEventListener('click', (e) => {
      if (e.target === customModal) {
        closeCustomModalAlert();
      }
    });
  }


  // --- 2. Theme Toggle (Dark / Light Mode) ---
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('.theme-icon') : null;

  let currentTheme = localStorage.getItem('apex_theme') || 'dark';
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme);
      localStorage.setItem('apex_theme', currentTheme);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    }
  }


  // --- 3. Live User Input Reflection ---
  const userNameInput = document.getElementById('userNameInput');
  const greetingOutput = document.getElementById('greetingOutput');

  if (userNameInput && greetingOutput) {
    userNameInput.addEventListener('input', (e) => {
      const name = e.target.value.trim();
      if (name.length > 0) {
        greetingOutput.textContent = `Hello, ${name}! Welcome to Task 1 Web Development.`;
      } else {
        greetingOutput.textContent = `Hello, guest! Welcome to Task 1 Web Development.`;
      }
    });
  }


  // --- 4. Interactive Counter ---
  const incrementBtn = document.getElementById('incrementBtn');
  const decrementBtn = document.getElementById('decrementBtn');
  const counterValue = document.getElementById('counterValue');
  let count = 0;

  if (incrementBtn && counterValue) {
    incrementBtn.addEventListener('click', () => {
      count++;
      counterValue.textContent = count;
    });
  }

  if (decrementBtn && counterValue) {
    decrementBtn.addEventListener('click', () => {
      count--;
      counterValue.textContent = count;
    });
  }

  // Console Welcome Log
  console.log("%cApexPlanet Task 1 - Basics of Web Development Loaded Successfully!", "color: #3b82f6; font-size: 14px; font-weight: bold;");
});
