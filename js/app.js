(function () {
'use strict';
const CFG = window.APP_CONFIG || {}, $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], SEMUA = ['ADMIN', 'KEPSEK', 'GURU', 'SISWA'];
const MENU = [['beranda', 'Beranda', 'home', null], ['umum', 'Jadwal Umum', 'cols', 'jadwal'], ['guru', 'Jadwal Guru', 'user', 'jadwalGuru'], ['kelas', 'Jadwal Kelas', 'cap', 'jadwal'],
  ['editor', 'Editor Jadwal', 'pen', 'editor'], ['master', 'Data Master', 'db', 'master'], ['revisi', 'Revisi Cepat', 'rev', 'revisi'], ['rekap', 'Rekap Beban', 'bar', 'rekap'],
  ['crm', 'CRM & Blast', 'users', 'crm'], ['notif', 'Notifikasi', 'msg', 'notif'], ['set', 'Pengaturan', 'cog', '#admin']];
// Ikon garis gaya Lucide (20px, stroke 1.75) — pengganti emoji agar sesuai desain referensi
const ICO = {
  cal: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  cols: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18M15 3v18"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  pen: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="m15 5 4 4"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  rev: '<path d="M3 6h13M3 12h8M3 18h6"/><path d="m15 18 5-5 2 2-5 5h-2z"/>',
  bar: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  cog: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  ok: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>'
};
function ico(n) { return `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n] || ''}</svg>`; }

const bisa = m => !m[3] || (m[3] === '#admin' ? S.me.role === 'ADMIN' : !!((S.akses[m[3]] || {}).lihat));
const ub = f => !!((S.akses[f] || {}).ubah);
const FIELDS = { Guru: ['ID', 'Nama', 'Mapel', 'BatasJam', 'Status', 'NoHP', 'Email'], Mapel: ['ID', 'Nama', 'Tingkat', 'JamPerMinggu', 'RuangKhusus', 'Jenis'],
  Ruang: ['ID', 'Nama', 'Jenis', 'Kapasitas'], Rombel: ['ID', 'Tingkat', 'WaliKelas'], Slot: ['ID', 'Mulai', 'Selesai', 'Tipe', 'Hari', 'Setelah'] };
const S = { token: '', me: null, m: null, j: [], page: 'beranda', sel: {}, tab: 'Guru', hari: 'Senin', akses: {}, kop: {}, tk: 'Semua', ct: 'kontak', cr: { cari: '', segmen: '', halaman: 1 }, pilih: {} };
try { S.token = localStorage.getItem('gs_token') || ''; } catch (e) {}

function toast(t, bad) { const el = $('#toast'); el.textContent = t; el.className = 'toast on' + (bad ? ' bad' : ''); clearTimeout(toast.t); toast.t = setTimeout(() => el.className = 'toast', 3200); }
async function api(action, data) {
  if (!CFG.GAS_URL || /GANTI|XXXX/.test(CFG.GAS_URL)) return { success: false, message: 'Konfigurasi belum lengkap: isi GAS_URL di js/config.js.' };
  try {
    const r = await fetch(CFG.GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, token: S.token, data: data || {} }) });
    const j = await r.json(); if (j.code === 401 && S.token) keluar(true); return j;
  } catch (e) { return { success: false, message: 'Gagal terhubung ke server. Periksa koneksi internet.' }; }
}
function keluar(basi) { S.token = ''; S.me = null; try { localStorage.removeItem('gs_token'); } catch (e) {} if (basi) toast('Sesi berakhir, silakan masuk lagi.', 1); login(); }

