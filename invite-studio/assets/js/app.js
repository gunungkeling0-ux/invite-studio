document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

document.querySelectorAll('[data-demo-form]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const message = form.querySelector('.form-message');
    if (message) message.textContent = 'Tampilan formulir berhasil diuji. Login dan pendaftaran akan dihubungkan ke Supabase pada tahap integrasi.';
  });
});

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.template-card').forEach(card => {
      card.hidden = category !== 'Semua' && card.dataset.category !== category;
    });
  });
});

const applyButton = document.getElementById('applyEditor');
if (applyButton) {
  applyButton.addEventListener('click', () => {
    const title = document.getElementById('eventTitle').value.trim() || 'YOU ARE INVITED TO';
    const names = document.getElementById('eventNames').value.trim() || 'Nama Acara';
    const date = document.getElementById('eventDate').value.trim() || 'Tanggal acara';
    document.getElementById('previewTitle').textContent = title.toUpperCase();
    document.getElementById('previewNames').textContent = names;
    document.getElementById('previewDate').textContent = date;
    document.querySelector('.invitation-preview').style.setProperty('--accent', document.getElementById('accentColor').value);
  });
}
