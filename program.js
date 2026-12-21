const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateFmt=d=>{if(!d)return "Tanggal belum ditentukan";const x=new Date(d+"T00:00:00");return isNaN(x)?"Tanggal belum ditentukan":x.toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"});};
const client=window.supabase?.createClient(window.MAHISTIK_SUPABASE_URL,window.MAHISTIK_SUPABASE_ANON_KEY);
const id=new URLSearchParams(location.search).get("id");
function empty(t){return `<div class="empty">${esc(t)}</div>`;}
function renderBrand(c={}){
 $("#brandName").textContent=c.site_name||"MAHISTIK";$("#brandSub").textContent=c.site_subtitle||"Jurnal Pendampingan Madrasah";
 if(c.profile_photo_url){$("#brandPhoto").src=c.profile_photo_url;$("#brandPhoto").classList.add("has-photo");}
 $("#footerName").textContent=c.site_name||"MAHISTIK";$("#footerSub").textContent=c.site_subtitle||"Jurnal Pendampingan Madrasah";
 $("#footerText").textContent=c.site_footer_text||`© ${new Date().getFullYear()} ${c.site_name||"Mahistik"} · Dibangun untuk berbagi praktik baik.`;
 const map={nav_profile:["profil","Profil"],nav_madrasah:["madrasah","Madrasah Dampingan"],nav_program:["program","Program"],nav_agenda:["agenda","Agenda"],nav_reports:["laporan","Laporan Kerja"],nav_scholarly:["karya-ilmiah","Karya Ilmiah"],nav_publications:["publikasi","Publikasi"],nav_gallery:["galeri","Galeri"],nav_contact:["kontak","Kontak"]};
 Object.entries(map).forEach(([k,[hash,fallback]])=>{const a=document.querySelector(`#nav a[href="index.html#${hash}"]`);if(a)a.textContent=c[k]||fallback;});
 $("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
}
async function start(){
 if(!id||!client){$("#programTitle").textContent="Program tidak ditemukan";$("#activityCards").innerHTML=empty("Tautan program tidak lengkap atau layanan data belum tersedia.");return;}
 const [pr,ac,ga,st]=await Promise.all([
  client.from("programs").select("*").eq("id",id).eq("is_active",true).maybeSingle(),
  client.from("activities").select("*,madrasahs(name)").eq("program_id",id).eq("is_published",true).order("activity_date",{ascending:false}),
  client.from("gallery").select("*").eq("is_published",true).order("taken_at",{ascending:false}),
  client.from("site_settings").select("setting_value").eq("setting_key","public_site_content").maybeSingle()
 ]);
 renderBrand(st.data?.setting_value||{});
 if(pr.error||!pr.data){$("#programTitle").textContent="Program tidak ditemukan";$("#activityCards").innerHTML=empty("Program ini tidak tersedia atau belum dipublikasikan.");return;}
 const program=pr.data;document.title=`${program.name} | Mahistik`;
 $("#programTitle").textContent=program.name;$("#programDescription").textContent=program.description||"Dokumentasi kegiatan, pelaksanaan, dan praktik baik pada program ini.";
 const activities=ac.data||[],gallery=ga.data||[];
 if(ac.error){$("#activityCards").innerHTML=empty("Kegiatan belum dapat dimuat. Silakan coba beberapa saat lagi.");return;}
 $("#activityCards").innerHTML=activities.length?activities.map(a=>{
  const photos=gallery.filter(g=>g.activity_id===a.id);
  return `<article class="program-activity-card"><div class="program-activity-meta"><span>${esc(dateFmt(a.activity_date))}</span>${a.madrasahs?.name?`<span>${esc(a.madrasahs.name)}</span>`:""}${a.location?`<span>${esc(a.location)}</span>`:""}</div><h3>${esc(a.title)}</h3>${a.description?`<div class="program-activity-description">${esc(a.description).replace(/\n/g,"<br>")}</div>`:""}${a.start_time||a.end_time?`<p class="program-time">Waktu: ${esc([a.start_time,a.end_time].filter(Boolean).join("–"))}</p>`:""}${photos.length?`<div class="program-gallery">${photos.map(g=>`<figure><img src="${esc(g.image_url)}" alt="${esc(g.title||a.title)}" loading="lazy"><figcaption>${esc(g.title||"Dokumentasi kegiatan")}${g.description?` · ${esc(g.description)}`:""}</figcaption></figure>`).join("")}</div>`:`<p class="program-no-gallery">Foto dokumentasi kegiatan akan ditampilkan di sini.</p>`}</article>`;
 }).join(""):empty("Belum ada kegiatan yang dipublikasikan dalam program ini.");
}
start().catch(e=>{console.error(e);$("#activityCards").innerHTML=empty("Terjadi kendala saat memuat halaman program.");});
