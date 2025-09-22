// ================= HERO SLOGAN ROTATION =================
const slogans = [
  "Eat Clean, Live Green ", "Fuel Your Body, Feed Your Soul ", "Health Starts Here ", "Strong Mind, Strong Body ", "Breathe Deep, Live Well ",
  "Move Daily, Thrive Fully ", "Hydrate Your Hustle ", "Sleep Deep, Recharge Completely ", "Progress, Not Perfection ", "Listen to Your Body's Whisper ",
  "Whole Foods, Whole Health ", "Gratitude Turns What We Have Into Enough ", "Step Outside, Breathe In Peace ", "Your Body Hears What Your Mind Says ", "Find Your Calm, Keep Your Peace ",
];

// const sloganElement = document.getElementById("hero-slogan");
// let sloganIndex = 0;

let index = 0;
const sloganEl = document.getElementById("hero-slogan");

setInterval(() => {
  index = (index + 1) % slogans.length;
  sloganEl.textContent = slogans[index];
}, 4000);

function rotateSlogans() {
  sloganElement.classList.remove("fade");
  void sloganElement.offsetWidth; // forces reflow (so animation restarts)
  sloganElement.textContent = slogans[sloganIndex];
  sloganElement.classList.add("fade");

  sloganIndex = (sloganIndex + 1) % slogans.length;
}

// setInterval(rotateSlogans, 6000); // change every 6 seconds
// rotateSlogans(); // run once immediately

// ================= DAILY HEALTH TIP =================
const tips = [
  "Get 7-8 hours of quality sleep tonight.",
  "Stay hydrated — drink at least 8 glasses of water today!",
  "Take a 10-minute walk after meals to improve digestion.",
  "Practice deep breathing for 2 minutes to reduce stress.",
  "Swap soda for fresh fruit juice today!",
  "Incoperate one extra serving of vegetables into your next meal",
  "Stretch your body for 5 minutes before the bed time"
];

const tipElement = document.getElementById("daily-tip");
const today = new Date().getDate(); // 1-31
const tipIndex = today % tips.length;
tipElement.textContent = tips[tipIndex];

// ================= NEWSLETTER STORAGE =================
const subscribeBtn = document.getElementById("subscribe-btn");
const emailInput = document.getElementById("email");

if (subscribeBtn) {
  subscribeBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    if (email) {
      // store email
      let emails = JSON.parse(localStorage.getItem("newsletterEmails")) || [];
      emails.push(email);
      localStorage.setItem("newsletterEmails", JSON.stringify(emails));

      alert("Thank you for subscribing!");
      emailInput.value = "";
    } else {
      alert("Please enter a valid email.");
    }
  });
}

// ================= HAMBURGER MENU =================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

