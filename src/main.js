// ── Scroll-reveal animations via Intersection Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
)
document.querySelectorAll('.fade-in').forEach((el) => revealObserver.observe(el))

// ── Parallax on banner photos: the image drifts slower than the page (skipped for reduced motion)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const frames = Array.from(document.querySelectorAll('.parallax'))
  const SPEED = 0.08 // fraction of the frame's offset from viewport centre
  let ticking = false

  function updateParallax () {
    const vh = window.innerHeight
    frames.forEach((frame) => {
      const rect = frame.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > vh) return
      const offset = rect.top + rect.height / 2 - vh / 2
      frame.firstElementChild.style.transform = `translate3d(0, ${(-offset * SPEED).toFixed(1)}px, 0)`
    })
    ticking = false
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateParallax) }
  }, { passive: true })
  window.addEventListener('resize', updateParallax)
  updateParallax()
}

// ── Mobile navigation
const navToggle = document.getElementById('nav-toggle')
const nav = document.getElementById('nav')
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open')
  nav.classList.toggle('hidden', !open)
  navToggle.setAttribute('aria-expanded', String(open))
})
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A' && navToggle.offsetParent !== null) {
    nav.classList.remove('open'); nav.classList.add('hidden'); navToggle.setAttribute('aria-expanded', 'false')
  }
})

// ── Offer form: static site, so the request is sent through the visitor's mail client
const form = document.getElementById('offer-form')
const status = document.getElementById('offer-status')
form.addEventListener('submit', (e) => {
  e.preventDefault()
  let valid = true
  form.querySelectorAll('[required]').forEach((f) => {
    const ok = f.value.trim() !== '' && f.checkValidity()
    f.setAttribute('aria-invalid', String(!ok))
    if (!ok) valid = false
  })
  if (!valid) { status.textContent = 'Merci de compléter les champs obligatoires (*).'; return }
  const d = Object.fromEntries(new FormData(form))
  const body = [
    `Entreprise : ${d.entreprise || '-'}`,
    `Nom : ${d.nom}`,
    `Prénom : ${d.prenom}`,
    `Adresse : ${d.rue || '-'}, ${d.npa || ''}`,
    `Téléphone : ${d.telephone}`,
    `E-mail : ${d.email}`,
    '',
    d.message
  ].join('\n')
  window.location.href = `mailto:info@lafourmibalata.ch?subject=${encodeURIComponent('Demande d’offre — ' + d.prenom + ' ' + d.nom)}&body=${encodeURIComponent(body)}`
  status.textContent = 'Votre messagerie va s’ouvrir pour envoyer la demande.'
})

// ── Service cards: each top gradient flows slowly, with its own random phase, speed and direction
document.querySelectorAll('.service-card').forEach((card) => {
  const dur = 12 + Math.random() * 10 // 12–22 s per loop
  card.style.setProperty('--flow-dur', `${dur.toFixed(1)}s`)
  card.style.setProperty('--flow-delay', `-${(Math.random() * dur).toFixed(1)}s`)
  card.style.setProperty('--flow-dir', Math.random() < 0.5 ? 'normal' : 'reverse')
})
