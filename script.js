const sidebar = document.querySelector('.sidebar');
document.querySelector('.menu-toggle')?.addEventListener('click', () => sidebar.classList.toggle('open'));
document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelector('.nav-item.active')?.classList.remove('active');
  item.classList.add('active');
  sidebar.classList.remove('open');
}));
document.querySelectorAll('.filter-button').forEach((button) => button.addEventListener('click', () => button.classList.toggle('selected')));
document.querySelector('.filter-reset')?.addEventListener('click', () => document.querySelectorAll('.filter-button').forEach((button) => button.classList.remove('selected')));
