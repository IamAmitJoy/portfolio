const toggle = document.querySelector('.menu-button')
const nav = document.querySelector('#main-nav')
const mobile = matchMedia('(max-width: 900px)')

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
mobile.addEventListener('change', () => setMenu(false))

function closeOutside(event) {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
    setMenu(false)
  }
}

document.addEventListener('pointerdown', closeOutside)
document.addEventListener('focusin', closeOutside)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})

// Preserve links from the original single-page portfolio.
if (document.body.dataset.page === 'home' && location.hash) {
  const legacy = Array.from(nav.querySelectorAll('a')).find(
    (link) => (link.pathname.slice(1) || 'home') === location.hash.slice(1),
  )
  if (legacy) location.replace(legacy.pathname + location.search)
}

for (const img of document.querySelectorAll('img[data-fallback]')) {
  function showFallback() {
    const label = document.createElement('span')
    label.className = img.closest('.travel-flag') ? 'travel-flag-fallback' : 'skill-logo-fallback'
    label.textContent = img.dataset.fallback
    img.replaceWith(label)
  }
  if (img.complete && !img.naturalWidth) showFallback()
  else img.addEventListener('error', showFallback, { once: true })
}

const glow = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
for (const tile of document.querySelectorAll('.skill-tile, .button, .research-card')) {
  let frame
  tile.addEventListener('pointermove', (event) => {
    if (!glow.matches || event.pointerType === 'touch') return
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const rect = tile.getBoundingClientRect()
      tile.style.setProperty('--mx', event.clientX - rect.left + 'px')
      tile.style.setProperty('--my', event.clientY - rect.top + 'px')
    })
  })
}
