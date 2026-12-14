const win = ({ color, target, suffix, decimals, text, title, desc, why }) => {
  const attrs = `data-target="${target}"${decimals ? ` data-decimals="${decimals}"` : ''}${suffix ? ` data-suffix="${suffix}"` : ''}`;
  return `
      <div class="win card ${color} rv"><span class="n"><span class="count-up" ${attrs}>${text}</span></span><h3>${title}</h3><p>${desc}</p><p class="why">${why}</p></div>`;
};

const certs = [
  ['Google Cloud Engineering', 'Google Cloud Skills Boost'],
  ['AWS Academy Cloud Computing', 'AWS Academy'],
  ['Katalyst India Scholar', '2024–2028'],
  ['Catalyst Program mentee (DSA + LLM/RAG)', 'Goldman Sachs'],
];

Components.wins = () => `
<section id="wins">
  <div class="wrap">
    <p class="eyebrow rv">03 / The Receipts</p>
    <h2 class="sec-title rv">Wins</h2>
    <div class="wins-grid">${[
  { color: 'c-yellow', target: 8.16, decimals: 2, text: '8.16', title: 'CGPA', desc: 'B.E. Computer Engineering, out of 10.', why: 'Held alongside two internships, a club leadership role and three competition wins.' },
  { color: 'c-blue', target: 1200, suffix: '+', text: '1,200+', title: 'Beneficiaries reached', desc: 'Through community-service projects led at Rotaract.', why: 'Projects taken from idea to on-ground execution, not just planned.' },
  { color: 'c-pink', target: 8, suffix: '+', text: '8+', title: 'Partnerships secured', desc: 'With external organisations as Community Service Director.', why: 'Each one meant pitching an outside organisation and getting a yes.' },
  { color: 'c-ink', target: 3, text: '3', title: 'Competition wins', desc: 'Katathon 6.0, JPMorgan TechGeneration Design Contest (2025), TechQuiz at Katalyst TechFest.', why: 'Across product, design and tech. The Katathon idea became the shipped Setu Mobile App.' },
].map(win).join('')}
    </div>
    <div class="certs rv">
      <h3>Certifications &amp; programs</h3>
${certs.map(([name, org]) => `      <div class="cert"><b>${name}</b><span>${org}</span></div>`).join('\n')}
    </div>
  </div>
</section>`;
