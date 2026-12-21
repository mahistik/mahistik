const {createClient}=supabase;
const db=createClient(window.MAHISTIK_SUPABASE_URL,window.MAHISTIK_SUPABASE_ANON_KEY);
const $=s=>document.querySelector(s);
const configs={
 madrasahs:{label:"Madrasah",table:"madrasahs",cols:[["name","Nama madrasah","text",true],["level","Jenjang","text"],["address","Alamat","text"],["district","Kecamatan","text"],["regency","Kabupaten","text"],["head_name","Kepala madrasah","text"],["phone","Telepon publik","text"],["email","Email publik","email"],["profile","Profil singkat","textarea"],["vision","Visi","textarea"],["mission","Misi","textarea"],["accreditation","Akreditasi","text"],["logo_url","URL logo","url"],["is_published","Tampilkan di website","checkbox"]],show:["name","level","district","regency","is_published"]},
 programs:{label:"Program",table:"programs",cols:[["name","Nama program","text",true],["description","Deskripsi","textarea"],["sort_order","Urutan tampil","number"],["is_active","Program aktif","checkbox"]],show:["name","sort_order","is_active"]},
 activities:{label:"Kegiatan",table:"activities",cols:[["title","Nama kegiatan","text",true],["program_id","Kategori program","fk:programs"],["madrasah_id","Madrasah","fk:madrasahs"],["activity_date","Tanggal kegiatan","date"],["start_time","Waktu mulai","time"],["end_time","Waktu selesai","time"],["location","Lokasi","text"],["description","Uraian kegiatan","textarea"],["status","Status","select:Terjadwal|Terlaksana|Ditunda"],["is_published","Tampilkan di website","checkbox"]],show:["title","activity_date","status","is_published"]},
 reports:{label:"Laporan kerja",table:"reports",cols:[["title","Judul laporan","text",true],["activity_id","Kegiatan terkait","fk:activities"],["madrasah_id","Madrasah","fk:madrasahs"],["program_id","Kategori program","fk:programs"],["report_date","Tanggal laporan","date"],["summary","Ringkasan pekerjaan","textarea"],["findings","Hasil / temuan","textarea"],["follow_up","Tindak lanjut","textarea"],["document_url","Tautan dokumen publik","url"],["is_published","Tampilkan di website","checkbox"]],show:["title","report_date","is_published"]},
 publications:{label:"Publikasi & karya",table:"publications",cols:[["title","Judul","text",true],["author","Penulis","text"],["publication_type","Jenis publikasi","text"],["abstract","Abstrak / ringkasan","textarea"],["content","Isi (opsional)","textarea"],["file_url","Tautan publik","url"],["published_date","Tanggal publikasi","date"],["is_published","Tampilkan di website","checkbox"]],show:["title","publication_type","published_date","is_published"]},
 shared_files:{label:"Berbagi file",table:"shared_files",cols:[["title","Nama dokumen","text",true],["description","Deskripsi","textarea"],["category","Kategori","text"],["file_url","Tautan file publik","url",true],["file_name","Nama file","text"],["is_published","Tampilkan di website","checkbox"]],show:["title","category","is_published"]},
 gallery:{label:"Galeri",table:"gallery",cols:[["title","Judul foto","text",true],["description","Keterangan","textarea"],["image_url","URL gambar publik","url",true],["activity_id","Kegiatan terkait","fk:activities"],["madrasah_id","Madrasah","fk:madrasahs"],["taken_at","Tanggal foto","date"],["is_published","Tampilkan di website","checkbox"]],show:["title","taken_at","is_published"]}
};
let current="madrasahs", rows={}, lookups={}, editing=null;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function msg(t){$("#status").textContent=t}
function optionsFor(table){return lookups[table]||[]}
function fieldHtml(c){
 const [name,label,type,required]=c;let input="";
 if(type.startsWith("fk:")){const t=type.slice(3);input=`<select name="${name}"><option value="">— Pilih —</option>${optionsFor(t).map(x=>`<option value="${x.id}">${esc(x.name||x.title)}</option>`).join("")}</select>`}
 else if(type==="checkbox")input=`<label style="display:flex;gap:9px;align-items:center"><input style="width:auto" type="checkbox" name="${name}" value="true" checked> Ya</label>`;
 else if(type.startsWith("select:"))input=`<select name="${name}">${type.slice(7).split("|").map(x=>`<option>${esc(x)}</option>`).join("")}</select>`;
 else if(type==="textarea")input=`<textarea name="${name}"></textarea>`;
 else input=`<input name="${name}" type="${type}" ${type==="number"?'step="1"':''} ${required?"required":""}>`;
 return `<div class="admin-field"><label>${esc(label)}${required?" *":""}</label>${input}</div>`;
}
function renderTabs(){
 $("#tabs").innerHTML=Object.entries(configs).map(([k,c])=>`<button type="button" data-tab="${k}" class="${k===current?"active":""}">${esc(c.label)}</button>`).join("");
 $("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>selectTab(b.dataset.tab));
}
function renderForm(){
 const c=configs[current];$("#formTitle").textContent=(editing?"Ubah: ":"Tambah: ")+c.label;
 $("#formFields").innerHTML=c.cols.map(fieldHtml).join("");
 if(editing){const form=$("#dataForm");c.cols.forEach(([n,,t])=>{const el=form.elements[n];if(!el)return;const v=editing[n];if(t==="checkbox")el.checked=!!v;else el.value=v??"";});}
}
function renderList(){
 const c=configs[current], data=rows[current]||[];
 $("#listTitle").textContent=`Daftar ${c.label} (${data.length})`;
 $("#tableHead").innerHTML="<tr>"+c.show.map(n=>`<th>${esc(c.cols.find(x=>x[0]===n)?.[1]||n)}</th>`).join("")+"<th>Aksi</th></tr>";
 $("#tableBody").innerHTML=data.map(r=>`<tr>${c.show.map(n=>`<td>${n==="is_published"||n==="is_active"?(r[n]?"Ya":"Tidak"):esc(r[n]??"—")}</td>`).join("")}<td><button type="button" data-edit="${r.id}">Ubah</button> <button type="button" class="danger" data-delete="${r.id}">Hapus</button></td></tr>`).join("")||`<tr><td colspan="${c.show.length+1}" class="admin-muted">Belum ada data.</td></tr>`;
 $("#tableBody").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{editing=data.find(x=>x.id===b.dataset.edit);renderForm();window.scrollTo({top:0,behavior:"smooth"})});
 $("#tableBody").querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{if(!confirm("Hapus data ini? Tindakan ini tidak dapat dibatalkan."))return;const {error}=await db.from(c.table).delete().eq("id",b.dataset.delete);if(error)msg("Gagal menghapus: "+error.message);else{msg("Data berhasil dihapus.");await loadCurrent()}});
}
async function loadLookups(){
 const [m,a,p]=await Promise.all([db.from("madrasahs").select("id,name").order("name"),db.from("activities").select("id,title").order("title"),db.from("programs").select("id,name").order("sort_order")]);
 lookups.madrasahs=m.data||[];lookups.activities=a.data||[];lookups.programs=p.data||[];
}
async function loadCurrent(){
 const c=configs[current];msg("Memuat "+c.label.toLowerCase()+"…");
 const {data,error}=await db.from(c.table).select("*").order("created_at",{ascending:false});
 if(error){msg("Tidak dapat memuat data: "+error.message);return}
 rows[current]=data||[];renderList();msg("Data berhasil dimuat.");
}
async function selectTab(k){current=k;editing=null;renderTabs();renderForm();await loadCurrent()}
function resetForm(){editing=null;renderForm()}
$("#dataForm").addEventListener("submit",async e=>{
 e.preventDefault();const c=configs[current],obj={};
 c.cols.forEach(([n,,t])=>{const el=e.target.elements[n];if(!el)return;let v=t==="checkbox"?el.checked:el.value;if(t==="number")v=v===""?0:Number(v);if(v!==""&&v!==null)obj[n]=v;});
 if(!editing&&current==="activities"&&!obj.status)obj.status="Terjadwal";
 const query=editing?db.from(c.table).update(obj).eq("id",editing.id):db.from(c.table).insert(obj);
 const {error}=await query;
 if(error){msg("Gagal menyimpan: "+error.message);return}
 msg("Data berhasil disimpan.");resetForm();await loadLookups();await loadCurrent();
});
$("#cancelEdit").onclick=resetForm;$("#refreshBtn").onclick=async()=>{await loadLookups();await loadCurrent()};
$("#loginForm").addEventListener("submit",async e=>{
 e.preventDefault();$("#loginMessage").textContent="Memeriksa akun…";
 const {data,error}=await db.auth.signInWithPassword({email:$("#email").value,password:$("#password").value});
 if(error){$("#loginMessage").textContent="Tidak dapat masuk: "+error.message;return}
 await showDashboard(data.user);
});
async function showDashboard(user){
 const {data,error}=await db.from("admin_users").select("full_name,role,is_active").eq("user_id",user.id).maybeSingle();
 if(error||!data||!data.is_active){await db.auth.signOut();$("#loginMessage").textContent="Akun ini belum terdaftar sebagai admin aktif.";return}
 $("#loginPanel").classList.add("hidden");$("#dashboard").classList.remove("hidden");$("#userLabel").textContent=`Masuk sebagai ${data.full_name||user.email} · ${data.role}`;
 await loadLookups();renderTabs();renderForm();await loadCurrent();
}
$("#logoutBtn").onclick=async()=>{await db.auth.signOut();location.reload()};
(async()=>{const {data}=await db.auth.getSession();if(data.session)await showDashboard(data.session.user)})();
