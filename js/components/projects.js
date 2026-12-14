const GH = 'https://github.com/anjalirawat8181-spec/';

const project = ({ color, num, meta, title, tags, desc, process, takeaway, link, live, liveLabel, missing }) => `
    <article class="project card ${color} rv">
      <span class="ghost-num" aria-hidden="true">${num}</span>
      <p class="meta">${num} / ${meta}</p>
      <h3>${title}</h3>
      ${pills(tags)}
      <p class="desc">${desc}</p>
      <div class="process">${process.map(([l, v]) => `<div><span class="l">${l}</span><span class="v">${v}</span></div>`).join('')}</div>
      ${takeaway ? `<div class="takeaway"><b>${takeaway[0]}</b>${takeaway[1]}</div><br>` : ''}
      <a class="btn" href="${GH}${link}" target="_blank" rel="noopener">View project ↗</a>
      ${live ? `<a class="btn" href="${live}" target="_blank" rel="noopener">${liveLabel} ↗</a>` : missing ? `<span class="btn missing">${missing}</span>` : ''}
    </article>`;

const mini = ({ color, meta, title, desc, link, live }) => `
      <article class="mini card ${color} rv"><p class="meta">${meta}</p><h4>${title}</h4><p>${desc}</p><a class="btn${color === 'c-yellow' ? ' white' : ''}" href="${GH}${link}" target="_blank" rel="noopener">View ↗</a>${live ? ` <a class="btn white" href="${live}" target="_blank" rel="noopener">Live ↗</a>` : ''}</article>`;

Components.projects = () => `
<section id="projects">
  <div class="wrap">
    <p class="eyebrow rv">02 / Selected Work</p>
    <h2 class="sec-title rv">Projects</h2>
${project({
  color: 'c-blue', num: '01', meta: 'PostgreSQL · SQL · Python · React',
  title: 'Wealth Management Client Analytics',
  tags: ['SDE', 'Analyst', 'Product'],
  desc: 'A star-schema warehouse of 770K+ synthetic records (5,000 clients, 60 advisors) with 23 SQL views using CTEs and window functions for AUM, net new money, cohort retention and churn-risk scoring. Deployed as a 5-page dashboard with a weekly GitHub Actions refresh and Excel export.',
  process: [['Model', 'Star schema, 770K+ records'], ['Query', '23 SQL views'], ['Validate', '18,198 defects caught, 0 false positives'], ['Ship', '5-page dashboard, weekly refresh']],
  takeaway: ['Key takeaway', 'Flagged planted churners at 0.99 recall; wrote the BRD, 18 user stories and a KPI dictionary.'],
  link: 'wm-client-analytics', live: 'https://anjalirawat8181-spec.github.io/wm-client-analytics/', liveLabel: 'Live dashboard',
})}
${project({
  color: 'c-pink', num: '02', meta: 'TypeScript · React · Node.js · PostgreSQL',
  title: 'LeakTrace: Exam-Paper Leak Tracing',
  tags: ['SDE', 'Analyst'],
  desc: 'A forensic system that makes every printed exam copy textually unique using HMAC-derived fingerprints, then traces a pasted excerpt of a leaked paper to the exact copy, centre, room and seat via fuzzy matching. Includes role-based access, a time-windowed download portal and an append-only audit log.',
  process: [['Fingerprint', 'HMAC-derived unique copies'], ['Trace', 'Fuzzy match to centre, room, seat'], ['Secure', 'RBAC, audit log, timed downloads'], ['Deploy', 'AWS ap-south-1 · Vercel · Render · Neon']],
  takeaway: ['Result', 'Correct in 99% of 500 randomized trials.'],
  link: 'leaktrace', live: 'https://leaktrace-five.vercel.app/', liveLabel: 'Live app',
})}
${project({
  color: 'c-yellow', num: '03', meta: 'Python · Pandas · React · Streamlit',
  title: 'Trade Reconciliation Dashboard',
  tags: ['SDE', 'Analyst'],
  desc: 'A rules-based engine that matches broker trades to the ledger and flags six break types by notional severity, deployed live on Streamlit so an operations analyst sees which breaks matter most first.',
  process: [['Problem', 'Broker vs ledger mismatches'], ['Approach', 'Rules-based matching engine'], ['Output', '6 break types, ranked by notional'], ['Stack', 'Python, Pandas, Streamlit']],
  link: 'trade-reconciliation-dashboard', live: 'https://trade-reconcilation-dashboard-anjali8181.streamlit.app/', liveLabel: 'Live app',
})}
${project({
  color: 'c-ink', num: '04', meta: 'Python · FastAPI',
  title: 'Adaptive Token Bucket: GIS Traffic Shaping',
  tags: ['SDE', 'Analyst'],
  desc: 'An implementation of an MDPI research paper on adaptive token-bucket GIS traffic shaping, built as a FastAPI service, benchmarked, and deployed live on Vercel.',
  process: [['Source', 'MDPI research paper'], ['Build', 'FastAPI service'], ['Measure', 'Benchmarked'], ['Ship', 'Live on Vercel']],
  link: 'Adaptive-token-bucket', live: 'https://adaptive-token-bucket.vercel.app', liveLabel: 'Live demo',
})}
${project({
  color: 'c-blue', num: '05', meta: 'TypeScript · GitHub Pages',
  title: 'Setu Mobile App',
  tags: ['Product', 'SDE', 'Marketing &amp; Strategy'],
  desc: 'The winning idea at Katathon 6.0, sponsored by the Michael &amp; Susan Dell Foundation and HSBC: a product concept pitched to a panel, then built in TypeScript and deployed with a GitHub Pages site.',
  process: [['Pitch', 'Katathon 6.0 panel'], ['Win', 'Dell Foundation · HSBC'], ['Build', 'TypeScript'], ['Ship', 'GitHub Pages']],
  link: 'Setu-Mobile-App', live: 'https://anjalirawat8181-spec.github.io/Setu-Mobile-App/', liveLabel: 'Live site',
})}

    <div class="minis">${[
  { color: 'c-yellow', meta: '06 / Team project', title: 'AccessEase', desc: 'A to-do and voice assistant built screen-reader-first — accessibility as the spec, not an afterthought.', link: 'AccessEase', live: 'https://anjalirawat8181-spec.github.io/AccessEase/' },
  { color: 'c-pink', meta: '07 / Vercel', title: 'Digital Mandi UI', desc: 'An agri-trading platform UI designed around how buyers and sellers actually trade.', link: 'digital-mandi-ui', live: 'https://digital-mandi-ui.vercel.app' },
  { color: 'c-ink', meta: '08 / GitHub Pages', title: 'Erde Dashboard', desc: 'An internal dashboard that puts the numbers a team needs in one place.', link: 'erde-dashboard' },
].map(mini).join('')}
    </div>
  </div>
</section>`;
