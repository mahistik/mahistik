const {createClient}=supabase;
const db=createClient(window.MAHISTIK_SUPABASE_URL,window.MAHISTIK_SUPABASE_ANON_KEY);
const $=s=>document.querySelector(s);
const configs={
 site_content:{label:"Profil & Tampilan",table:"site_settings",cols:[],show:[]},
 madrasahs:{label:"Madrasah",table:"madrasahs",cols:[["name","Nama madrasah","text",true],["level","Jenjang","text"],["address","Alamat","text"],["district","Kecamatan","text"],["regency","Kabupaten","text"],["head_name","Kepala madrasah","text"],["phone","Telepon publik","text"],["email","Email publik","email"],["profile","Profil singkat","textarea"],["vision","Visi","textarea"],["mission","Misi","textarea"],["accreditation","Akreditasi","text"],["logo_url","Foto / logo madrasah","image-upload"],["is_published","Tampilkan di website","checkbox"]],show:["name","level","district","regency","is_published"]},
 programs:{label:"Program",table:"programs",cols:[["name","Nama program","text",true],["description","Deskripsi","textarea"],["sort_order","Urutan tampil","number"],["is_active","Program aktif","checkbox"]],show:["name","sort_order","is_active"]},
 activities:{label:"Kegiatan",table:"activities",cols:[["title","Nama kegiatan","text",true],["program_id","Kategori program","fk:programs"],["madrasah_id","Madrasah","fk:madrasahs"],["activity_date","Tanggal kegiatan","date"],["start_time","Waktu mulai","time"],["end_time","Waktu selesai","time"],["location","Lokasi","text"],["description","Uraian kegiatan","textarea"],["status","Status","select:Terjadwal|Terlaksana|Ditunda"],["is_published","Tampilkan di website","checkbox"]],show:["title","activity_date","status","is_published"]},
 reports:{label:"Laporan kerja",table:"reports",cols:[["title","Judul laporan","text",true],["activity_id","Kegiatan terkait","fk:activities"],["madrasah_id","Madrasah","fk:madrasahs"],["program_id","Kategori program","fk:programs"],["report_date","Tanggal laporan","date"],["summary","Ringkasan pekerjaan","textarea"],["findings","Hasil / temuan","textarea"],["follow_up","Tindak lanjut","textarea"],["document_url","Tautan dokumen publik","url"],["is_published","Tampilkan di website","checkbox"]],show:["title","report_date","is_published"]},
 publications:{label:"Publikasi & karya",table:"publications",cols:[["title","Judul","text",true],["author","Penulis","text"],["publication_type","Jenis publikasi","text"],["abstract","Abstrak / ringkasan","textarea"],["content","Isi (opsional)","textarea"],["file_url","Tautan publik","url"],["published_date","Tanggal publikasi","date"],["is_published","Tampilkan di website","checkbox"]],show:["title","publication_type","published_date","is_published"]},
 shared_files:{label:"Berbagi file",table:"shared_files",cols:[["title","Nama dokumen","text",true],["description","Deskripsi","textarea"],["category","Kategori","text"],["file_url","Tautan file publik","url",true],["file_name","Nama file","text"],["is_published","Tampilkan di website","checkbox"]],show:["title","category","is_published"]},
 gallery:{label:"Galeri",table:"gallery",cols:[["title","Judul foto","text",true],["description","Keterangan","textarea"],["image_url","Foto galeri","image-upload",true],["activity_id","Kegiatan terkait","fk:activities"],["madrasah_id","Madrasah","fk:madrasahs"],["taken_at","Tanggal foto","date"],["is_published","Tampilkan di website","checkbox"]],show:["title","taken_at","is_published"]}
};
let current="madrasahs", rows={}, lookups={}, editing=null;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const titleCaseLabel=s=>String(s??"").split(/(\s+)/).map(part=>{if(!part.trim())return part;const key=part.toUpperCase();if(["SK","HP","NSM","NPSN","NPWP","URL","WA","SMS","HTML","PDF","USB","IT"].includes(key))return key;return part.charAt(0).toLocaleUpperCase("id-ID")+part.slice(1).toLocaleLowerCase("id-ID");}).join("");
function msg(t){$("#status").textContent=t}
function optionsFor(table){return lookups[table]||[]}
function fieldHtml(c){
 const [name,label,type,required]=c;let input="";
 if(type.startsWith("fk:")){const t=type.slice(3);input=`<select name="${name}"><option value="">— Pilih —</option>${optionsFor(t).map(x=>`<option value="${x.id}">${esc(x.name||x.title)}</option>`).join("")}</select>`}
 else if(type==="checkbox")input=`<label style="display:flex;gap:9px;align-items:center"><input style="width:auto" type="checkbox" name="${name}" value="true" checked> Ya</label>`;
 else if(type.startsWith("select:"))input=`<select name="${name}">${type.slice(7).split("|").map(x=>`<option>${esc(x)}</option>`).join("")}</select>`;
 else if(type==="textarea")input=`<textarea name="${name}"></textarea>`;
 else if(type==="image-upload")input=`<input name="${name}" type="file" accept="image/*"><small class="admin-small">Foto akan dikompres menjadi WebP sebelum diunggah.</small><input name="${name}_url" type="url" placeholder="Atau tempel URL gambar yang sudah ada">`;
 else input=`<input name="${name}" type="${type}" ${type==="number"?'step="1"':''} ${required?"required":""}>`;
 return `<div class="admin-field"><label>${esc(titleCaseLabel(label))}${required?" *":""}</label>${input}</div>`;
}
function renderTabs(){
 $("#tabs").innerHTML=Object.entries(configs).map(([k,c])=>`<button type="button" data-tab="${k}" class="${k===current?"active":""}">${esc(c.label)}</button>`).join("");
 $("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>selectTab(b.dataset.tab));
}
const madrasahSections=[
 {title:"A. Identitas Madrasah",fields:[
  ["name","Nama madrasah","text",true],["level","Jenjang pendidikan","text"],["school_status","Status madrasah (negeri/swasta)","text"],["nsm","NSM","text"],["npsn","NPSN","text"],["npwp","NPWP madrasah","text"],["established_year","Tahun berdiri / mulai beroperasi","text"],["accreditation","Status / peringkat akreditasi","text"],["accreditation_date","Tanggal penetapan akreditasi","date"],["madrasah_deed","Akta pendirian madrasah","text"]]},
 {title:"B. Identitas Penyelenggara",fields:[
  ["organizer_name","Nama yayasan / lembaga penyelenggara","text"],["foundation_deed","Nomor akta pendirian yayasan","text"],["founder_name","Nama pendiri (jika ada)","text"],["foundation_address","Alamat yayasan / pesantren","textarea"],["pesantren_character","Karakteristik pesantren / organisasi","text"]]},
 {title:"C. Status Kepemilikan",fields:[
  ["ownership_status","Status kepemilikan madrasah","text"],["land_ownership_status","Status kepemilikan tanah","text"],["land_ownership_document","Surat / nomor dokumen kepemilikan tanah","textarea"]]},
 {title:"D. Alamat dan Kontak",fields:[
  ["address","Alamat lengkap madrasah","textarea"],["village","Desa / kelurahan","text"],["district","Kecamatan","text"],["regency","Kabupaten / kota","text"],["province","Provinsi","text"],["postal_code","Kode pos","text"],["phone","Telepon / WhatsApp publik","text"],["email","Email publik","email"],["geographic_location","Letak geografis dan batas wilayah","textarea"],["coordinates","Titik koordinat (latitude, longitude)","text"]]},
 {title:"E. Kepala Madrasah",fields:[
  ["head_name","Nama kepala madrasah","text"],["head_phone","Nomor HP kepala madrasah","text"],["head_sk_number","Nomor SK pengangkatan kepala madrasah","text"],["head_service_period","Masa kerja kepala madrasah","text"]]},
 {title:"F. Kondisi Fisik dan Lingkungan",fields:[
  ["land_area","Luas tanah","text"],["building_area","Luas bangunan","text"],["pesantren_area","Luas area pesantren (jika ada)","text"],["demographic_data","Data demografis / kondisi lingkungan sekitar","textarea"],["facilities_description","Sarana dan prasarana","textarea"]]},
 {title:"G. Profil dan Arah Pengembangan",fields:[
  ["profile","Sejarah dan gambaran umum madrasah","textarea"],["vision","Visi","textarea"],["mission","Misi","textarea"],["goals","Tujuan madrasah","textarea"],["educator_data","Data pendidik dan tenaga kependidikan","textarea"],["student_data","Data peserta didik","textarea"]]},
 {title:"H. Foto dan Publikasi",fields:[
  ["logo_url","Foto / logo madrasah","image-upload"],["is_published","Tampilkan di website","checkbox"]]}
];
function renderForm(){
 const c=configs[current];$("#formTitle").textContent=(editing?"Ubah: ":"Tambah: ")+c.label;
 if(current==="site_content"){renderSiteContentForm();return;}
 if(current==="madrasahs"){
  const details=editing?.profile_details&&typeof editing.profile_details==="object"?editing.profile_details:{};
  $("#formFields").innerHTML=madrasahSections.map(section=>`<section class="admin-form-section"><h3>${esc(titleCaseLabel(section.title))}</h3><div class="admin-form-grid">${section.fields.map(fieldHtml).join("")}</div></section>`).join("");
  const form=$("#dataForm");
  madrasahSections.flatMap(x=>x.fields).forEach(([n,,t])=>{const el=form.elements[n];if(!el)return;const v=(n in (editing||{}))?editing[n]:details[n];if(t==="checkbox")el.checked=v===undefined?true:!!v;else if(t==="image-upload"){form.elements[n+"_url"].value=v??"";}else el.value=v??"";});
  return;
 }
 $("#formFields").innerHTML=c.cols.map(fieldHtml).join("");
 if(editing){const form=$("#dataForm");c.cols.forEach(([n,,t])=>{const el=form.elements[n];if(!el)return;const v=editing[n];if(t==="checkbox")el.checked=!!v;else if(t==="image-upload"){form.elements[n+"_url"].value=v??"";}else el.value=v??"";});}
}
function renderList(){
 const c=configs[current], data=rows[current]||[];
 $("#listTitle").textContent=`Daftar ${c.label} (${data.length})`;
 $("#tableHead").innerHTML="<tr>"+c.show.map(n=>`<th>${esc(c.cols.find(x=>x[0]===n)?.[1]||n)}</th>`).join("")+"<th>Aksi</th></tr>";
 const canBackup=["reports","publications","madrasahs"].includes(current);
 $("#tableBody").innerHTML=data.map(r=>`<tr>${c.show.map(n=>`<td>${n==="is_published"||n==="is_active"?(r[n]?"Ya":"Tidak"):esc(r[n]??"—")}</td>`).join("")}<td>${canBackup?`<button type="button" data-backup="${r.id}">Unduh PDF</button> `:""}<button type="button" data-edit="${r.id}">Ubah</button> <button type="button" class="danger" data-delete="${r.id}">Hapus</button></td></tr>`).join("")||`<tr><td colspan="${c.show.length+1}" class="admin-muted">Belum ada data.</td></tr>`;
 $("#tableBody").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{editing=data.find(x=>x.id===b.dataset.edit);renderForm();window.scrollTo({top:0,behavior:"smooth"})});
 $("#tableBody").querySelectorAll("[data-delete]").forEach(b=>b.onclick=async()=>{if(!confirm("Hapus data ini? Tindakan ini tidak dapat dibatalkan."))return;const {error}=await db.from(c.table).delete().eq("id",b.dataset.delete);if(error)msg("Gagal menghapus: "+error.message);else{msg("Data berhasil dihapus.");await loadCurrent()}});
 $("#tableBody").querySelectorAll("[data-backup]").forEach(b=>b.onclick=async()=>{const record=data.find(x=>x.id===b.dataset.backup);b.disabled=true;b.textContent="Menyiapkan…";try{await downloadRecordPdf(current,record)}catch(err){console.error(err);msg("PDF belum dapat dibuat: "+(err.message||err));}finally{b.disabled=false;b.textContent="Unduh PDF";}});
}

