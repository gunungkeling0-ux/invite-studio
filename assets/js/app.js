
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
// SIMPAN ATAU PERBARUI DRAFT UNDANGAN
const saveDraftButton = document.getElementById('saveDraft');

if (saveDraftButton) {
  saveDraftButton.addEventListener('click', async () => {
    const originalText = saveDraftButton.textContent;
    saveDraftButton.disabled = true;
    saveDraftButton.textContent = 'Menyimpan...';

    try {
      const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

      if (sessionError) throw sessionError;

      const user = sessionData.session?.user;

      if (!user) {
        window.location.href = 'login.html';
        return;
      }

      const eventTitle =
        document.getElementById('eventTitle').value.trim() ||
        'Undangan Baru';

      const eventNames =
        document.getElementById('eventNames').value.trim();

      const eventDate =
        document.getElementById('eventDate').value.trim();

      const accentColor =
        document.getElementById('accentColor').value;

      const templateId =
        new URLSearchParams(window.location.search)
          .get('template') || 'custom';

      const invitationId =
        new URLSearchParams(window.location.search).get('id');

      const content = {
        template: templateId,
        event_title: eventTitle,
        event_names: eventNames,
        event_date: eventDate,
        accent_color: accentColor
      };

      let result;

      if (invitationId) {
        result = await supabaseClient
          .from('invitations')
          .update({
            title: eventNames || eventTitle,
            content: content
          })
          .eq('id', invitationId)
          .eq('user_id', user.id)
          .select()
          .single();

      } else {
        const slugBase = (eventNames || eventTitle)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
          .slice(0, 40) || 'undangan';

        const slug = slugBase + '-' + Date.now().toString(36);

        result = await supabaseClient
          .from('invitations')
          .insert({
            user_id: user.id,
            title: eventNames || eventTitle,
            slug: slug,
            status: 'draft',
            content: content
          })
          .select()
          .single();
      }

      if (result.error) throw result.error;

      saveDraftButton.textContent = 'Draft Tersimpan ✓';

      // Simpan ID di URL agar penyimpanan berikutnya memperbarui draft ini
      if (!invitationId && result.data?.id) {
        window.history.replaceState(
          {},
          '',
          'editor.html?id=' + encodeURIComponent(result.data.id)
        );
      }

      alert('Draft berhasil disimpan!');

    } catch (error) {
      console.error('Gagal menyimpan draft:', error);
      alert('Gagal menyimpan draft: ' + error.message);
      saveDraftButton.textContent = originalText;

    } finally {
      saveDraftButton.disabled = false;
    }
  });
}

// MEMUAT DAFTAR UNDANGAN DI DASHBOARD
const invitationList = document.getElementById('invitationList');

if (invitationList) {
  async function loadInvitations() {
    const totalEl = document.getElementById('totalInvitations');

    try {
      const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

      if (sessionError) throw sessionError;

      const user = sessionData.session?.user;

      if (!user) {
        window.location.replace('login.html');
        return;
      }

      const { data: invitations, error } = await supabaseClient
        .from('invitations')
        .select('id, title, slug, status, created_at, updated_at, content')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;

      totalEl.textContent = invitations.length;
      invitationList.replaceChildren();

      if (invitations.length === 0) {
        invitationList.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">✉</div>
            <h3>Belum ada undangan</h3>
            <p>Undangan yang kamu buat akan muncul di sini.</p>
            <a class="text-link" href="templates.html">
              Jelajahi template
            </a>
          </div>
        `;
        return;
      }

      invitations.forEach((invitation) => {
        const card = document.createElement('article');
        card.className = 'stat-card invitation-item';

        const info = document.createElement('div');
        info.className = 'invitation-item-info';

        const title = document.createElement('h3');
        title.textContent = invitation.title || 'Undangan Tanpa Judul';

        const status = document.createElement('p');
        status.textContent =
          invitation.status === 'published' ? 'Terbit' : 'Draft';

        const date = document.createElement('small');
        const dateValue = invitation.updated_at || invitation.created_at;
        date.textContent = dateValue
          ? new Date(dateValue).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })
          : '';

        info.append(title, status, date);

        const actions = document.createElement('div');
        actions.className = 'invitation-item-actions';

        const editLink = document.createElement('a');
        editLink.className = 'btn btn-quiet';
        editLink.href = `editor.html?id=${encodeURIComponent(invitation.id)}`;
        editLink.textContent = 'Lanjutkan Edit';

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'btn btn-quiet';
        deleteButton.textContent = 'Hapus';

        deleteButton.addEventListener('click', async () => {
          const confirmed = window.confirm(
            `Hapus undangan "${invitation.title}"?`
          );

          if (!confirmed) return;

          deleteButton.disabled = true;

          const { error: deleteError } = await supabaseClient
            .from('invitations')
            .delete()
            .eq('id', invitation.id)
            .eq('user_id', user.id);

          if (deleteError) {
            alert('Gagal menghapus: ' + deleteError.message);
            deleteButton.disabled = false;
            return;
          }

          loadInvitations();
        });

        actions.append(editLink, deleteButton);
        card.append(info, actions);
        invitationList.appendChild(card);
      });

    } catch (error) {
      console.error('Gagal memuat undangan:', error);
      invitationList.textContent =
        'Gagal memuat undangan: ' + error.message;
    }
  }

  loadInvitations();
}




// MEMUAT DRAFT LAMA KE EDITOR
const editorApplyButton = document.getElementById('applyEditor');
const invitationId = new URLSearchParams(
  window.location.search
).get('id');

if (editorApplyButton && invitationId) {
  async function loadInvitationForEdit() {
    try {
      const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

      if (sessionError) throw sessionError;

      const user = sessionData.session?.user;

      if (!user) {
        window.location.replace('login.html');
        return;
      }

      const { data: invitation, error } = await supabaseClient
        .from('invitations')
        .select('*')
        .eq('id', invitationId)
        .eq('user_id', user.id)
        .single();

      if (error) throw error;

      const content = invitation.content || {};

      document.getElementById('eventTitle').value =
        content.event_title || '';

      document.getElementById('eventNames').value =
        content.event_names || invitation.title || '';

      document.getElementById('eventDate').value =
        content.event_date || '';

      document.getElementById('accentColor').value =
        content.accent_color || '#9a8064';

      // Perbarui tampilan preview
      ['eventTitle', 'eventNames', 'eventDate', 'accentColor']
        .forEach((id) => {
          document.getElementById(id)
            .dispatchEvent(new Event('input'));
        });

      console.log('Draft berhasil dimuat:', invitation);

    } catch (error) {
      console.error('Gagal memuat draft:', error);
      alert('Gagal membuka draft: ' + error.message);
    }
  }

  loadInvitationForEdit();
}