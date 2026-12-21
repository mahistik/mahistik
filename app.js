const $=s=>document.querySelector(s);let DATA;
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateFmt=d=>{if(!d)return "Tanggal belum ditentukan";const x=new Date(d+"T00:00:00");return isNaN(x)?"Tanggal belum ditentukan":x.toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});};
function empty(msg){return `<div class="empty">${safe(msg)}</div>`}
function render(d){DATA=d;const c=d.siteContent||{};
$("#brandName").textContent=c.site_name||d.site.name;$("#brandSub").textContent=c.site_subtitle||d.site.subtitle;$("#heroTitle").textContent=c.site_tagline||d.site.tagline;$("#heroIntro").textContent=c.site_intro||d.site.intro;$("#profileText").textContent=c.site_profile||d.site.profile;$("#year").textContent=new Date().getFullYear();
if(c.profile_photo_url){$("#brandPhoto").src=c.profile_photo_url;$("#brandPhoto").classList.add("has-photo");}else{$("#brandPhoto").classList.remove("has-photo");$("#brandPhoto").src="";}
const portrait=$("#profilePortrait"),portraitPlaceholder=$("#profilePortraitPlaceholder");if(portrait){if(c.profile_photo_url){portrait.src=c.profile_photo_url;portrait.hidden=false;if(portraitPlaceholder)portraitPlaceholder.hidden=true;}else{portrait.removeAttribute("src");portrait.hidden=true;if(portraitPlaceholder)portraitPlaceholder.hidden=false;}}
if(c.hero_photo_url){$("#heroPhoto").src=c.hero_photo_url;$("#heroPhoto").classList.add("has-photo");}
const profileRows=[
 c.profile_job?`<div class="profile-info-row"><span>Pekerjaan</span><strong>${safe(c.profile_job)}</strong></div>`:"",
 c.profile_address?`<div class="profile-info-row"><span>Alamat</span><strong>${safe(c.profile_address)}</strong></div>`:"",
 c.profile_phone?`<div class="profile-info-row"><span>WhatsApp</span><strong><a href="https://wa.me/${String(c.profile_phone).replace(/\D/g,"").replace(/^0/,"62")}" target="_blank" rel="noopener noreferrer">${safe(c.profile_phone)}</a></strong></div>`:"",
 c.profile_email?`<div class="profile-info-row"><span>Email</span><strong><a href="mailto:${safe(c.profile_email)}">${safe(c.profile_email)}</a></strong></div>`:""
].filter(Boolean).join("");
const socialNames={instagram:"Instagram",facebook:"Facebook",youtube:"YouTube",tiktok:"TikTok",linkedin:"LinkedIn"};
const socialLinks=Object.entries(socialNames).filter(([k])=>c["profile_social_"+k]).map(([k,label])=>`<a class="profile-social-link" href="${safe(c["profile_social_"+k])}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join("");
$("#profileDetails").innerHTML=[c.profile_name?`<h3>${safe(c.profile_name)}</h3>`:"",profileRows,socialLinks?`<div class="profile-socials">${socialLinks}</div>`:""].filter(Boolean).join("");
$("#contactEyebrow").textContent=c.site_contact_eyebrow||"TERHUBUNG";
$("#contactTitle").textContent=c.site_contact_title||"Mari bertumbuh bersama madrasah.";
$("#contactText").textContent=c.site_contact_text||"Informasi kontak resmi dapat ditambahkan oleh pengelola.";
const whatsappNumber=String(c.profile_phone||"").replace(/\D/g,"").replace(/^0/,"62");
$("#contactLinks").innerHTML=[whatsappNumber?`<a href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`:"",c.profile_email?`<a href="mailto:${safe(c.profile_email)}">Email</a>`:""].filter(Boolean).join(" · ");
$("#footerName").textContent=c.site_name||d.site.name;$("#footerSub").textContent=c.site_subtitle||d.site.subtitle;
if(c.site_footer_text)$("#footerText").textContent=c.site_footer_text;
const navMap={nav_profile:"Profil",nav_madrasah:"Madrasah Dampingan",nav_program:"Program",nav_agenda:"Agenda",nav_reports:"Laporan Kerja",nav_scholarly:"Karya Ilmiah",nav_publications:"Publikasi",nav_gallery:"Galeri",nav_contact:"Kontak"};
Object.entries(navMap).forEach(([k,v])=>{const a=document.querySelector(`#nav a[href="#${({nav_profile:"profil",nav_madrasah:"madrasah",nav_program:"program",nav_agenda:"agenda",nav_reports:"laporan",nav_scholarly:"karya-ilmiah",nav_publications:"publikasi",nav_gallery:"galeri",nav_contact:"kontak"})[k]}"]`);if(a)a.textContent=c[k]||v;});
const headings={heading_profile:"profil",heading_madrasah:"madrasah",heading_program:"program",heading_agenda:"agenda",heading_reports:"laporan",heading_scholarly:"karya-ilmiah",heading_publications:"publikasi",heading_gallery:"galeri"};
Object.entries(headings).forEach(([k,id])=>{const h=document.querySelector(`#${id} h2`);if(h&&c[k])h.textContent=c[k];});
/* Kartu direktori dibuat seragam: hanya nama, alamat, dan tautan profil. */
if(!document.getElementById("mahistik-school-card-style")){
 const style=document.createElement("style");style.id="mahistik-school-card-style";style.textContent=`#schoolGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch;gap:16px}#schoolGrid .school-card{box-sizing:border-box;min-height:176px;height:100%;display:flex;flex-direction:column;align-items:flex-start;padding:22px 20px;margin:0}#schoolGrid .school-card h3{margin:0 0 12px;line-height:1.35;min-height:2.7em;display:flex;align-items:flex-start}#schoolGrid .school-card .school-address{margin:0 0 18px;color:#68766e;line-height:1.55;font-size:13px;flex:1}#schoolGrid .school-card .program-open{margin-top:auto;display:inline-block;font-weight:700}#schoolGrid .school-card[hidden]{display:none}@media(max-width:900px){#schoolGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){#schoolGrid{grid-template-columns:1fr}#schoolGrid .school-card{min-height:150px}}`;
 document.head.appendChild(style);
}
$("#schoolGrid").innerHTML=d.madrasah.length?d.madrasah.map(s=>{const address=s.address||s.area||"Alamat belum diisi";return `<article class="card school-card"><h3>${safe(s.name)}</h3><p class="school-address">${safe(address)}</p><a class="program-open" href="madrasah.html?id=${encodeURIComponent(s.id)}">Lihat Profil Madrasah →</a></article>`;}).join(""):empty("Data madrasah akan ditambahkan.");
$("#programGrid").innerHTML=(d.programCategories||[]).map((item,i)=>{const p=typeof item==="string"?{name:item}:item;const href=p.id?`program.html?id=${encodeURIComponent(p.id)}`:"#";return `<article class="card program-card"><div class="card-mark">${String(i+1).padStart(2,"0")}</div><h3>${safe(p.name)}</h3><p>${safe(p.description||"Agenda, kegiatan, dan dokumentasi bidang ini dihimpun dalam satu halaman.")}</p>${p.id?`<a class="program-open" href="${href}">Lihat program dan dokumentasi →</a>`:""}</article>`;}).join("");
$("#scholarlyGrid").innerHTML=(d.scholarlyWorks||[]).length?d.scholarlyWorks.map(w=>`<article class="card"><div class="card-mark">✎</div><h3>${safe(w.title)}</h3><p>${safe(w.type||"Karya ilmiah")} · ${safe(w.year||"")}</p><p>${safe(w.summary||"")}</p>${w.url?`<a href="${safe(w.url)}" target="_blank" rel="noopener">Baca karya ↗</a>`:""}</article>`).join(""):empty("Karya ilmiah akan ditambahkan di sini setelah dokumen dan metadata dikumpulkan.");
$("#agendaList").innerHTML=d.activities.length?d.activities.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")).map(a=>`<div class="activity"><div class="datebox"><b>${safe((a.date||"").slice(8,10)||"—")}</b>${safe(dateFmt(a.date).replace(/^\d+\s*/,""))}</div><div><h3>${safe(a.title)}</h3><p>${safe(a.school||"")}${a.time?" · "+safe(a.time):""}${a.description?" · "+safe(a.description):""}</p></div><span class="status">${safe(a.status||"Terjadwal")}</span></div>`).join(""):empty("Belum ada agenda yang dipublikasikan.");
$("#schoolFilter").innerHTML='<option value="">Semua madrasah</option>'+d.madrasah.map(s=>`<option>${safe(s.name)}</option>`).join("");
renderReports();$("#postGrid").innerHTML=d.posts.length?d.posts.map(p=>`<article class="card"><div class="card-mark">✦</div><h3>${safe(p.title)}</h3><p>${safe(p.summary||"")}</p>${p.url?`<a href="${safe(p.url)}" target="_blank" rel="noopener">Baca selengkapnya ↗</a>`:""}</article>`).join(""):empty("Artikel dan refleksi akan ditambahkan.");
$("#galleryGrid").innerHTML=d.gallery.length?d.gallery.map(g=>`<div class="gallery-tile">${g.image_url?`<img src="${safe(g.image_url)}" alt="${safe(g.caption||"Dokumentasi Mahistik")}" loading="lazy">`:""}<span>${safe(g.caption||"Dokumentasi Mahistik")}</span></div>`).join(""):empty("Galeri dokumentasi akan ditambahkan setelah foto dipilih dan diizinkan untuk publikasi.");
}
function renderReports(){if(!DATA)return;let q=($("#reportSearch").value||"").toLowerCase(),f=$("#schoolFilter").value||"";let rows=DATA.reports.filter(r=>(!f||r.school===f)&&(!q||(r.title+" "+r.school+" "+(r.summary||"")).toLowerCase().includes(q)));$("#reportList").innerHTML=rows.length?rows.map(r=>`<article class="report-row"><div><h3>${safe(r.title)}</h3><p>${safe(dateFmt(r.date))} · ${safe(r.school||"")} · ${safe(r.summary||"")}</p></div>${r.url?`<a href="${safe(r.url)}" target="_blank" rel="noopener">Buka laporan ↗</a>`:""}</article>`).join(""):empty("Belum ada laporan yang sesuai.")}
async function loadPublicData(){
 const local=await fetch("data.json").then(r=>{if(!r.ok)throw Error("data.json tidak tersedia");return r.json()});
 if(!window.supabase||!window.MAHISTIK_SUPABASE_URL)return local;
 const client=window.supabase.createClient(window.MAHISTIK_SUPABASE_URL,window.MAHISTIK_SUPABASE_ANON_KEY);
 const [m,p,a,r,pub,g,settings]=await Promise.all([
  client.from("madrasahs").select("*").eq("is_published",true).order("name"),
  client.from("programs").select("*").eq("is_active",true).order("sort_order"),
  client.from("activities").select("*,madrasahs(name),programs(name)").eq("is_published",true).order("activity_date",{ascending:false}),
  client.from("reports").select("*,madrasahs(name),programs(name)").eq("is_published",true).order("report_date",{ascending:false}),
  client.from("publications").select("*").eq("is_published",true).order("published_date",{ascending:false}),
  client.from("gallery").select("*").eq("is_published",true).order("taken_at",{ascending:false}),
  client.from("site_settings").select("setting_value").eq("setting_key","public_site_content").maybeSingle()
 ]);
 const errors=[m,p,a,r,pub,g].filter(x=>x.error);
 if(errors.length){console.warn("Mahistik Supabase belum dapat dibaca; menampilkan data cadangan.",errors);return local;}
 const val=(x)=>x||"";
 return {...local,siteContent:settings.data?.setting_value||{},
  madrasah:(m.data||[]).map(x=>({id:x.id,name:x.name,address:val(x.address)||[x.district,x.regency].filter(Boolean).join(", "),level:val(x.level),area:[x.district,x.regency].filter(Boolean).join(", "),summary:val(x.profile),logo_url:val(x.logo_url)})),
  programCategories:(p.data||[]).map(x=>({id:x.id,name:x.name,description:x.description||""})),
  activities:(a.data||[]).map(x=>({title:x.title,date:x.activity_date,school:x.madrasahs?.name||"",time:[x.start_time,x.end_time].filter(Boolean).join("–"),status:x.status,description:x.description})),
  reports:(r.data||[]).map(x=>({title:x.title,date:x.report_date,school:x.madrasahs?.name||"",summary:[x.summary,x.findings,x.follow_up].filter(Boolean).join(" · "),url:x.document_url})),
  scholarlyWorks:(pub.data||[]).filter(x=>/ilmiah|penelitian|makalah|best practice/i.test(x.publication_type||"")).map(x=>({title:x.title,type:x.publication_type,year:x.published_date?.slice(0,4),summary:x.abstract,url:x.file_url})),
  posts:(pub.data||[]).filter(x=>!/ilmiah|penelitian|makalah|best practice/i.test(x.publication_type||"")).map(x=>({title:x.title,summary:x.abstract||x.content,url:x.file_url})),
  gallery:(g.data||[]).map(x=>({caption:x.title,description:x.description,image_url:x.image_url}))
 };
}
loadPublicData().then(render).catch(err=>{const navMap={nav_profile:"Profil",nav_madrasah:"Madrasah Dampingan",nav_program:"Program",nav_agenda:"Agenda",nav_reports:"Laporan Kerja",nav_scholarly:"Karya Ilmiah",nav_publications:"Publikasi",nav_gallery:"Galeri",nav_contact:"Kontak"};
Object.entries(navMap).forEach(([k,v])=>{const a=document.querySelector(`#nav a[href="#${({nav_profile:"profil",nav_madrasah:"madrasah",nav_program:"program",nav_agenda:"agenda",nav_reports:"laporan",nav_scholarly:"karya-ilmiah",nav_publications:"publikasi",nav_gallery:"galeri",nav_contact:"kontak"})[k]}"]`);if(a)a.textContent=c[k]||v;});
const headings={heading_profile:"profil",heading_madrasah:"madrasah",heading_program:"program",heading_agenda:"agenda",heading_reports:"laporan",heading_scholarly:"karya-ilmiah",heading_publications:"publikasi",heading_gallery:"galeri"};
Object.entries(headings).forEach(([k,id])=>{const h=document.querySelector(`#${id} h2`);if(h&&c[k])h.textContent=c[k];});
$("#schoolGrid").innerHTML=empty("Tidak dapat memuat data website. "+err.message);});
$("#schoolSearch").addEventListener("input",()=>{const q=$("#schoolSearch").value.toLowerCase();document.querySelectorAll("#schoolGrid .school-card").forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(q)})});
$("#reportSearch").addEventListener("input",renderReports);$("#schoolFilter").addEventListener("change",renderReports);$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
