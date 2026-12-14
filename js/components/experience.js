const role = ({ color, dates, place, title, org, bullets, tags }) => `
    <article class="role card ${color} rv">
      <div class="top"><span>${dates}</span><span>${place}</span></div>
      <h3>${title}</h3>
      <p class="org">${org}</p>
      <ul class="list">
${bullets.map(b => `        <li>${b}</li>`).join('\n')}
      </ul>
      ${pills(tags)}
    </article>`;

Components.experience = () => `
<section id="experience">
  <div class="wrap">
    <p class="eyebrow rv">04 / The Track Record</p>
    <h2 class="sec-title rv">Experience</h2>
${role({
  color: 'c-yellow', dates: 'Sept 2026 – Present', place: 'Mumbai, India',
  title: 'Software Development Engineer Intern', org: 'Erde Agro Ecosystems Pvt. Ltd.',
  bullets: [
    'Built the <strong>HADCL careers management portal</strong> end-to-end: a public careers page with job listings and resume-upload applications, an HR admin portal to review candidates, and a live application-tracking status flow; PostgreSQL backend migrated to Supabase, deployed on AWS Amplify.',
    'Building <strong>Digital Mandi</strong>, an agri-trading platform (49% Assam Government / 51% Erde Agro stake): building the UI for the farmer, spoke, hub and buyer flows on a React + TypeScript + Vite stack.',
    'Led the company website’s migration from a static HTML prototype to production <strong>Next.js</strong>; built a Supabase-backed admin panel for content management and deployed it to <strong>AWS Amplify</strong> on the company’s own AWS account.',
    'Built the <strong>HADCL Challan System</strong>, an operations admin platform (staff, gates, shifts/roster, trips): Django REST Framework + JWT backend on PostgreSQL, a React/Vite + Tailwind + Leaflet web dashboard, and a companion Expo mobile app.',
    'Owned the complete UI of the production farm-app web portal (React/TypeScript), from design through deployment.',
  ],
  tags: ['React', 'TypeScript', 'Next.js', 'Django REST', 'Supabase', 'AWS Amplify'],
})}
${role({
  color: 'c-pink', dates: 'June 2026 – Sept 2026', place: 'Mumbai, India',
  title: "Strategy and Growth Intern, Founder's Office", org: 'Saventh',
  bullets: [
    'Researched embedded-finance use cases for a B2B2C financial wellness platform with 40+ corporate clients, scoping products and the value each would create.',
    'Benchmarked competitor policies and offerings to identify positioning gaps, and shortlisted Asset Management Companies (AMCs) as potential partners.',
    'Co-developed the brand narrative and positioning that gave the company a distinct identity in market communication.',
  ],
  tags: ['Competitor benchmarking', 'Brand narrative', 'Embedded finance'],
})}
${role({
  color: 'c-ink', dates: 'May 2025 – May 2026', place: 'Fr. CRCE, Mumbai',
  title: 'Community Service Director', org: 'Rotaract Club of Fr. CRCE',
  bullets: [
    "Led cross-functional teams to plan and run the club's community-service projects, from idea to on-ground execution.",
    'Secured 8+ partnerships with external organisations.',
    'Reached 1,200+ beneficiaries across the year.',
  ],
  tags: ['Team leadership', 'Partnerships', 'Execution'],
})}
  </div>
</section>`;
