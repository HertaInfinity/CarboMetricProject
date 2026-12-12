// Timer logic
const timerDisplay = document.getElementById("challenge-timer");
const endDate = new Date();
endDate.setDate(endDate.getDate() + 3);

function updateTimer() {
  const now = new Date();
  const timeLeft = endDate - now;

  if (timeLeft <= 0) {
    timerDisplay.textContent = "Challenge Ended";
    return;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hrs = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((timeLeft / (1000 * 60)) % 60);
  const secs = Math.floor((timeLeft / 1000) % 60);

  timerDisplay.textContent = `${days}d ${hrs}h ${mins}m ${secs}s`;
}
setInterval(updateTimer, 1000);
updateTimer();

// View more rows
document.getElementById("view-more-btn").addEventListener("click", () => {
  const more = document.getElementById("more-users");
  more.style.display = more.style.display === "none" ? "table" : "none";
});

// View profile placeholder
document.querySelectorAll(".view-profile-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("This would open the user's profile (feature coming soon).");
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const joinBtn = document.getElementById('joinChallengeBtn');
  const joinSection = document.getElementById('joinChallengeSection');
  const acceptedSection = document.getElementById('acceptedChallengeSection');

  joinBtn.addEventListener('click', () => {
    const confirmJoin = confirm("Do you want to accept this challenge?");
    if (confirmJoin) {
      joinSection.classList.add('hidden');
      acceptedSection.classList.remove('hidden');
    }
  });
});
