const slider = document.querySelector('#asking');
const ask = document.querySelector('#ask');
const difference = document.querySelector('#difference');
const localValue = Math.round(350 * (1 - 0.135));

function updateExample() {
  const price = slider.valueAsNumber;
  const margin = localValue - price;
  ask.textContent = '$' + price;
  difference.textContent = (margin < 0 ? '−' : margin > 0 ? '+' : '') + '$' + Math.abs(margin);
  slider.setAttribute('aria-valuetext', '$' + price + ' asking price, ' + Math.abs(margin) + ' dollars ' + (margin < 0 ? 'above' : 'below') + ' estimated local value');
}

slider.disabled = false;
slider.addEventListener('input', updateExample);
updateExample();
