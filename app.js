// Gampong Meulu Indah — demo portal. All data below is synthetic.
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const fmt = d => new Date(d + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const dayOffset = n => iso(new Date(Date.now() + n * 864e5));

const NEWS = [
  { cat: 'Budaya', title: 'Peringatan Maulid Nabi berlangsung meriah di meunasah', date: dayOffset(-3), img: '1610606631935-08ad8548eed2',
    text: ['Warga dari empat dusun berkumpul di meunasah untuk peringatan Maulid. Kegiatan dibuka dengan zikir bersama, dilanjutkan kenduri yang disiapkan bergiliran oleh setiap dusun.', 'Keuchik menyampaikan terima kasih kepada pemuda gampong yang membantu persiapan sejak pagi.'] },
  { cat: 'Pertanian', title: 'Gotong royong perbaikan saluran irigasi menjelang musim tanam', date: dayOffset(-9), img: '1708623901412-869477ea78fb',
    text: ['Kelompok tani bersama warga membersihkan dan memperbaiki 1,2 km saluran irigasi tersier. Perbaikan ini diharapkan mempercepat pengairan sawah pada musim tanam mendatang.'] },
  { cat: 'Ekonomi', title: 'Pelatihan pemasaran daring untuk 25 pelaku UMKM', date: dayOffset(-16), img: '1696819648159-158b5b721c0e',
    text: ['Pelaku UMKM gampong mengikuti pelatihan foto produk dan pemasaran melalui media sosial. Peserta mempraktikkan langsung pembuatan katalog sederhana dari ponsel masing-masing.'] },
];
const UMKM = [
  { name: 'Kopi Bukit Meulu', type: 'Kuliner', desc: 'Bubuk kopi robusta sangrai dari kebun warga.', owner: 'Dusun Melati', img: '1513805803880-7b2b3b537641' },
  { name: 'Tenun Seulanga', type: 'Kerajinan', desc: 'Kain tenun motif tradisional, dikerjakan dengan alat tenun gedogan.', owner: 'Dusun Seulanga', img: '1774679817333-decf0d988dd5' },
  { name: 'Gerabah Jeumpa', type: 'Kerajinan', desc: 'Kendi dan pot tanah liat buatan tangan.', owner: 'Dusun Jeumpa', img: '1603955813288-c89f4ad8b1e1' },
  { name: 'Sayur Segar Kenanga', type: 'Pertanian', desc: 'Sayuran organik dari kebun keluarga, dipanen setiap pagi.', owner: 'Dusun Kenanga', img: '1790944314784-2e0b0165653c' },
  { name: 'Kios Kebutuhan Harian', type: 'Perdagangan', desc: 'Kebutuhan pokok dan hasil bumi warga dengan harga bersahabat.', owner: 'Dusun Melati', img: '1622572771591-6ca7813cc39d' },
  { name: 'Kedai Sanger Pak Usman', type: 'Kuliner', desc: 'Kopi sanger dan kudapan pagi, tempat berkumpul warga.', owner: 'Dusun Jeumpa', img: '1670356788165-80f1812a28d1' },
];
const AGENDA = [
  { d: dayOffset(5), title: 'Musyawarah rencana pembangunan gampong', note: 'Terbuka untuk seluruh warga', place: 'Balai gampong · 20.30' },
  { d: dayOffset(12), title: 'Posyandu balita dan lansia', note: 'Bawa buku KIA', place: 'Meunasah Dusun Seulanga · 09.00' },
  { d: dayOffset(19), title: 'Kerja bakti bulanan', note: 'Fokus: drainase jalan utama', place: 'Seluruh dusun · 07.30' },
];
const JOBS = [['Petani', 41], ['Pedagang', 17], ['Pekebun kopi', 14], ['Wiraswasta', 11], ['Pegawai', 9], ['Lainnya', 8]];
const AGES = [['0–14', 24], ['15–24', 18], ['25–39', 23], ['40–54', 19], ['55–64', 9], ['65+', 7]];

// Header menu
const burger = $('.burger');
burger?.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

// Reveal + animated charts
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-w]').forEach(el => el.style.width = el.dataset.w);
  e.target.querySelectorAll('[data-h]').forEach(el => el.style.height = el.dataset.h);
  io.unobserve(e.target);
}), { threshold: .15 });
const observe = () => document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

