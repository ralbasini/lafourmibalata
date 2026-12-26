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

// ── Service cards: "+" button reveals the rest of the description
document.querySelectorAll('.more-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true'
    btn.setAttribute('aria-expanded', String(open))
    btn.setAttribute('aria-label', btn.getAttribute('aria-label').replace(open ? 'Afficher' : 'Masquer', open ? 'Masquer' : 'Afficher'))
  })
})

// ── Water droplets: pearly beads, well spread (fixed pseudo-random layouts so they never jump)
function fillDrops (layer, { seed: s0, count, sizeScale = 1, inside = () => true }) {
  const box = layer.getBoundingClientRect()
  const ratio = box.width ? box.height / box.width : 0.55 // height in "width units"
  let seed = s0
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  const placed = []
  const target = count(ratio)
  for (let attempt = 0; attempt < 30000 && placed.length < target; attempt++) {
    const x = rand() * 100
    const y = rand() * ratio * 100
    const size = (0.35 + Math.pow(rand(), 3) * 1.25) * sizeScale // % of the width: mostly tiny, a few bigger
    if (!inside(x, y, ratio)) continue
    if (!placed.every((p) => Math.hypot(p.x - x, p.y - y) > (p.size + size) / 2 + 0.7 * sizeScale)) continue
    placed.push({ x, y, size })
    const d = document.createElement('span')
    d.className = 'drop'
    d.style.left = `${x.toFixed(2)}%`
    d.style.top = `${(y / ratio).toFixed(2)}%`
    d.style.width = `${size.toFixed(2)}%`
    layer.appendChild(d)
  }
}
const heroDrops = document.querySelector('.hero-bg > .drops')
if (heroDrops) fillDrops(heroDrops, { seed: 11, count: (r) => Math.min(700, Math.round(360 * r / 0.55)) })
// on the logo: same bead size in pixels (the logo box is about 3.6x narrower than the hero), only inside the round badge
const logoDrops = document.querySelector('.drops--logo')
if (logoDrops) {
  fillDrops(logoDrops, {
    seed: 23, sizeScale: 3.2, count: () => 140,
    inside: (x, y, ratio) => Math.hypot(x - 55, (y - 58 * ratio) / 1) < 45
  })
}

// ── Before/after kitchen: scratch the dirty photo to reveal the clean one
const scratch = document.getElementById('scratch')
if (scratch) {
  const canvas = scratch.querySelector('.scratch-canvas')
  const ctx = canvas.getContext('2d')
  const dirty = scratch.querySelector('.scratch-dirty')
  const btn = scratch.querySelector('.scratch-btn')
  const probe = document.createElement('canvas')
  probe.width = 48; probe.height = 32
  const pctx = probe.getContext('2d', { willReadFrequently: true })
  let drawing = false, last = null, dpr = 1, lastWidth = 0

  const paintDirty = () => {
    const r = scratch.getBoundingClientRect()
    dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr)
    ctx.globalCompositeOperation = 'source-over'
    // cover-fit the photo like object-fit: cover
    const s = Math.max(canvas.width / dirty.naturalWidth, canvas.height / dirty.naturalHeight)
    const w = dirty.naturalWidth * s, h = dirty.naturalHeight * s
    ctx.drawImage(dirty, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    lastWidth = r.width
  }
  const reset = () => {
    scratch.classList.remove('done', 'touched'); btn.textContent = 'Voir le résultat'; paintDirty()
  }
  const finish = () => { scratch.classList.add('done'); btn.textContent = 'Recommencer' }
  const clearedRatio = () => {
    pctx.clearRect(0, 0, 48, 32); pctx.drawImage(canvas, 0, 0, 48, 32)
    const px = pctx.getImageData(0, 0, 48, 32).data
    let clear = 0
    for (let i = 3; i < px.length; i += 4) if (px[i] < 40) clear++
    return clear / (48 * 32)
  }
  const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr } }
  const stroke = (a, b) => {
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(36, canvas.width * 0.055)
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true; last = pos(e); canvas.setPointerCapture(e.pointerId)
    scratch.classList.add('touched'); stroke(last, last)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return
    const p = pos(e); stroke(last, p); last = p
  })
  const stop = () => {
    if (!drawing) return
    drawing = false
    if (clearedRatio() > 0.55) finish()
  }
  canvas.addEventListener('pointerup', stop)
  canvas.addEventListener('pointercancel', stop)
  btn.addEventListener('click', () => (scratch.classList.contains('done') ? reset() : finish()))

  const start = () => {
    paintDirty()
    new ResizeObserver(() => {
      const w = scratch.getBoundingClientRect().width
      if (Math.abs(w - lastWidth) > 1 && !scratch.classList.contains('done')) paintDirty()
    }).observe(scratch)
  }
  if (dirty.complete && dirty.naturalWidth) start(); else dirty.addEventListener('load', start, { once: true })
}
