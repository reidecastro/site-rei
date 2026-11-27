document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
  }

  // Fallback automático de extensão (.jpg <-> .png) e detecção de imagem ausente
  document.querySelectorAll('img[data-alt-ext]').forEach((img) => {
    img.addEventListener('error', function handleImgError() {
      const altSrc = this.getAttribute('data-alt-ext');
      if (altSrc && !this.dataset.triedAlt) {
        this.dataset.triedAlt = '1';
        this.src = altSrc;
        return;
      }

      this.style.display = 'none';
      const parentSlot = this.closest('.media-slot');
      if (parentSlot) {
        parentSlot.classList.add('media-slot-empty');
      }
      const fallbackBox = this.nextElementSibling;
      if (fallbackBox && fallbackBox.classList.contains('avatar-fallback')) {
        fallbackBox.style.display = 'flex';
      }
    });
  });

  // Filtro do portfólio (Todos / Websites / Design Gráfico)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const groupWebsites = document.getElementById('group-websites');
  const groupDesign = document.getElementById('group-design');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      if (filter === 'all') {
        if (groupWebsites) groupWebsites.classList.remove('hidden-group');
        if (groupDesign) groupDesign.classList.remove('hidden-group');
      } else if (filter === 'web') {
        if (groupWebsites) groupWebsites.classList.remove('hidden-group');
        if (groupDesign) groupDesign.classList.add('hidden-group');
      } else if (filter === 'design') {
        if (groupWebsites) groupWebsites.classList.add('hidden-group');
        if (groupDesign) groupDesign.classList.remove('hidden-group');
      }
    });
  });

  // Formulário -> Gmail / Mailto
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const empresa = document.getElementById('empresa').value.trim();
      const interesse = document.getElementById('interesse').value;
      const faixa = document.getElementById('faixa').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      const subject = encodeURIComponent(`Novo contato pelo site - ${interesse} (${nome})`);
      const body = encodeURIComponent(
        `Nome: ${nome}\nEmpresa / WhatsApp: ${empresa}\nInteresse: ${interesse}\nFaixa de investimento: ${faixa}\n\nMensagem:\n${mensagem}`
      );

      window.location.href = `mailto:reidecastro@gmail.com?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.textContent = 'Abrindo seu cliente de e-mail/Gmail com a mensagem pronta...';
      }
    });
  }

  // Visualizador de imagens (Design Gráfico e Casos reais)
  const zoomSlots = () => [...document.querySelectorAll('.media-slot--design, .case-card .media-slot')];
  const groupOf = (slot) => (slot.closest('.case-card') ? 'casos' : 'design');
  const titleOf = (slot) => {
    const card = slot.closest('article');
    const t = card && card.querySelector('h3, h4');
    return t ? t.textContent.trim() : '';
  };

  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Visualizador de imagem');
  lb.innerHTML =
    '<button type="button" class="lb-close" aria-label="Fechar">&times;</button>' +
    '<button type="button" class="lb-nav lb-prev" aria-label="Imagem anterior">&#8249;</button>' +
    '<figure><img alt="" /><figcaption></figcaption></figure>' +
    '<button type="button" class="lb-nav lb-next" aria-label="Próxima imagem">&#8250;</button>' +
    '<a class="lb-open" target="_blank" rel="noopener noreferrer">Abrir em nova aba</a>';
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('figcaption');
  const lbOpen = lb.querySelector('.lb-open');
  const lbClose = lb.querySelector('.lb-close');
  const lbPrev = lb.querySelector('.lb-prev');
  const lbNext = lb.querySelector('.lb-next');
  let current = null;
  let opener = null;

  const visibleGroup = (slot) =>
    zoomSlots().filter((s) => groupOf(s) === groupOf(slot) && s.offsetParent !== null && !s.classList.contains('media-slot-empty'));

  const show = (slot) => {
    const img = slot.querySelector('img');
    if (!img) return;
    current = slot;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    lbCap.textContent = titleOf(slot);
    lbOpen.href = lbImg.src;
    const many = visibleGroup(slot).length > 1;
    lbPrev.hidden = lbNext.hidden = !many;
  };

  const step = (dir) => {
    const items = visibleGroup(current);
    const i = items.indexOf(current);
    if (i < 0 || items.length < 2) return;
    show(items[(i + dir + items.length) % items.length]);
  };

  const openLb = (slot) => {
    opener = slot;
    show(slot);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };

  const closeLb = () => {
    lb.hidden = true;
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
    if (opener) opener.focus();
  };

  zoomSlots().forEach((slot) => {
    slot.classList.add('zoomable');
    slot.tabIndex = 0;
    slot.setAttribute('role', 'button');
    slot.setAttribute('aria-label', 'Ampliar imagem: ' + titleOf(slot));
    slot.addEventListener('click', () => {
      if (!slot.classList.contains('media-slot-empty')) openLb(slot);
    });
    slot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!slot.classList.contains('media-slot-empty')) openLb(slot);
      }
    });
  });

  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLb();
  });
  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', () => step(-1));
  lbNext.addEventListener('click', () => step(1));

  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'Tab') {
      const focusables = [lbClose, lbPrev, lbNext, lbOpen].filter((el) => !el.hidden);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });
});
