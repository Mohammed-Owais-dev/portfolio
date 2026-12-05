// Mobile menu
const toggle = document.querySelector('.nav__toggle'), links = document.querySelector('.nav__links');
toggle.addEventListener('click', () => { const o = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.tagName === 'A') links.classList.remove('open'); });
document.getElementById('year').textContent = new Date().getFullYear();

// Render projects from js/data/projects.js
const list = document.getElementById('project-list');
if (list && window.PROJECTS) {
  const items = list.dataset.featuredOnly ? PROJECTS.filter(p => p.featured) : PROJECTS;
  list.innerHTML = items.map(p => `
    <article class="feature" data-reveal>
      <div class="feature__body">
        <h3>${p.name}</h3><p>${p.description}</p>
        <div class="tags">${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="hero__cta">
          ${p.live ? `<a class="btn btn--gold" href="${p.live}" target="_blank" rel="noopener">Visit live site</a>` : ''}
          ${p.github ? `<a class="btn btn--ghost" href="${p.github}" target="_blank" rel="noopener">View code</a>` : ''}
        </div>
      </div>
      <div class="feature__visual"><div class="win"><div class="win__bar"><i></i><i></i><i></i><span>${(p.live||'').replace('https://','')}</span></div>
        ${p.image ? `<img loading="lazy" decoding="async" src="${p.image}" alt="${p.name} screenshot">` : '<div class="win__body" aria-hidden="true"><div class="win__side"><b></b><b></b><b></b></div><div class="win__main"><strong></strong><b></b><b></b><b></b><em>Start lesson</em></div></div>'}
      </div></div>
    </article>`).join('');
}

// Copy-email icon button
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); }
  catch (e) { const t = document.createElement('textarea'); t.value = b.dataset.copy; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  b.classList.add('done'); b.setAttribute('aria-label', 'Email copied'); b.title = 'Copied!';
  setTimeout(() => { b.classList.remove('done'); b.setAttribute('aria-label', 'Copy email address'); b.title = 'Copy email'; }, 2000);
}));

// 404 "go back" link
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => history.length > 1 ? history.back() : (location.href = '/')));