async function loadPdfLibrary(){
 if(window.jspdf?.jsPDF)return window.jspdf.jsPDF;
 if(window.__mahistikPdfLoading)return window.__mahistikPdfLoading;
 window.__mahistikPdfLoading=new Promise((resolve,reject)=>{
  const script=document.createElement("script");
  script.src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js";
  script.onload=()=>window.jspdf?.jsPDF?resolve(window.jspdf.jsPDF):reject(new Error("Pustaka PDF tidak tersedia."));
  script.onerror=()=>reject(new Error("Gagal memuat pustaka PDF. Periksa koneksi internet."));
  document.head.appendChild(script);
 });
 return window.__mahistikPdfLoading;
}
function pdfSafeName(value){return String(value||"dokumen").normalize("NFKD").replace(/[^\w-]+/g,"-").replace(/^-|-$/g,"").slice(0,70)||"dokumen";}
function pdfDate(value){if(!value)return "—";const d=new Date(value+"T00:00:00");return Number.isNaN(d.getTime())?String(value):d.toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});}
async function imageAsDataUrl(url){
 if(!url)return null;
 try{
  const response=await fetch(url,{mode:"cors"});if(!response.ok)return null;
  const blob=await response.blob();const bitmap=await createImageBitmap(blob);
  const canvas=document.createElement("canvas");canvas.width=bitmap.width;canvas.height=bitmap.height;
  canvas.getContext("2d").drawImage(bitmap,0,0);
  return canvas.toDataURL("image/jpeg",0.86);
 }catch(_){return null;}
}
async function downloadRecordPdf(kind,record){
 const JsPDF=await loadPdfLibrary();
 const doc=new JsPDF({unit:"mm",format:"a4"});
 const pageW=210,pageH=297,left=18,right=18;
 let y=20;
 const addHeader=(title,subtitle)=>{
  doc.setFillColor(18,60,45);doc.rect(0,0,pageW,38,"F");
  doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(17);doc.text("MAHISTIK",left,17);
  doc.setFont("helvetica","normal");doc.setFontSize(8);doc.text("Sahabat madrasah untuk mewujudkan madrasah maju, bermutu, mendunia",left,24);
  doc.setFont("helvetica","bold");doc.setFontSize(12);doc.text(title,left,33);
  doc.setTextColor(35,48,40);doc.setFont("helvetica","normal");doc.setFontSize(9);
  y=47;doc.text(subtitle,left,y);y+=9;
 };
 const ensure=(height=8)=>{if(y+height>pageH-18){doc.addPage();y=20;}};
 const addSection=(title)=>{
  ensure(13);doc.setFillColor(239,243,238);doc.roundedRect(left,y-5,pageW-left-right,9,1.5,1.5,"F");
  doc.setTextColor(18,60,45);doc.setFont("helvetica","bold");doc.setFontSize(10);doc.text(title,left+2,y+1);y+=10;
 };
 const addField=(label,value)=>{
  if(value===undefined||value===null||String(value).trim()==="")return;
  const text=String(value);
  doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(55,70,60);
  const labelLines=doc.splitTextToSize(label,48);
  doc.setFont("helvetica","normal");const valueLines=doc.splitTextToSize(text, pageW-left-right-54);
  const h=Math.max(labelLines.length,valueLines.length)*4.5+3;ensure(h);
  doc.setFont("helvetica","bold");doc.text(labelLines,left,y);
  doc.setFont("helvetica","normal");doc.text(valueLines,left+54,y);
  y+=h;
 };
 const addImage=async(url,caption)=>{
  const data=await imageAsDataUrl(url);if(!data)return;
  ensure(62);try{doc.addImage(data, data.startsWith("data:image/png")?"PNG":"JPEG",left,y,55,42,undefined,"FAST");y+=45;if(caption){doc.setFontSize(8);doc.text(String(caption).slice(0,90),left,y);y+=5;}}catch(_){}
 };
 const addFooter=()=>{
  const count=doc.getNumberOfPages();
  for(let i=1;i<=count;i++){doc.setPage(i);doc.setDrawColor(220,225,220);doc.line(left,pageH-13,pageW-right,pageH-13);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(110,120,112);doc.text("Arsip pribadi Mahistik · Dibuat "+new Date().toLocaleDateString("id-ID"),left,pageH-8);doc.text(`${i}/${count}`,pageW-right,pageH-8,{align:"right"});}
 };
 if(kind==="reports"){
  const [activityRes,madrasahRes,programRes]=await Promise.all([
   record.activity_id?db.from("activities").select("title,activity_date,location,start_time,end_time,description").eq("id",record.activity_id).maybeSingle():Promise.resolve({data:null}),
   record.madrasah_id?db.from("madrasahs").select("name").eq("id",record.madrasah_id).maybeSingle():Promise.resolve({data:null}),
   record.program_id?db.from("programs").select("name").eq("id",record.program_id).maybeSingle():Promise.resolve({data:null})
  ]);
  addHeader("BACKUP LAPORAN KERJA",record.title||"Laporan kerja");
  addField("Judul",record.title);addField("Tanggal laporan",pdfDate(record.report_date));addField("Madrasah",madrasahRes.data?.name);addField("Program",programRes.data?.name);addField("Kegiatan terkait",activityRes.data?.title);addField("Tanggal kegiatan",pdfDate(activityRes.data?.activity_date));addField("Lokasi kegiatan",activityRes.data?.location);addField("Uraian kegiatan",activityRes.data?.description);addField("Waktu", [activityRes.data?.start_time,activityRes.data?.end_time].filter(Boolean).join(" – "));addField("Status publikasi",record.is_published?"Dipublikasikan":"Tidak dipublikasikan");
  addSection("Ringkasan pekerjaan");addField("Ringkasan",record.summary);addSection("Hasil dan temuan");addField("Temuan",record.findings);addSection("Tindak lanjut");addField("Tindak lanjut",record.follow_up);addField("Dokumen publik",record.document_url);
  const galleryQuery=db.from("gallery").select("title,image_url").eq("is_published",true);
  if(record.activity_id)galleryQuery.eq("activity_id",record.activity_id);else if(record.madrasah_id)galleryQuery.eq("madrasah_id",record.madrasah_id);
  const {data:photos}=await galleryQuery.limit(12);
  if(photos?.length){addSection("Dokumentasi foto");for(const photo of photos)await addImage(photo.image_url,photo.title);}
 }else if(kind==="publications"){
  addHeader("BACKUP PUBLIKASI & KARYA",record.title||"Publikasi dan karya");
  addField("Judul",record.title);addField("Penulis",record.author);addField("Jenis publikasi",record.publication_type);addField("Tanggal publikasi",pdfDate(record.published_date));addField("Status publikasi",record.is_published?"Dipublikasikan":"Tidak dipublikasikan");
  addSection("Abstrak / Ringkasan");addField("Ringkasan",record.abstract);addSection("Isi karya");addField("Isi",record.content);addSection("Tautan berkas");addField("URL berkas publik",record.file_url);
 }else if(kind==="madrasahs"){
  const details={...(record.profile_details||{}),...record};
  addHeader("BACKUP PROFIL MADRASAH",record.name||"Madrasah dampingan");
  addField("Nama madrasah",record.name);addField("Jenjang",record.level);addField("Alamat",record.address);addField("Kecamatan",record.district);addField("Kabupaten / kota",record.regency);addField("Provinsi",details.province);addField("Status publikasi",record.is_published?"Dipublikasikan":"Tidak dipublikasikan");
  const groups=[
   ["Identitas Madrasah",["school_status","madrasah_deed","nsm","npsn","npwp","established_year","accreditation","accreditation_date"]],
   ["Identitas Penyelenggara",["organizer_name","foundation_deed","founder_name","foundation_address","pesantren_character"]],
   ["Status Kepemilikan",["ownership_status","land_ownership_status","land_ownership_document"]],
   ["Alamat dan Kontak",["village","district","regency","province","postal_code","phone","email","geographic_location","coordinates"]],
   ["Kepala Madrasah",["head_name","head_phone","head_sk_number","head_service_period"]],
   ["Kondisi Fisik dan Lingkungan",["land_area","building_area","pesantren_area","demographic_data","facilities_description"]],
   ["Profil dan Arah Pengembangan",["profile","vision","mission","goals","educator_data","student_data"]]
  ];
  const labels={school_status:"Status madrasah",madrasah_deed:"Akta pendirian madrasah",nsm:"NSM",npsn:"NPSN",npwp:"NPWP",established_year:"Tahun berdiri",accreditation:"Akreditasi",accreditation_date:"Tanggal akreditasi",organizer_name:"Penyelenggara",foundation_deed:"Akta pendirian yayasan",founder_name:"Pendiri",foundation_address:"Alamat penyelenggara",pesantren_character:"Karakteristik pesantren / organisasi",ownership_status:"Status kepemilikan madrasah",land_ownership_status:"Status kepemilikan tanah",land_ownership_document:"Dokumen kepemilikan tanah",village:"Desa / kelurahan",district:"Kecamatan",regency:"Kabupaten / kota",province:"Provinsi",postal_code:"Kode pos",phone:"Telepon / WhatsApp",email:"Email",geographic_location:"Letak geografis",coordinates:"Koordinat",head_name:"Kepala madrasah",head_phone:"Nomor HP kepala madrasah",head_sk_number:"Nomor SK kepala madrasah",head_service_period:"Masa kerja kepala madrasah",land_area:"Luas tanah",building_area:"Luas bangunan",pesantren_area:"Luas area pesantren",demographic_data:"Data demografis dan lingkungan",facilities_description:"Sarana dan prasarana",profile:"Sejarah dan gambaran umum",vision:"Visi",mission:"Misi",goals:"Tujuan",educator_data:"Pendidik dan tenaga kependidikan",student_data:"Data peserta didik"};
  for(const [group,keys] of groups){addSection(group);for(const key of keys)addField(labels[key]||key,details[key]);}
  if(record.logo_url){addSection("Logo / Foto Madrasah");await addImage(record.logo_url,record.name);}
  const {data:photos}=await db.from("gallery").select("title,image_url").eq("madrasah_id",record.id).eq("is_published",true).limit(20);
  if(photos?.length){addSection("Galeri Madrasah");for(const photo of photos)await addImage(photo.image_url,photo.title);}
 }
 addFooter();
 doc.save(`${pdfSafeName(record.title||record.name||"mahistik")}-backup.pdf`);
 msg("PDF berhasil dibuat dan diunduh ke perangkat. Data Supabase tidak diubah.");
}

