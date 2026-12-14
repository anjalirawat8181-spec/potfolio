const skillGroups = [
  ['c-blue', 'Data &amp; SQL', ['SQL', 'CTEs', 'Window functions', 'Query optimization', 'PostgreSQL', 'SQL Server', 'Star schema', 'ETL', 'Data quality', 'Pandas']],
  ['c-yellow', 'Programming', ['Python', 'TypeScript', 'JavaScript', 'C/C++', 'React', 'Node.js', 'Git']],
  ['c-pink', 'Analytics &amp; Reporting', ['KPI design', 'Cohort retention', 'Churn analysis', 'Streamlit', 'Power BI', 'Excel', 'Stakeholder reporting']],
  ['c-blue', 'Business Analysis', ['BRD', 'User stories', 'KPI dictionary', 'Requirements gathering', 'JIRA', 'SDLC']],
  ['c-yellow', 'Tools &amp; Cloud', ['GitHub Actions (CI/CD)', 'AWS', 'Postman', 'Figma']],
  ['c-pink', 'Leadership &amp; Strategy', ['Team leadership', 'Partnership building', 'Interfaith dialogue', 'Active listening', 'Competitor benchmarking', 'Brand narrative']],
];

Components.skills = () => `
<section id="skills">
  <div class="wrap">
    <p class="eyebrow rv">05 / The Toolkit</p>
    <h2 class="sec-title rv">Skills</h2>
    <div class="skills-grid">
${skillGroups.map(([color, title, items]) =>
  `      <div class="skill card ${color} rv"><h3>${title}</h3>${pills(items)}</div>`).join('\n')}
    </div>
  </div>
</section>`;
