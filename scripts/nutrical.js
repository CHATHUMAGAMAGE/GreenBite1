/* scripts/nutrical.js */

/* ================= NAVBAR TOGGLE ================= */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('nutrical-form');
  const resultsSection = document.getElementById('nutrical-results');

  const bmrEl = document.getElementById('bmr-value');
  const tdeeEl = document.getElementById('tdee-value');

  const carbG = document.getElementById('carb-g');
  const proteinG = document.getElementById('protein-g');
  const fatG = document.getElementById('fat-g');

  const carbBar = document.getElementById('carb-bar');
  const proteinBar = document.getElementById('protein-bar');
  const fatBar = document.getElementById('fat-bar');

  const resetBtn = document.getElementById('reset-btn');

  // Animated counter helper (integers)
  function animateValue(el, start, end, duration = 800) {
    const range = end - start;
    if (range === 0) {
      el.textContent = end;
      return;
    }
    let startTime = null;
    function step(time) {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const value = Math.round(start + (range * progress));
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function safeNum(v) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : NaN;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const age = safeNum(document.getElementById('age').value);
    const height = safeNum(document.getElementById('height').value);
    const weight = safeNum(document.getElementById('weight').value);
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const activityFactor = safeNum(document.getElementById('activity').value);

    // Basic validation
    if (!age || !height || !weight || !activityFactor) {
      alert('Please enter valid age, height, weight and activity level.');
      return;
    }
    if (age < 10 || age > 120) { alert('Enter a realistic age.'); return; }

    // BMR formulas (Mifflin-St Jeor)
    let bmr;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    bmr = Math.round(bmr);

    // TDEE
    const tdee = Math.round(bmr * activityFactor);

    // Macros using 50/20/30 ratio
    const carbCalories = tdee * 0.50;
    const proteinCalories = tdee * 0.20;
    const fatCalories = tdee * 0.30;

    const carbs_g = Math.round(carbCalories / 4); // 4 kcal per g
    const protein_g = Math.round(proteinCalories / 4);
    const fat_g = Math.round(fatCalories / 9);

    // Show results section
    resultsSection.hidden = false;

    // Animate numbers
    animateValue(bmrEl, 0, bmr);
    animateValue(tdeeEl, 0, tdee);
    animateValue(carbG, 0, carbs_g);
    animateValue(proteinG, 0, protein_g);
    animateValue(fatG, 0, fat_g);

    // Animate progress bars (simple percentage based on macro ratio)
    // Carbs 50% -> 50% width, Protein 20% -> 20%, Fat 30% -> 30%
    setTimeout(() => {
      carbBar.style.width = '50%';
      proteinBar.style.width = '20%';
      fatBar.style.width = '30%';
    }, 60);

    // (Optional) store last result in localStorage for quick recall
    const last = { age, gender, height, weight, activityFactor, bmr, tdee, carbs_g, protein_g, fat_g, timestamp: new Date().toISOString() };
    localStorage.setItem('nutrical_last', JSON.stringify(last));
  });

  resetBtn && resetBtn.addEventListener('click', () => {
    form.reset();
    resultsSection.hidden = true;
    // reset bars & numbers
    bmrEl.textContent = '0'; tdeeEl.textContent = '0';
    carbG.textContent = '0'; proteinG.textContent = '0'; fatG.textContent = '0';
    carbBar.style.width = '0%'; proteinBar.style.width = '0%'; fatBar.style.width = '0%';
  });
});