async function loadLookups(){
 const [m,a,p]=await Promise.all([db.from("madrasahs").select("id,name").order("name"),db.from("activities").select("id,title").order("title"),db.from("programs").select("id,name").order("sort_order")]);
 lookups.madrasahs=m.data||[];lookups.activities=a.data||[];lookups.programs=p.data||[];
}
async function loadCurrent(){
 const c=configs[current];
 if(current==="site_content"){const panel=$("#listTitle").closest(".admin-panel");if(panel)panel.hidden=true;await loadSiteContent();return;}
 const panel=$("#listTitle").closest(".admin-panel");if(panel)panel.hidden=false;
 msg("Memuat "+c.label.toLowerCase()+"…");
 const {data,error}=await db.from(c.table).select("*").order("created_at",{ascending:false});
 if(error){msg("Tidak dapat memuat data: "+error.message);return}
 rows[current]=data||[];renderList();msg("Data berhasil dimuat.");
}
async function selectTab(k){current=k;editing=null;renderTabs();renderForm();await loadCurrent()}
let siteContent={};
const siteFields=[
 ["profile_name","Nama pemilik / profil","text"],["profile_job","Pekerjaan / jabatan","text"],["profile_address","Alamat","textarea"],["profile_phone","Nomor kontak publik","text"],["profile_email","Email kontak publik","email"],["profile_photo_url","Foto profil bulat","image-upload"],["hero_photo_url","Foto utama beranda","image-upload"],["profile_social_instagram","Instagram (URL)","url"],["profile_social_facebook","Facebook (URL)","url"],["profile_social_youtube","YouTube (URL)","url"],["profile_social_tiktok","TikTok (URL)","url"],["profile_social_linkedin","LinkedIn (URL)","url"],
 ["site_name","Nama website","text"],["site_subtitle","Subjudul banner","text"],["site_tagline","Judul utama beranda","textarea"],["site_intro","Pengantar beranda","textarea"],["site_profile","Teks bagian Profil","textarea"],["site_contact_eyebrow","Label kecil bagian Kontak (misalnya: TERHUBUNG)","text"],["site_contact_title","Judul bagian Kontak","text"],["site_contact_text","Teks bagian Kontak","textarea"],["site_footer_text","Teks footer","textarea"],
 ["nav_profile","Nama menu Profil","text"],["nav_madrasah","Nama menu Madrasah Dampingan","text"],["nav_program","Nama menu Program","text"],["nav_agenda","Nama menu Agenda","text"],["nav_reports","Nama menu Laporan Kerja","text"],["nav_scholarly","Nama menu Karya Ilmiah","text"],["nav_publications","Nama menu Publikasi","text"],["nav_gallery","Nama menu Galeri","text"],["nav_contact","Nama menu Kontak","text"],
 ["heading_profile","Judul bagian Profil","text"],["heading_madrasah","Judul bagian Madrasah","text"],["heading_program","Judul bagian Program","text"],["heading_agenda","Judul bagian Agenda","text"],["heading_reports","Judul bagian Laporan Kerja","text"],["heading_scholarly","Judul bagian Karya Ilmiah","text"],["heading_publications","Judul bagian Publikasi","text"],["heading_gallery","Judul bagian Galeri","text"]
];
async function loadSiteContent(){
 msg("Memuat profil dan pengaturan tampilan…");
 const {data,error}=await db.from("site_settings").select("setting_value").eq("setting_key","public_site_content").maybeSingle();
 if(error){msg("Belum dapat membaca pengaturan. Jalankan SQL tambahan yang ada di paket revisi. "+error.message);return;}
 siteContent=data?.setting_value||{};
 renderSiteContentForm();msg("Pengaturan website siap diedit.");
}
function renderSiteContentForm(){
 $("#formFields").innerHTML=siteFields.map(([n,label,type])=>`<div class="admin-field"><label>${esc(label)}</label>${type==="textarea"?`<textarea name="${n}">${esc(siteContent[n]||"")}</textarea>`:type==="image-upload"?`<input name="${n}" type="file" accept="image/*"><small class="admin-small">Pilih foto untuk dikompres otomatis, atau gunakan URL lama:</small><input name="${n}_url" type="url" value="${esc(siteContent[n]||"")}" placeholder="URL gambar">`:`<input name="${n}" type="${type}" value="${esc(siteContent[n]||"")}">`}</div>`).join("");
}
function resetForm(){editing=null;renderForm()}
async function compressAndUpload(file,folder){
 if(!file)return null;
 if(!file.type.startsWith("image/"))throw new Error("Pilih berkas gambar.");
 const img=await createImageBitmap(file);
 const max=1200,scale=Math.min(1,max/Math.max(img.width,img.height));
 const canvas=document.createElement("canvas");canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
 const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0,canvas.width,canvas.height);
 let blob=null;
 for(const quality of [0.78,0.70,0.62,0.54,0.46]){
  blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",quality));
  if(blob&&blob.size<=500*1024)break;
 }
 if(!blob)throw new Error("Gagal mengompres gambar.");
 if(blob.size>500*1024)throw new Error("Ukuran foto masih lebih dari 500 KB. Gunakan foto yang lebih kecil.");
 const path=`${folder}/${Date.now()}-${crypto.randomUUID()}.webp`;
 const {error}=await db.storage.from("mahistik-media").upload(path,blob,{contentType:"image/webp",upsert:false});
 if(error)throw error;
 return db.storage.from("mahistik-media").getPublicUrl(path).data.publicUrl;
}
$("#dataForm").addEventListener("submit",async e=>{
 e.preventDefault();
 if(current==="site_content"){
  const next={};
  for(const [n,,type] of siteFields){const el=e.target.elements[n];if(type==="image-upload"){const file=el.files?.[0];next[n]=file?await compressAndUpload(file,n==="profile_photo_url"?"profile":"hero"):e.target.elements[n+"_url"].value.trim();}else next[n]=el.value.trim();}
  msg("Menyimpan pengaturan website…");
  const {data:existing,error:readError}=await db.from("site_settings").select("id").eq("setting_key","public_site_content").maybeSingle();
  if(readError){msg("Gagal memeriksa pengaturan: "+readError.message);return;}
  const result=existing
   ? await db.from("site_settings").update({setting_value:next}).eq("id",existing.id)
   : await db.from("site_settings").insert({setting_key:"public_site_content",setting_value:next});
  if(result.error){msg("Gagal menyimpan pengaturan: "+result.error.message);return;}
  siteContent=next;msg("Profil dan tampilan website berhasil disimpan.");return;
 }
 const c=configs[current],obj={};
 const fields=current==="madrasahs"?madrasahSections.flatMap(x=>x.fields):c.cols;
 const detailFields=new Set(current==="madrasahs"?madrasahSections.flatMap(x=>x.fields.map(f=>f[0])).filter(n=>!c.cols.some(f=>f[0]===n)):[]);
 const details={...(editing?.profile_details||{})};
 for(const [n,,t] of fields){const el=e.target.elements[n];if(!el)continue;let v=t==="checkbox"?el.checked:el.value;
  if(t==="image-upload"){const file=el.files?.[0];const urlInput=e.target.elements[n+"_url"];if(file){msg("Mengompres dan mengunggah foto…");v=await compressAndUpload(file,current==="gallery"?"gallery":"madrasahs");}else{v=urlInput?.value||editing?.[n]||details[n]||"";} }
  if(detailFields.has(n)){if(v!==""&&v!==null)details[n]=v;else delete details[n];}
  else if(v!==""&&v!==null)obj[n]=v;
 }
 if(current==="madrasahs")obj.profile_details=details;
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
