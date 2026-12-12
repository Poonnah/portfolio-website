const roleElement = document.getElementById('typedRole');
const roles = ['software development.', 'cloud computing.', 'data visualisation.', 'problem solving.'];
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const word = roles[roleIndex];
  roleElement.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeRole, 75); }
  else if (!deleting) { deleting = true; setTimeout(typeRole, 1250); }
  else if (charIndex > 0) { charIndex--; setTimeout(typeRole, 36); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 250); }
}
typeRole();

// Project category filter: custom interaction independent of Bootstrap.
document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.project-item').forEach(card => {
    card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
  });
}));

// Skills selector renders the chosen group from this data map.
const skills = {
  development: { title: 'Software design & development', items: ['Python', 'Java', 'JavaScript', 'HTML5', 'CSS', 'Django', 'UML'] },
  data: { title: 'Data analysis & databases', items: ['SQL', 'Oracle 11g', 'MongoDB', 'MySQL', 'Excel', 'Tableau', 'Python visualisation'] },
  cloud: { title: 'Cloud, networking & systems', items: ['AWS (coursework)', 'Linux', 'Windows', 'PowerShell', 'Cisco IOS', 'Routing & switching', 'Shell scripting'] },
  people: { title: 'Ways of working', items: ['Problem solving', 'Teamwork', 'Communication', 'Time management', 'Technical adaptability'] }
};
const skillDisplay = document.getElementById('skillDisplay');
function showSkills(key) {
  const group = skills[key];
  skillDisplay.innerHTML = `<p class="eyebrow">SKILL AREA</p><h3>${group.title}</h3><div class="skill-pills">${group.items.map(item => `<span class="skill-pill">${item}</span>`).join('')}</div>`;
}
document.querySelectorAll('.skill-tab').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.skill-tab').forEach(item => item.classList.remove('active'));
  button.classList.add('active'); showSkills(button.dataset.skill);
}));
showSkills('development');

// Local contact validation. Valid submissions open a prefilled email; no backend is used.
const form = document.getElementById('contactForm');
form.addEventListener('submit', event => {
  event.preventDefault(); event.stopPropagation(); form.classList.add('was-validated');
  if (!form.checkValidity()) return;
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  document.getElementById('formFeedback').textContent = 'Your email app is opening with the message ready to send.';
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:poonnahshresthadewan@gmail.com?subject=${subject}&body=${body}`;
});
document.getElementById('currentYear').textContent = new Date().getFullYear();
