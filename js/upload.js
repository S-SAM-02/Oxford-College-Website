
/* ── Upload zone ── */
['photo-upload','docs-upload'].forEach(id => {
  const zone = document.getElementById(id);
  const inp  = document.getElementById(id+'-input');
  if(!zone || !inp) return;
  zone.addEventListener('click', () => inp.click());
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.style.background='#f0fdf4'; zone.style.borderColor='#16a34a'; });
  zone.addEventListener('dragleave', () => { zone.style.background=''; zone.style.borderColor=''; });
  zone.addEventListener('drop', e => {
    e.preventDefault(); zone.style.background=''; zone.style.borderColor='';
    if(e.dataTransfer.files[0]) handleFile(id, e.dataTransfer.files[0]);
  });
  inp.addEventListener('change', () => { if(inp.files[0]) handleFile(id, inp.files[0]); });
});

function handleFile(id, file) {
  const prev = document.getElementById(id+'-preview');
  if(prev) { prev.style.display='flex'; prev.querySelector('.file-name').textContent = file.name; }
}

/* ── Upload form ── */
const form = document.getElementById('upload-form');
if(form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    const msg = document.getElementById('upload-success');
    if(msg) msg.style.display = 'flex';
  });
}
