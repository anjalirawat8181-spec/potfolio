(() => {
  const { topbar, hero, marquee, about, projects, wins, experience, skills, contact } = Components;

  document.getElementById('app').innerHTML = `
${topbar()}
<main>
${hero()}
${marquee()}
${about()}
${projects()}
${wins()}
${experience()}
${skills()}
${contact()}
</main>
<div id="scroll-progress" aria-hidden="true"></div>`;

  Effects.init();
})();
