const $=s=>document.querySelector(s);let DATA;
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateFmt=d=>{if(!d)return "Tanggal belum ditentukan";const x=new Date(d+"T00:00:00");return isNaN(x)?"Tanggal belum ditentukan":x.toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});};
function empty(msg){return `<div class="empty">${safe(msg)}</div>`}
function render(d){DATA=d;const c=d.siteContent||{};
$("#brandName").textContent=c.site_name||d.site.name;$("#brandSub").textContent=c.site_subtitle||d.site.subtitle;$("#heroTitle").textContent=c.site_tagline||d.site.tagline;$("#heroIntro").textContent=c.site_intro||d.site.intro;$("#profileText").textContent=c.site_profile||d.site.profile;$("#year").textContent=new Date().getFullYear();
const brandPhoto=$("#brandPhoto");
if(brandPhoto){if(c.profile_photo_url){brandPhoto.src=c.profile_photo_url;brandPhoto.classList.add("has-photo");}else{brandPhoto.classList.remove("has-photo");brandPhoto.removeAttribute("src");}brandPhoto.onerror=()=>brandPhoto.classList.remove("has-photo");brandPhoto.onload=()=>brandPhoto.classList.add("has-photo");}
const portrait=$("#profilePortrait"),portraitPlaceholder=$("#profilePortraitPlaceholder");if(portrait){if(c.profile_photo_url){portrait.src=c.profile_photo_url;portrait.hidden=false;if(portraitPlaceholder)portraitPlaceholder.hidden=true;}else{portrait.removeAttribute("src");portrait.hidden=true;if(portraitPlaceholder)portraitPlaceholder.hidden=false;}}
const heroPhoto=$("#heroPhoto");
if(heroPhoto){
 if(c.hero_photo_url){heroPhoto.src=c.hero_photo_url;heroPhoto.classList.add("has-photo");heroPhoto.alt="Foto utama Mahistik";}
 else{heroPhoto.removeAttribute("src");heroPhoto.classList.remove("has-photo");}
 heroPhoto.onerror=()=>{heroPhoto.classList.remove("has-photo");console.warn("Foto utama tidak dapat dimuat. Periksa URL publik Storage.");};
 heroPhoto.onload=()=>heroPhoto.classList.add("has-photo");
}
$("#profileDetails").innerHTML=[c.profile_name?`<h3>${safe(c.profile_name)}</h3>`:"",c.profile_job?`<p><b>Pekerjaan:</b> ${safe(c.profile_job)}</p>`:"",c.profile_address?`<p><b>Alamat:</b> ${safe(c.profile_address)}</p>`:"",c.profile_phone?`<p><b>Kontak:</b> ${safe(c.profile_phone)}</p>`:"",c.profile_email?`<p><b>Email:</b> <a href="mailto:${safe(c.profile_email)}">${safe(c.profile_email)}</a></p>`:"",["instagram","facebook","youtube","linkedin"].map(k=>c["profile_social_"+k]?`<a href="${safe(c["profile_social_"+k])}" target="_blank" rel="noopener">${k[0].toUpperCase()+k.slice(1)}</a>`:"").join(" · ")].join("");
$("#contactEyebrow").textContent=c.site_contact_eyebrow||"TERHUBUNG";
$("#contactTitle").textContent=c.site_contact_title||"Mari bertumbuh bersama madrasah.";
$("#contactText").textContent=c.site_contact_text||"Informasi kontak resmi dapat ditambahkan oleh pengelola.";
$("#contactLinks").innerHTML=[c.profile_phone?`<a href="tel:${safe(c.profile_phone)}">Telepon</a>`:"",c.profile_email?`<a href="mailto:${safe(c.profile_email)}">Email</a>`:""].filter(Boolean).join(" · ");
$("#footerName").textContent=c.site_name||d.site.name;$("#footerSub").textContent=c.site_subtitle||d.site.subtitle;
if(c.site_footer_text)$("#footerText").textContent=c.site_footer_text;
const navMap={nav_profile:"Profil",nav_madrasah:"Madrasah Dampingan",nav_program:"Program",nav_agenda:"Agenda",nav_reports:"Laporan Kerja",nav_scholarly:"Karya Ilmiah",nav_publications:"Publikasi",nav_gallery:"Galeri",nav_contact:"Kontak"};
Object.entries(navMap).forEach(([k,v])=>{const a=document.querySelector(`#nav a[href="#${({nav_profile:"profil",nav_madrasah:"madrasah",nav_program:"program",nav_agenda:"agenda",nav_reports:"laporan",nav_scholarly:"karya-ilmiah",nav_publications:"publikasi",nav_gallery:"galeri",nav_contact:"kontak"})[k]}"]`);if(a)a.textContent=c[k]||v;});
const headings={heading_profile:"profil",heading_madrasah:"madrasah",heading_program:"program",heading_agenda:"agenda",heading_reports:"laporan",heading_scholarly:"karya-ilmiah",heading_publications:"publikasi",heading_gallery:"galeri"};
Object.entries(headings).forEach(([k,id])=>{const h=document.querySelector(`#${id} h2`);if(h&&c[k])h.textContent=c[k];});
$("#schoolGrid").innerHTML=d.madrasah.length?d.madrasah.map((s,i)=>`<article class="card school-card">${s.logo_url?`<img class="school-photo" src="${safe(s.logo_url)}" alt="Foto ${safe(s.name)}" loading="lazy">`:`<div class="card-mark">⌂</div>`}<h3>${safe(s.name)}</h3><p>${safe(s.level)} · ${safe(s.area)}</p><p>${safe(s.summary)}</p><details class="school-detail"><summary>Baca profil lengkap</summary><div class="detail-body">${s.address?`<p><b>Alamat:</b> ${safe(s.address)}</p>`:""}${s.facts?`<h4>Identitas Madrasah</h4><ul>${s.facts.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`:""}${s.leaders?`<h4>Unsur Pimpinan</h4><ul>${s.leaders.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`:""}${s.vision?`<h4>Visi</h4><p>${safe(s.vision)}</p>`:""}${s.visionDetails?Object.entries(s.visionDetails).map(([k,v])=>`<h4>${safe(k)}</h4><ul>${v.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`).join(""):""}${s.mission?`<h4>Misi</h4><ol>${s.mission.map(x=>`<li>${safe(x)}</li>`).join("")}</ol>`:""}${s.verification?`<p class="verification">${safe(s.verification)}</p>`:""}</div></details></article>`).join(""):empty("Data madrasah akan ditambahkan.");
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
 const siteContent=(!settings.error && settings.data?.setting_value && typeof settings.data.setting_value==="object")?settings.data.setting_value:{};
 if(errors.length){console.warn("Sebagian data Mahistik belum dapat dibaca; menampilkan data cadangan untuk bagian tersebut.",errors);return {...local,siteContent};}
 const val=(x)=>x||"";
 return {...local,siteContent,
  madrasah:(m.data||[]).map(x=>({name:x.name,level:val(x.level),area:[x.district,x.regency].filter(Boolean).join(", "),summary:val(x.profile),logo_url:val(x.logo_url),address:val(x.address),vision:val(x.vision),mission:x.mission?x.mission.split(/\n|;/).map(t=>t.trim()).filter(Boolean):[]})),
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
