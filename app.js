/* SGRAPHIX Design Progress — starter application
 * DEMO ONLY: localStorage and client-side password are not secure for public production.
 * Replace this layer with Firebase/Supabase Auth + database + Storage before handling real customer data.
 */
(() => {
'use strict';
const ADMIN_PASSWORD = 'SGRAPHIX2027'; // Change for local preview; not secure authentication.
const KEY = 'sgraphix_progress_orders_v1';
const $ = id => document.getElementById(id);
let orders = loadOrders();
let isAdmin = false;
const steps = ['Antrean','Proses Desain','Revisi','ACC','Selesai'];
const progress = s => ({'Antrean':10,'Proses Desain':45,'Revisi':65,'ACC':85,'Selesai':100}[s] || 0);
function loadOrders(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function persist(){localStorage.setItem(KEY,JSON.stringify(orders));render()}
function safe(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function statusClass(s){return s.toLowerCase().replaceAll(' ','-')}
function card(o,admin=false){return `<article class="order"><div class="orderhead"><div><div class="code">${safe(o.code)}</div><strong>${safe(o.design)}</strong><div class="small">${safe(o.name)}</div></div><span class="status ${statusClass(o.status)}">${safe(o.status)}</span></div><div class="progress"><i style="width:${progress(o.status)}%"></i></div><p>${safe(o.note||'Belum ada catatan progres.')}</p>${o.preview? `<a href="${safe(o.preview)}" target="_blank" rel="noopener">Buka preview desain ↗</a>`:''}${admin?`<div class="row" style="margin-top:14px"><button class="secondary" data-edit="${safe(o.id)}">Edit</button><button class="danger" data-delete="${safe(o.id)}">Hapus</button></div>`:''}<div class="small" style="margin-top:9px">Pembaruan: ${safe(o.updated||'-')}</div></article>`}
function render(){ $('totalOrders').textContent=orders.length;$('activeOrders').textContent=orders.filter(o=>!['Selesai','ACC'].includes(o.status)).length;$('doneOrders').textContent=orders.filter(o=>o.status==='Selesai').length;$('orderCount').textContent=orders.length+' pesanan';$('orderList').innerHTML=orders.length?orders.slice().sort((a,b)=>b.updated.localeCompare(a.updated)).map(o=>card(o,true)).join(''):'<p class="muted">Belum ada pesanan. Tambahkan order pertama.</p>'; }
$('year').textContent=new Date().getFullYear();
$('adminToggle').onclick=()=>{$('loginPanel').classList.toggle('hidden');$('adminPass').focus()};
$('loginBtn').onclick=()=>{if($('adminPass').value===ADMIN_PASSWORD){isAdmin=true;$('loginPanel').classList.add('hidden');$('customerPanel').classList.add('hidden');$('intro').classList.add('hidden');$('adminArea').classList.remove('hidden');$('adminToggle').classList.add('hidden');$('loginError').textContent='';render()}else{$('loginError').textContent='Password tidak sesuai.'}};
$('logoutBtn').onclick=()=>{isAdmin=false;$('adminArea').classList.add('hidden');$('customerPanel').classList.remove('hidden');$('intro').classList.remove('hidden');$('adminToggle').classList.remove('hidden');$('adminPass').value=''};
$('lookupBtn').onclick=()=>{const code=$('lookupCode').value.trim().toUpperCase();const o=orders.find(x=>x.code.toUpperCase()===code);$('customerResult').innerHTML=o?card(o):'<div class="notice">Kode order tidak ditemukan. Periksa kembali kode yang diberikan admin.</div>'};
$('lookupCode').addEventListener('keydown',e=>{if(e.key==='Enter')$('lookupBtn').click()});
$('orderForm').onsubmit=e=>{e.preventDefault();const id=$('editId').value;const data={id:id||crypto.randomUUID(),name:$('customerName').value.trim(),code:$('orderCode').value.trim().toUpperCase(),design:$('designName').value.trim(),status:$('orderStatus').value,note:$('orderNote').value.trim(),preview:$('previewUrl').value.trim(),updated:new Date().toLocaleString('id-ID')};if(orders.some(o=>o.code===data.code&&o.id!==id)){alert('Kode order sudah digunakan.');return}if(id)orders=orders.map(o=>o.id===id?data:o);else orders.push(data);$('orderForm').reset();$('editId').value='';$('formTitle').textContent='Tambah order';persist()};
$('cancelEdit').onclick=()=>{$('orderForm').reset();$('editId').value='';$('formTitle').textContent='Tambah order'};
$('orderList').onclick=e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit){const o=orders.find(x=>x.id===edit);if(!o)return;$('editId').value=o.id;$('customerName').value=o.name;$('orderCode').value=o.code;$('designName').value=o.design;$('orderStatus').value=o.status;$('orderNote').value=o.note;$('previewUrl').value=o.preview;$('formTitle').textContent='Edit order';window.scrollTo({top:0,behavior:'smooth'})}if(del&&confirm('Hapus pesanan ini?')){orders=orders.filter(o=>o.id!==del);persist()}}
render();
})();