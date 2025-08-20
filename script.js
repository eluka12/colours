const body = document.querySelector('body');
const timeInput = document.getElementById('time');
const hueInput = document.getElementById('hue');
const saturationInput = document.getElementById('saturation');

let hue = 0;
let intervalId;

function startAnimation() {
  if (intervalId) {
    clearInterval(intervalId);
  }

  const time = parseInt(timeInput.value, 10);
  const hueIncrement = parseInt(hueInput.value, 10);
  const saturation = parseInt(saturationInput.value, 10);

  intervalId = setInterval(() => {
    hue = (hue + hueIncrement) % 361;
    const hslColor = `hsl(${hue}, ${saturation}%, 50%)`;
    body.style.backgroundColor = hslColor;
  }, time);
}

timeInput.addEventListener('change', startAnimation);
hueInput.addEventListener('change', startAnimation);
saturationInput.addEventListener('change', startAnimation);

startAnimation();