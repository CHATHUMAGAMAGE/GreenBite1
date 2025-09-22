/* ================= NAVBAR TOGGLE ================= */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

document.getElementById("workout-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const selectedBodyParts = Array.from(document.querySelectorAll('input[name="body"]:checked')).map(cb => cb.value);
  const selectedEquipments = Array.from(document.querySelectorAll('input[name="equipment"]:checked')).map(cb => cb.value);

  const workoutGrid = document.getElementById("workout-output");
  workoutGrid.innerHTML = ""; // clear previous output



  if (selectedBodyParts.length === 0) {
    workoutGrid.innerHTML = "<p style='color:red;'>Please select at least one body part.</p>";
    return;
  }

  // Simple exercise database (you can expand later)
  const exercises = {
    "arms": ["Bicep Curls", "Tricep Dips", "Hammer Curls", "Tricep Pushdowns", "Concentration Curls", "Overhead Tricep Extension", "Preacher Curls", "Close-Grip Bench Press"],
    "legs": ["Squats", "Lunges", "Glute Bridges", "Deadlifts", "Leg Press", "Calf Raises", "Bulgarian Split Squats", "Leg Curls"],
    "chest": ["Push-ups", "Chest Press", "Incline Push-ups", "Dumbbell Flyes", "Decline Bench Press", "Cable Crossovers", "Pec Deck Machine", "Incline Dumbbell Press"],
    "shoulders": ["Shoulder Press", "Lateral Raises", "Front Raises", "Upright Rows", "Arnold Press", "Reverse Flyes", "Face Pulls", "Shrugs"],
    "fullbody": ["Burpees", "Mountain Climbers", "Jumping Jacks", "Kettlebell Swings", "Thrusters", "Clean and Press", "Box Jumps", "Man Makers"]
  };

  // Generate plan
selectedBodyParts.forEach(part => {
  let exerciseList = [...exercises[part]]; // copy array
  exerciseList.sort(() => 0.5 - Math.random()); // shuffle randomly

  // Pick number of exercises (3 if one body part, 5 if multiple selected)
  const count = selectedBodyParts.length > 1 ? 5 : 3;
  const chosenExercises = exerciseList.slice(0, count);

  chosenExercises.forEach(exercise => {
    const card = document.createElement("div");
    card.classList.add("exercise-card");
    
    card.innerHTML = `
      <h3>${exercise}</h3>
      <button class="start-timer-btn">Start 30s Timer</button>
      <div class="timer-display"></div>
    `;
    workoutGrid.appendChild(card);
  });
});


  // Add event listeners for countdown timer
  document.querySelectorAll(".start-timer-btn").forEach(btn => {
    btn.addEventListener("click", function () {
      let timeLeft = 30;
      const display = this.nextElementSibling;
      display.textContent = `⏳ ${timeLeft}s`;

      const interval = setInterval(() => {
        timeLeft--;
        display.textContent = `⏳ ${timeLeft}s`;

        if (timeLeft <= 0) {
          clearInterval(interval);
          display.textContent = "✅ Done!";
          new Audio("https://www.soundjay.com/button/beep-07.wav").play();
        }
      }, 1000);
    });
  });
});