// ---------- data helpers ----------
const nm = (t, id, f) => ((S.m[t] || []).find(x => x.ID === id) || {})[f || 'Nama'] || id || '-';
const mnt = t => { const q = String(t).split(':').map(Number); return q[0] * 60 + q[1]; };
function slotDay(hari) {      // daftar jam + istirahat untuk SATU hari (atau gabungan semua hari bila hari kosong), berurutan
  const pick = {};
  (S.m.Slot || []).forEach(x => { const h = x.Hari || 'Semua'; if (hari && h !== 'Semua' && h !== hari) return; const a = pick[x.ID]; if (!a || (hari ? h === hari : h === 'Semua')) pick[x.ID] = x; });
  const all = Object.values(pick), jam = all.filter(x => x.Tipe !== 'Istirahat').sort((a, b) => a.ID - b.ID), ist = all.filter(x => x.Tipe === 'Istirahat'), out = [];
  jam.forEach(x => { out.push(x); ist.filter(b => String(b.Setelah) === String(x.ID)).sort((a, b) => String(a.ID).localeCompare(String(b.ID), 'id', { numeric: true })).forEach(b => out.push(b)); });
  return out.concat(ist.filter(b => !jam.some(x => String(x.ID) === String(b.Setelah))));
}
const slots = () => slotDay(null).filter(x => x.Tipe !== 'Istirahat');
const labIst = x => 'Istirahat ' + (String(x.ID).replace(/\D/g, '') || '') + ' (' + (mnt(x.Selesai) - mnt(x.Mulai)) + ' menit)';
const cari = (h, jam, f, v) => S.j.find(r => r.Hari === h && String(r.Jam) === String(jam) && r[f] === v);
const warna = id => 'c' + ((id || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 4);
const opts = (arr, v, lab) => arr.map(x => `<option value="${esc(x.ID)}"${x.ID === v ? ' selected' : ''}>${esc(lab(x))}</option>`).join('');

// ---------- login ----------
async function login() {
  $('#app').innerHTML = `<div class="login"><div class="card"><div class="logo" style="justify-content:center"><i>${ico('cal')}</i>Glory Schedule</div>
  <h1 style="margin:8px 0">Selamat Datang</h1><p class="sub">Sistem manajemen jadwal pelajaran sekolah yang rapi dan bebas bentrok.</p>
  <div id="gbtn" style="display:flex;justify-content:center;margin:22px 0 6px"></div><p class="sub" id="gmsg"></p>
  <details><summary>Akses darurat</summary><label>Nama pengguna</label><input id="du" autocomplete="username">
  <label>Kata sandi</label><input id="dp" type="password" autocomplete="off"><button class="btn p" id="dgo" style="width:100%;margin-top:14px">Masuk</button></details>
  <p class="sub" style="margin-top:14px">Khusus akun Google sekolah.</p></div></div>`;
  $('#dgo').onclick = async () => { const r = await api('auth.darurat', { username: $('#du').value, password: $('#dp').value }); $('#dp').value = ''; r.success ? masuk(r.data.token) : toast(r.message, 1); };
  const c = await api('auth.config');
  if (!c.success || !c.data.googleClientId) { $('#gmsg').textContent = c.success ? 'Login Google belum diaktifkan. Gunakan akses darurat.' : c.message; return; }
  const iv = setInterval(() => {
    if (!window.google || !google.accounts) return; clearInterval(iv);
    google.accounts.id.initialize({ client_id: c.data.googleClientId, callback: async x => { const r = await api('auth.google', { idToken: x.credential }); r.success ? masuk(r.data.token) : toast(r.message, 1); } });
    google.accounts.id.renderButton($('#gbtn'), { theme: 'outline', size: 'large', text: 'signin_with', width: 280 });
  }, 250);
}
async function masuk(t) { S.token = t; try { localStorage.setItem('gs_token', t); } catch (e) {} await mulai(); }
async function mulai() {
  $('#app').innerHTML = '<div class="login"><p class="sub">Memuat…</p></div>';
  const [b, j] = await Promise.all([api('boot'), api('jadwal.get')]);
  if (!b.success || !j.success) { if (S.token) { toast(b.message || j.message, 1); } return login(); }
  S.me = b.data.me; S.m = b.data.master; S.akses = b.data.akses || {}; S.kop = b.data.kop || {}; S.j = j.data.jadwal; S.terbit = j.data.terbit;
  S.page = 'beranda'; shell();
}

// ---------- shell ----------
function shell() {
  const mn = MENU.filter(bisa), jam = new Date().getHours(), edit = ub('editor'), draf = !S.terbit && ub('publikasi');
  const sapa = jam < 11 ? 'Selamat Pagi' : jam < 15 ? 'Selamat Siang' : jam < 18 ? 'Selamat Sore' : 'Selamat Malam';
  const link = m => `<a data-p="${m[0]}" class="${S.page === m[0] ? 'on' : ''}">${ico(m[2])}<span>${m[1]}</span></a>`;
  $('#app').innerHTML = `<div class="shell"><aside class="side"><div class="brand"><i>${ico('cal')}</i><div><b>Glory Schedule</b><small>Manajemen Jadwal Sekolah</small></div></div>
  <nav class="nav">${mn.map(link).join('')}</nav>
  <div class="cta2"><span class="ci">${ico('plus')}</span><p>${edit ? 'Susun jadwal semester baru dengan deteksi bentrok otomatis.' : 'Jadwal pelajaran terbaru selalu tersedia di sini.'}</p><button data-p="${edit ? 'editor' : 'umum'}">${edit ? 'Buat Jadwal Baru' : 'Lihat Jadwal'}</button></div>
  <a class="outlink" id="out">${ico('out')}<span>Keluar</span></a></aside>
  <main><div class="top"><div><h1>${sapa}, ${esc(S.me.nama)}</h1><span class="sub">${esc({ ADMIN: 'Admin Kurikulum', KEPSEK: 'Kepala Sekolah', GURU: 'Guru', SISWA: 'Siswa / Orang Tua' }[S.me.role])}</span></div>
  <button class="bell" id="bell" aria-label="Notifikasi">${ico('bell')}${draf ? '<i class="dot"></i>' : ''}</button></div><div id="pg"></div></main></div>
  <nav class="mnav">${mn.map(link).join('')}<a id="out2">${ico('out')}<span>Keluar</span></a></nav>`;
  $('#out').onclick = $('#out2').onclick = () => keluar();
  $('#bell').onclick = () => toast(draf ? 'Jadwal masih berstatus draf. Terbitkan agar terlihat oleh guru dan siswa.' : 'Tidak ada notifikasi baru.');
  document.querySelectorAll('[data-p]').forEach(a => a.onclick = () => { S.page = a.dataset.p; shell(); });
  ({ beranda, umum, guru, kelas, editor, master, rekap, revisi, notif, crm, set: pengaturan }[S.page] || beranda)();
}

// ---------- grid ----------
function gridMingguan(f, v, edit, mode) {
  if (!v) return '<p class="sub">Belum ada data untuk dipilih.</p>';
  const per = {}; HARI.forEach(d => { per[d] = {}; slotDay(d).forEach(x => per[d][x.ID] = x); });
  let h = '<div class="tw"><table class="grid"><thead><tr><th>Jam</th>' + HARI.map(x => `<th>${x}</th>`).join('') + '</tr></thead><tbody>';
  slotDay(null).forEach(s => {
    if (s.Tipe === 'Istirahat') {
      const ds = HARI.map(d => per[d][s.ID]), sama = ds.every(x => x && x.Mulai === s.Mulai && x.Selesai === s.Selesai);
      h += `<tr class="brk"><td><b>${esc(s.Mulai)}–${esc(s.Selesai)}</b></td>` + (sama ? `<td colspan="${HARI.length}"><div class="band">${esc(labIst(s))}</div></td>` : ds.map(x => `<td><div class="band">${x ? esc(x.Mulai + '–' + x.Selesai) : '–'}</div></td>`).join('')) + '</tr>';
      return;
    }
    h += `<tr><td><b>Jam ${esc(s.ID)}</b><br><span class="sub">${esc(s.Mulai)}–${esc(s.Selesai)}</span></td>`;
    HARI.forEach(d => {
      const sd = per[d][s.ID], r = cari(d, s.ID, f, v), tag = edit ? 'button' : 'div', at = edit ? ` data-h="${d}" data-j="${esc(s.ID)}"` : '';
      if (!sd && !r) { h += '<td><div class="cell tutup">–</div></td>'; return; }
      const beda = sd && (sd.Mulai !== s.Mulai || sd.Selesai !== s.Selesai) ? `<br><span class="pill info">${esc(sd.Mulai)}–${esc(sd.Selesai)}</span>` : '';
      if (!r) { h += `<td><${tag} class="cell kosong"${at}>${edit ? '＋' : 'Kosong'}${beda}</${tag}></td>`; return; }
      const l2x = [mode === 'guru' ? nm('Rombel', r.RombelID, 'ID') : (r.GuruID ? nm('Guru', r.GuruID) : ''), r.RuangID ? nm('Ruang', r.RuangID) : ''].filter(Boolean).join(' • ');
      h += `<td><${tag} class="cell ${warna(r.MapelID)}"${at}><b>${esc(nm('Mapel', r.MapelID))}</b><span>${esc(l2x) || '&nbsp;'}</span>${beda}${r.Status === 'Draf' ? '<br><span class="pill">Draf</span>' : ''}</${tag}></td>`;
    });
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}
function pilih(label, key, arr, lab) {
  const cur = S.sel[key] && arr.some(x => x.ID === S.sel[key]) ? S.sel[key] : (arr[0] || {}).ID;
  S.sel[key] = cur;
  return `<div class="bar"><label style="margin:0">${label}</label><select data-sel="${key}">${opts(arr, cur, lab)}</select></div>`;
}
function bindSel() { document.querySelectorAll('[data-sel]').forEach(s => s.onchange = () => { S.sel[s.dataset.sel] = s.value; shell(); }); }

// ---------- Unduh Excel (CSV) & Cetak PDF ----------
function unduhCSV(nama, rows) {
  const q = v => { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeffsep=;\r\n' + rows.map(r => r.map(q).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  a.download = nama.replace(/[^\w-]+/g, '_') + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function dataGrid(f, v, mode) {
  const per = {}; HARI.forEach(d => { per[d] = {}; slotDay(d).forEach(x => per[d][x.ID] = x); });
  return [['Jam'].concat(HARI)].concat(slotDay(null).map(s => s.Tipe === 'Istirahat' ? [labIst(s) + ' ' + s.Mulai + '-' + s.Selesai].concat(HARI.map(() => 'Istirahat'))
    : ['Jam ' + s.ID + ' (' + s.Mulai + '-' + s.Selesai + ')'].concat(HARI.map(d => { const r = cari(d, s.ID, f, v);
      return r ? [nm('Mapel', r.MapelID), [mode === 'guru' ? nm('Rombel', r.RombelID, 'ID') : (r.GuruID ? nm('Guru', r.GuruID) : '')].filter(Boolean).join('')].filter(Boolean).join(' — ') + (r.RuangID ? ' (' + nm('Ruang', r.RuangID) + ')' : '') : (per[d][s.ID] ? '' : '—'); }))));
}
const TOMBOL = '<div class="bar"><button class="btn" data-dl>⬇ Unduh Excel (CSV)</button><button class="btn" data-pr>🖨 Cetak / Simpan PDF</button></div>';
function bindUnduh(nama, rowsFn) { const d = document.querySelector('[data-dl]'), p = document.querySelector('[data-pr]'); if (d) d.onclick = () => unduhCSV(nama(), denganKop(rowsFn(), nama().replace(/_/g, ' '))); if (p) p.onclick = () => window.print(); }

// ---------- Kop sekolah & tanda tangan (cetak PDF / unduh Excel) ----------
const tglID = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
function kopHtml(pv, kk, im) {                       // pv=true → pratinjau di layar; selain itu hanya tampil saat cetak
  const k = kk || S.kop || {}, g = im || S.kopImg || {}, c = pv ? 'pv' : 'po';
  if (k.mode === 'gambar' && g.img) return `<div class="${c} kopimg"><img src="${esc(g.img)}" alt="Kop sekolah" style="width:${Number(k.imgW) || 270}mm;height:${Number(k.imgH) > 0 ? Number(k.imgH) + 'mm' : 'auto'}"></div>`;
  if (!k.sekolah && !k.instansi && !g.logo && !g.logo2) return '';
  const lh = Number(k.logoH) || 20, pic = u => u ? `<img src="${esc(u)}" style="height:${lh}mm;width:auto" alt="">` : '';
  const kiri = g.logo2 || g.logo, kanan = g.logo2 && g.logo ? g.logo : '';      // kabupaten di kiri, sekolah di kanan
  return `<div class="${c} kop">${pic(kiri)}<div class="kt">${k.instansi ? `<div>${esc(k.instansi)}</div>` : ''}<b>${esc(k.sekolah)}</b>${k.alamat ? `<div>${esc(k.alamat)}</div>` : ''}${k.kontak ? `<div>${esc(k.kontak)}</div>` : ''}</div>${pic(kanan)}</div>`;
}
async function muatKopGambar() {                      // gambar kop/logo diambil sekali, lalu disimpan di peramban per versi
  const a = (S.kop || {}).ada || {}, v = String((S.kop || {}).v || '');
  if (!(a.logo || a.logo2 || a.img)) { S.kopImg = {}; return; }
  if (S.kopImg && S.kopImgV === v) return;
  try { const c = JSON.parse(localStorage.getItem('gs_kopimg') || 'null'); if (c && c.v === v) { S.kopImg = c.d; S.kopImgV = v; return; } } catch (e) {}
  const r = await api('kop.gambar');
  if (r.success) { S.kopImg = r.data; S.kopImgV = v; try { localStorage.setItem('gs_kopimg', JSON.stringify({ v, d: r.data })); } catch (e) {} }
}
function ttdHtml() {          // kiri: Kepala Sekolah • kanan: Wakil Kepala Sekolah Bidang Kurikulum
  const k = S.kop || {}; if (!k.kepsekNama && !k.wakaNama) return '';
  return `<div class="po ttd"><div><p>Mengetahui,<br>Kepala Sekolah</p><div class="sp"></div><b><u>${esc(k.kepsekNama)}</u></b><br>NIP. ${esc(k.kepsekNip)}</div><div><p>${esc(k.kota ? k.kota + ', ' : '')}${tglID()}<br>Wakil Kepala Sekolah Bidang Kurikulum</p><div class="sp"></div><b><u>${esc(k.wakaNama)}</u></b><br>NIP. ${esc(k.wakaNip)}</div></div>`;
}
function denganKop(rows, judul) {
  const k = S.kop || {}, n = rows[0].length, kosong = () => Array(n).fill(''), baris = (a, b) => { const r = kosong(); r[0] = a || ''; r[n - 1] = b || ''; return r; }, atas = [];
  [k.instansi, k.sekolah, k.alamat, k.kontak].forEach(t => { if (t) { const r = kosong(); r[0] = t; atas.push(r); } });
  if (atas.length) atas.push(kosong());
  const j = kosong(); j[0] = judul;
  const bawah = (k.kepsekNama || k.wakaNama) ? [kosong(), baris('Mengetahui,', (k.kota ? k.kota + ', ' : '') + tglID()), baris('Kepala Sekolah', 'Wakil Kepala Sekolah Bidang Kurikulum'), kosong(), kosong(), kosong(),
    baris(k.kepsekNama, k.wakaNama), baris(k.kepsekNip ? 'NIP. ' + k.kepsekNip : '', k.wakaNip ? 'NIP. ' + k.wakaNip : '')] : [];
  return atas.concat([j, kosong()], rows, bawah);
}
function kecilkanGambar(file, maksPx, batas) {      // → {url, w, h}; JPEG, otomatis diperkecil sampai muat batas karakter
  return new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => {
    let sc = Math.min(1, maksPx / Math.max(im.width, im.height));
    for (let t = 0; t < 5; t++) {
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc));
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      for (let q = 0.9; q >= 0.49; q -= 0.1) { const u = c.toDataURL('image/jpeg', q); if (u.length <= batas) return ok({ url: u, w: c.width, h: c.height }); }
      sc *= 0.8;
    }
    no(new Error('terlalu besar')); }; im.src = r.result; }; r.readAsDataURL(file); });
}

