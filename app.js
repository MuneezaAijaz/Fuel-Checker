function checkFuel() {
  let val = parseFloat(document.getElementById('fuel').value);
  let msg = document.getElementById('message');

  if (isNaN(val) || val < 0) {
    msg.className = 'warn';
    msg.textContent = '⚠ Please enter a valid fuel amount.';
    return;
  }

  if (val < 0.25) {
    msg.className = 'warn';
    msg.textContent = '⚠ Please refill the fuel in your car.';
  } else {
    msg.className = 'ok';
    msg.textContent = '✓ Fuel level is sufficient.';
  }
}