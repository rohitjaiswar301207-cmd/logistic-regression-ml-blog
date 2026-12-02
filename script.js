const score = document.getElementById('score');
const threshold = document.getElementById('threshold');
const scoreOut = document.getElementById('scoreOut');
const thresholdOut = document.getElementById('thresholdOut');
const probNumber = document.getElementById('probNumber');
const meterFill = document.getElementById('meterFill');
const thresholdMark = document.getElementById('thresholdMark');
const classResult = document.getElementById('classResult');
const resultExplanation = document.getElementById('resultExplanation');

function updateCalculator() {
  const z = Number(score.value);
  const cutoff = Number(threshold.value);
  const probability = 1 / (1 + Math.exp(-z));
  const percent = probability * 100;
  const positive = probability >= cutoff;
  scoreOut.textContent = z.toFixed(1);
  thresholdOut.textContent = cutoff.toFixed(2);
  probNumber.innerHTML = `${percent.toFixed(1)}<span>%</span>`;
  meterFill.style.width = `${percent}%`;
  thresholdMark.style.left = `${cutoff * 100}%`;
  classResult.className = `class-result ${positive ? 'positive' : 'negative'}`;
  classResult.innerHTML = `CLASS ${positive ? '1' : '0'} <span>●</span>`;
  resultExplanation.textContent = positive
    ? 'Probability is at or above the threshold, so the model predicts class 1.'
    : 'Probability is below the threshold, so the model predicts class 0.';
}
score.addEventListener('input', updateCalculator);
threshold.addEventListener('input', updateCalculator);
document.getElementById('resetBtn').addEventListener('click', () => {
  score.value = 1; threshold.value = .5; updateCalculator();
});
document.getElementById('themeBtn').addEventListener('click', () => {
  document.body.classList.toggle('light');
});
updateCalculator();
