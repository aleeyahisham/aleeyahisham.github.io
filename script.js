// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Hero: play the test run once on load (skipped if the visitor prefers reduced motion)
(function runSuite() {
  const suite = document.querySelector('.suite');
  if (!suite) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const lines = [...suite.querySelectorAll('.tests li'), suite.querySelector('.result')];
  suite.classList.add('is-running');
  lines.forEach((el, i) => {
    setTimeout(() => el.classList.add('shown'), 450 + i * 280);
  });
})();
