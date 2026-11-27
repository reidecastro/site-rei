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
});