const bar = document.getElementById('bar');
const label = document.getElementById('label');
const btn = document.getElementById('btn');

let rafId = null;

btn.addEventListener('click', () => {
    cancelAnimationFrame(rafId);          // 连点也不会叠加动画
    const start = performance.now();
    const DURATION = 5000;                // 5 秒

    function step(now) {
        const p = Math.min((now - start) / DURATION, 1);  // 0 → 1
        bar.value = p * 100;
        label.textContent = Math.round(p * 100) + '%';
        if (p < 1) rafId = requestAnimationFrame(step);
    }
    rafId = requestAnimationFrame(step);
});