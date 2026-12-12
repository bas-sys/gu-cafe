const search = document.getElementById('search');

search.addEventListener('input', () => {
  const term = search.value.toLowerCase();
  const items = document.querySelectorAll('.item');
  items.forEach(item => {
    const name = item.querySelector('h3').textContent.toLowerCase();
    if (name.includes(term)) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
});
const theme = document.getElementById('theme');
theme.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark');
    theme.textContent = dark ? 'Light Mode' : 'Dark Mode';
});
const btn = document.getElementById('badge');;
let count = 0;
const menu = document.getElementById('menu');
menu.addEventListener('click', e => {
    if (e.target.classList.contains('add')) {
        count++;
        btn.textContent = `Order: ${count}`;
    }
});

const form = document.getElementById('order-form');
form.addEventListener('submit', e => {
  e.preventDefault();                
  const name = new FormData(form).get('name').trim();
  msg.textContent = name ? `Thanks, ${name}` : 'Type your name';
});
