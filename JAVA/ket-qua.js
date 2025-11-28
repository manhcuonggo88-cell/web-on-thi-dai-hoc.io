// Ví dụ động: cập nhật điểm và xếp hạng từ dữ liệu
document.addEventListener("DOMContentLoaded", () => {
  // Giả lập dữ liệu
  const totalScore = 85; // %
  const ranking = 20; // top %

  document.getElementById("total-score").textContent = totalScore + "%";
  document.getElementById("ranking").textContent = `Top ${ranking}%`;
});
