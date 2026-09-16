
/* ── Course selection ── */
document.querySelectorAll('.course-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.course-opt').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    opt.querySelector('input[type=radio]').checked = true;
  });
});

/* ── File upload preview ── */
[
  { input: 'photo-input', zone: 'photo-upload-zone' },
  { input: 'doc-input', zone: 'doc-upload-zone' }
].forEach(({ input, zone }) => {
  const inp = document.getElementById(input);
  const uploadZone = document.getElementById(zone);
  if (!inp || !uploadZone) return;

  uploadZone.addEventListener('click', () => inp.click());
  uploadZone.addEventListener('dragover', e => {
    e.preventDefault();
    uploadZone.style.background = '#f0fdf4';
    uploadZone.style.borderColor = '#16a34a';
  });
  uploadZone.addEventListener('dragleave', () => {
    uploadZone.style.background = '';
    uploadZone.style.borderColor = '';
  });
  uploadZone.addEventListener('drop', e => {
    e.preventDefault();
    uploadZone.style.background = '';
    uploadZone.style.borderColor = '';
    if (e.dataTransfer.files[0]) {
      const dt = new DataTransfer();
      dt.items.add(e.dataTransfer.files[0]);
      inp.files = dt.files;
      showPreview(inp);
    }
  });
  inp.addEventListener('change', () => showPreview(inp));

  function showPreview(input) {
    const f = input.files && input.files[0];
    const prev = document.getElementById(input.id + '-preview');
    if (f && prev) {
      prev.style.display = 'flex';
      const name = prev.querySelector('.file-name');
      if (name) name.textContent = f.name;
    }
  }
});

/* ── Admission form ── */
const form = document.getElementById('admission-form');
if(form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    const msg = document.getElementById('admission-success');
    if(msg) msg.style.display = 'flex';
  });
}