// ---------- halaman ----------
async function beranda() {
  const bentuk = S.j.length, g = (S.m.Guru || []).length, r = (S.m.Rombel || []).length, adm = ub('publikasi');
  $('#pg').innerHTML = `<div class="banner"><b>Semester berjalan</b><p>${bentuk} slot terjadwal untuk ${r} rombel dan ${g} guru. ${S.terbit ? 'Jadwal sudah terbit.' : 'Jadwal masih berstatus draf.'}</p></div>
  <div class="stats"><div class="stat"><span class="si p">${ico('user')}</span><small>Total Guru</small><div>${g}</div></div><div class="stat"><span class="si b">${ico('cap')}</span><small>Total Rombel</small><div>${r}</div></div>
  <div class="stat"><span class="si g">${ico('cal')}</span><small>Slot Terjadwal</small><div>${bentuk}</div></div><div class="stat"><span class="si o">${ico('ok')}</span><small>Status</small><div style="font-size:16px;padding-top:8px"><span class="pill ${S.terbit ? 'ok' : ''}">${S.terbit ? 'Terbit' : 'Draf'}</span></div></div></div>
  ${adm ? '<div class="card"><h2>Publikasi</h2><p class="sub" style="margin:6px 0 12px">Terbitkan agar jadwal terlihat oleh guru, siswa, dan orang tua.</p><button class="btn p" id="tb">Terbitkan Jadwal</button></div>' : ''}`;
  if (adm) $('#tb').onclick = async () => { const x = await api('jadwal.terbit'); toast(x.message, !x.success); if (x.success) mulai(); };
}
async function umum() {
  await muatKopGambar();
  const tkList = ['Semua', ...new Set((S.m.Rombel || []).map(x => x.Tingkat))], cols = slotDay(S.hari), ist = x => x.Tipe === 'Istirahat';
  const rb = (S.m.Rombel || []).filter(x => S.tk === 'Semua' || x.Tingkat === S.tk);
  let h = `<div class="card">${kopHtml()}<h2>Jadwal Umum — ${esc(S.hari)}</h2><p class="pt">Tingkat ${esc(S.tk)}</p>${TOMBOL}<div class="bar" style="margin-top:12px"><div class="tabs">${tkList.map(t => `<button data-tk="${t}" class="${S.tk === t ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="tabs">${HARI.map(d => `<button data-hr="${d}" class="${S.hari === d ? 'on' : ''}">${d}</button>`).join('')}</div></div><div class="tw"><table class="grid"><thead><tr><th>Kelas</th>${cols.map(x => ist(x) ? `<th>Istirahat<br><span class="sub">${esc(x.Mulai)}</span></th>` : `<th>Jam ${esc(x.ID)}<br><span class="sub">${esc(x.Mulai)}</span></th>`).join('')}</tr></thead><tbody>`;
  rb.forEach(x => { h += `<tr><td><b>${esc(x.ID)}</b></td>` + cols.map(c => { if (ist(c)) return `<td><div class="band" title="${esc(c.Mulai)}–${esc(c.Selesai)}">Istirahat</div></td>`; const r = cari(S.hari, c.ID, 'RombelID', x.ID);
    return r ? `<td><div class="cell ${warna(r.MapelID)}"><b>${esc(nm('Mapel', r.MapelID))}</b><span>${esc(r.GuruID ? nm('Guru', r.GuruID).split(',')[0] : '')}</span></div></td>` : '<td><div class="cell kosong">–</div></td>'; }).join('') + '</tr>'; });
  $('#pg').innerHTML = h + '</tbody></table></div>' + ttdHtml() + '</div>';
  document.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { S.tk = b.dataset.tk; shell(); });
  document.querySelectorAll('[data-hr]').forEach(b => b.onclick = () => { S.hari = b.dataset.hr; shell(); });
  bindUnduh(() => 'Jadwal_Umum_' + S.hari, () => [['Kelas'].concat(cols.map(x => ist(x) ? 'Istirahat (' + x.Mulai + '-' + x.Selesai + ')' : 'Jam ' + x.ID + ' (' + x.Mulai + ')'))].concat(rb.map(x => [x.ID].concat(cols.map(c => { if (ist(c)) return 'Istirahat'; const r = cari(S.hari, c.ID, 'RombelID', x.ID); return r ? nm('Mapel', r.MapelID) + (r.GuruID ? ' — ' + nm('Guru', r.GuruID) : '') : ''; })))));
}
async function guru() {
  await muatKopGambar();
  if (S.me.role === 'GURU' && !S.sel.guru) S.sel.guru = S.me.ref;
  $('#pg').innerHTML = `<div class="card">${kopHtml()}<h2>Jadwal Guru</h2><p class="pt">${esc(nm('Guru', S.sel.guru))}</p>${TOMBOL}${pilih('Guru', 'guru', S.m.Guru || [], x => x.Nama)}${gridMingguan('GuruID', S.sel.guru, false, 'guru')}${ttdHtml()}</div>`; bindSel();
  bindUnduh(() => 'Jadwal_Guru_' + nm('Guru', S.sel.guru), () => dataGrid('GuruID', S.sel.guru, 'guru'));
}
async function kelas() {
  await muatKopGambar();
  if (S.me.role === 'SISWA' && !S.sel.rombel && S.me.ref) S.sel.rombel = S.me.ref;
  $('#pg').innerHTML = `<div class="card">${kopHtml()}<h2>Jadwal Kelas</h2><p class="pt">Kelas ${esc(S.sel.rombel)}</p>${TOMBOL}${pilih('Kelas', 'rombel', S.m.Rombel || [], x => x.ID)}${gridMingguan('RombelID', S.sel.rombel, false, 'kelas')}${ttdHtml()}</div>`; bindSel();
  bindUnduh(() => 'Jadwal_Kelas_' + S.sel.rombel, () => dataGrid('RombelID', S.sel.rombel, 'kelas'));
}
function editor() {
  $('#pg').innerHTML = `<div class="card"><h2>Editor Jadwal</h2><p class="sub">Klik sel untuk mengisi. Bentrok guru, ruang, dan batas jam ditolak otomatis. Sel bertanda – berarti jam itu tidak ada pada hari tersebut.</p>${ub('master') ? '<div class="bar"><button class="btn" id="aj">⏱ Atur Jam & Istirahat</button></div>' : ''}${pilih('Kelas', 'rombel', S.m.Rombel || [], x => x.ID)}${gridMingguan('RombelID', S.sel.rombel, ub('editor'), 'kelas')}</div>`; bindSel();
  if ($('#aj')) $('#aj').onclick = () => { S.tab = 'Slot'; S.page = 'master'; shell(); };
  document.querySelectorAll('button.cell').forEach(b => b.onclick = () => modalSlot(b.dataset.h, b.dataset.j));
}
const BAWAAN = [['UPC', 'Upacara Bendera'], ['SNM', 'Senam Pagi'], ['LIT', 'Literasi'], ['PRM', 'Pramuka'], ['EKS', 'Ekstrakurikuler'], ['KBK', 'Kerja Bakti'], ['SABTU', 'SABTU (Sarapan Bersama Teman Dan Guru)'], ['CERDAS', 'CERDAS (Cerita Digital Anak Sempatik)']];
function modalSlot(h, j) {
  const rb = S.sel.rombel, cur = cari(h, j, 'RombelID', rb) || {}, el = document.createElement('div'); el.className = 'bg';
  const mp = S.m.Mapel || [], pel = mp.filter(x => x.Jenis !== 'Kegiatan'), master = ub('master'), sabtu = h === 'Sabtu', khusus = ['SABTU', 'CERDAS'];
  const kg = mp.filter(x => x.Jenis === 'Kegiatan').sort((x, y) => sabtu ? (khusus.includes(y.ID) - khusus.includes(x.ID)) : 0);   // Sabtu: SABTU & CERDAS di urutan atas
  const grup = (n, a) => a.length ? `<optgroup label="${n}">${opts(a, cur.MapelID, x => x.Nama)}</optgroup>` : '';
  const miss = BAWAAN.filter(b => !mp.some(x => x.ID === b[0] && x.Jenis === 'Kegiatan')), tk = (S.m.Rombel || []).find(x => x.ID === rb);
  const gKeg = grup(sabtu ? 'Kegiatan & Ekstrakurikuler Sabtu' : 'Kegiatan (Upacara, Ekskul, dll.)', kg), gPel = grup('Mata Pelajaran', pel);
  const pil = (a, v, lab) => `<option value="">${lab}</option>` + opts(a, v, x => x.Nama);
  const slot = slotDay(h).find(x => String(x.ID) === String(j)) || {};
  el.innerHTML = `<div class="modal"><h2>${esc(h)} • Jam ${esc(j)} • ${esc(rb)}</h2><p class="sub">${esc(slot.Mulai || '')}–${esc(slot.Selesai || '')}${master ? ' • <a href="#" id="fw">ubah waktu jam ini khusus hari ' + esc(h) + '</a>' : ''}</p>
  <label>Mata pelajaran / kegiatan</label><select id="fm">${sabtu ? gKeg + gPel : gPel + gKeg}</select>
  ${miss.length && (master || !kg.length) ? `<div class="err" style="background:#EEF0FF;color:#2935B2">${kg.length ? 'Kegiatan bawaan yang belum ada' : 'Belum ada kegiatan'}: <b>${miss.map(b => esc(b[1])).join(', ')}</b>. ${master ? '<a href="#" id="kb">＋ Tambahkan kegiatan bawaan</a>' : 'Minta Admin menambahkannya di Data Master → Mapel (Jenis: Kegiatan).'}</div>` : ''}
  <label id="lg">Guru</label><select id="fg">${pil((S.m.Guru || []).filter(x => x.Status !== 'Mutasi'), cur.GuruID, '— pilih guru —')}</select>
  <label id="lr">Ruang</label><select id="fr">${pil(S.m.Ruang || [], cur.RuangID, '— pilih ruang —')}</select>
  <div id="kx" style="display:none"><label>Terapkan ke</label><select id="fa"><option value="kelas">Kelas ini saja (${esc(rb)})</option>${tk && tk.Tingkat ? `<option value="tingkat">Semua kelas tingkat ${esc(tk.Tingkat)}</option>` : ''}<option value="semua">Semua kelas</option></select></div><div id="fe"></div>
  <div class="bar" style="margin:16px 0 0"><button class="btn p" id="fs">Simpan</button>${cur.ID ? '<button class="btn d" id="fk">Kosongkan</button>' : ''}<button class="btn" id="fb">Batal</button></div></div>`;
  document.body.appendChild(el);
  const keg = () => { const m = mp.find(x => x.ID === $('#fm').value); return !!m && m.Jenis === 'Kegiatan'; };
  const atur = () => { const k = keg(); $('#kx').style.display = k ? '' : 'none'; $('#lg').textContent = k ? 'Pembina / Guru (opsional)' : 'Guru'; $('#lr').textContent = k ? 'Ruang (opsional, boleh dipakai bersama)' : 'Ruang';
    $('#fg').options[0].textContent = k ? '— tanpa guru —' : '— pilih guru —'; $('#fr').options[0].textContent = k ? '— tanpa ruang —' : '— pilih ruang —'; };
  $('#fm').onchange = atur; atur();
  if ($('#kb')) $('#kb').onclick = async e => { e.preventDefault(); const x = await api('master.kegiatanBawaan'); toast(x.message, !x.success); if (x.success) { await segarMaster(); el.remove(); modalSlot(h, j); } };
  if ($('#fw')) $('#fw').onclick = e => { e.preventDefault(); el.remove(); formMaster('Slot', { ID: String(j), Mulai: slot.Mulai || '', Selesai: slot.Selesai || '', Tipe: 'Belajar', Hari: h, Setelah: '' }, true, () => shell()); };
  const kirim = async extra => {
    if (!extra.kosongkan && !keg() && (!$('#fg').value || !$('#fr').value)) { $('#fe').innerHTML = '<div class="err">⚠ Pilih guru dan ruang untuk mata pelajaran.</div>'; return; }
    const x = await api('jadwal.simpan', Object.assign({ hari: h, jam: j, rombelId: rb, mapelId: $('#fm').value, guruId: $('#fg').value, ruangId: $('#fr').value, cakupan: keg() ? $('#fa').value : 'kelas' }, extra));
    if (!x.success) { $('#fe').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; return; }
    el.remove(); toast(x.message); const jj = await api('jadwal.get'); if (jj.success) { S.j = jj.data.jadwal; S.terbit = jj.data.terbit; } shell(); };
  $('#fs').onclick = () => kirim({});
  $('#fb').onclick = () => el.remove();
  if (cur.ID) $('#fk').onclick = () => kirim({ kosongkan: true });
}
function master() {
  const t = S.tab, F = FIELDS[t], rid = r => r.ID + (t === 'Slot' ? '|' + (r.Hari || 'Semua') : '');
  const rows = (S.m[t] || []).slice(); if (t === 'Slot') rows.sort((a, b) => (a.Tipe === 'Istirahat') - (b.Tipe === 'Istirahat') || String(a.ID).localeCompare(String(b.ID), 'id', { numeric: true }) || (a.Hari || 'Semua').localeCompare(b.Hari || 'Semua'));
  const tampil = (r, f) => f === 'Hari' ? (r.Hari || 'Semua') : (f === 'Tipe' && r.Tipe === 'Istirahat' ? '☕ Istirahat' : r[f]);
  $('#pg').innerHTML = `<div class="card"><div class="top" style="margin-bottom:10px"><h2>Data Master</h2>${ub('master') ? '<button class="btn p" id="add">＋ Tambah</button>' : ''}</div>
  <div class="tabs">${Object.keys(FIELDS).map(k => `<button data-t="${k}" class="${t === k ? 'on' : ''}">${k}</button>`).join('')}</div>
  ${t === 'Mapel' ? '<p class="sub" style="margin-bottom:10px"><b>Jenis Kegiatan</b> (mis. Upacara Bendera, Ekskul): guru dan ruang opsional, tidak ikut deteksi bentrok maupun hitungan beban mengajar, dan bisa diterapkan ke semua kelas sekaligus dari Editor Jadwal.' + (ub('master') ? ' <button class="btn" id="kbw">＋ Tambahkan Kegiatan Bawaan</button>' : '') + '</p>' : ''}
  ${t === 'Slot' ? '<p class="sub" style="margin-bottom:10px"><b>Jam pelajaran:</b> Tipe Belajar, ID = nomor jam (mis. 9). <b>Khusus satu hari:</b> isi kolom Hari (mis. Senin untuk jam ke-9; kosong/Semua = berlaku setiap hari). <b>Istirahat:</b> Tipe Istirahat, ID bebas (mis. IST1), kolom Setelah = jam ke-berapa istirahat dimulai.</p>' : ''}
  <div class="tw"><table><thead><tr>${F.map(f => `<th>${f}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map(r => `<tr>${F.map(f => `<td>${esc(tampil(r, f))}</td>`).join('')}<td style="white-space:nowrap">${ub('master') ? `<button class="btn" data-e="${esc(rid(r))}">Ubah</button> <button class="btn d" data-x="${esc(rid(r))}">Hapus</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="9" class="sub">Belum ada data.</td></tr>'}</tbody></table></div></div>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.tab = b.dataset.t; master(); });
  if ($('#add')) $('#add').onclick = () => formMaster(t, t === 'Slot' ? { Tipe: 'Belajar', Hari: 'Semua' } : t === 'Mapel' ? { Jenis: 'Pelajaran' } : {}, true);
  if ($('#kbw')) $('#kbw').onclick = async () => { const x = await api('master.kegiatanBawaan'); toast(x.message, !x.success); if (x.success) { await segarMaster(); master(); } };
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => formMaster(t, rows.find(x => rid(x) === b.dataset.e), false));
  document.querySelectorAll('[data-x]').forEach(b => b.onclick = async () => { if (!confirm('Hapus data ini?')) return; const r = rows.find(x => rid(x) === b.dataset.x);
    const x = await api('master.hapus', { tabel: t, id: r.ID, hari: r.Hari || 'Semua' }); toast(x.message, !x.success); if (x.success) { await segarMaster(); master(); } });
}
function formMaster(t, row, baru, sesudah) {
  const el = document.createElement('div'), OPSI = t === 'Slot' ? { Tipe: ['Belajar', 'Istirahat'], Hari: ['Semua'].concat(HARI) } : t === 'Mapel' ? { Jenis: ['Pelajaran', 'Kegiatan'] } : {};
  el.className = 'bg';
  const kunci = f => !baru && (f === 'ID' || (t === 'Slot' && f === 'Hari'));
  el.innerHTML = `<div class="modal"><h2>${baru ? 'Tambah' : 'Ubah'} ${t}</h2>${FIELDS[t].map(f => OPSI[f] ? `<label>${f}</label><select data-f="${f}"${kunci(f) ? ' disabled' : ''}>${OPSI[f].map(o => `<option${(row[f] || OPSI[f][0]) === o ? ' selected' : ''}>${o}</option>`).join('')}</select>`
    : `<label>${f}${t === 'Slot' && f === 'Setelah' ? ' <span class="sub">(khusus Istirahat: jam ke-berapa)</span>' : ''}</label><input data-f="${f}" value="${esc(row[f])}"${kunci(f) ? ' readonly' : ''}${t === 'Slot' && /Mulai|Selesai/.test(f) ? ' placeholder="HH:MM"' : ''}>`).join('')}<div id="fe"></div>
  <div class="bar" style="margin:16px 0 0"><button class="btn p" id="ok">Simpan</button><button class="btn" id="bt">Batal</button></div></div>`;
  document.body.appendChild(el); $('#bt').onclick = () => el.remove();
  $('#ok').onclick = async () => { const d = {}; el.querySelectorAll('[data-f]').forEach(i => d[i.dataset.f] = i.value);
    const x = await api('master.simpan', { tabel: t, row: d }); if (!x.success) { $('#fe').innerHTML = `<div class="err">${esc(x.message)}</div>`; return; } el.remove(); toast(x.message); await segarMaster(); (sesudah || master)(); };
}
async function segarMaster() { const b = await api('boot'); if (b.success) S.m = b.data.master; }
async function rekap() {
  $('#pg').innerHTML = '<div class="card"><p class="sub">Memuat rekap…</p></div>';
  const x = await api('rekap'); if (!x.success) { $('#pg').innerHTML = `<div class="err">${esc(x.message)}</div>`; return; }
  const d = x.data, kls = { Melebihi: 'bad', Kurang: 'warn', Normal: 'ok' };
  $('#pg').innerHTML = `<div class="stats"><div class="stat"><small>Total Slot Mengajar</small><div>${d.total}</div></div>${Object.keys(d.tingkat).map(k => `<div class="stat"><small>Kelas ${esc(k)}</small><div>${d.tingkat[k]}</div></div>`).join('')}</div>
  <div class="card"><h2>Beban Mengajar Guru</h2><div class="tw"><table><thead><tr><th>Nama</th><th>Mapel</th><th>Total JP</th><th>Batas</th><th>Status</th></tr></thead><tbody>${d.guru.map(g => `<tr><td>${esc(g.nama)}</td><td>${esc(g.mapel)}</td><td><b>${g.total}</b></td><td>${g.batas}</td><td><span class="pill ${kls[g.status]}">${g.status === 'Melebihi' ? '⚠ ' : ''}${g.status}</span></td></tr>`).join('')}</tbody></table></div></div>`;
}
async function pengaturan() {
  $('#pg').innerHTML = `<div class="card"><h2>Login Google</h2><p class="sub" style="margin:6px 0">Isi OAuth Client ID agar guru dan staf bisa masuk dengan akun Google. Nilai tidak ditampilkan ulang.</p>
  <label>Google Client ID</label><input id="cid" type="password" autocomplete="off" placeholder="xxxx.apps.googleusercontent.com"><button class="btn p" id="sv" style="margin-top:12px">Simpan</button></div>
  <div class="card"><h2>Kop Sekolah & Penandatangan</h2><p class="sub" style="margin:6px 0 4px">Tampil di hasil cetak/PDF Jadwal Umum, Guru, dan Kelas. Pada unduhan Excel (CSV) kop berupa baris teks, karena CSV tidak dapat memuat gambar.</p>
  <label>Jenis kop untuk cetak / PDF</label><div class="bar" style="margin:0"><label style="margin:0"><input type="radio" name="km" value="teks" style="width:auto"${S.kop.mode !== 'gambar' ? ' checked' : ''}> Susun dari teks & logo</label><label style="margin:0"><input type="radio" name="km" value="gambar" style="width:auto"${S.kop.mode === 'gambar' ? ' checked' : ''}> Pakai gambar kop jadi</label></div>
  <h2 style="font-size:14px;margin-top:16px">A. Gambar Kop Jadi <span class="sub">(JPG/PNG — ukuran file otomatis dioptimalkan)</span></h2>
  <div class="bar"><input id="ki" type="file" accept="image/png,image/jpeg"><button class="btn d" id="kih" type="button">Hapus gambar kop</button></div>
  <div class="bar" style="align-items:flex-end"><div><label>Lebar (mm)</label><input id="kw" type="number" min="50" max="277" step="1" value="${Number(S.kop.imgW) || 270}"></div><div><label>Tinggi (mm)</label><input id="kt" type="number" min="5" max="150" step="1" value="${Number(S.kop.imgH) || ''}"></div><label style="margin:0 0 9px"><input type="checkbox" id="kr" style="width:auto"${Number(S.kop.imgH) > 0 ? '' : ' checked'}> Kunci rasio (tinggi otomatis)</label></div>
  <p class="sub">Lebar maksimal 277 mm (A4 landscape). Hilangkan centang "Kunci rasio" bila ingin mengatur tinggi sendiri; gambar akan ditarik mengikuti ukuran itu.</p>
  <h2 style="font-size:14px;margin-top:16px">B. Kop Susunan Teks & Logo</h2>
  ${[['instansi', 'Instansi / Dinas (opsional)', 'PEMERINTAH KABUPATEN …'], ['sekolah', 'Nama sekolah', 'SMP NEGERI …'], ['alamat', 'Alamat', ''], ['kontak', 'Telepon / email / situs', ''], ['kota', 'Kota penandatanganan', 'Denpasar']].map(f => `<label>${f[1]}</label><input data-kp="${f[0]}" maxlength="200" placeholder="${f[2]}" value="${esc(S.kop[f[0]])}">`).join('')}
  <div class="bar" style="align-items:flex-start;gap:24px;margin-top:6px"><div style="flex:1;min-width:230px"><label>Logo Kabupaten / Pemda <span class="sub">(tampil di kiri)</span></label><div class="bar"><input id="kb" type="file" accept="image/png,image/jpeg"><button class="btn d" id="kbh" type="button">Hapus</button></div></div>
  <div style="flex:1;min-width:230px"><label>Logo Sekolah <span class="sub">(tampil di kanan bila logo kabupaten ada)</span></label><div class="bar"><input id="kl" type="file" accept="image/png,image/jpeg"><button class="btn d" id="klh" type="button">Hapus</button></div></div>
  <div style="width:150px"><label>Tinggi logo (mm)</label><input id="kh2" type="number" min="8" max="40" step="1" value="${Number(S.kop.logoH) || 20}"></div></div>
  <h2 style="font-size:14px;margin-top:16px">Pratinjau Kop</h2><div id="kpv" class="kpv"></div>
  <div class="bar" style="align-items:flex-start;gap:24px;margin-top:10px"><div style="flex:1;min-width:220px"><h2 style="font-size:14px;margin-top:8px">Kiri — Kepala Sekolah</h2><label>Nama</label><input data-kp="kepsekNama" value="${esc(S.kop.kepsekNama)}"><label>NIP</label><input data-kp="kepsekNip" maxlength="30" value="${esc(S.kop.kepsekNip)}"></div>
  <div style="flex:1;min-width:220px"><h2 style="font-size:14px;margin-top:8px">Kanan — Wakil Kepala Sekolah Bidang Kurikulum</h2><label>Nama</label><input data-kp="wakaNama" value="${esc(S.kop.wakaNama)}"><label>NIP</label><input data-kp="wakaNip" maxlength="30" value="${esc(S.kop.wakaNip)}"></div></div>
  <button class="btn p" id="ks" style="margin-top:14px">💾 Simpan Kop Sekolah</button></div>
  <div class="card" id="ha"><p class="sub">Memuat hak akses…</p></div>
  <div class="card"><h2>Impor dari Spreadsheet Lama</h2><p class="sub" style="margin:6px 0">Membaca tab Guru, Mapel, Ruang, Rombel (judul kolom dikenali otomatis, wajib ada kolom ID/Kode). Tidak ada data yang dihapus dan aman diulang. Selalu mulai dengan Pratinjau.</p>
  <label>ID atau tautan spreadsheet sumber</label><input id="is" placeholder="https://docs.google.com/spreadsheets/d/…"><div class="bar" style="margin-top:12px"><button class="btn" id="ip">🔍 Pratinjau</button><button class="btn p" id="ij" disabled>Jalankan Impor</button></div><div id="ih"></div></div>`;
  $('#sv').onclick = async () => { const x = await api('rahasia.simpan', { kunci: 'GOOGLE_CLIENT_ID', nilai: $('#cid').value }); $('#cid').value = ''; toast(x.message, !x.success); };
  await muatKopGambar();
  const gb = {}, tg = k => gb[k] !== undefined ? gb[k] : (S.kopImg || {})[k] || '';
  let rasio = 0; const cm = () => document.querySelector('[name=km]:checked').value;
  const baca = () => { const kk = Object.assign({}, S.kop, { mode: cm(), imgW: +$('#kw').value || 270, imgH: $('#kr').checked ? 0 : (+$('#kt').value || 0), logoH: +$('#kh2').value || 20 }); document.querySelectorAll('[data-kp]').forEach(i => kk[i.dataset.kp] = i.value); return kk; };
  const hit = () => { $('#kt').disabled = $('#kr').checked; if ($('#kr').checked && rasio) $('#kt').value = Math.round((+$('#kw').value || 270) / rasio); };
  const pv = () => { hit(); $('#kpv').innerHTML = kopHtml(true, baca(), { logo: tg('logo'), logo2: tg('logo2'), img: tg('img') }) || '<span class="sub">Belum ada kop. Isi nama sekolah atau unggah gambar kop.</span>'; };
  const ukurAsli = () => { const u = tg('img'); if (!u) { rasio = 0; return; } const im = new Image(); im.onload = () => { rasio = im.width / im.height || 0; pv(); }; im.src = u; };
  const unggah = (id, kunci, maks, batas) => $(id).onchange = async e => { const f = e.target.files[0]; if (!f) return;
    try { const r = await kecilkanGambar(f, maks, batas); gb[kunci] = r.url; if (kunci === 'img') { rasio = r.w / r.h; $('#kr').checked = true; } pv(); } catch (x) { toast('Gambar tidak dapat diproses atau terlalu besar. Coba gambar lain.', 1); } };
  const hapus = (id, kunci, inp) => $(id).onclick = () => { gb[kunci] = ''; $(inp).value = ''; if (kunci === 'img') rasio = 0; pv(); };
  unggah('#ki', 'img', 1600, 190000); unggah('#kb', 'logo2', 220, 55000); unggah('#kl', 'logo', 220, 55000);
  hapus('#kih', 'img', '#ki'); hapus('#kbh', 'logo2', '#kb'); hapus('#klh', 'logo', '#kl');
  document.querySelectorAll('[data-kp],[name=km],#kw,#kt,#kr,#kh2').forEach(i => i.oninput = i.onchange = pv); ukurAsli(); pv();
  $('#ks').onclick = async () => { const k = baca(), d = { mode: k.mode, imgW: k.imgW, imgH: k.imgH, logoH: k.logoH };
    document.querySelectorAll('[data-kp]').forEach(i => d[i.dataset.kp] = i.value); ['logo', 'logo2', 'img'].forEach(x => { if (gb[x] !== undefined) d[x] = gb[x]; });
    const r = await api('kop.simpan', d); toast(r.message, !r.success);
    if (r.success) { S.kop = r.data; Object.keys(gb).forEach(x => delete gb[x]); S.kopImgV = null; try { localStorage.removeItem('gs_kopimg'); } catch (e) {} await muatKopGambar(); ukurAsli(); pv(); } };
  const tampil = (h, terap) => `<div class="tw" style="margin-top:12px"><table><thead><tr><th>Tabel</th><th>Baru</th><th>Diubah</th><th>Dilewati</th><th>Catatan</th></tr></thead><tbody>${Object.keys(h).map(t => `<tr><td><b>${t}</b></td><td>${h[t].baru ?? '–'}</td><td>${h[t].ubah ?? '–'}</td><td>${h[t].lewat ?? '–'}</td><td>${h[t].ada === false ? '<span class="pill">Tab tidak ditemukan</span>' : h[t].err ? `<span class="pill bad">${esc(h[t].err)}</span>` : `<span class="pill ${terap ? 'ok' : 'info'}">${terap ? 'Tersimpan' : 'Siap'}</span>`}</td></tr>`).join('')}</tbody></table></div>`;
  $('#ip').onclick = async () => { const x = await api('impor.preview', { sumberId: $('#is').value }); $('#ij').disabled = true;
    if (!x.success) { $('#ih').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; return; } $('#ih').innerHTML = tampil(x.data.hasil, false); $('#ij').disabled = false; };
  $('#ij').onclick = async () => { if (!confirm('Jalankan impor sekarang? Data dengan ID sama akan diperbarui.')) return; const x = await api('impor.jalankan', { sumberId: $('#is').value });
    if (!x.success) { $('#ih').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; return; } $('#ih').innerHTML = tampil(x.data.hasil, true); $('#ij').disabled = true; await segarMaster(); toast('Impor selesai.'); };
  const a = await api('akses.get'); if (!a.success) { $('#ha').innerHTML = `<div class="err">${esc(a.message)}</div>`; return; }
  const { peran, fitur, matriks } = a.data, P = peran.filter(p => p !== 'ADMIN');
  $('#ha').innerHTML = `<h2>Hak Akses per Peran</h2><p class="sub" style="margin:6px 0 10px"><b>Lihat</b> = menu tampil. <b>Ubah</b> = boleh menyimpan (otomatis ikut Lihat). Admin selalu penuh. Aturan ini dicek di server, bukan hanya disembunyikan.</p>
  <div class="tw"><table><thead><tr><th>Fitur</th>${P.map(p => `<th colspan="2" style="text-align:center">${p}</th>`).join('')}</tr><tr><th></th>${P.map(() => '<th>Lihat</th><th>Ubah</th>').join('')}</tr></thead><tbody>${Object.keys(fitur).map(f => `<tr><td>${esc(fitur[f].label)}</td>${P.map(p => ['lihat', 'ubah'].map(m => fitur[f][m] ? `<td><input type="checkbox" style="width:auto" data-a="${p}.${f}.${m}"${matriks[p][f][m] ? ' checked' : ''}></td>` : '<td class="sub">–</td>').join('')).join('')}</tr>`).join('')}</tbody></table></div><button class="btn p" id="hs" style="margin-top:12px">Simpan Hak Akses</button>`;
  document.querySelectorAll('[data-a$=".ubah"]').forEach(c => c.onchange = () => { if (!c.checked) return; const l = document.querySelector(`[data-a="${c.dataset.a.replace(/ubah$/, 'lihat')}"]`); if (l) l.checked = true; });
  $('#hs').onclick = async () => { const m = {}; document.querySelectorAll('[data-a]').forEach(c => { const [pp, f, k] = c.dataset.a.split('.'); const o = (m[pp] = m[pp] || {}); (o[f] = o[f] || { lihat: false, ubah: false })[k] = c.checked; });
    const r = await api('akses.simpan', { matriks: m }); toast(r.message, !r.success); };
}

