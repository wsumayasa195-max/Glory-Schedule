(function () {
'use strict';
const CFG = window.APP_CONFIG || {}, $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], SEMUA = ['ADMIN', 'KEPSEK', 'GURU', 'SISWA'];
const MENU = [['beranda', 'Beranda', 'home', null], ['umum', 'Jadwal Umum', 'cols', 'jadwal'], ['guru', 'Jadwal Guru', 'user', 'jadwalGuru'], ['kelas', 'Jadwal Kelas', 'cap', 'jadwal'],
  ['editor', 'Editor Jadwal', 'pen', 'editor'], ['master', 'Data Master', 'db', 'master'], ['impor', 'Impor Excel', 'up', 'master'], ['revisi', 'Revisi Cepat', 'rev', 'revisi'], ['rekap', 'Rekap Beban', 'bar', 'rekap'],
  ['crm', 'CRM & Blast', 'users', 'crm'], ['notif', 'Notifikasi', 'msg', 'notif'], ['pengguna', 'Pengguna & Login', 'key', '#admin'], ['set', 'Pengaturan', 'cog', '#admin']];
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
  up: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
  key: '<path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>',
  ok: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>'
};
function ico(n) { return `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n] || ''}</svg>`; }

const bisa = m => !m[3] || (m[3] === '#admin' ? S.me.role === 'ADMIN' : !!((S.akses[m[3]] || {}).lihat));
const ub = f => !!((S.akses[f] || {}).ubah);
const FIELDS = { Guru: ['ID', 'Nama', 'Mapel', 'BatasJam', 'Status', 'NoHP', 'Email'], Mapel: ['ID', 'Nama', 'Tingkat', 'JamPerMinggu', 'RuangKhusus', 'Jenis', 'MaksKelas'],
  Ruang: ['ID', 'Nama', 'Jenis', 'Kapasitas'], Rombel: ['ID', 'Tingkat', 'WaliKelas', 'RuangID'], Slot: ['ID', 'Mulai', 'Selesai', 'Tipe', 'Hari', 'Setelah'] };
const S = { token: '', me: null, m: null, j: [], page: 'beranda', sel: {}, tab: 'Guru', hari: 'Senin', akses: {}, kop: {}, um: 'hari', tk: 'Semua', ct: 'kontak', cr: { cari: '', segmen: '', halaman: 1 }, pilih: {} };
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
  ({ beranda, umum, guru, kelas, editor, master, impor, rekap, revisi, notif, crm, pengguna, set: pengaturan }[S.page] || beranda)();
}

