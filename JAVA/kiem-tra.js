// Timer 60 phút
let time = 60 * 60;
const timerDisplay = document.getElementById("time");

function updateTimer() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
  if (time <= 0) {
    clearInterval(timerInterval);
    alert("Hết thời gian!");
  }
  time--;
}

const timerInterval = setInterval(updateTimer, 1000);

// Chọn đáp án
const optionButtons = document.querySelectorAll(".options button");
optionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const explanation = btn
      .closest(".question-card")
      .querySelector(".explanation");
    explanation.style.display = "block";

    if (btn.dataset.answer === "correct") {
      btn.style.backgroundColor = "#28a745";
      btn.style.color = "#fff";
    } else {
      btn.style.backgroundColor = "#dc3545";
      btn.style.color = "#fff";
    }
  });
});

// Nộp bài & tính điểm
const submitBtn = document.querySelector(".submit-btn");
submitBtn.addEventListener("click", () => {
  let total = optionButtons.length / 4; // 4 nút mỗi câu
  let correct = document.querySelectorAll(
    '.options button[data-answer="correct"][style*="28a745"]'
  ).length;
  alert(`Bạn đã trả lời đúng ${correct} / ${total} câu.`);
});
