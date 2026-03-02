const toggle = document.querySelector('.nav-toggle')
const nav = document.querySelector('.site-nav')
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open')
  })
}

const links = document.querySelectorAll('.site-nav a')
links.forEach(a => {
  a.addEventListener('click', () => {
    if (nav.classList.contains('open')) nav.classList.remove('open')
  })
})