// ---------- Home ----------
if ($('#news')) {
  $('#umkm-count').textContent = UMKM.length;
  $('#next-agenda').textContent = new Date(AGENDA[0].d + 'T00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' });
  $('#pop').textContent = '1.248'; $('#kk').textContent = '362';
  $('#jobs').innerHTML = JOBS.map(([k, v]) => `<div class="hbar"><span>${k}</span><span class="track"><span class="fill" data-w="${v / 41 * 100}%"></span></span><b>${v}%</b></div>`).join('');
  $('#ages').innerHTML = AGES.map(([k, v]) => `<div><i data-h="${v / 24 * 100}%"></i><b>${v}%</b><span>${k}</span></div>`).join('');

  const story = (n, i, cls) => `<button class="story ${cls} reveal" data-i="${i}"><figure><img src="${U(n.img, cls === 'big' ? 1200 : 500)}" alt="" loading="lazy"></figure>
    <div class="txt"><span class="cat">${n.cat}</span><h3>${esc(n.title)}</h3>${cls === 'big' ? `<p>${esc(n.text[0].slice(0, 150))}…</p>` : ''}<time datetime="${n.date}">${fmt(n.date)}</time></div></button>`;
  $('#news').innerHTML = story(NEWS[0], 0, 'big') + `<div class="news-side">${NEWS.slice(1).map((n, i) => story(n, i + 1, 'small')).join('')}</div>`;
  const modal = $('#story-modal');
  $('#news').addEventListener('click', e => {
    const b = e.target.closest('.story'); if (!b) return;
    const n = NEWS[b.dataset.i];
    $('img', modal).src = U(n.img, 1400); $('img', modal).alt = n.title;
    $('#sm-cat').textContent = n.cat; $('#sm-title').textContent = n.title; $('#sm-date').textContent = fmt(n.date);
    $('#sm-text').innerHTML = n.text.map(p => `<p>${esc(p)}</p>`).join('');
    modal.showModal();
  });
  $('.close', modal).addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  const types = ['Semua', ...new Set(UMKM.map(u => u.type))];
  $('#umkm-filter').innerHTML = types.map((t, i) => `<button class="chip" aria-pressed="${i === 0}" data-t="${t}">${t}</button>`).join('');
  const renderUmkm = t => $('#umkm-list').innerHTML = UMKM.filter(u => t === 'Semua' || u.type === t).map((u, i) => `
    <article class="shop" style="animation-delay:${i * 60}ms"><img src="${U(u.img, 700)}" alt="${esc(u.name)}" loading="lazy">
    <div class="txt"><span class="type">${u.type}</span><h3>${esc(u.name)}</h3><p>${esc(u.desc)}</p>
    <div class="owner"><span>${u.owner}</span><a href="layanan.html?jenis=usaha">Info usaha →</a></div></div></article>`).join('');
  renderUmkm('Semua');
  $('#umkm-filter').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    document.querySelectorAll('#umkm-filter .chip').forEach(x => x.setAttribute('aria-pressed', x === c));
    renderUmkm(c.dataset.t);
  });

  $('#agenda-list').innerHTML = AGENDA.map(a => { const d = new Date(a.d + 'T00:00'); return `<li class="reveal">
    <div class="d"><strong>${d.getDate()}</strong><small>${d.toLocaleDateString('id-ID', { month: 'short' })}</small></div>
    <div><h3>${a.title}</h3><p>${a.note}</p></div><span class="place">${a.place}</span></li>`; }).join('');
}

// ---------- Service requests (simulated) ----------
const KEY = 'gampong-requests';
const LABEL = { domisili: 'Keterangan domisili', usaha: 'Keterangan usaha', pengantar: 'Surat pengantar', 'tidak-mampu': 'Keterangan tidak mampu' };
const load = () => JSON.parse(localStorage.getItem(KEY) || '[]');
// Simulated processing: a request becomes "Siap diambil" once its pickup date has arrived.
const statusOf = r => r.ambil <= dayOffset(0) ? ['Siap diambil', 'done'] : ['Diproses', ''];
const reqItem = r => { const [s, c] = statusOf(r); return `<li><div class="row"><b>${r.tiket}</b><span class="status ${c}">${s}</span></div><span>${LABEL[r.jenis]} · ${esc(r.nama)}</span><small>Ambil: ${fmt(r.ambil)}</small></li>`; };
function renderReqs() {
  const list = load().reverse();
  $('#req-list').innerHTML = list.length ? list.map(reqItem).join('') : '<li class="empty">Belum ada pengajuan.</li>';
}

const form = $('#req-form');
if (form) {
  const jenis = new URLSearchParams(location.search).get('jenis');
  if (LABEL[jenis]) form.querySelector(`[value="${jenis}"]`).checked = true;
  const minDate = dayOffset(1);
  form.ambil.min = minDate; form.ambil.value = dayOffset(2);
  renderReqs();
  const rules = {
    nama: v => v.trim().length >= 3 || 'Nama minimal 3 huruf.',
    dusun: v => !!v || 'Pilih dusun tempat tinggal.',
    hp: v => /^08\d{8,11}$/.test(v.replace(/[\s-]/g, '')) || 'Format nomor HP: 08 diikuti 8–11 angka.',
    ambil: v => (v && v >= minDate) || 'Pilih tanggal mulai besok.',
    keperluan: v => v.trim().length >= 10 || 'Jelaskan keperluan (minimal 10 karakter).',
  };
  const check = k => { const el = form.elements[k], r = rules[k](el.value), f = el.closest('.field'); f.classList.toggle('err', r !== true); f.querySelector('.msg').textContent = r === true ? '' : r; return r === true; };
  Object.keys(rules).forEach(k => form.elements[k].addEventListener('blur', () => check(k)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!Object.keys(rules).map(check).every(Boolean)) return form.querySelector('.err input, .err select, .err textarea')?.focus();
    const d = Object.fromEntries(new FormData(form));
    const tiket = 'MI-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const list = load(); list.push({ tiket, jenis: d.jenis, nama: d.nama.trim(), dusun: d.dusun, ambil: d.ambil, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(list));
    $('#st3').classList.add('on');
    form.outerHTML = `<div class="ticket" role="status" tabindex="-1"><span class="eyebrow">Pengajuan diterima</span><div class="no">${tiket}</div>
      <p>${LABEL[d.jenis]} atas nama <b>${esc(d.nama.trim())}</b> dapat diambil di kantor keuchik pada <b>${fmt(d.ambil)}</b>.</p>
      <p style="color:var(--muted);font-size:.85rem">Simpan nomor tiket untuk melacak status. (Simulasi — tidak ada data yang dikirim.)</p>
      <a class="btn line" href="layanan.html">Ajukan surat lain</a></div>`;
    $('.ticket').focus(); renderReqs();
  });
  $('#track-form').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#tiket').value.trim().toUpperCase(), r = load().find(x => x.tiket === q);
    $('#track-result').innerHTML = !q ? '' : r ? `<ul class="req-list">${reqItem(r)}</ul>` : `<p style="color:#b3261e;font-size:.9rem">Tiket <b>${esc(q)}</b> tidak ditemukan di perangkat ini.</p>`;
  });
}
observe();
