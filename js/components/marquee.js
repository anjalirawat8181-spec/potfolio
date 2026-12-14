Components.marquee = () => {
  const words = ['SDE', 'Analyst', 'Product', 'Strategy', 'Full-stack', 'SQL', 'AWS', 'Mumbai'];
  const unit = words.map(w => `<span>${w}</span>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee-track" id="marquee-track">${unit.repeat(4)}</div></div>`;
};
