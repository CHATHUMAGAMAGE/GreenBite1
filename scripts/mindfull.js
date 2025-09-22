// mindfull.js: Interactive logic for Mindfulness page
/* ================= NAVBAR TOGGLE ================= */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

document.addEventListener('DOMContentLoaded', function() {
  // Guided Breathing Animation
  const breathingCircle = document.getElementById('breathing-circle');
  const startBreathingBtn = document.getElementById('start-breathing');
  let breathingInterval = null;
  let isBreathing = false;

  function startBreathing() {
    if (isBreathing) return;
    isBreathing = true;
    let phase = 'inhale';
    let duration = 4000;
    breathingCircle.textContent = 'Inhale';
    breathingCircle.style.transform = 'scale(1.2)';
    breathingInterval = setInterval(() => {
      if (phase === 'inhale') {
        phase = 'exhale';
        breathingCircle.textContent = 'Exhale';
        breathingCircle.style.transform = 'scale(0.8)';
      } else {
        phase = 'inhale';
        breathingCircle.textContent = 'Inhale';
        breathingCircle.style.transform = 'scale(1.2)';
      }
    }, duration);
    startBreathingBtn.textContent = 'Stop Breathing';
  }

  function stopBreathing() {
    isBreathing = false;
    clearInterval(breathingInterval);
    breathingCircle.textContent = '';
    breathingCircle.style.transform = 'scale(1)';
    startBreathingBtn.textContent = 'Start Breathing';
  }

  startBreathingBtn.addEventListener('click', function() {
    if (!isBreathing) {
      startBreathing();
    } else {
      stopBreathing();
    }
  });

  // Timer Tool
  const timerDisplay = document.getElementById('timer-display');
  const startTimerBtn = document.getElementById('start-timer');
  const resetTimerBtn = document.getElementById('reset-timer');
  const sessionTypeSelect = document.getElementById('session-type');
  let timer = null;
  let timeLeft = 1500; // default 25 min
  let timerRunning = false;

  function updateTimerDisplay() {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    timerDisplay.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  }

  function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    timer = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(timer);
        timerRunning = false;
        updateTimerDisplay();
        incrementSessionCount();
        alert('Session completed!');
      }
    }, 1000);
    startTimerBtn.textContent = 'Pause Timer';
  }

  function pauseTimer() {
    timerRunning = false;
    clearInterval(timer);
    startTimerBtn.textContent = 'Start Timer';
  }

  function resetTimer() {
    pauseTimer();
    setSessionType();
    updateTimerDisplay();
  }

  function setSessionType() {
    if (sessionTypeSelect.value === 'pomodoro') {
      timeLeft = 1500;
    } else {
      timeLeft = 600;
    }
  }

  startTimerBtn.addEventListener('click', function() {
    if (!timerRunning) {
      startTimer();
    } else {
      pauseTimer();
    }
  });

  resetTimerBtn.addEventListener('click', resetTimer);
  sessionTypeSelect.addEventListener('change', function() {
    resetTimer();
  });

  setSessionType();
  updateTimerDisplay();

  // Fixed Ambient Sound Controls
  const toggleSoundBtn = document.getElementById('toggle-sound');
  const toggleSoundBtn2 = document.getElementById('toggle-sound-2');
  const volumeSlider = document.getElementById('volume-slider');
  const audioStatus = document.getElementById('audio-status');
  
  // Create audio elements programmatically with base64 encoded fallback sounds
  const natureAudio = new Audio();
  const rainAudio = new Audio();
  
  // Set audio properties
  natureAudio.preload = "none";
  rainAudio.preload = "none";
  natureAudio.volume = 0.5;
  rainAudio.volume = 0.5;
  natureAudio.loop = true;
  rainAudio.loop = true;
  
  let isNaturePlaying = false;
  let isRainPlaying = false;

  // Set initial volume from slider
  if (volumeSlider) {
    natureAudio.volume = volumeSlider.value;
    rainAudio.volume = volumeSlider.value;
    
    // Update volume when slider changes
    volumeSlider.addEventListener('input', function() {
      const volumeLevel = parseFloat(this.value);
      natureAudio.volume = volumeLevel;
      rainAudio.volume = volumeLevel;
      audioStatus.textContent = `Volume: ${Math.round(volumeLevel * 100)}%`;
      setTimeout(() => { audioStatus.textContent = ''; }, 2000);
    });
  }

  // Function to stop all sounds
  function stopAllSounds() {
    if (natureAudio) {
      natureAudio.pause();
      natureAudio.currentTime = 0;
    }
    if (rainAudio) {
      rainAudio.pause();
      rainAudio.currentTime = 0;
    }
    isNaturePlaying = false;
    isRainPlaying = false;
    toggleSoundBtn.textContent = "Play Nature Sound";
    toggleSoundBtn2.textContent = "Play Rain Sound";
    toggleSoundBtn.classList.remove('playing');
    toggleSoundBtn2.classList.remove('playing');
    document.getElementById('sound-section').style.boxShadow = "none";
    audioStatus.textContent = '';
  }

  // Function to generate nature sound using Web Audio API
  function playNatureSound() {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.start();
      
      // Create a gentle modulation for a more natural sound
      const lfo = audioContext.createOscillator();
      const lfoGain = audioContext.createGain();
      
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.5, audioContext.currentTime);
      lfoGain.gain.setValueAtTime(10, audioContext.currentTime);
      
      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);
      
      lfo.start();
      
      return {
        stop: function() {
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
          setTimeout(function() {
            oscillator.stop();
            lfo.stop();
          }, 500);
        }
      };
    } catch (error) {
      console.error("Error creating nature sound:", error);
      return null;
    }
  }

  // Function to generate rain sound using Web Audio API
  function playRainSound() {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const bufferSize = 4096;
      const noise = audioContext.createScriptProcessor(bufferSize, 1, 1);
      const filter = audioContext.createBiquadFilter();
      
      filter.type = 'bandpass';
      filter.frequency.value = 1000;
      filter.Q.value = 1.0;
      
      noise.onaudioprocess = function(e) {
        const output = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }
      };
      
      const gainNode = audioContext.createGain();
      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
      
      noise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      return {
        stop: function() {
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.0);
          setTimeout(function() {
            noise.disconnect();
          }, 1000);
        }
      };
    } catch (error) {
      console.error("Error creating rain sound:", error);
      return null;
    }
  }

  let natureSound = null;
  let rainSound = null;

  // Nature sound button handler
  toggleSoundBtn.addEventListener('click', function() {
    if (isNaturePlaying) {
      // If nature sound is playing, stop it
      if (natureSound) {
        natureSound.stop();
      }
      isNaturePlaying = false;
      this.textContent = "Play Nature Sound";
      this.classList.remove('playing');
      audioStatus.textContent = "Nature sound stopped";
      document.getElementById('sound-section').style.boxShadow = "none";
      setTimeout(() => { audioStatus.textContent = ''; }, 2000);
    } else {
      // Stop any currently playing sound
      stopAllSounds();
      if (rainSound) {
        rainSound.stop();
      }
      
      // Play nature sound
      audioStatus.textContent = "Playing nature sound";
      natureSound = playNatureSound();
      
      if (natureSound) {
        isNaturePlaying = true;
        this.textContent = "Stop Nature Sound";
        this.classList.add('playing');
        document.getElementById('sound-section').style.boxShadow = "0 0 15px rgba(2,195,154,0.4)";
      } else {
        audioStatus.textContent = "Error playing nature sound";
      }
    }
  });

  // Rain sound button handler
  toggleSoundBtn2.addEventListener('click', function() {
    if (isRainPlaying) {
      // If rain sound is playing, stop it
      if (rainSound) {
        rainSound.stop();
      }
      isRainPlaying = false;
      this.textContent = "Play Rain Sound";
      this.classList.remove('playing');
      audioStatus.textContent = "Rain sound stopped";
      document.getElementById('sound-section').style.boxShadow = "none";
      setTimeout(() => { audioStatus.textContent = ''; }, 2000);
    } else {
      // Stop any currently playing sound
      stopAllSounds();
      if (natureSound) {
        natureSound.stop();
      }
      
      // Play rain sound
      audioStatus.textContent = "Playing rain sound";
      rainSound = playRainSound();
      
      if (rainSound) {
        isRainPlaying = true;
        this.textContent = "Stop Rain Sound";
        this.classList.add('playing');
        document.getElementById('sound-section').style.boxShadow = "0 0 15px rgba(2,195,154,0.4)";
      } else {
        audioStatus.textContent = "Error playing rain sound";
      }
    }
  });

  // Session Tracking with localStorage
  const sessionCountDiv = document.getElementById('session-count');
  const clearSessionsBtn = document.getElementById('clear-sessions');

  function getSessionCount() {
    return parseInt(localStorage.getItem('mind_sessions') || '0', 10);
  }

  function setSessionCount(count) {
    localStorage.setItem('mind_sessions', count);
    sessionCountDiv.textContent = count;
  }

  function incrementSessionCount() {
    let count = getSessionCount() + 1;
    setSessionCount(count);
  }

  clearSessionsBtn.addEventListener('click', function() {
    setSessionCount(0);
  });

  // Initialize session count
  setSessionCount(getSessionCount());
});