// ---------- Revisi Cepat ----------
async function revisi() {
  const sl = slots(), hari = new Date().toISOString().slice(0, 10), jo = (id, v) => sl.map(x => `<option value="${esc(x.ID)}"${String(x.ID) === v ? ' selected' : ''}>Jam ke-${esc(x.ID)} (${esc(x.Mulai)})</option>`).join('');
  $('#pg').innerHTML = `<div class="top"><div><h1 style="font-size:20px">Revisi Cepat</h1><span class="sub">Atur penggantian guru berhalangan dan pantau riwayat revisi.</span></div></div>
  <div class="card"><h2>Form Guru Berhalangan</h2><label>Guru</label><select id="rg">${opts((S.m.Guru || []).filter(x => x.Status !== 'Mutasi'), '', x => x.Nama + ' — ' + x.Mapel)}</select>
  <label>Tanggal</label><input id="rt" type="date" value="${hari}"><div class="bar" style="margin:0"><div style="flex:1"><label>Dari jam</label><select id="ra">${jo('', '1')}</select></div><div style="flex:1"><label>Sampai jam</label><select id="rz">${jo('', '1')}</select></div></div>
  <label>Alasan berhalangan</label><input id="rl" maxlength="200" placeholder="mis. Rapat MGMP"><button class="btn p" id="rc" style="margin-top:14px">🔍 Cari Guru Pengganti</button><div id="rh"></div></div>
  <div class="card"><h2>Riwayat Revisi</h2><div id="rr" class="sub">Memuat…</div></div>`;
  const dat = () => ({ guruId: $('#rg').value, tanggal: $('#rt').value, jamDari: $('#ra').value, jamSampai: $('#rz').value, alasan: $('#rl').value });
  const muat = async () => { const x = await api('revisi.list'); const kl = { Terbit: 'ok', 'Perlu Revisi': 'warn' };
    $('#rr').innerHTML = x.success && x.data.length ? `<div class="tw"><table><thead><tr><th>Tanggal</th><th>Guru</th><th>Jam</th><th>Pengganti</th><th>Status</th></tr></thead><tbody>${x.data.map(r => `<tr><td>${esc(r.Tanggal)}</td><td>${esc(nm('Guru', r.GuruID))}<br><span class="sub">${esc(r.Alasan)}</span></td><td>${esc(r.JamDari)}–${esc(r.JamSampai)}</td><td>${r.PenggantiID ? esc(nm('Guru', r.PenggantiID)) : '–'}</td><td><span class="pill ${kl[r.Status] || ''}">${esc(r.Status)}</span></td></tr>`).join('')}</tbody></table></div>` : 'Belum ada revisi.'; };
  const simpan = async pid => { const x = await api('revisi.simpan', Object.assign(dat(), { penggantiId: pid })); toast(x.message, !x.success); if (x.success) { $('#rh').innerHTML = ''; muat(); } else $('#rh').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; };
  $('#rc').onclick = async () => { const x = await api('revisi.cari', dat()); if (!x.success) { $('#rh').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; return; }
    const d = x.data; $('#rh').innerHTML = `<p class="sub" style="margin-top:14px">${esc(d.hari)} • ${d.terdampak} jam mengajar terdampak • <b>${d.kandidat.length}</b> guru tersedia</p>${d.kandidat.map(k => `<div class="bar" style="justify-content:space-between;border:1px solid var(--bd);border-radius:12px;padding:10px 12px;margin-top:8px"><div><b>${esc(k.nama)}</b> ${k.sejenis ? '<span class="pill ok">✓ Mapel sejenis</span>' : '<span class="pill info">Mapel lain</span>'}<br><span class="sub">${esc(k.mapel)} • kosong pada jam tersebut</span></div><button class="btn" data-pg="${esc(k.id)}">Pilih</button></div>`).join('')}<button class="btn d" id="np" style="margin-top:10px">Simpan tanpa pengganti</button>`;
    document.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => simpan(b.dataset.pg)); $('#np').onclick = () => simpan(''); };
  muat();
}
// ---------- Notifikasi ----------
async function notif() {
  $('#pg').innerHTML = '<div class="card"><p class="sub">Memuat…</p></div>';
  const [c, q] = await Promise.all([api('notif.config'), api('notif.queue')]); if (!c.success) { $('#pg').innerHTML = `<div class="err">${esc(c.message)}</div>`; return; }
  const d = c.data, kl = { Terkirim: 'ok', Gagal: 'bad', Antri: 'warn' };
  $('#pg').innerHTML = `<div class="top"><h1 style="font-size:20px">Notifikasi WhatsApp & Email</h1></div>
  <div class="card"><h2>Konfigurasi</h2><div class="bar" style="margin-top:12px"><label style="margin:0"><input type="checkbox" id="nw" style="width:auto"${d.waAktif ? ' checked' : ''}> WhatsApp aktif</label><label style="margin:0"><input type="checkbox" id="ne" style="width:auto"${d.emailAktif ? ' checked' : ''}> Email aktif <span class="sub">(sisa kuota ${d.sisaEmail})</span></label></div>
  <label>Token Fonnte ${d.tokenAda ? `<span class="pill ok">tersimpan ${esc(d.tokenSamar)}</span>` : '<span class="pill warn">belum diisi</span>'}</label><input id="nt" type="password" autocomplete="off" placeholder="Kosongkan = tidak berubah • ketik __HAPUS__ untuk menghapus">
  <label>Nama institusi</label><input id="ni" value="${esc(d.institusi)}"><label>URL aplikasi (untuk {link})</label><input id="nu" value="${esc(d.appUrl)}" placeholder="https://username.github.io/nama-repo/">
  <h2 style="margin-top:18px">Matriks notifikasi otomatis</h2><div class="tw"><table><thead><tr><th>Kejadian</th><th>WA</th><th>Email</th></tr></thead><tbody>${Object.keys(d.matriks).map(k => `<tr><td>${esc(d.matriks[k].label)}</td><td><input type="checkbox" data-m="${k}.wa" style="width:auto"${d.matriks[k].wa ? ' checked' : ''}></td><td><input type="checkbox" data-m="${k}.email" style="width:auto"${d.matriks[k].email ? ' checked' : ''}></td></tr>`).join('')}</tbody></table></div>
  <button class="btn p" id="ns" style="margin-top:14px">💾 Simpan Konfigurasi</button></div>
  <div class="card"><h2>Kirim Pesan Uji</h2><div class="bar" style="margin-top:10px"><select id="tk"><option value="WA">WhatsApp</option><option value="EMAIL">Email</option></select><input id="tt" placeholder="08xxxxxxxxxx / email"><button class="btn" id="tg">Kirim Tes</button></div></div>
  <div class="card"><div class="top" style="margin-bottom:10px"><h2>Antrean (100 terakhir)</h2><button class="btn" id="np">Proses Sekarang</button></div>${q.success ? `<p class="sub">Antri ${q.data.hitung.Antri} • Terkirim ${q.data.hitung.Terkirim} • Gagal ${q.data.hitung.Gagal}</p><div class="tw"><table><thead><tr><th>Waktu</th><th>Kanal</th><th>Tujuan</th><th>Kejadian</th><th>Status</th></tr></thead><tbody>${q.data.rows.map(r => `<tr><td>${esc(String(r.Dibuat).slice(0, 16).replace('T', ' '))}</td><td>${esc(r.Kanal)}</td><td>${esc(r.Tujuan)}</td><td>${esc(r.Event)}</td><td><span class="pill ${kl[r.Status] || ''}" title="${esc(r.Respon)}">${esc(r.Status)}</span></td></tr>`).join('') || '<tr><td colspan="5" class="sub">Belum ada pesan.</td></tr>'}</tbody></table></div>` : ''}</div>`;
  $('#ns').onclick = async () => { const mx = {}; document.querySelectorAll('[data-m]').forEach(i => { const [k, f] = i.dataset.m.split('.'); (mx[k] = mx[k] || {})[f] = i.checked; });
    const x = await api('notif.configSave', { waAktif: $('#nw').checked, emailAktif: $('#ne').checked, token: $('#nt').value.trim(), institusi: $('#ni').value, appUrl: $('#nu').value, matriks: mx }); $('#nt').value = ''; toast(x.success ? 'Konfigurasi tersimpan.' : x.message, !x.success); if (x.success) notif(); };
  $('#tg').onclick = async () => { const x = await api('notif.test', { kanal: $('#tk').value, tujuan: $('#tt').value }); toast(x.message, !x.success); if (x.success) notif(); };
  $('#np').onclick = async () => { const x = await api('notif.proses'); toast(x.message, !x.success); notif(); };
}

