window.Components = {};

window.pills = (items) =>
  `<ul class="pills">${items.map(t => `<li class="pill">${t}</li>`).join('')}</ul>`;