// ---------- grid ----------
function barisMingguan() {            // baris tabel mingguan: jam berurutan; istirahat diletakkan sesuai 'Setelah' (posisinya boleh berbeda antar hari)
  const all = S.m.Slot || [], jamIds = [...new Set(all.filter(x => x.Tipe !== 'Istirahat').map(x => String(x.ID)))].sort((a, b) => a - b), bm = new Map();
  all.filter(x => x.Tipe === 'Istirahat').forEach(x => { const k = x.ID + '|' + x.Setelah; if (!bm.has(k)) bm.set(k, { t: 'ist', ID: x.ID, Setelah: String(x.Setelah) }); });
  const bl = [...bm.values()].sort((a, b) => String(a.ID).localeCompare(String(b.ID), 'id', { numeric: true })), out = [];
  jamIds.forEach(j => { out.push({ t: 'jam', ID: j }); bl.filter(b => b.Setelah === j).forEach(b => out.push(b)); });
  return out.concat(bl.filter(b => !jamIds.includes(b.Setelah)));
}
function petaSlot() { const perJam = {}, perIst = {}; HARI.forEach(d => { perJam[d] = {}; perIst[d] = {}; slotDay(d).forEach(x => { if (x.Tipe === 'Istirahat') perIst[d][x.ID + '|' + x.Setelah] = x; else perJam[d][x.ID] = x; }); }); return { perJam, perIst }; }
const samaWaktu = a => a.every(x => x.Mulai === a[0].Mulai && x.Selesai === a[0].Selesai), nomorIst = id => String(id).replace(/\D/g, '') || id;
function gridMingguan(f, v, edit, mode) {
  if (!v) return '<p class="sub">Belum ada data untuk dipilih.</p>';
  const { perJam, perIst } = petaSlot();
  let h = '<div class="tw"><table class="grid"><thead><tr><th>Jam</th>' + HARI.map(x => `<th>${x}</th>`).join('') + '</tr></thead><tbody>';
  barisMingguan().forEach(b => {
    if (b.t === 'ist') {
      const k = b.ID + '|' + b.Setelah, ds = HARI.map(d => perIst[d][k]), ada = ds.filter(Boolean), seragam = ada.length > 0 && samaWaktu(ada), lab = 'Istirahat ' + nomorIst(b.ID);
      h += `<tr class="brk"><td><b>${esc(lab)}</b><br><span class="sub">${seragam ? esc(ada[0].Mulai + '–' + ada[0].Selesai) : 'waktu per hari'}</span></td>` +
        (seragam && ada.length === HARI.length ? `<td colspan="${HARI.length}"><div class="band ist"><b>${esc(lab)} (${mnt(ada[0].Selesai) - mnt(ada[0].Mulai)} menit)</b> ${esc(ada[0].Mulai)}–${esc(ada[0].Selesai)}</div></td>`
          : ds.map(x => x ? `<td><div class="band ist"><b>${esc(lab)}</b><br>${esc(x.Mulai)}–${esc(x.Selesai)}</div></td>` : '<td><div class="cell tutup">–</div></td>').join('')) + '</tr>';
      return;
    }
    const ds = HARI.map(d => perJam[d][b.ID]), ada = ds.filter(Boolean), seragam = !ada.length || samaWaktu(ada);
    h += `<tr><td><b>Jam ${esc(b.ID)}</b><br><span class="sub">${ada.length ? (seragam ? esc(ada[0].Mulai + '–' + ada[0].Selesai) : 'waktu per hari') : ''}</span></td>`;
    HARI.forEach((d, i) => {
      const sd = ds[i], rs = f === 'GuruID' ? S.j.filter(x => x.Hari === d && String(x.Jam) === String(b.ID) && x.GuruID === v) : [], r = rs[0] || cari(d, b.ID, f, v), tag = edit ? 'button' : 'div', at = edit ? ` data-h="${d}" data-j="${esc(b.ID)}"` : '';
      if (!sd && !r) { h += '<td><div class="cell tutup">–</div></td>'; return; }
      const wkt = sd && !seragam ? `<br><span class="pill info">${esc(sd.Mulai)}–${esc(sd.Selesai)}</span>` : '';      // waktu tampil di SETIAP sel bila antar hari berbeda
      if (!r) { h += `<td><${tag} class="cell kosong"${at}>${edit ? '＋' : 'Kosong'}${wkt}</${tag}></td>`; return; }
      const l2x = [mode === 'guru' ? (rs.length > 1 ? rs.map(x => nm('Rombel', x.RombelID, 'ID')).join(' + ') : nm('Rombel', r.RombelID, 'ID')) : (r.GuruID ? nm('Guru', r.GuruID) : ''), r.RuangID ? nm('Ruang', r.RuangID) : ''].filter(Boolean).join(' • ');
      h += `<td><${tag} class="cell ${warna(r.MapelID)}"${at}><b>${esc(nm('Mapel', r.MapelID))}</b><span>${esc(l2x) || '&nbsp;'}</span>${wkt}${rs.length > 1 ? `<br><span class="pill ok">${rs.length} kelas bersamaan</span>` : ''}${(rs.length ? rs.some(x => x.Status === 'Draf') : r.Status === 'Draf') ? '<br><span class="pill">Draf</span>' : ''}</${tag}></td>`;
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
  const { perJam, perIst } = petaSlot();
  return [['Jam'].concat(HARI)].concat(barisMingguan().map(b => {
    if (b.t === 'ist') { const k = b.ID + '|' + b.Setelah, ds = HARI.map(d => perIst[d][k]), ada = ds.filter(Boolean);
      return ['Istirahat ' + nomorIst(b.ID) + (ada.length ? ' (' + (mnt(ada[0].Selesai) - mnt(ada[0].Mulai)) + ' menit)' : '')].concat(ds.map(x => x ? 'Istirahat ' + x.Mulai + '-' + x.Selesai : '')); }
    const ds = HARI.map(d => perJam[d][b.ID]), ada = ds.filter(Boolean), seragam = !ada.length || samaWaktu(ada);
    return ['Jam ' + b.ID + (ada.length ? (seragam ? ' (' + ada[0].Mulai + '-' + ada[0].Selesai + ')' : ' (waktu per hari)') : '')].concat(HARI.map((d, i) => { const rs = f === 'GuruID' ? S.j.filter(x => x.Hari === d && String(x.Jam) === String(b.ID) && x.GuruID === v) : [], r = rs[0] || cari(d, b.ID, f, v), sd = ds[i], wk = sd && !seragam ? ' [' + sd.Mulai + '-' + sd.Selesai + ']' : '';
      return r ? [nm('Mapel', r.MapelID), [mode === 'guru' ? (rs.length > 1 ? rs.map(x => nm('Rombel', x.RombelID, 'ID')).join(' + ') : nm('Rombel', r.RombelID, 'ID')) : (r.GuruID ? nm('Guru', r.GuruID) : '')].filter(Boolean).join('')].filter(Boolean).join(' — ') + (r.RuangID ? ' (' + nm('Ruang', r.RuangID) + ')' : '') + wk : (sd ? wk.trim() : '—'); }));
  }));
}
const TOMBOL = '<div class="bar"><button class="btn" data-dl>⬇ Unduh Excel (CSV)</button><button class="btn" data-pr>🖨 Cetak / Simpan PDF</button></div>';
function bindUnduh(nama, rowsFn, infoFn) { const d = document.querySelector('[data-dl]'), p = document.querySelector('[data-pr]'); if (d) d.onclick = () => unduhCSV(nama(), denganKop(rowsFn(), nama().replace(/_/g, ' '), infoFn ? infoFn() : [])); if (p) p.onclick = () => window.print(); }

// ---------- Kop sekolah & tanda tangan (cetak PDF / unduh Excel) ----------
const tglID = () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
function kopHtml(pv, kk, im) {                       // pv=true → pratinjau di layar; selain itu hanya tampil saat cetak
  const k = kk || S.kop || {}, g = im || S.kopImg || {}, c = pv ? 'pv' : 'po';
  if (k.mode === 'gambar' && g.img) return `<div class="${c} kopimg"><img src="${esc(g.img)}" alt="Kop sekolah" style="width:min(${Number(k.imgW) || 270}mm,100%);height:auto${Number(k.imgH) > 0 ? ';aspect-ratio:' + (Number(k.imgW) || 270) + ' / ' + Number(k.imgH) : ''}"></div>`;   // lebar dibatasi lebar kertas, rasio tetap
  if (!k.sekolah && !k.instansi && !g.logo && !g.logo2) return '';
  const lh = Number(k.logoH) || 20, pic = u => u ? `<img src="${esc(u)}" style="height:${lh}mm;width:auto" alt="">` : '';
  const kiri = g.logo2 || g.logo, kanan = g.logo2 && g.logo ? g.logo : '';      // kabupaten di kiri, sekolah di kanan
  return `<div class="${c} kop">${pic(kiri)}<div class="kt">${k.instansi ? `<div>${esc(k.instansi)}</div>` : ''}<b>${esc(k.sekolah)}</b>${k.alamat ? `<div>${esc(k.alamat)}</div>` : ''}${k.kontak ? `<div>${esc(k.kontak)}</div>` : ''}</div>${pic(kanan)}</div>`;
}
async function muatKopGambar() {                      // gambar kop/logo diambil sekali, lalu disimpan di peramban per versi
  const a = (S.kop || {}).ada || {}, v = String((S.kop || {}).v || '');
  if (!Object.values(a).some(Boolean)) { S.kopImg = {}; return; }
  if (S.kopImg && S.kopImgV === v) return;
  try { const c = JSON.parse(localStorage.getItem('gs_kopimg') || 'null'); if (c && c.v === v) { S.kopImg = c.d; S.kopImgV = v; return; } } catch (e) {}
  const r = await api('kop.gambar');
  if (r.success) { S.kopImg = r.data; S.kopImgV = v; try { localStorage.setItem('gs_kopimg', JSON.stringify({ v, d: r.data })); } catch (e) {} }
}
function ttdHtml(pv, kk, im) {          // kiri: Kepala Sekolah (+ cap bila dipilih) • kanan: Waka Kurikulum
  const k = kk || S.kop || {}, g = im || S.kopImg || {}, c = pv ? 'pv' : 'po';
  if (!k.kepsekNama && !k.wakaNama && !g.ttd1 && !g.ttd2 && !g.cap) return '';
  const cap = pos => g.cap && (k.capPos || 'kiri') === pos ? `<img class="cap" src="${esc(g.cap)}" alt="Cap sekolah" style="width:${Number(k.capW) || 32}mm;margin-left:${Number(k.capX) || 0}mm;margin-top:${Number(k.capY) || 0}mm">` : '';
  const sig = (u, w) => u ? `<img class="sig" src="${esc(u)}" alt="Tanda tangan" style="width:${Number(w) || 35}mm">` : '';
  return `<div class="${c} ttd"><div class="tb"><p>Mengetahui,<br>Kepala Sekolah</p><div class="sp">${sig(g.ttd1, k.ttd1W)}${cap('kiri')}</div><b><u>${esc(k.kepsekNama)}</u></b><br>NIP. ${esc(k.kepsekNip)}</div><div class="tb"><p>${esc(k.kota ? k.kota + ', ' : '')}${tglID()}<br>Wakil Kepala Sekolah Bidang Kurikulum</p><div class="sp">${sig(g.ttd2, k.ttd2W)}${cap('kanan')}</div><b><u>${esc(k.wakaNama)}</u></b><br>NIP. ${esc(k.wakaNip)}</div></div>`;
}
function muatGambar(file) { return new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => ok(im); im.src = r.result; }; r.readAsDataURL(file); }); }
function hapusLatar(x, w, h, kuat) {      // jadikan warna latar (rata-rata 4 sudut) transparan; kuat 0–100 = toleransi warna
  const d = x.getImageData(0, 0, w, h), p = d.data, ps = Math.max(1, Math.min(5, w, h));
  let R = 0, G = 0, B = 0, n = 0;
  [[0, 0], [w - ps, 0], [0, h - ps], [w - ps, h - ps]].forEach(q => { for (let yy = 0; yy < ps; yy++) for (let xx = 0; xx < ps; xx++) { const i = ((q[1] + yy) * w + q[0] + xx) * 4; R += p[i]; G += p[i + 1]; B += p[i + 2]; n++; } });
  R /= n; G /= n; B /= n;
  const tol = kuat * 2.2, fe = 30;
  for (let i = 0; i < p.length; i += 4) {
    const dist = Math.hypot(p[i] - R, p[i + 1] - G, p[i + 2] - B);
    if (dist <= tol) p[i + 3] = 0; else if (dist < tol + fe) p[i + 3] = Math.round(p[i + 3] * (dist - tol) / fe);
  }
  x.putImageData(d, 0, 0);
}
function olahGambar(im, o) {              // → data URL: PNG transparan bila latar dihapus, selain itu JPEG; diperkecil sampai muat batas
  let sc = Math.min(1, o.maksPx / Math.max(im.width, im.height));
  for (let t = 0; t < 6; t++) {
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * sc)); c.height = Math.max(1, Math.round(im.height * sc));
    const x = c.getContext('2d', { willReadFrequently: true });
    if (!o.hapus) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
    x.drawImage(im, 0, 0, c.width, c.height);
    if (o.hapus) hapusLatar(x, c.width, c.height, o.kuat);
    const u = o.hapus ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.9);
    if (u.length <= o.batas) return u; sc *= 0.8;
  }
  throw new Error('terlalu besar');
}
function judulBaris(k) {                  // "JADWAL PELAJARAN SEMESTER GENAP" / "TAHUN AJARAN 2026 - 2027"
  k = k || S.kop || {};
  const l1 = String(k.judul || 'JADWAL PELAJARAN').trim().toUpperCase() + (k.semester ? ' SEMESTER ' + String(k.semester).toUpperCase() : ''), l2 = k.tahunAjaran ? 'TAHUN AJARAN ' + String(k.tahunAjaran).trim().toUpperCase() : '';
  return [l1, l2].filter(Boolean);
}
function judulHtml(pv, kk) { return `<div class="${pv ? 'pv' : 'po'} judul">${judulBaris(kk).map(x => `<b>${esc(x)}</b>`).join('')}</div>`; }
function denganKop(rows, judul, info) {
  const k = S.kop || {}, n = rows[0].length, kosong = () => Array(n).fill(''), baris = (a, b) => { const r = kosong(); r[0] = a || ''; r[n - 1] = b || ''; return r; }, atas = [];
  [k.instansi, k.sekolah, k.alamat, k.kontak].forEach(t => { if (t) { const r = kosong(); r[0] = t; atas.push(r); } });
  if (atas.length) atas.push(kosong());
  const j = kosong(); j[0] = judul, jb = judulBaris(k).map(t => { const r = kosong(); r[0] = t; return r; });
  const bawah = (k.kepsekNama || k.wakaNama) ? [kosong(), baris('Mengetahui,', (k.kota ? k.kota + ', ' : '') + tglID()), baris('Kepala Sekolah', 'Wakil Kepala Sekolah Bidang Kurikulum'), kosong(), kosong(), kosong(),
    baris(k.kepsekNama, k.wakaNama), baris(k.kepsekNip ? 'NIP. ' + k.kepsekNip : '', k.wakaNip ? 'NIP. ' + k.wakaNip : '')] : [];
  return atas.concat(jb, [kosong()], [j], (info || []).map(t => { const r = kosong(); r[0] = t; return r; }), [kosong()], rows, bawah);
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
// ---------- Beranda: banner, statistik, dan panel kanan (profil • kalender • Jadwal Hari Ini) ----------
const ILUS = '<svg viewBox="0 0 120 84" aria-hidden="true"><rect x="14" y="12" width="92" height="64" rx="10" fill="#fff" opacity=".95"/><path d="M14 22a10 10 0 0 1 10-10h72a10 10 0 0 1 10 10v6H14z" fill="#C7CBFF"/><rect x="30" y="4" width="6" height="14" rx="3" fill="#fff"/><rect x="84" y="4" width="6" height="14" rx="3" fill="#fff"/><g><rect x="26" y="36" width="20" height="10" rx="3" fill="#7B6CF6"/><rect x="50" y="36" width="20" height="10" rx="3" fill="#C7CBFF"/><rect x="74" y="36" width="20" height="10" rx="3" fill="#7B6CF6" opacity=".6"/><rect x="26" y="52" width="20" height="10" rx="3" fill="#C7CBFF"/><rect x="50" y="52" width="20" height="10" rx="3" fill="#4F5BD5"/></g><circle cx="96" cy="64" r="15" fill="#22C55E"/><path d="m89 64 5 5 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const inisial = n => String(n || '?').replace(/[^\p{L}\s]/gu, '').trim().split(/\s+/).slice(0, 2).map(x => x[0]).join('').toUpperCase() || '?';
function hariIniData() {
  const now = new Date(), hr = HARI[now.getDay() - 1] || null, n = now.getHours() * 60 + now.getMinutes();
  if (!hr) return { hr: null, items: [] };
  const r = S.me.role, pri = r === 'GURU' && S.me.ref ? ['GuruID', S.me.ref] : r === 'SISWA' && S.me.ref ? ['RombelID', S.me.ref] : null;
  let items;
  if (pri) {
    const grp = {}; S.j.filter(x => x.Hari === hr && x[pri[0]] === pri[1]).forEach(x => { (grp[x.Jam + '|' + x.MapelID] = grp[x.Jam + '|' + x.MapelID] || []).push(x); });   // kelas bersamaan digabung
    items = Object.values(grp).map(a => { const x = a[0], sl = slotDay(hr).find(q => String(q.ID) === String(x.Jam)) || {};
      return { jam: Number(x.Jam), Mulai: sl.Mulai, Selesai: sl.Selesai, judul: nm('Mapel', x.MapelID), ket: [pri[0] === 'GuruID' ? a.map(z => nm('Rombel', z.RombelID, 'ID')).join(' + ') : (x.GuruID ? nm('Guru', x.GuruID) : ''), x.RuangID ? nm('Ruang', x.RuangID) : ''].filter(Boolean).join(' • ') }; })
      .filter(x => x.Mulai).sort((a, b) => a.jam - b.jam);
  } else {
    const nr = (S.m.Rombel || []).length;
    items = slotDay(hr).map(q => q.Tipe === 'Istirahat' ? { ist: true, Mulai: q.Mulai, Selesai: q.Selesai, judul: 'Istirahat ' + (String(q.ID).replace(/\D/g, '') || ''), ket: (mnt(q.Selesai) - mnt(q.Mulai)) + ' menit' }
      : { Mulai: q.Mulai, Selesai: q.Selesai, judul: 'Jam ' + q.ID, ket: S.j.filter(x => x.Hari === hr && String(x.Jam) === String(q.ID)).length + ' dari ' + nr + ' kelas terisi' });
  }
  let nextSet = false;
  items.forEach(it => { const a = mnt(it.Mulai), b = mnt(it.Selesai); it.st = n >= b ? 'done' : n >= a ? 'on' : (!nextSet ? (nextSet = true, 'next') : 'later'); it.dlm = a - n; });
  return { hr, items, personal: !!pri };
}
function timelineHtml() {
  const d = hariIniData(), tgl = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' });
  const kepala = `<div class="top" style="margin-bottom:10px"><h2>Jadwal Hari Ini</h2><span class="sub">${esc(tgl)}</span></div>`;
  if (!d.hr) return kepala + '<p class="sub">Tidak ada jadwal pelajaran pada hari Minggu.</p>';
  if (!d.items.length) return kepala + `<p class="sub">${d.personal ? 'Tidak ada jadwal Anda hari ini.' : 'Belum ada jam pelajaran untuk hari ini.'}</p>`;
  return kepala + d.items.map(it => `<div class="tl ${it.st}${it.ist ? ' brkx' : ''}"><span class="tm">${esc(it.Mulai)} – ${esc(it.Selesai)}</span>${it.st === 'on' ? '<span class="pill ok" style="float:right">Sedang berlangsung</span>' : it.st === 'next' ? `<span class="pill ok" style="float:right">Berikutnya${it.dlm > 0 ? ' • ' + it.dlm + ' mnt' : ''}</span>` : ''}<b>${esc(it.judul)}</b><small>${esc(it.ket)}</small></div>`).join('');
}
function kalenderHtml() {
  const t = new Date(), c = S.cal || (S.cal = { y: t.getFullYear(), m: t.getMonth() }), first = new Date(c.y, c.m, 1), lead = (first.getDay() + 6) % 7, dim = new Date(c.y, c.m + 1, 0).getDate(), prev = new Date(c.y, c.m, 0).getDate(), cells = [];
  const bln = first.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  for (let i = lead; i > 0; i--) cells.push(`<i class="o">${prev - i + 1}</i>`);
  for (let d = 1; d <= dim; d++) cells.push(`<i class="${c.y === t.getFullYear() && c.m === t.getMonth() && d === t.getDate() ? 't' : ''}">${d}</i>`);
  for (let d = 1; cells.length % 7; d++) cells.push(`<i class="o">${d}</i>`);
  return `<div class="top" style="margin-bottom:8px"><h2>${esc(bln.charAt(0).toUpperCase() + bln.slice(1))}</h2><span><button class="btn" data-cal="-1" aria-label="Bulan sebelumnya">‹</button> <button class="btn" data-cal="1" aria-label="Bulan berikutnya">›</button></span></div><div class="cal">${['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg'].map(x => `<i class="h">${x}</i>`).join('')}${cells.join('')}</div>`;
}
function bebanGuruFE(rows, g) {            // sama dengan server: Kegiatan tidak dihitung; mapel berkelas bersamaan dihitung sekali per hari+jam
  const info = {}, seen = {}; (S.m.Mapel || []).forEach(x => info[x.ID] = x); let n = 0;
  rows.forEach(x => { if (x.GuruID !== g) return; const mp = info[x.MapelID] || {}; if (mp.Jenis === 'Kegiatan') return;
    if ((parseInt(mp.MaksKelas, 10) || 1) > 1) { const k = x.MapelID + '|' + x.Hari + '|' + x.Jam; if (seen[k]) return; seen[k] = 1; } n++; });
  return n;
}
function profilHtml() {
  const m = S.me, ref = m.ref, keg = new Set((S.m.Mapel || []).filter(x => x.Jenis === 'Kegiatan').map(x => x.ID)), ROLE = { ADMIN: 'Admin Kurikulum', KEPSEK: 'Kepala Sekolah', GURU: 'Guru', SISWA: 'Siswa / Orang Tua' };
  const gr = m.role === 'GURU' && ref ? (S.m.Guru || []).find(x => x.ID === ref) : null;
  let kotak;
  if (gr) { const mine = S.j.filter(x => x.GuruID === ref); kotak = [['Total Kelas', new Set(mine.map(x => x.RombelID)).size + ' Rombel'], ['Beban Jam', bebanGuruFE(S.j, ref) + ' / ' + (gr.BatasJam || 24) + ' JP']]; }
  else if (m.role === 'SISWA' && ref) kotak = [['Kelas', ref], ['Jam Hari Ini', String(hariIniData().items.length)]];
  else kotak = [['Total Rombel', String((S.m.Rombel || []).length)], ['Total Guru', String((S.m.Guru || []).length)]];
  return `<div class="prof"><span class="av">${esc(inisial(m.nama))}</span><div><b>${esc(m.nama)}</b><br><span class="sub">${esc(ROLE[m.role])}${gr && gr.Mapel ? ' • ' + esc(gr.Mapel) : ''}</span></div><span class="pill ok" style="margin-left:auto">● online</span></div>
  <div class="kt2">${kotak.map(k => `<div><small>${esc(k[0])}</small><b>${esc(k[1])}</b></div>`).join('')}</div>`;
}
function bindPanel() { document.querySelectorAll('[data-cal]').forEach(b => b.onclick = () => { const c = S.cal; c.m += Number(b.dataset.cal); if (c.m < 0) { c.m = 11; c.y--; } if (c.m > 11) { c.m = 0; c.y++; } $('#kal').innerHTML = kalenderHtml(); bindPanel(); }); }
async function beranda() {
  const bentuk = S.j.length, g = (S.m.Guru || []).length, r = (S.m.Rombel || []).length, adm = ub('publikasi'); S.cal = null;
  $('#pg').innerHTML = `<div class="dash"><div class="dmain"><div class="banner"><div><b>Semester berjalan</b><p>${bentuk} slot terjadwal untuk ${r} rombel dan ${g} guru. ${S.terbit ? 'Jadwal sudah terbit.' : 'Jadwal masih berstatus draf.'}</p></div>${ILUS}</div>
  <div class="stats"><div class="stat"><span class="si p">${ico('user')}</span><small>Total Guru</small><div>${g}</div></div><div class="stat"><span class="si b">${ico('cap')}</span><small>Total Rombel</small><div>${r}</div></div>
  <div class="stat"><span class="si g">${ico('cal')}</span><small>Slot Terjadwal</small><div>${bentuk}</div></div><div class="stat"><span class="si o">${ico('ok')}</span><small>Status</small><div style="font-size:16px;padding-top:8px"><span class="pill ${S.terbit ? 'ok' : ''}">${S.terbit ? 'Terbit' : 'Draf'}</span></div></div></div>
  ${adm ? '<div class="card"><h2>Publikasi</h2><p class="sub" style="margin:6px 0 12px">Terbitkan agar jadwal terlihat oleh guru, siswa, dan orang tua.</p><button class="btn p" id="tb">Terbitkan Jadwal</button></div>' : ''}</div>
  <aside class="pk"><div class="card">${profilHtml()}</div><div class="card" id="kal">${kalenderHtml()}</div><div class="card" id="tl">${timelineHtml()}</div></aside></div>`;
  bindPanel(); clearInterval(S.tick); S.tick = setInterval(() => { if (S.page !== 'beranda' || !$('#tl')) return clearInterval(S.tick); $('#tl').innerHTML = timelineHtml(); }, 60000);
  if (adm) $('#tb').onclick = async () => { const x = await api('jadwal.terbit'); toast(x.message, !x.success); if (x.success) mulai(); };
}
function kodeMapel(id) { return String(id || '').toUpperCase(); }
function dataSemuaHari(rb) {            // kolom per hari (jam + istirahat) dan penomoran guru yang dipakai
  const per = HARI.map(d => ({ d, cols: slotDay(d) })).filter(x => x.cols.length), gid = new Set(), mid = new Set();
  rb.forEach(x => per.forEach(q => q.cols.forEach(c => { if (c.Tipe === 'Istirahat') return; const r = cari(q.d, c.ID, 'RombelID', x.ID); if (r) { mid.add(r.MapelID); if (r.GuruID) gid.add(r.GuruID); } })));
  const gur = [...gid].sort((a, b) => nm('Guru', a).localeCompare(nm('Guru', b), 'id')), mapel = [...mid].sort((a, b) => kodeMapel(a).localeCompare(kodeMapel(b), 'id'));
  return { per, gur, mapel, no: Object.fromEntries(gur.map((g, i) => [g, i + 1])) };
}
function tabelSemuaHari(rb) {
  const D = dataSemuaHari(rb), ist = c => c.Tipe === 'Istirahat';
  let h = `<div class="tw"><table class="mx"><thead><tr><th rowspan="3" class="kls">Kelas</th>${D.per.map(q => `<th colspan="${q.cols.length}" class="hd dk">${q.d}</th>`).join('')}</tr>
  <tr>${D.per.map(q => q.cols.map((c, i) => ist(c) ? `<th class="ib" title="${esc(labIst(c))}">I</th>` : `<th class="${i === 0 ? 'dk' : ''}">${esc(c.ID)}</th>`).join('')).join('')}</tr>
  <tr>${D.per.map(q => q.cols.map((c, i) => `<th class="wk ${ist(c) ? 'ib' : ''} ${i === 0 ? 'dk' : ''}"><span>${esc(c.Mulai)}</span></th>`).join('')).join('')}</tr></thead><tbody>`;
  rb.forEach(x => { h += `<tr><td class="kls"><b>${esc(x.ID)}</b></td>` + D.per.map(q => q.cols.map((c, i) => {
    const dk = i === 0 ? ' dk' : '';
    if (ist(c)) return `<td class="ib${dk}"></td>`;
    const r = cari(q.d, c.ID, 'RombelID', x.ID);
    return r ? `<td class="${warna(r.MapelID)} mc${dk}" title="${esc(nm('Mapel', r.MapelID) + (r.GuruID ? ' — ' + nm('Guru', r.GuruID) : ''))}"><b class="${kodeMapel(r.MapelID).length > 3 ? 'pj' : ''}">${esc(kodeMapel(r.MapelID))}</b>${r.GuruID ? `<i>${D.no[r.GuruID]}</i>` : ''}</td>` : `<td class="mk${dk}">·</td>`; }).join('')).join('') + '</tr>'; });
  h += `</tbody></table></div><div class="leg"><div><b>Kode Mapel</b><div class="lg">${D.mapel.map(m => `<span><b>${esc(kodeMapel(m))}</b> ${esc(nm('Mapel', m))}</span>`).join('')}</div></div>
  <div><b>Nomor Guru</b><div class="lg">${D.gur.map((g, i) => `<span><b>${i + 1}</b> ${esc(nm('Guru', g))}</span>`).join('')}</div></div></div><p class="sub" style="margin-top:6px">I = Istirahat • angka kecil di bawah kode mapel = nomor guru • angka pada judul kolom = jam ke-, waktu mulai di bawahnya.</p>`;
  return { h, D };
}
async function umum() {
  await muatKopGambar();
  const tkList = ['Semua', ...new Set((S.m.Rombel || []).map(x => x.Tingkat))], ist = x => x.Tipe === 'Istirahat', semua = S.um === 'semua';
  const rb = (S.m.Rombel || []).filter(x => S.tk === 'Semua' || x.Tingkat === S.tk), cols = slotDay(S.hari);
  const mode = `<div class="tabs"><button data-um="hari" class="${semua ? '' : 'on'}">Per hari</button><button data-um="semua" class="${semua ? 'on' : ''}">Semua hari (Senin–Sabtu)</button></div>`;
  const tabs = `<div class="tabs">${tkList.map(t => `<button data-tk="${t}" class="${S.tk === t ? 'on' : ''}">${t}</button>`).join('')}</div>${semua ? '' : `<div class="tabs">${HARI.map(d => `<button data-hr="${d}" class="${S.hari === d ? 'on' : ''}">${d}</button>`).join('')}</div>`}`;
  let isi, tbl = null;
  if (semua) { tbl = tabelSemuaHari(rb); isi = tbl.h; }
  else {
    isi = `<div class="tw"><table class="grid"><thead><tr><th>Kelas</th>${cols.map(x => ist(x) ? `<th>Istirahat<br><span class="sub">${esc(x.Mulai)}</span></th>` : `<th>Jam ${esc(x.ID)}<br><span class="sub">${esc(x.Mulai)}</span></th>`).join('')}</tr></thead><tbody>`;
    rb.forEach(x => { isi += `<tr><td><b>${esc(x.ID)}</b></td>` + cols.map(c => { if (ist(c)) return `<td><div class="band ist" title="${esc(c.Mulai)}–${esc(c.Selesai)}"><b>Istirahat</b><br>${esc(c.Mulai)}–${esc(c.Selesai)}</div></td>`; const r = cari(S.hari, c.ID, 'RombelID', x.ID);
      return r ? `<td><div class="cell ${warna(r.MapelID)}"><b>${esc(nm('Mapel', r.MapelID))}</b><span>${esc(r.GuruID ? nm('Guru', r.GuruID).split(',')[0] : '')}</span></div></td>` : '<td><div class="cell kosong">–</div></td>'; }).join('') + '</tr>'; });
    isi += '</tbody></table></div>';
  }
  $('#pg').innerHTML = `<div class="card">${kopHtml()}${judulHtml()}<h2>Jadwal Umum — ${semua ? 'Semua Hari' : esc(S.hari)}</h2><p class="pt">Tingkat ${esc(S.tk)}</p>${TOMBOL}<div class="bar" style="margin-top:12px">${mode}${tabs}</div>${isi}${ttdHtml()}</div>`;
  document.querySelectorAll('[data-um]').forEach(b => b.onclick = () => { S.um = b.dataset.um; shell(); });
  document.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { S.tk = b.dataset.tk; shell(); });
  document.querySelectorAll('[data-hr]').forEach(b => b.onclick = () => { S.hari = b.dataset.hr; shell(); });
  if (semua) {
    const D = tbl.D;
    bindUnduh(() => 'Jadwal_Umum_Semua_Hari', () => [['Kelas'].concat(D.per.flatMap(q => q.cols.map(c => ist(c) ? q.d + ' Istirahat (' + c.Mulai + '-' + c.Selesai + ')' : q.d + ' Jam ' + c.ID + ' (' + c.Mulai + ')')))].concat(rb.map(x => [x.ID].concat(D.per.flatMap(q => q.cols.map(c => { if (ist(c)) return 'Istirahat'; const r = cari(q.d, c.ID, 'RombelID', x.ID); return r ? nm('Mapel', r.MapelID) + (r.GuruID ? ' — ' + nm('Guru', r.GuruID) : '') : ''; }))))));
  } else bindUnduh(() => 'Jadwal_Umum_' + S.hari, () => [['Kelas'].concat(cols.map(x => ist(x) ? 'Istirahat (' + x.Mulai + '-' + x.Selesai + ')' : 'Jam ' + x.ID + ' (' + x.Mulai + ')'))].concat(rb.map(x => [x.ID].concat(cols.map(c => { if (ist(c)) return 'Istirahat'; const r = cari(S.hari, c.ID, 'RombelID', x.ID); return r ? nm('Mapel', r.MapelID) + (r.GuruID ? ' — ' + nm('Guru', r.GuruID) : '') : ''; })))));
}
const daftarID = a => a.length < 2 ? a.join('') : a.length === 2 ? a.join(' dan ') : a.slice(0, -1).join(', ') + ', dan ' + a[a.length - 1];
function ringkasGuru(id) {                // mapel yang diampu (dari jadwal, terbanyak dulu) + jumlah jam mengajar sesuai jadwal
  const g = (S.m.Guru || []).find(x => x.ID === id) || {}, info = {}, hit = {}; (S.m.Mapel || []).forEach(x => info[x.ID] = x);
  S.j.filter(x => x.GuruID === id && (info[x.MapelID] || {}).Jenis !== 'Kegiatan').forEach(x => { hit[x.MapelID] = (hit[x.MapelID] || 0) + 1; });
  const nama = Object.keys(hit).sort((a, b) => hit[b] - hit[a] || nm('Mapel', a).localeCompare(nm('Mapel', b), 'id')).map(m => nm('Mapel', m));
  return { daftar: nama.length ? daftarID(nama) : (g.Mapel || '–'), jam: id ? bebanGuruFE(S.j, id) : 0 };
}
async function guru() {
  await muatKopGambar();
  if (S.me.role === 'GURU' && !S.sel.guru) S.sel.guru = S.me.ref;
  const rg = ringkasGuru(S.sel.guru);
  $('#pg').innerHTML = `<div class="card">${kopHtml()}${judulHtml()}<div class="ghead"><div><h2>Jadwal Guru</h2><p class="pt">${esc(nm('Guru', S.sel.guru))}</p></div><div class="ginfo"><span>Mapel yang diampu</span><b>: ${esc(rg.daftar)}</b><span>Jumlah jam mengajar</span><b>: ${rg.jam} JP</b></div></div>${TOMBOL}${pilih('Guru', 'guru', S.m.Guru || [], x => x.Nama)}${gridMingguan('GuruID', S.sel.guru, false, 'guru')}${ttdHtml()}</div>`; bindSel();
  bindUnduh(() => 'Jadwal_Guru_' + nm('Guru', S.sel.guru), () => dataGrid('GuruID', S.sel.guru, 'guru'), () => { const r = ringkasGuru(S.sel.guru); return ['Mapel yang diampu: ' + r.daftar, 'Jumlah jam mengajar: ' + r.jam + ' JP']; });
}
async function kelas() {
  await muatKopGambar();
  if (S.me.role === 'SISWA' && !S.sel.rombel && S.me.ref) S.sel.rombel = S.me.ref;
  $('#pg').innerHTML = `<div class="card">${kopHtml()}${judulHtml()}<h2>Jadwal Kelas</h2><p class="pt">Kelas ${esc(S.sel.rombel)}</p>${TOMBOL}${pilih('Kelas', 'rombel', S.m.Rombel || [], x => x.ID)}${gridMingguan('RombelID', S.sel.rombel, false, 'kelas')}${ttdHtml()}</div>`; bindSel();
  bindUnduh(() => 'Jadwal_Kelas_' + S.sel.rombel, () => dataGrid('RombelID', S.sel.rombel, 'kelas'));
}
function editor() {
  $('#pg').innerHTML = `<div class="card"><h2>Editor Jadwal</h2><p class="sub">Klik sel untuk mengisi. Bentrok guru, ruang, dan batas jam ditolak otomatis. Sel bertanda – berarti jam itu tidak ada pada hari tersebut.</p><div class="bar">${ub('master') ? '<button class="btn" id="aj">⏱ Atur Jam & Istirahat</button>' : ''}${ub('editor') ? '<button class="btn" id="rr">Periksa & Rapikan Ruang</button>' : ''}</div>${pilih('Kelas', 'rombel', S.m.Rombel || [], x => x.ID)}${gridMingguan('RombelID', S.sel.rombel, ub('editor'), 'kelas')}</div>`; bindSel();
  if ($('#rr')) $('#rr').onclick = rapikanRuang;
  if ($('#aj')) $('#aj').onclick = () => { S.tab = 'Slot'; S.page = 'master'; shell(); };
  document.querySelectorAll('button.cell').forEach(b => b.onclick = () => modalSlot(b.dataset.h, b.dataset.j));
}
function ruangInduk(rb) {                 // ruang kelas tetap rombel: kolom RuangID di Data Master → Rombel, atau ditebak dari nama ruang ("Ruang Kelas VII-D")
  const r = (S.m.Rombel || []).find(x => x.ID === rb) || {}, ruang = S.m.Ruang || [];
  if (r.RuangID && ruang.some(x => x.ID === r.RuangID)) return r.RuangID;
  const re = new RegExp('(^|[^A-Za-z0-9])' + String(rb).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Za-z0-9])', 'i'), c = ruang.filter(x => re.test(x.Nama) || re.test(x.ID));
  return c.length === 1 ? c[0].ID : '';
}
const pemilikRuang = id => (S.m.Rombel || []).filter(x => ruangInduk(x.ID) === id).map(x => x.ID);
// ---------- Rekomendasi saat bentrok: jam kosong yang aman, guru lain yang bebas, ruang lain yang bebas ----------
function bebasPada(baris, kunci, val, m, mx) {          // guru/ruang val masih bisa dipakai pada baris-baris jam yang sama? (aturan kelas bersamaan ikut dihitung)
  const b = baris.filter(x => x[kunci] === val);
  return !b.length || (mx > 1 && b.every(x => x.MapelID === m) && b.length + 1 <= mx);
}
function rekomendasi(rb, h0, j0, m, g, r, msg) {
  const mp = (S.m.Mapel || []).find(x => x.ID === m) || {}, mx = Math.max(1, Math.min(6, parseInt(mp.MaksKelas, 10) || 1));
  const pada = (h, j) => S.j.filter(x => x.Hari === h && String(x.Jam) === String(j) && x.RombelID !== rb), idx = h => (HARI.indexOf(h) - HARI.indexOf(h0) + HARI.length) % HARI.length;
  const jam = [];
  HARI.forEach(h => slotDay(h).filter(q => q.Tipe !== 'Istirahat').forEach(q => {
    if (S.j.some(x => x.Hari === h && String(x.Jam) === String(q.ID) && x.RombelID === rb)) return;                    // sel kelas ini sudah terisi
    const b = pada(h, q.ID); if ((g && !bebasPada(b, 'GuruID', g, m, mx)) || (r && !bebasPada(b, 'RuangID', r, m, mx))) return;
    jam.push({ hari: h, jam: q.ID, Mulai: q.Mulai, Selesai: q.Selesai });
  }));
  jam.sort((a, b) => idx(a.hari) - idx(b.hari) || (a.hari === h0 ? Math.abs(a.jam - j0) - Math.abs(b.jam - j0) : a.jam - b.jam));
  const bg = pada(h0, j0), nmM = nm('Mapel', m).toLowerCase();
  const mengampu = x => { const gm = String(x.Mapel || '').toLowerCase().trim(); return S.j.some(q => q.GuruID === x.ID && q.MapelID === m) || (gm.length >= 4 && (nmM.includes(gm) || gm.includes(nmM))); };
  return { batas: /Melebihi batas/.test(msg), jam: jam.slice(0, 12), jamTotal: jam.length,
    guru: /Guru .* sudah|mapel lain/.test(msg) ? (S.m.Guru || []).filter(x => x.ID !== g && x.Status !== 'Mutasi' && mengampu(x) && bebasPada(bg, 'GuruID', x.ID, m, mx)).slice(0, 8) : [],
    ruang: /Ruang .* sudah/.test(msg) ? (S.m.Ruang || []).filter(x => x.ID !== r && !pemilikRuang(x.ID).some(id => id !== rb) && bebasPada(bg, 'RuangID', x.ID, m, mx)).sort((a, b) => ((b.Jenis === (((S.m.Ruang || []).find(q => q.ID === r) || {}).Jenis)) - (a.Jenis === (((S.m.Ruang || []).find(q => q.ID === r) || {}).Jenis)))).slice(0, 8) : [] };
}
function rekomHtml(rb, h0, j0, m, g, r, msg) {
  const R = rekomendasi(rb, h0, j0, m, g, r, msg); if (R.batas) return '';
  const chip = (a, d, t, sub) => `<button type="button" class="rchip" ${a}="${esc(d)}">${t}${sub ? ` <small>${sub}</small>` : ''}</button>`;
  let o = '<div class="rek"><b>Rekomendasi agar tidak bentrok</b>';
  o += `<small>Jam kosong yang aman untuk ${esc(rb)} (guru & ruang bebas) — klik untuk langsung mengisi:</small>` + (R.jam.length ? `<div class="rchips">${R.jam.map(q => `<button type="button" class="rchip" data-rh="${q.hari}" data-rj="${esc(q.jam)}">${q.hari} • Jam ${esc(q.jam)} <small>${esc(q.Mulai)}–${esc(q.Selesai)}</small></button>`).join('')}</div>${R.jamTotal > R.jam.length ? `<span class="sub">dan ${R.jamTotal - R.jam.length} jam lainnya</span>` : ''}`
    : '<div class="sub">Tidak ada jam kosong yang aman pada minggu ini. Coba ganti guru atau ruang, atau tambah jam di Data Master → Slot.</div>');
  if (R.guru.length) o += `<small>Guru lain yang bebas pada ${esc(h0)} jam ${esc(j0)} dan mengampu mapel ini — klik untuk memakai &amp; menyimpan:</small><div class="rchips">${R.guru.map(x => chip('data-rg', x.ID, esc(x.Nama), esc(x.Mapel || ''))).join('')}</div>`;
  if (R.ruang.length) o += `<small>Ruang bersama yang kosong pada jam ini (bukan ruang kelas milik kelas lain) — klik untuk memakai &amp; menyimpan:</small><div class="rchips">${R.ruang.map(x => chip('data-rr', x.ID, esc(x.Nama), esc(x.Jenis || ''))).join('')}</div>`;
  return o + '</div>';
}
const BAWAAN = [['UPC', 'Upacara Bendera'], ['SNM', 'Senam Pagi'], ['LIT', 'Literasi'], ['PRM', 'Pramuka'], ['EKS', 'Ekstrakurikuler'], ['KBK', 'Kerja Bakti'], ['SABTU', 'SABTU (Sarapan Bersama Teman Dan Guru)'], ['CERDAS', 'CERDAS (Cerita Digital Anak Sempatik)']];
async function rapikanRuang() {         // pratinjau → terapkan: kembalikan jadwal yang memakai ruang kelas milik rombel lain ke ruang kelasnya sendiri
  const x = await api('ruang.rapikan', { terap: false }); if (!x.success) { toast(x.message, 1); return; }
  const d = x.data, el = document.createElement('div'); el.className = 'bg';
  el.innerHTML = `<div class="modal" style="max-width:640px"><h2>Periksa & Rapikan Ruang</h2><p class="sub">${esc(x.message)}</p>
  ${d.jumlah ? `<div class="tw"><table><thead><tr><th>Hari</th><th>Jam</th><th>Kelas</th><th>Mapel</th><th>Ruang sekarang</th><th>Menjadi</th></tr></thead><tbody>${d.daftar.map(u => `<tr><td>${esc(u.hari)}</td><td>${esc(u.jam)}</td><td>${esc(u.rombel)}</td><td>${esc(u.mapel)}</td><td>${esc(u.dari)}</td><td><b>${esc(u.ke)}</b></td></tr>`).join('')}</tbody></table></div><p class="sub" style="margin-top:6px">Kegiatan dan mapel berruang khusus (lab, lapangan) tidak diubah.</p>` : ''}
  ${d.tanpaRuangKelas.length ? `<div class="err" style="background:#EEF0FF;color:#2935B2;margin-top:10px">Belum ada ruang kelas tetap untuk: <b>${esc(d.tanpaRuangKelas.join(', '))}</b>. Atur di Data Master → Rombel (atau tombol "Isi ruang kelas otomatis").</div>` : ''}
  ${d.sisaBentrok ? `<div class="err" style="margin-top:10px">Masih ada ${d.sisaBentrok} slot dengan ruang bersama yang dipakai lebih dari satu kelas (mis. aula/lab). Ubah manual di Editor Jadwal.</div>` : ''}
  <div class="bar" style="margin:16px 0 0">${d.jumlah ? '<button class="btn p" id="ra">Terapkan semua perbaikan</button>' : ''}<button class="btn" id="rt">Tutup</button></div></div>`;
  document.body.appendChild(el); $('#rt').onclick = () => el.remove();
  if ($('#ra')) $('#ra').onclick = async () => { const y = await api('ruang.rapikan', { terap: true }); toast(y.message, !y.success); if (!y.success) return; el.remove(); const jj = await api('jadwal.get'); if (jj.success) { S.j = jj.data.jadwal; S.terbit = jj.data.terbit; } shell(); };
}
function modalSlot(h, j, st) {
  st = st || {};
  const rb = S.sel.rombel, cur = cari(h, j, 'RombelID', rb) || {}, el = document.createElement('div'); el.className = 'bg';
  const mp = S.m.Mapel || [], pel = mp.filter(x => x.Jenis !== 'Kegiatan'), master = ub('master'), sabtu = h === 'Sabtu', khusus = ['SABTU', 'CERDAS'];
  const kg = mp.filter(x => x.Jenis === 'Kegiatan').sort((x, y) => sabtu ? (khusus.includes(y.ID) - khusus.includes(x.ID)) : 0);   // Sabtu: SABTU & CERDAS di urutan atas
  const selM = st.mapel || cur.MapelID, selG = st.guru !== undefined ? st.guru : cur.GuruID, selR = st.ruang !== undefined ? st.ruang : cur.RuangID;   // ruang kelas tetap dipilih otomatis di atur()
  const grup = (n, a) => a.length ? `<optgroup label="${n}">${opts(a, selM, x => x.Nama)}</optgroup>` : '';
  const miss = BAWAAN.filter(b => !mp.some(x => x.ID === b[0] && x.Jenis === 'Kegiatan')), tk = (S.m.Rombel || []).find(x => x.ID === rb);
  const gKeg = grup(sabtu ? 'Kegiatan & Ekstrakurikuler Sabtu' : 'Kegiatan (Upacara, Ekskul, dll.)', kg), gPel = grup('Mata Pelajaran', pel);
  const pil = (a, v, lab) => `<option value="">${lab}</option>` + opts(a, v, x => x.Nama);
  const slot = slotDay(h).find(x => String(x.ID) === String(j)) || {};
  el.innerHTML = `<div class="modal"><h2>${esc(h)} • Jam ${esc(j)} • ${esc(rb)}</h2><p class="sub">${esc(slot.Mulai || '')}–${esc(slot.Selesai || '')}${master ? ' • <a href="#" id="fw">ubah waktu jam ini khusus hari ' + esc(h) + '</a>' : ''}</p>
  <label>Mata pelajaran / kegiatan</label><select id="fm">${sabtu ? gKeg + gPel : gPel + gKeg}</select>
  ${miss.length && (master || !kg.length) ? `<div class="err" style="background:#EEF0FF;color:#2935B2">${kg.length ? 'Kegiatan bawaan yang belum ada' : 'Belum ada kegiatan'}: <b>${miss.map(b => esc(b[1])).join(', ')}</b>. ${master ? '<a href="#" id="kb">＋ Tambahkan kegiatan bawaan</a>' : 'Minta Admin menambahkannya di Data Master → Mapel (Jenis: Kegiatan).'}</div>` : ''}
  <label id="lg">Guru</label><select id="fg">${pil((S.m.Guru || []).filter(x => x.Status !== 'Mutasi'), selG, '— pilih guru —')}</select>
  <label id="lr">Ruang</label><select id="fr">${pil(S.m.Ruang || [], selR, '— pilih ruang —')}</select>
  <div id="gb" style="display:none"><label>Kelas bersamaan untuk mapel ini <span class="sub">(guru & ruang sama, jam sama — mis. PJOK)</span></label><div class="bar" style="margin:0"><select id="gm" style="min-width:90px">${[1, 2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select><button class="btn" id="gs" type="button">Simpan pengaturan mapel</button></div><span class="sub" id="gi"></span></div>
  <div id="kx" style="display:none"><label>Terapkan ke</label><select id="fa"><option value="kelas">Kelas ini saja (${esc(rb)})</option>${tk && tk.Tingkat ? `<option value="tingkat">Semua kelas tingkat ${esc(tk.Tingkat)}</option>` : ''}<option value="semua">Semua kelas</option></select></div><div id="fe"></div>
  <div class="bar" style="margin:16px 0 0"><button class="btn p" id="fs">Simpan</button>${cur.ID ? '<button class="btn d" id="fk">Kosongkan</button>' : ''}<button class="btn" id="fb">Batal</button></div></div>`;
  document.body.appendChild(el);
  const baris = () => mp.find(x => x.ID === $('#fm').value), keg = () => { const m = baris(); return !!m && m.Jenis === 'Kegiatan'; };
  const atur = () => { const k = keg(), m = baris() || {}, n = Math.max(1, Math.min(6, parseInt(m.MaksKelas, 10) || 1));
    $('#kx').style.display = k ? '' : 'none'; $('#lg').textContent = k ? 'Pembina / Guru (opsional)' : 'Guru'; $('#lr').textContent = k ? 'Ruang (opsional, boleh dipakai bersama)' : 'Ruang';
    $('#fg').options[0].textContent = k ? '— tanpa guru —' : '— pilih guru —'; $('#fr').options[0].textContent = k ? '— tanpa ruang —' : '— pilih ruang —';
    if (!k && !$('#fr').value && ruangInduk(rb)) $('#fr').value = ruangInduk(rb);                                  // ruang kelas tetap rombel ini
    else if (k && !cur.ID && st.ruang === undefined && $('#fr').value === ruangInduk(rb)) $('#fr').value = '';       // kegiatan: ruang opsional, kosongkan isian otomatis
    $('#gb').style.display = master && !k ? '' : 'none'; $('#gm').value = String(n);
    $('#gi').textContent = n > 1 ? `Guru & ruang yang sama boleh dipakai sampai ${n} kelas pada jam yang sama; jam bersamaan dihitung 1× pada beban guru.` : 'Normal: satu guru/ruang hanya untuk satu kelas pada satu jam. Pilih 2–6 untuk PJOK atau kelas gabungan.'; };
  $('#fm').onchange = atur; atur();
  const simpanMaks = async (id, n) => { const m = mp.find(x => x.ID === id); const x = await api('master.simpan', { tabel: 'Mapel', row: Object.assign({}, m, { MaksKelas: String(n) }) }); toast(x.success ? 'Pengaturan mapel tersimpan.' : x.message, !x.success); if (x.success) await segarMaster(); return x.success; };
  $('#gs').onclick = async () => { const m = baris(), st2 = { mapel: m && m.ID, guru: $('#fg').value, ruang: $('#fr').value }; if (m && await simpanMaks(m.ID, $('#gm').value)) { el.remove(); modalSlot(h, j, st2); } };   // ambil pilihan SEBELUM modal ditutup
  if ($('#kb')) $('#kb').onclick = async e => { e.preventDefault(); const x = await api('master.kegiatanBawaan'); toast(x.message, !x.success); if (x.success) { await segarMaster(); el.remove(); modalSlot(h, j); } };
  if ($('#fw')) $('#fw').onclick = e => { e.preventDefault(); el.remove(); formMaster('Slot', { ID: String(j), Mulai: slot.Mulai || '', Selesai: slot.Selesai || '', Tipe: 'Belajar', Hari: h, Setelah: '' }, true, () => shell()); };
  const kirim = async extra => {
    if (!extra.kosongkan && !keg() && (!$('#fg').value || !$('#fr').value)) { $('#fe').innerHTML = '<div class="err">⚠ Pilih guru dan ruang untuk mata pelajaran.</div>'; return; }
    const x = await api('jadwal.simpan', Object.assign({ hari: h, jam: j, rombelId: rb, mapelId: $('#fm').value, guruId: $('#fg').value, ruangId: $('#fr').value, cakupan: keg() ? $('#fa').value : 'kelas' }, extra));
    if (!x.success) {
      let k = `<div class="err">⚠ ${esc(x.message)}</div>`;
      if (x.saran) k += master ? `<div class="err" style="background:#EEF0FF;color:#2935B2">Guru yang sama mengajar beberapa kelas pada jam yang sama (mis. PJOK)? <button class="btn p" id="gz" type="button">Izinkan sampai ${x.saran.maks} kelas bersamaan & simpan ulang</button></div>`
        : '<div class="err" style="background:#EEF0FF;color:#2935B2">Minta Admin menaikkan "Maks. kelas bersamaan" untuk mapel ini di Data Master → Mapel.</div>';
      const mine = ruangInduk(rb); let fix = '';
      if (x.code === 409) (x.detail || []).filter(q => q.jenis === 'ruang' && q.rombel !== rb).forEach(q => { const hm = ruangInduk(q.rombel);
        if (q.ruangId === $('#fr').value && q.ruangId === mine && hm && hm !== q.ruangId) fix += `<button type="button" class="rchip" data-rfix="${esc(q.rombel)}" data-rm="${esc(q.mapelId)}" data-rg2="${esc(q.guruId)}" data-rr2="${esc(hm)}">Pindahkan ${esc(q.rombel)} ke ${esc(nm('Ruang', hm))} &amp; simpan ulang</button>`; });
      if (x.code === 409 && mine && $('#fr').value !== mine && /Ruang .* sudah/.test(x.message)) fix += `<button type="button" class="rchip" data-rown="${esc(mine)}">Pakai ${esc(nm('Ruang', mine))} (ruang kelas ${esc(rb)}) &amp; simpan</button>`;
      if (fix) k += `<div class="err" style="background:#EEF0FF;color:#2935B2">Penyebab: ruang kelas sedang dipakai kelas lain. Perbaiki dengan satu klik:<div class="rchips" style="margin-top:6px">${fix}</div></div>`;
      if (x.code === 409) k += rekomHtml(rb, h, j, $('#fm').value, $('#fg').value, $('#fr').value, x.message);
      $('#fe').innerHTML = k;
      document.querySelectorAll('#fe [data-rfix]').forEach(b => b.onclick = async () => { const y = await api('jadwal.simpan', { hari: h, jam: j, rombelId: b.dataset.rfix, mapelId: b.dataset.rm, guruId: b.dataset.rg2, ruangId: b.dataset.rr2 });
        if (!y.success) { $('#fe').innerHTML = `<div class="err">⚠ ${esc(b.dataset.rfix)}: ${esc(y.message)}</div>`; return; } toast(b.dataset.rfix + ' dipindah ke ruang kelasnya sendiri.'); kirim(extra); });
      document.querySelectorAll('#fe [data-rown]').forEach(b => b.onclick = () => { $('#fr').value = b.dataset.rown; kirim({}); });
      document.querySelectorAll('#fe [data-rh]').forEach(b => b.onclick = () => kirim({ hari: b.dataset.rh, jam: b.dataset.rj }));
      document.querySelectorAll('#fe [data-rg]').forEach(b => b.onclick = () => { $('#fg').value = b.dataset.rg; kirim({}); });
      document.querySelectorAll('#fe [data-rr]').forEach(b => b.onclick = () => { $('#fr').value = b.dataset.rr; kirim({}); });
      if ($('#gz')) $('#gz').onclick = async () => { if (await simpanMaks(x.saran.mapelId, x.saran.maks)) kirim(extra); };
      return;
    }
    el.remove(); toast(x.message + (extra.hari ? ' (' + extra.hari + ' jam ' + extra.jam + ')' : '')); const jj = await api('jadwal.get'); if (jj.success) { S.j = jj.data.jadwal; S.terbit = jj.data.terbit; } shell(); };
  $('#fs').onclick = () => kirim({});
  $('#fb').onclick = () => el.remove();
  if (cur.ID) $('#fk').onclick = () => kirim({ kosongkan: true });
}
function ringkasSlotHtml() {               // cek cepat: urutan jam & istirahat TIAP HARI hasil pengaturan Slot, plus peringatan bila posisi istirahat berbeda
  const pos = {}, warn = [];
  HARI.forEach(d => slotDay(d).filter(q => q.Tipe === 'Istirahat').forEach(q => { const o = (pos[q.ID] = pos[q.ID] || {}), k = String(q.Setelah); (o[k] = o[k] || []).push(d); }));
  Object.keys(pos).forEach(id => { const ks = Object.keys(pos[id]), n = nomorIst(id), ada = ks.reduce((a, k) => a + pos[id][k].length, 0);
    if (ks.length > 1) warn.push(['bad', `Istirahat ${n} berada di posisi berbeda: ` + ks.map(k => `setelah jam ${k} (${pos[id][k].join(', ')})`).join(' • ') + '. Samakan kolom Setelah agar sama di semua hari.']);
    if (ada < HARI.length) warn.push(['info', `Istirahat ${n} tidak ada pada: ${HARI.filter(d => !ks.some(k => pos[id][k].includes(d))).join(', ')}.`]); });
  const baris = HARI.map(d => `<tr><td><b>${d}</b></td><td><div class="chips">${slotDay(d).map(q => q.Tipe === 'Istirahat' ? `<span class="chip brk" title="${esc(q.Mulai)}–${esc(q.Selesai)}"><b>Istirahat ${esc(nomorIst(q.ID))}</b><small>${esc(q.Mulai)}–${esc(q.Selesai)}</small></span>` : `<span class="chip"><b>Jam ${esc(q.ID)}</b><small>${esc(q.Mulai)}–${esc(q.Selesai)}</small></span>`).join('') || '<span class="sub">belum ada jam</span>'}</div></td></tr>`).join('');
  return `<details class="rs" open><summary><b>Ringkasan jam per hari</b> <span class="sub">— hasil pengaturan di bawah, urut seperti tampil di jadwal</span></summary>${warn.map(w => `<div class="pill ${w[0]}" style="display:block;margin:6px 0;white-space:normal;border-radius:10px">${w[0] === 'bad' ? '⚠ ' : 'ℹ '}${esc(w[1])}</div>`).join('')}<div class="tw"><table><tbody>${baris}</tbody></table></div></details>`;
}
function master() {
  const t = S.tab, F = FIELDS[t], rid = r => r.ID + (t === 'Slot' ? '|' + (r.Hari || 'Semua') : '');
  const rows = (S.m[t] || []).slice(); if (t === 'Slot') rows.sort((a, b) => (a.Tipe === 'Istirahat') - (b.Tipe === 'Istirahat') || String(a.ID).localeCompare(String(b.ID), 'id', { numeric: true }) || (a.Hari || 'Semua').localeCompare(b.Hari || 'Semua'));
  const tampil = (r, f) => f === 'RuangID' && t === 'Rombel' ? (r.RuangID ? nm('Ruang', r.RuangID) : (ruangInduk(r.ID) ? nm('Ruang', ruangInduk(r.ID)) + ' (otomatis)' : '–')) : f === 'MaksKelas' ? (r.MaksKelas || '1') : f === 'Hari' ? (r.Hari || 'Semua') : (f === 'Tipe' && r.Tipe === 'Istirahat' ? '☕ Istirahat' : r[f]);
  $('#pg').innerHTML = `<div class="card"><div class="top" style="margin-bottom:10px"><h2>Data Master</h2>${ub('master') ? '<span><button class="btn" id="goimp">⬆ Impor Excel</button> <button class="btn p" id="add">＋ Tambah</button></span>' : ''}</div>
  <div class="tabs">${Object.keys(FIELDS).map(k => `<button data-t="${k}" class="${t === k ? 'on' : ''}">${k}</button>`).join('')}</div>
  ${t === 'Mapel' ? '<p class="sub" style="margin-bottom:10px"><b>Jenis Kegiatan</b> (mis. Upacara Bendera, Ekskul): guru dan ruang opsional, tidak ikut deteksi bentrok maupun hitungan beban mengajar, dan bisa diterapkan ke semua kelas sekaligus dari Editor Jadwal. <b>Maks Kelas Bersamaan</b> (2–6) khusus mapel seperti PJOK: guru dan ruang yang sama boleh dipakai beberapa kelas pada jam yang sama.' + (ub('master') ? ' <button class="btn" id="kbw">＋ Tambahkan Kegiatan Bawaan</button>' : '') + '</p>' : ''}
  ${t === 'Slot' ? '<p class="sub" style="margin-bottom:10px"><b>Jam pelajaran:</b> Tipe Belajar, ID = nomor jam (mis. 9). <b>Khusus satu hari:</b> isi kolom Hari (mis. Senin untuk jam ke-9; kosong/Semua = berlaku setiap hari). <b>Istirahat:</b> Tipe Istirahat, ID bebas (mis. IST1), kolom Setelah = jam ke-berapa istirahat dimulai.</p>' : ''}
  ${t === 'Rombel' ? '<p class="sub" style="margin-bottom:10px"><b>Ruang kelas tetap</b> otomatis dipilih di Editor Jadwal, dan ruang kelas milik kelas lain tidak pernah disarankan sebagai ruang pengganti.' + (ub('master') ? ' <button class="btn" id="kar">Isi ruang kelas otomatis dari nama ruang</button>' : '') + '</p>' : ''}
  ${t === 'Slot' ? ringkasSlotHtml() : ''}
  <div class="tw"><table><thead><tr>${F.map(f => `<th>${f === 'MaksKelas' ? 'Maks Kelas Bersamaan' : f === 'RuangID' ? 'Ruang Kelas' : f}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map(r => `<tr>${F.map(f => `<td>${esc(tampil(r, f))}</td>`).join('')}<td style="white-space:nowrap">${ub('master') ? `<button class="btn" data-e="${esc(rid(r))}">Ubah</button> <button class="btn d" data-x="${esc(rid(r))}">Hapus</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="9" class="sub">Belum ada data.</td></tr>'}</tbody></table></div></div>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.tab = b.dataset.t; master(); });
  if ($('#goimp')) $('#goimp').onclick = () => { S.page = 'impor'; shell(); };
  if ($('#add')) $('#add').onclick = () => formMaster(t, t === 'Slot' ? { Tipe: 'Belajar', Hari: 'Semua' } : t === 'Mapel' ? { Jenis: 'Pelajaran', MaksKelas: '1' } : {}, true);
  if ($('#kar')) $('#kar').onclick = async () => { const x = await api('rombel.autoRuang'); toast(x.message, !x.success); if (x.success) { await segarMaster(); master(); } };
  if ($('#kbw')) $('#kbw').onclick = async () => { const x = await api('master.kegiatanBawaan'); toast(x.message, !x.success); if (x.success) { await segarMaster(); master(); } };
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => formMaster(t, rows.find(x => rid(x) === b.dataset.e), false));
  document.querySelectorAll('[data-x]').forEach(b => b.onclick = async () => { if (!confirm('Hapus data ini?')) return; const r = rows.find(x => rid(x) === b.dataset.x);
    const x = await api('master.hapus', { tabel: t, id: r.ID, hari: r.Hari || 'Semua' }); toast(x.message, !x.success); if (x.success) { await segarMaster(); master(); } });
}
function formMaster(t, row, baru, sesudah) {
  const el = document.createElement('div'), OPSI = t === 'Slot' ? { Tipe: ['Belajar', 'Istirahat'], Hari: ['Semua'].concat(HARI) } : t === 'Mapel' ? { Jenis: ['Pelajaran', 'Kegiatan'] } : t === 'Rombel' ? { RuangID: [['', '— otomatis dari nama ruang —']].concat((S.m.Ruang || []).map(r => [r.ID, r.Nama])) } : {};
  el.className = 'bg';
  const kunci = f => !baru && (f === 'ID' || (t === 'Slot' && f === 'Hari'));
  el.innerHTML = `<div class="modal"><h2>${baru ? 'Tambah' : 'Ubah'} ${t}</h2>${FIELDS[t].map(f => OPSI[f] ? `<label>${f}</label><select data-f="${f}"${kunci(f) ? ' disabled' : ''}>${OPSI[f].map(o => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return `<option value="${esc(v)}"${(row[f] || (Array.isArray(OPSI[f][0]) ? OPSI[f][0][0] : OPSI[f][0])) === v ? ' selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`
    : `<label>${f === 'MaksKelas' ? 'Maks. kelas bersamaan' : f === 'RuangID' ? 'Ruang kelas tetap' : f}${t === 'Slot' && f === 'Setelah' ? ' <span class="sub">(khusus Istirahat: jam ke-berapa)</span>' : ''}${f === 'MaksKelas' ? ' <span class="sub">(1 = normal; 2–6 untuk PJOK / kelas gabungan: guru & ruang yang sama dipakai beberapa kelas di jam yang sama)</span>' : ''}</label><input data-f="${f}" value="${esc(row[f])}"${kunci(f) ? ' readonly' : ''}${t === 'Slot' && /Mulai|Selesai/.test(f) ? ' placeholder="HH:MM"' : ''}>`).join('')}<div id="fe"></div>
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
  <h2 style="font-size:14px;margin-top:16px">C. Judul Cetak Jadwal <span class="sub">(tampil di bawah kop pada cetak/PDF dan baris awal Excel)</span></h2>
  <div class="bar" style="align-items:flex-end"><div style="flex:2;min-width:220px"><label>Judul</label><input data-kp="judul" maxlength="100" placeholder="JADWAL PELAJARAN" value="${esc(S.kop.judul)}"></div>
  <div style="min-width:150px"><label>Semester</label><select data-kp="semester"><option value="">— tanpa —</option><option${S.kop.semester === 'Ganjil' ? ' selected' : ''}>Ganjil</option><option${S.kop.semester === 'Genap' ? ' selected' : ''}>Genap</option></select></div>
  <div style="min-width:160px"><label>Tahun ajaran</label><input data-kp="tahunAjaran" maxlength="30" placeholder="2026 - 2027" value="${esc(S.kop.tahunAjaran)}"></div></div>
  <p class="sub">Contoh hasil: <b>JADWAL PELAJARAN SEMESTER GENAP</b> dan di bawahnya <b>TAHUN AJARAN 2026 - 2027</b>. Judul dikosongkan = "JADWAL PELAJARAN".</p>
  <h2 style="font-size:14px;margin-top:16px">Pratinjau Kop</h2><div id="kpv" class="kpv"></div>
  <div class="bar" style="align-items:flex-start;gap:24px;margin-top:10px"><div style="flex:1;min-width:220px"><h2 style="font-size:14px;margin-top:8px">Kiri — Kepala Sekolah</h2><label>Nama</label><input data-kp="kepsekNama" value="${esc(S.kop.kepsekNama)}"><label>NIP</label><input data-kp="kepsekNip" maxlength="30" value="${esc(S.kop.kepsekNip)}"></div>
  <div style="flex:1;min-width:220px"><h2 style="font-size:14px;margin-top:8px">Kanan — Wakil Kepala Sekolah Bidang Kurikulum</h2><label>Nama</label><input data-kp="wakaNama" value="${esc(S.kop.wakaNama)}"><label>NIP</label><input data-kp="wakaNip" maxlength="30" value="${esc(S.kop.wakaNip)}"></div></div>
  <button class="btn p" id="ks" style="margin-top:14px">💾 Simpan Kop Sekolah</button></div>
  <div class="card"><h2>Tanda Tangan & Cap Sekolah</h2><p class="sub" style="margin:6px 0 10px">Unggah foto/scan tanda tangan dan cap. Centang <b>Hapus latar belakang</b> agar kertas putih menjadi transparan (hasil PNG), atur kekuatannya dengan penggeser, dan atur lebarnya dalam mm. Tampil di hasil cetak/PDF Jadwal Umum, Guru, dan Kelas.</p>
  <div class="ttdgrid">${[['ttd1', 'Tanda tangan Kepala Sekolah (kiri)', 'ttd1W', 35, 10, 80], ['ttd2', 'Tanda tangan Waka Kurikulum (kanan)', 'ttd2W', 35, 10, 80], ['cap', 'Cap / stempel sekolah', 'capW', 32, 15, 60]].map(f => `<div class="tbox"><b>${f[1]}</b><input type="file" data-tf="${f[0]}" accept="image/png,image/jpeg"><label style="display:flex;gap:6px;align-items:center;margin:8px 0 0"><input type="checkbox" data-tb="${f[0]}" checked style="width:auto"> Hapus latar belakang</label><label>Kekuatan hapus latar: <b data-tv="${f[0]}">40</b></label><input type="range" min="0" max="100" value="40" data-ts="${f[0]}"><label>Lebar (mm)</label><input type="number" data-tw="${f[2]}" min="${f[4]}" max="${f[5]}" step="1" value="${Number(S.kop[f[2]]) || f[3]}"><div class="cek" data-tp="${f[0]}"></div><button class="btn d" data-th="${f[0]}" type="button">Hapus gambar</button></div>`).join('')}</div>
  <div class="bar" style="margin-top:12px;align-items:flex-end"><div><label>Posisi cap</label><select id="cp"><option value="kiri"${S.kop.capPos !== 'kanan' ? ' selected' : ''}>Di tanda tangan Kepala Sekolah (kiri)</option><option value="kanan"${S.kop.capPos === 'kanan' ? ' selected' : ''}>Di tanda tangan Waka (kanan)</option></select></div>
  <div><label>Geser cap kiri/kanan (mm)</label><input id="cx" type="number" min="-60" max="60" step="1" value="${S.kop.capX === undefined ? -14 : Number(S.kop.capX)}"></div><div><label>Geser cap atas/bawah (mm)</label><input id="cy" type="number" min="-30" max="40" step="1" value="${Number(S.kop.capY) || 0}"></div></div>
  <p class="sub" style="margin-top:6px">Tip: unggah file asli (foto/scan) agar penggeser latar bisa diubah-ubah. Gambar yang sudah tersimpan tidak bisa diproses ulang tanpa unggah ulang.</p>
  <h2 style="font-size:14px;margin-top:14px">Pratinjau Tanda Tangan</h2><div id="tpv" class="kpv"></div><button class="btn p" id="ts" style="margin-top:14px">💾 Simpan Tanda Tangan & Cap</button></div>
  <div class="card" id="ha"><p class="sub">Memuat hak akses…</p></div>
  <div class="card"><h2>Impor dari Spreadsheet Lama</h2><p class="sub" style="margin:6px 0">Membaca tab Guru, Mapel, Ruang, Rombel (judul kolom dikenali otomatis, wajib ada kolom ID/Kode). Tidak ada data yang dihapus dan aman diulang. Selalu mulai dengan Pratinjau.</p>
  <label>ID atau tautan spreadsheet sumber</label><input id="is" placeholder="https://docs.google.com/spreadsheets/d/…"><div class="bar" style="margin-top:12px"><button class="btn" id="ip">🔍 Pratinjau</button><button class="btn p" id="ij" disabled>Jalankan Impor</button></div><div id="ih"></div></div>`;
  $('#sv').onclick = async () => { const x = await api('rahasia.simpan', { kunci: 'GOOGLE_CLIENT_ID', nilai: $('#cid').value }); $('#cid').value = ''; toast(x.message, !x.success); };
  await muatKopGambar();
  const gb = {}, tg = k => gb[k] !== undefined ? gb[k] : (S.kopImg || {})[k] || '';
  let rasio = 0; const cm = () => document.querySelector('[name=km]:checked').value;
  const baca = () => { const kk = Object.assign({}, S.kop, { mode: cm(), imgW: +$('#kw').value || 270, imgH: $('#kr').checked ? 0 : (+$('#kt').value || 0), logoH: +$('#kh2').value || 20 }); document.querySelectorAll('[data-kp]').forEach(i => kk[i.dataset.kp] = i.value); return kk; };
  const hit = () => { $('#kt').disabled = $('#kr').checked; if ($('#kr').checked && rasio) $('#kt').value = Math.round((+$('#kw').value || 270) / rasio); };
  let pvT = () => {};
  const pv = () => { hit(); pvT(); $('#kpv').innerHTML = (kopHtml(true, baca(), { logo: tg('logo'), logo2: tg('logo2'), img: tg('img') }) || '<span class="sub">Belum ada kop. Isi nama sekolah atau unggah gambar kop.</span>') + judulHtml(true, baca()); };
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
    if (r.success) { S.kop = r.data; ['logo', 'logo2', 'img'].forEach(x => delete gb[x]); S.kopImgV = null; try { localStorage.removeItem('gs_kopimg'); } catch (e) {} await muatKopGambar(); ukurAsli(); pv(); } };
  const asli = {}, tgT = k => gb[k] !== undefined ? gb[k] : (S.kopImg || {})[k] || '';
  const bacaT = () => ({ ttd1W: +$('[data-tw="ttd1W"]').value || 35, ttd2W: +$('[data-tw="ttd2W"]').value || 35, capW: +$('[data-tw="capW"]').value || 32, capX: +$('#cx').value || 0, capY: +$('#cy').value || 0, capPos: $('#cp').value });
  pvT = () => {
    document.querySelectorAll('[data-tp]').forEach(d => { const u = tgT(d.dataset.tp); d.innerHTML = u ? `<img src="${esc(u)}" alt="">` : '<span class="sub">Belum ada gambar</span>'; });
    $('#tpv').innerHTML = ttdHtml(true, Object.assign({}, baca(), bacaT()), { ttd1: tgT('ttd1'), ttd2: tgT('ttd2'), cap: tgT('cap') }) || '<span class="sub">Isi nama penandatangan atau unggah gambar.</span>';
  };
  const olah = k => { const im = asli[k]; if (!im) return; try { gb[k] = olahGambar(im, { hapus: $(`[data-tb="${k}"]`).checked, kuat: +$(`[data-ts="${k}"]`).value, maksPx: 420, batas: 58000 }); } catch (x) { toast('Gambar terlalu besar. Pakai gambar yang lebih kecil.', 1); } pvT(); };
  const butuhAsli = k => asli[k] ? olah(k) : toast('Unggah ulang file asli untuk mengubah pengaturan latar.');
  document.querySelectorAll('[data-tf]').forEach(inp => inp.onchange = async e => { const f = e.target.files[0]; if (!f) return; try { asli[inp.dataset.tf] = await muatGambar(f); olah(inp.dataset.tf); } catch (x) { toast('Gambar tidak dapat diproses.', 1); } });
  document.querySelectorAll('[data-ts]').forEach(i => i.oninput = () => { $(`[data-tv="${i.dataset.ts}"]`).textContent = i.value; butuhAsli(i.dataset.ts); });
  document.querySelectorAll('[data-tb]').forEach(i => i.onchange = () => butuhAsli(i.dataset.tb));
  document.querySelectorAll('[data-tw],#cx,#cy,#cp').forEach(i => i.oninput = i.onchange = pvT);
  document.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { const k = b.dataset.th; gb[k] = ''; delete asli[k]; document.querySelector(`[data-tf="${k}"]`).value = ''; pvT(); });
  $('#ts').onclick = async () => { const d = bacaT(); ['ttd1', 'ttd2', 'cap'].forEach(x => { if (gb[x] !== undefined) d[x] = gb[x]; });
    const r = await api('kop.simpan', d); toast(r.message, !r.success);
    if (r.success) { S.kop = r.data; ['ttd1', 'ttd2', 'cap'].forEach(x => delete gb[x]); S.kopImgV = null; try { localStorage.removeItem('gs_kopimg'); } catch (e) {} await muatKopGambar(); pvT(); } };
  pvT();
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

// ---------- Pengguna & Login (Admin, Kepala Sekolah, Guru, Siswa) ----------
async function pengguna() {
  $('#pg').innerHTML = '<div class="card"><p class="sub">Memuat pengguna…</p></div>';
  const x = await api('pengguna.list'); if (!x.success) { $('#pg').innerHTML = `<div class="err">${esc(x.message)}</div>`; return; }
  const D = Object.assign({ rows: [], guru: [], rombel: [], domainGuru: '', domainSiswa: '' }, x.data || {}), ROLE = { ADMIN: 'Admin', KEPSEK: 'Kepala Sekolah', GURU: 'Guru', SISWA: 'Siswa / Orang Tua' }, KLS = { ADMIN: 'info', KEPSEK: 'warn', GURU: 'ok', SISWA: '' };
  const f = S.pf = S.pf || { cari: '', peran: '' }, hit = r => D.rows.filter(u => u.Peran === r && u.Aktif === 'YA').length;
  const ref = u => u.Peran === 'GURU' ? (u.RefID ? esc((D.guru.find(g => g.ID === u.RefID) || {}).Nama || u.RefID) : '<span class="pill bad">Belum terhubung ke data guru</span>') : u.Peran === 'SISWA' ? (u.RefID ? 'Kelas ' + esc(u.RefID) : '<span class="sub">semua kelas (pilih sendiri)</span>') : '<span class="sub">–</span>';
  const rows = D.rows.filter(u => (!f.peran || u.Peran === f.peran) && (!f.cari || (u.Email + ' ' + u.Nama).toLowerCase().includes(f.cari.toLowerCase())));
  $('#pg').innerHTML = `<div class="top"><div><h1 style="font-size:20px">Pengguna & Login</h1><span class="sub">Siapa yang boleh masuk dengan akun Google sekolah, dan sebagai apa.</span></div></div>
  <div class="stats"><div class="stat"><small>Admin aktif</small><div>${hit('ADMIN')}</div></div><div class="stat"><small>Kepala Sekolah</small><div>${hit('KEPSEK')}</div></div><div class="stat"><small>Guru</small><div>${hit('GURU')}</div></div><div class="stat"><small>Siswa</small><div>${hit('SISWA')}</div></div><div class="stat"><small>Nonaktif</small><div>${D.rows.filter(u => u.Aktif !== 'YA').length}</div></div></div>
  <div class="card"><h2>Pendaftaran otomatis per domain email sekolah <span class="sub">(opsional)</span></h2><p class="sub" style="margin:6px 0 10px">Akun Google dengan domain di bawah ini langsung bisa masuk tanpa didaftarkan satu per satu, dan otomatis tercatat di daftar. Guru dihubungkan ke data guru lewat email. Domain publik (gmail.com dll.) tidak diizinkan; akun yang sudah ada atau dinonaktifkan tetap mengikuti daftar.</p>
  <div class="bar" style="align-items:flex-end"><div><label>Domain email Guru</label><input id="dg" placeholder="guru.sekolah.sch.id" value="${esc(D.domainGuru)}"></div><div><label>Domain email Siswa</label><input id="ds" placeholder="siswa.sekolah.sch.id" value="${esc(D.domainSiswa)}"></div><button class="btn p" id="dsv">Simpan</button></div></div>
  <div class="card"><div class="bar"><input id="pc" placeholder="Cari email atau nama…" value="${esc(f.cari)}"><select id="pp"><option value="">Semua peran</option>${Object.keys(ROLE).map(k => `<option value="${k}"${f.peran === k ? ' selected' : ''}>${ROLE[k]}</option>`).join('')}</select>
  <button class="btn p" id="pa">＋ Tambah Pengguna</button><button class="btn" id="pd">Buat Akun dari Data Guru</button><button class="btn" id="pi">⬆ Impor Excel</button><button class="btn" id="ps">↻ Segarkan Data dari Sheets</button></div>
  <div class="tw"><table><thead><tr><th>Email</th><th>Nama</th><th>Peran</th><th>Terhubung ke</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(u => `<tr><td>${esc(u.Email)}</td><td><b>${esc(u.Nama)}</b></td><td><span class="pill ${KLS[u.Peran] || 'bad'}">${esc(ROLE[u.Peran] || u.PeranAsli || '?')}</span></td><td>${ref(u)}</td><td><span class="pill ${u.Aktif === 'YA' ? 'ok' : 'bad'}">${u.Aktif === 'YA' ? 'Aktif' : 'Nonaktif'}</span></td><td style="white-space:nowrap"><button class="btn" data-pe="${esc(u.Email)}">Ubah</button> <button class="btn d" data-px="${esc(u.Email)}">Hapus</button></td></tr>`).join('') || '<tr><td colspan="6" class="sub">Belum ada pengguna yang cocok.</td></tr>'}</tbody></table></div>
  <p class="sub" style="margin-top:8px">Akses darurat (nama pengguna & sandi) tetap tersedia di halaman login dan tidak bergantung pada daftar ini.</p></div>`;
  let tm; $('#pc').oninput = e => { f.cari = e.target.value; clearTimeout(tm); tm = setTimeout(pengguna, 300); }; $('#pp').onchange = e => { f.peran = e.target.value; pengguna(); };
  $('#dsv').onclick = async () => { const r = await api('pengguna.domain', { guru: $('#dg').value, siswa: $('#ds').value }); toast(r.message, !r.success); };
  $('#pd').onclick = async () => { const r = await api('pengguna.dariGuru'); toast(r.message, !r.success); if (r.success) pengguna(); };
  $('#pi').onclick = () => { S.page = 'impor'; shell(); };
  $('#ps').onclick = async () => { const r = await api('sistem.segarkan'); await segarMaster(); toast(r.message, !r.success); };
  document.querySelectorAll('[data-px]').forEach(b => b.onclick = async () => { if (!confirm('Hapus pengguna ' + b.dataset.px + '? Sesinya langsung berakhir.')) return; const r = await api('pengguna.hapus', { email: b.dataset.px }); toast(r.message, !r.success); if (r.success) pengguna(); });
  const form = u => { const baru = !u, el = document.createElement('div'); el.className = 'bg', u = u || { Peran: 'GURU', Aktif: 'YA' };
    el.innerHTML = `<div class="modal"><h2>${baru ? 'Tambah' : 'Ubah'} Pengguna</h2><label>Email akun Google</label><input id="fe1" value="${esc(u.Email || '')}"${baru ? '' : ' readonly'} placeholder="nama@guru.sekolah.sch.id"><label>Nama</label><input id="fn" value="${esc(u.Nama || '')}">
    <label>Peran</label><select id="fp">${Object.keys(ROLE).map(k => `<option value="${k}"${u.Peran === k ? ' selected' : ''}>${ROLE[k]}</option>`).join('')}</select><label id="fl">Terhubung ke</label><select id="fr1"></select>
    <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="fa1" style="width:auto"${u.Aktif === 'YA' ? ' checked' : ''}> Aktif (boleh masuk)</label><div id="fe"></div><div class="bar" style="margin:16px 0 0"><button class="btn p" id="fo">Simpan</button><button class="btn" id="fb1">Batal</button></div></div>`;
    document.body.appendChild(el);
    const isiRef = () => { const pr = $('#fp').value, sel = $('#fr1'); if (pr === 'GURU') { sel.disabled = false; sel.innerHTML = '<option value="">— otomatis dari email —</option>' + D.guru.map(g => `<option value="${esc(g.ID)}"${u.RefID === g.ID ? ' selected' : ''}>${esc(g.Nama)}</option>`).join(''); $('#fl').textContent = 'Guru yang dimaksud'; }
      else if (pr === 'SISWA') { sel.disabled = false; sel.innerHTML = '<option value="">— semua kelas —</option>' + D.rombel.map(r => `<option${u.RefID === r ? ' selected' : ''}>${esc(r)}</option>`).join(''); $('#fl').textContent = 'Kelas'; }
      else { sel.disabled = true; sel.innerHTML = '<option value="">–</option>'; $('#fl').textContent = 'Terhubung ke'; } };
    $('#fp').onchange = isiRef; isiRef(); $('#fb1').onclick = () => el.remove();
    $('#fo').onclick = async () => { const r = await api('pengguna.simpan', { row: { Email: $('#fe1').value, Nama: $('#fn').value, Peran: $('#fp').value, Aktif: $('#fa1').checked ? 'YA' : 'TIDAK', RefID: $('#fr1').value } });
      if (!r.success) { $('#fe').innerHTML = `<div class="err">⚠ ${esc(r.message)}</div>`; return; } el.remove(); toast(r.message); pengguna(); }; };
  $('#pa').onclick = () => form(null);
  document.querySelectorAll('[data-pe]').forEach(b => b.onclick = () => form(D.rows.find(u => u.Email === b.dataset.pe)));
}

// ---------- Impor Excel (Guru, Mapel, Ruang, Rombel, Slot, Pengguna) ----------
const ALIAS = {
  Guru: { ID: ['id', 'kode', 'kodeguru', 'idguru'], Nama: ['nama', 'namaguru'], Mapel: ['mapel', 'matapelajaran', 'pelajaran'], BatasJam: ['batasjam', 'jammaks', 'maxjam', 'bebanjam'], Status: ['status'], NoHP: ['nohp', 'hp', 'telepon', 'wa', 'whatsapp', 'nowa', 'nomorhp'], Email: ['email', 'surel'] },
  Mapel: { ID: ['id', 'kode', 'kodemapel'], Nama: ['nama', 'namamapel', 'mapel'], Tingkat: ['tingkat', 'kelas'], JamPerMinggu: ['jamperminggu', 'jam', 'jp'], RuangKhusus: ['ruangkhusus', 'ruang'], Jenis: ['jenis', 'kategori'], MaksKelas: ['makskelas', 'maksimalkelas', 'kelasbersamaan', 'paralel'] },
  Ruang: { ID: ['id', 'kode', 'koderuang'], Nama: ['nama', 'namaruang'], Jenis: ['jenis', 'tipe'], Kapasitas: ['kapasitas', 'daya'] },
  Rombel: { ID: ['id', 'kode', 'rombel', 'kelas', 'namakelas'], Tingkat: ['tingkat'], WaliKelas: ['walikelas', 'wali'], RuangID: ['ruangid', 'ruang', 'ruangkelas', 'ruanginduk'] },
  Slot: { ID: ['id', 'jamke', 'jam', 'kode'], Mulai: ['mulai', 'jammulai', 'awal'], Selesai: ['selesai', 'jamselesai', 'akhir'], Tipe: ['tipe', 'jenis'], Hari: ['hari'], Setelah: ['setelah', 'setelahjam'] },
  Pengguna: { Email: ['email', 'surel', 'akungoogle', 'emailgoogle'], Nama: ['nama', 'namalengkap'], Peran: ['peran', 'role', 'jabatan', 'level'], Aktif: ['aktif', 'status'], RefID: ['refid', 'ref', 'referensi', 'idguru', 'kodeguru', 'rombel', 'kelas'] }
};
const normH = v => String(v == null ? '' : v).toLowerCase().replace(/[^a-z0-9]/g, '');
function jamStr(v) {                       // pecahan hari Excel (0.3125) → 07:30; 07:30:00 → 07:30
  v = String(v == null ? '' : v).trim();
  if (/^0?\.\d+$/.test(v)) { const m = Math.round(parseFloat(v) * 1440); return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  const q = /^(\d{1,2}:\d{2}):\d{2}$/.exec(v); return q ? q[1] : v;
}
function bacaExcel(wb) {
  const out = {};
  Object.keys(ALIAS).forEach(t => {
    const nama = wb.SheetNames.find(n => { const x = normH(n); return x === normH(t) || x === 'data' + normH(t) || (t === 'Slot' && x === 'slotwaktu'); });
    if (!nama) return;
    const aoa = XLSX.utils.sheet_to_json(wb.Sheets[nama], { header: 1, raw: false, defval: '' });
    if (!aoa.length) { out[t] = { rows: [], galat: 'Sheet kosong.' }; return; }
    const peta = {}; aoa[0].forEach((h, i) => { const nh = normH(h), f = Object.keys(ALIAS[t]).find(f => !Object.values(peta).includes(f) && ALIAS[t][f].includes(nh)); if (f) peta[i] = f; });
    const kunci = t === 'Pengguna' ? 'Email' : 'ID'; if (!Object.values(peta).includes(kunci)) { out[t] = { rows: [], galat: 'Kolom ' + (kunci === 'ID' ? 'ID/Kode' : 'Email') + ' tidak ditemukan pada baris judul.' }; return; }
    const rows = [];
    aoa.slice(1).forEach((r, n) => { if (r.every(c => String(c).trim() === '')) return; const o = { _baris: n + 2 }; Object.keys(peta).forEach(i => { o[peta[i]] = /^(Mulai|Selesai)$/.test(peta[i]) ? jamStr(r[i]) : r[i]; }); rows.push(o); });
    out[t] = { rows, kolom: Object.values(peta) };
  });
  return out;
}
function unduhTemplate() {
  if (!window.XLSX) return toast('Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman.', 1);
  const wb = XLSX.utils.book_new(), sh = a => XLSX.utils.aoa_to_sheet(a);
  XLSX.utils.book_append_sheet(wb, sh([['PETUNJUK PENGISIAN'], ['1. Jangan mengubah nama sheet maupun judul kolom pada baris pertama.'], ['2. Satu baris = satu data. Kolom ID wajib dan unik (pada Slot: kombinasi ID + Hari).'], ['3. Sel kosong tidak menimpa data yang sudah ada di aplikasi.'],
    ['4. Nomor HP boleh 0812…, 62812…, atau 812…. Jam ditulis HH:MM, contoh 07:30.'], ['5. Slot: Tipe = Belajar atau Istirahat; Hari = Semua atau Senin…Sabtu; untuk Istirahat isi Setelah (jam ke-berapa).'],
    ['6. Mapel: Jenis = Pelajaran atau Kegiatan (Kegiatan: Upacara, Ekskul; guru dan ruang opsional).'], ['7. Sheet Pengguna: Peran = ADMIN, KEPSEK, GURU, atau SISWA; RefID = ID guru (untuk GURU) atau ID rombel (untuk SISWA); Aktif = YA/TIDAK. Admin terakhir tidak bisa diubah menjadi nonaktif.'], ['8. Sheet yang tidak diisi akan dilewati.']]), 'Petunjuk');
  [['Guru', [['ID', 'Nama', 'Mapel', 'BatasJam', 'Status', 'NoHP', 'Email'], ['GRU-001', 'Budi Santoso, S.Pd', 'Matematika', '24', 'Aktif', '081234567890', 'budi@sekolah.sch.id'], ['GRU-002', 'Siti Aminah, M.Pd', 'Bahasa Indonesia', '22', 'Aktif', '', '']]],
   ['Mapel', [['ID', 'Nama', 'Tingkat', 'JamPerMinggu', 'RuangKhusus', 'Jenis', 'MaksKelas'], ['MTK', 'Matematika', 'VII', '5', '', 'Pelajaran', '1'], ['PJOK', 'Pendidikan Jasmani, Olahraga, dan Kesehatan', 'VII', '3', 'Lapangan', 'Pelajaran', '3'], ['UPC', 'Upacara Bendera', 'Semua', '1', '', 'Kegiatan', '1']]],
   ['Ruang', [['ID', 'Nama', 'Jenis', 'Kapasitas'], ['R101', 'Ruang 101', 'Kelas', '32'], ['LAP', 'Lapangan', 'Lapangan', '500']]],
   ['Rombel', [['ID', 'Tingkat', 'WaliKelas', 'RuangID'], ['VII-A', 'VII', 'Ibu Sari Dewi', 'R101'], ['VII-B', 'VII', 'Bpk. Hendra', '']]],
   ['Slot', [['ID', 'Mulai', 'Selesai', 'Tipe', 'Hari', 'Setelah'], ['1', '07:00', '07:45', 'Belajar', 'Semua', ''], ['2', '07:45', '08:30', 'Belajar', 'Semua', ''], ['3', '08:30', '09:15', 'Belajar', 'Semua', ''], ['IST1', '09:15', '09:35', 'Istirahat', 'Semua', '3'], ['9', '14:00', '14:45', 'Belajar', 'Senin', '']]],
   ['Pengguna', [['Email', 'Nama', 'Peran', 'Aktif', 'RefID'], ['admin@sekolah.sch.id', 'Admin Kurikulum', 'ADMIN', 'YA', ''], ['budi@guru.sekolah.sch.id', 'Budi Santoso, S.Pd', 'GURU', 'YA', 'GRU-001'], ['ani@siswa.sekolah.sch.id', 'Ani', 'SISWA', 'YA', 'VII-A']]]
  ].forEach(x => XLSX.utils.book_append_sheet(wb, sh(x[1]), x[0]));
  const buf = XLSX.write(wb, { type: 'array', bookType: 'xlsx' }), a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); a.download = 'Template_Data_Glory_Schedule.xlsx'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function hasilImpor(h, terap) {
  const T = Object.keys(h), kt = t => h[t].err ? `<span class="pill bad">${esc(h[t].err)}</span>` : `<span class="pill ${terap ? 'ok' : 'info'}">${terap ? 'Tersimpan' : 'Siap'}</span>`;
  let o = `<div class="tw" style="margin-top:12px"><table><thead><tr><th>Tabel</th><th>Terbaca</th><th>Baru</th><th>Diubah</th><th>Sama</th><th>Dilewati</th><th></th></tr></thead><tbody>${T.map(t => `<tr><td><b>${t}</b></td><td>${h[t].total ?? '–'}</td><td>${h[t].baru ?? '–'}</td><td>${h[t].ubah ?? '–'}</td><td>${h[t].sama ?? '–'}</td><td>${h[t].jumlahGagal ?? '–'}</td><td>${kt(t)}</td></tr>`).join('')}</tbody></table></div>`;
  T.forEach(t => { const x = h[t];
    if (x.jumlahGagal) o += `<details open style="margin-top:10px"><summary><b>${t}</b> — ${x.jumlahGagal} baris dilewati (perbaiki di Excel lalu unggah ulang)</summary><ul class="dl">${x.gagal.map(g => `<li>Baris ${g.baris}${g.id ? ' (' + esc(g.id) + ')' : ''}: ${esc(g.pesan)}</li>`).join('')}${x.jumlahGagal > x.gagal.length ? `<li>…dan ${x.jumlahGagal - x.gagal.length} lainnya</li>` : ''}</ul></details>`;
    if (x.jumlahWarn) o += `<details style="margin-top:6px"><summary><b>${t}</b> — ${x.jumlahWarn} peringatan (baris tetap masuk)</summary><ul class="dl">${x.warn.map(g => `<li>Baris ${g.baris}${g.id ? ' (' + esc(g.id) + ')' : ''}: ${esc(g.pesan)}</li>`).join('')}</ul></details>`; });
  return o;
}
async function impor() {
  S.xl = null;
  $('#pg').innerHTML = `<div class="top"><div><h1 style="font-size:20px">Impor Data dari Excel</h1><span class="sub">Guru, Mapel, Ruang, Rombel, dan Slot Waktu sekaligus dari satu file.</span></div></div>
  <div class="card"><h2>1. Unduh template</h2><p class="sub" style="margin:6px 0 10px">Berisi sheet Guru, Mapel, Ruang, Rombel, dan Slot beserta contoh dan petunjuk. Isi lalu simpan sebagai .xlsx.</p><button class="btn" id="it">⬇ Unduh Template Excel</button></div>
  <div class="card"><h2>2. Pilih file Excel</h2><p class="sub" style="margin:6px 0 10px">Format .xlsx atau .xls. Judul kolom dikenali otomatis (mis. Kode/ID, Nama Guru, No HP). Sel kosong tidak menimpa data lama, dan impor aman diulang.</p><input id="if" type="file" accept=".xlsx,.xls"><div id="ir"></div></div>
  <div class="card" id="ip" style="display:none"></div>`;
  $('#it').onclick = unduhTemplate;
  $('#if').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    if (!window.XLSX) return toast('Pustaka Excel belum termuat. Periksa koneksi internet lalu muat ulang halaman.', 1);
    let wb; try { const buf = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsArrayBuffer(f); }); wb = XLSX.read(buf, { type: 'array' }); } catch (x) { return toast('File Excel tidak dapat dibaca.', 1); }
    S.xl = bacaExcel(wb); const T = ['Guru', 'Mapel', 'Ruang', 'Rombel', 'Slot', 'Pengguna'];
    $('#ip').style.display = 'none';
    if (!T.some(t => S.xl[t])) { $('#ir').innerHTML = '<div class="err">Tidak ada sheet bernama Guru, Mapel, Ruang, Rombel, atau Slot. Gunakan template agar nama sheet sesuai.</div>'; return; }
    $('#ir').innerHTML = `<div class="tw" style="margin-top:12px"><table><thead><tr><th>Sheet</th><th>Baris data</th><th>Kolom dikenali</th></tr></thead><tbody>${T.map(t => { const x = S.xl[t];
      return !x ? `<tr><td>${t}</td><td colspan="2" class="sub">sheet tidak ditemukan — dilewati</td></tr>` : x.galat ? `<tr><td>${t}</td><td colspan="2"><span class="pill bad">${esc(x.galat)}</span></td></tr>`
        : `<tr><td><label style="margin:0"><input type="checkbox" data-xt="${t}" checked style="width:auto"> <b>${t}</b></label></td><td>${x.rows.length}</td><td class="sub">${esc(x.kolom.join(', '))}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="bar" style="margin-top:12px"><button class="btn" id="xp">🔍 Pratinjau (tidak mengubah data)</button><button class="btn p" id="xa" disabled>Terapkan Impor</button></div><div id="ih"></div>`;
    const payload = () => { const d = {}; document.querySelectorAll('[data-xt]').forEach(c => { if (c.checked) d[c.dataset.xt] = S.xl[c.dataset.xt].rows; }); return d; };
    const kirimImpor = async terap => { const d = payload(), dp = d.Pengguna; delete d.Pengguna; const hasil = {};      // Pengguna lewat jalur khusus (hanya Admin)
      if (Object.keys(d).length) { const a = await api('impor.excel', { terap, data: d }); if (!a.success) return a; Object.assign(hasil, a.data.hasil); }
      if (dp) { const b = await api('pengguna.impor', { terap, rows: dp }); if (!b.success) return b; Object.assign(hasil, b.data.hasil); }
      return { success: true, data: { hasil, terap } }; };
    $('#xp').onclick = async () => { const d = payload(); if (!Object.keys(d).length) return toast('Pilih minimal satu sheet.', 1); const x = await kirimImpor(false); $('#xa').disabled = true;
      if (!x.success) { $('#ih').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; return; } $('#ih').innerHTML = hasilImpor(x.data.hasil, false);
      $('#xa').disabled = !Object.values(x.data.hasil).some(v => (v.baru || 0) + (v.ubah || 0) > 0); if ($('#xa').disabled) toast('Tidak ada perubahan: semua data sudah sama atau tidak valid.'); };
    $('#xa').onclick = async () => { const d = payload(); if (!confirm('Terapkan impor sekarang? Data dengan ID sama akan diperbarui, baris bermasalah dilewati.')) return; const x = await kirimImpor(true);
      if (!x.success) { $('#ih').innerHTML = `<div class="err">⚠ ${esc(x.message)}</div>`; return; } $('#ih').innerHTML = hasilImpor(x.data.hasil, true); $('#xa').disabled = true; await segarMaster(); toast('Impor selesai.'); };
  };
}

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
S.token ? mulai() : login();
})();