// ---------- CRM & Blast ----------
async function crm() {
  const t = S.ct, tab = (k, l) => `<button data-ct="${k}" class="${t === k ? 'on' : ''}">${l}</button>`;
  $('#pg').innerHTML = `<div class="top"><h1 style="font-size:20px">CRM Kontak & Blast WhatsApp</h1></div><div class="tabs">${tab('kontak', '👥 Kontak')}${tab('blast', '📣 Blast')}</div><div id="cb"></div>`;
  document.querySelectorAll('[data-ct]').forEach(b => b.onclick = () => { S.ct = b.dataset.ct; crm(); });
  t === 'kontak' ? crmKontak() : crmBlast();
}
async function crmKontak() {
  const x = await api('crm.list', S.cr); if (!x.success) { $('#cb').innerHTML = `<div class="err">${esc(x.message)}</div>`; return; }
  const d = x.data, st = d.stat, hal = Math.ceil(d.total / d.per) || 1;
  $('#cb').innerHTML = `<div class="stats"><div class="stat"><small>Total Kontak</small><div>${st.total}</div></div><div class="stat"><small>WA Valid</small><div>${st.wa}</div></div><div class="stat"><small>Email Valid</small><div>${st.email}</div></div><div class="stat"><small>Opt-out</small><div>${st.optout}</div></div></div>
  <div class="card"><div class="bar"><input id="cq" placeholder="Cari nama, email, atau nomor…" value="${esc(S.cr.cari)}"><select id="cs"><option value="">Semua segmen</option>${Object.keys(d.segmen).map(k => `<option${S.cr.segmen === k ? ' selected' : ''} value="${esc(k)}">${esc(k)} (${d.segmen[k]})</option>`).join('')}</select><button class="btn" id="cy">↻ Sinkron dari Guru</button><button class="btn" id="ci">⬆ Impor</button></div>
  <div class="tw"><table><thead><tr><th></th><th>Nama</th><th>WhatsApp</th><th>Email</th><th>Segmen</th><th>Status</th></tr></thead><tbody>${d.rows.map(k => `<tr><td><input type="checkbox" style="width:auto" data-k="${esc(k.ID)}"${S.pilih[k.ID] ? ' checked' : ''}></td><td><b>${esc(k.Nama)}</b></td><td>${esc(k.NoWA) || '<span class="sub">–</span>'}</td><td>${esc(k.Email) || '<span class="sub">–</span>'}</td><td><span class="pill info">${esc(k.Segmen)}</span></td><td><button class="btn ${k.OptOut === 'YA' ? 'd' : ''}" data-o="${esc(k.ID)}" data-v="${k.OptOut === 'YA' ? 0 : 1}">${k.OptOut === 'YA' ? '⛔ Opt-out' : 'Aktif'}</button></td></tr>`).join('') || '<tr><td colspan="6" class="sub">Belum ada kontak. Klik Sinkron atau Impor.</td></tr>'}</tbody></table></div>
  <div class="bar" style="margin:12px 0 0;justify-content:space-between"><span class="sub">${d.total} kontak • halaman ${d.halaman}/${hal} • ${Object.keys(S.pilih).length} dipilih untuk blast</span><span><button class="btn" id="pv"${d.halaman <= 1 ? ' disabled' : ''}>‹</button> <button class="btn" id="nx"${d.halaman >= hal ? ' disabled' : ''}>›</button></span></div></div>`;
  let tm; $('#cq').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { S.cr.cari = e.target.value; S.cr.halaman = 1; crmKontak(); }, 350); };
  $('#cs').onchange = e => { S.cr.segmen = e.target.value; S.cr.halaman = 1; crmKontak(); };
  $('#pv').onclick = () => { S.cr.halaman--; crmKontak(); }; $('#nx').onclick = () => { S.cr.halaman++; crmKontak(); };
  document.querySelectorAll('[data-k]').forEach(c => c.onchange = () => { c.checked ? S.pilih[c.dataset.k] = 1 : delete S.pilih[c.dataset.k]; });
  document.querySelectorAll('[data-o]').forEach(b => b.onclick = async () => { const r = await api('crm.save', { id: b.dataset.o, optOut: b.dataset.v === '1' }); toast(r.message, !r.success); crmKontak(); });
  $('#cy').onclick = async () => { const r = await api('crm.sync'); toast(r.message, !r.success); crmKontak(); };
  $('#ci').onclick = () => { const el = document.createElement('div'); el.className = 'bg';
    el.innerHTML = `<div class="modal"><h2>Impor Kontak</h2><p class="sub">Satu baris satu kontak: <b>Nama|08xxxxxxxxxx|email|Segmen</b> (email dan segmen boleh kosong; maks. 500 baris).</p><label>Data</label><textarea id="it" rows="8" style="width:100%;border:1px solid var(--bd);border-radius:8px;padding:9px 12px;font:inherit" placeholder="Ibu Sari|081234567890|sari@mail.com|Wali"></textarea><div class="bar" style="margin:14px 0 0"><button class="btn p" id="ik">Impor</button><button class="btn" id="ib">Batal</button></div></div>`;
    document.body.appendChild(el); $('#ib').onclick = () => el.remove();
    $('#ik').onclick = async () => { const r = await api('crm.import', { teks: $('#it').value }); toast(r.message, !r.success); if (r.success) { el.remove(); crmKontak(); } }; };
}
async function crmBlast() {
  const x = await api('blast.list'), sel = Object.keys(S.pilih).length, kl = { Selesai: 'ok', Berjalan: 'warn', Dihentikan: '' };
  $('#cb').innerHTML = `<div class="card"><h2>Buat Blast</h2><p class="sub" style="margin:6px 0">Penerima: ${sel ? `<b>${sel} kontak terpilih</b>` : 'semua kontak sesuai filter di tab Kontak'}. Nomor tidak valid, ganda, dan opt-out dilewati otomatis.</p>
  <label>Judul internal</label><input id="bj" maxlength="80"><label>Pesan <span class="sub">— gunakan {nama} dan {institusi}</span></label><textarea id="bp" rows="5" maxlength="1000" style="width:100%;border:1px solid var(--bd);border-radius:8px;padding:9px 12px;font:inherit"></textarea>
  <label>Ukuran batch per menit</label><select id="bu"><option>10</option><option selected>20</option><option>50</option></select><p class="sub" style="margin-top:6px">Tips anti-blokir: mulai dari batch 10 dan hindari mengirim tautan yang sama ke banyak nomor sekaligus.</p>
  <button class="btn p" id="bm" style="margin-top:12px">🚀 Mulai Blast</button></div>
  <div class="card"><div class="top" style="margin-bottom:8px"><h2>Riwayat Blast</h2><button class="btn" id="br">↻ Segarkan</button></div><div class="tw"><table><thead><tr><th>Judul</th><th>Progres</th><th>Status</th><th></th></tr></thead><tbody>${x.success ? x.data.map(b => `<tr><td>${esc(b.judul)}<br><span class="sub">${esc(String(b.dibuat).slice(0, 16).replace('T', ' '))}</span></td><td>${b.terkirim}/${b.total} terkirim • ${b.gagal} gagal • ${b.sisa} sisa</td><td><span class="pill ${kl[b.status] || ''}">${b.status}</span></td><td>${b.status === 'Berjalan' ? `<button class="btn d" data-bs="${esc(b.id)}">Hentikan</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="4" class="sub">Belum ada blast.</td></tr>' : ''}</tbody></table></div></div>`;
  $('#br').onclick = crmBlast;
  $('#bm').onclick = async () => { if (!confirm('Mulai blast WhatsApp sekarang?')) return;
    const r = await api('blast.create', Object.assign({ judul: $('#bj').value, pesan: $('#bp').value, ukuran: Number($('#bu').value) }, sel ? { ids: Object.keys(S.pilih) } : { cari: S.cr.cari, segmen: S.cr.segmen })); toast(r.message, !r.success); if (r.success) { S.pilih = {}; crmBlast(); } };
  document.querySelectorAll('[data-bs]').forEach(b => b.onclick = async () => { const r = await api('blast.stop', { id: b.dataset.bs }); toast(r.message, !r.success); crmBlast(); });
}

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
S.token ? mulai() : login();
})();
