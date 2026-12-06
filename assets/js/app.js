
document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// PENDAFTARAN AKUN SUPABASE
const registerForm = document.querySelector('[data-auth-register]');

if (registerForm) {
  registerForm.addEventListener('submit', async event => {
    event.preventDefault();

    const message = registerForm.querySelector('.form-message');
    const button = registerForm.querySelector('button[type="submit"]');

    const fullName = registerForm.querySelector('[name="full_name"]').value.trim();
    const email = registerForm.querySelector('[name="email"]').value.trim();
    const password = registerForm.querySelector('[name="password"]').value;

    message.textContent = 'Sedang membuat akun...';
    button.disabled = true;

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });

      if (error) throw error;

      if (data.session) {
        message.textContent = 'Akun berhasil dibuat. Mengalihkan...';
        window.location.href = 'dashboard.html';
      } else {
        message.textContent = 'Pendaftaran berhasil. Periksa email untuk konfirmasi akun sebelum login.';
        registerForm.reset();
        button.disabled = false;
      }

    } catch (error) {
      message.textContent = 'Pendaftaran gagal: ' + error.message;
      button.disabled = false;
    }
  });
}

// LOGIN SUPABASE
const loginForm = document.querySelector('[data-auth-login]');

if (loginForm) {
  loginForm.addEventListener('submit', async event => {
    event.preventDefault();

    const message = loginForm.querySelector('.form-message');
    const button = loginForm.querySelector('button[type="submit"]');

    const email = loginForm.querySelector('[name="email"]').value.trim();
    const password = loginForm.querySelector('[name="password"]').value;

    message.textContent = 'Sedang masuk...';
    button.disabled = true;

    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      if (data.session) {
        message.textContent = 'Login berhasil. Mengalihkan ke dashboard...';
        window.location.href = 'dashboard.html';
      } else {
        message.textContent = 'Login belum menghasilkan sesi. Silakan coba lagi.';
        button.disabled = false;
      }

    } catch (error) {
      message.textContent = 'Login gagal: ' + error.message;
      button.disabled = false;
    }
  });
}

// FILTER TEMPLATE
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    const category = button.dataset.filter;

    document.querySelectorAll('.template-card').forEach(card => {
      card.hidden = category !== 'Semua' &&
        card.dataset.category !== category;
    });
  });
});



// MEMUAT TEMPLATE BERDASARKAN PILIHAN PENGGUNA

const templateId = new URLSearchParams(window.location.search)
  .get('template');

const templatePresets = {
  'botanical-romance': {
    title: 'THE WEDDING OF',
    names: 'Amara & Raka',
    date: '18 Juli 2027',
    color: '#9a8064'
  },

  'pastel-party': {
    title: "LET'S CELEBRATE",
    names: 'Birthday Party!',
    date: 'Hari yang istimewa',
    color: '#d98fa5'
  },

  'modern-editorial': {
    title: 'CORDIALLY INVITED',
    names: 'Annual Gathering',
    date: 'Tahun 2027',
    color: '#4b6178'
  },

  'warm-heritage': {
    title: 'WITH GRATITUDE',
    names: 'Syukuran Keluarga',
    date: 'Ahad · 10.00 WIB',
    color: '#9b7653'
  }
};

const selectedTemplate = templatePresets[templateId];

if (selectedTemplate && document.getElementById('eventTitle')) {
  document.getElementById('eventTitle').value = selectedTemplate.title;
  document.getElementById('eventNames').value = selectedTemplate.names;
  document.getElementById('eventDate').value = selectedTemplate.date;
  document.getElementById('accentColor').value = selectedTemplate.color;

  document.getElementById('previewTitle').textContent =
    selectedTemplate.title;

  document.getElementById('previewNames').textContent =
    selectedTemplate.names;

  document.getElementById('previewDate').textContent =
    selectedTemplate.date;

  document.querySelector('.invitation-preview')
    .style.setProperty('--accent', selectedTemplate.color);
}


// EDITOR UNDANGAN
const applyButton = document.getElementById('applyEditor');

if (applyButton) {
  applyButton.addEventListener('click', () => {
    const title = document.getElementById('eventTitle').value.trim() || 'YOU ARE INVITED TO';
    const names = document.getElementById('eventNames').value.trim() || 'Nama Acara';
    const date = document.getElementById('eventDate').value.trim() || 'Tanggal acara';

    document.getElementById('previewTitle').textContent = title.toUpperCase();
    document.getElementById('previewNames').textContent = names;
    document.getElementById('previewDate').textContent = date;

    document.querySelector('.invitation-preview')
      .style.setProperty(
        '--accent',
        document.getElementById('accentColor').value
      );
  });
}







// PERLINDUNGAN DASHBOARD, NAMA PENGGUNA, DAN LOGOUT

const isDashboard = document.querySelector('#userName') !== null;

if (isDashboard) {
  (async () => {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
      window.location.replace('login.html');
      return;
    }

    const user = data.session.user;

    const displayName =
      user.user_metadata?.full_name ||
      user.email?.split('@')[0] ||
      'Pengguna';

    const nameEl = document.getElementById('userName');
    const avatarEl = document.getElementById('userAvatar');

    if (nameEl) {
      nameEl.textContent = displayName;
    }

    if (avatarEl) {
      avatarEl.textContent =
        displayName.trim().charAt(0).toUpperCase() || 'U';
    }
  })();
}

// FUNGSI LOGOUT

const logoutButton = document.querySelector('[data-auth-logout]');

if (logoutButton) {
  logoutButton.addEventListener('click', async () => {
    logoutButton.disabled = true;

    try {
      const { error } = await supabaseClient.auth.signOut();

      if (error) throw error;

      window.location.replace('login.html');
    } catch (error) {
      alert('Gagal keluar: ' + error.message);
      logoutButton.disabled = false;
    }
  });
}
