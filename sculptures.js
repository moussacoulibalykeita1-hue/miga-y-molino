// Six overhead product photographs arranged left to right in two rows.
function makeSculpture(product) {
  const shot = document.createElement('div');
  shot.className = 'product-shot';
  shot.style.backgroundPosition = (product % 3) * 50 + '% ' + Math.floor(product / 3) * 100 + '%';
  return shot;
}
