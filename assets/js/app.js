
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

// EDITOR UNDANGAN - LIVE PREVIEW

const applyButton = document.getElementById('applyEditor');

if (applyButton) {
  const titleInput = document.getElementById('eventTitle');
  const namesInput = document.getElementById('eventNames');
  const dateInput = document.getElementById('eventDate');
  const colorInput = document.getElementById('accentColor');

  const previewTitle = document.getElementById('previewTitle');
  const previewNames = document.getElementById('previewNames');
  const previewDate = document.getElementById('previewDate');
  const previewBox = document.querySelector('.invitation-preview');

  function updatePreview() {
    const title = titleInput.value.trim() || 'YOU ARE INVITED TO';
    const names = namesInput.value.trim() || 'Nama Acara';
    const date = dateInput.value.trim() || 'Tanggal acara';
    const color = colorInput.value;

    previewTitle.textContent = title.toUpperCase();
    previewNames.textContent = names;
    previewDate.textContent = date;

    previewBox.style.setProperty('--accent', color);
  }

  // Perbarui preview saat pengguna mengetik atau mengubah warna
  [titleInput, namesInput, dateInput, colorInput].forEach(input => {
    input.addEventListener('input', updatePreview);
  });

  // Tombol Terapkan perubahan tetap tersedia
  applyButton.addEventListener('click', updatePreview);

  // Tampilkan isi awal saat editor dibuka
  updatePreview();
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



// SIMPAN DRAFT UNDANGAN KE SUPABASE

const saveDraftButton = document.getElementById('saveDraft');

if (saveDraftButton) {
  saveDraftButton.addEventListener('click', async () => {
    const originalText = saveDraftButton.textContent;

    saveDraftButton.disabled = true;
    saveDraftButton.textContent = 'Menyimpan...';

    try {
      // Periksa sesi pengguna
      const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

      if (sessionError) throw sessionError;

      const user = sessionData.session?.user;

      if (!user) {
        window.location.href = 'login.html';
        return;
      }

      // Ambil data editor
      const eventTitle =
        document.getElementById('eventTitle').value.trim() ||
        'Undangan Baru';

      const eventNames =
        document.getElementById('eventNames').value.trim();

      const eventDate =
        document.getElementById('eventDate').value.trim();

      const accentColor =
        document.getElementById('accentColor').value;

      const templateId = new URLSearchParams(
        window.location.search
      ).get('template') || 'custom';

      // Buat alamat unik untuk setiap draft
      const slugBase = (eventNames || eventTitle)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'undangan';

      const slug =
        slugBase + '-' + Date.now().toString(36);

      // Simpan data undangan
      const { data, error } = await supabaseClient
        .from('invitations')
        .insert({
          user_id: user.id,
          title: eventNames || eventTitle,
          slug: slug,
          status: 'draft',
          content: {
            template: templateId,
            event_title: eventTitle,
            event_names: eventNames,
            event_date: eventDate,
            accent_color: accentColor
          }
        })
        .select()
        .single();

      if (error) throw error;

      saveDraftButton.textContent = 'Draft Tersimpan ✓';

      alert('Draft berhasil disimpan!');

      console.log('Draft tersimpan:', data);

    } catch (error) {
      console.error('Gagal menyimpan draft:', error);
      alert('Gagal menyimpan draft: ' + error.message);
      saveDraftButton.textContent = originalText;

    } finally {
      saveDraftButton.disabled = false;
    }
  });
}
