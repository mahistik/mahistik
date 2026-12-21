const $=s=>document.querySelector(s);let DATA;
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dateFmt=d=>{if(!d)return "Tanggal belum ditentukan";const x=new Date(d+"T00:00:00");return isNaN(x)?"Tanggal belum ditentukan":x.toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});};
function empty(msg){return `<div class="empty">${safe(msg)}</div>`}
function render(d){DATA=d;$("#brandName").textContent=d.site.name;$("#brandSub").textContent=d.site.subtitle;$("#heroTitle").textContent=d.site.tagline;$("#heroIntro").textContent=d.site.intro;$("#profileText").textContent=d.site.profile;$("#year").textContent=new Date().getFullYear();
$("#schoolGrid").innerHTML=d.madrasah.length?d.madrasah.map((s,i)=>`<article class="card school-card"><div class="card-mark">⌂</div><h3>${safe(s.name)}</h3><p>${safe(s.level)} · ${safe(s.area)}</p><p>${safe(s.summary)}</p><details class="school-detail"><summary>Baca profil lengkap</summary><div class="detail-body">${s.address?`<p><b>Alamat:</b> ${safe(s.address)}</p>`:""}${s.facts?`<h4>Identitas Madrasah</h4><ul>${s.facts.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`:""}${s.leaders?`<h4>Unsur Pimpinan</h4><ul>${s.leaders.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`:""}${s.vision?`<h4>Visi</h4><p>${safe(s.vision)}</p>`:""}${s.visionDetails?Object.entries(s.visionDetails).map(([k,v])=>`<h4>${safe(k)}</h4><ul>${v.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`).join(""):""}${s.mission?`<h4>Misi</h4><ol>${s.mission.map(x=>`<li>${safe(x)}</li>`).join("")}</ol>`:""}${s.verification?`<p class="verification">${safe(s.verification)}</p>`:""}</div></details></article>`).join(""):empty("Data madrasah akan ditambahkan.");
$("#programGrid").innerHTML=(d.programCategories||[]).map((c,i)=>`<article class="card program-card"><div class="card-mark">${String(i+1).padStart(2,"0")}</div><h3>${safe(c)}</h3><p>Agenda, laporan, dokumentasi, dan tindak lanjut bidang ini akan dihimpun dalam satu kategori.</p></article>`).join("");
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
 const [m,p,a,r,pub,g]=await Promise.all([
  client.from("madrasahs").select("*").eq("is_published",true).order("name"),
  client.from("programs").select("*").eq("is_active",true).order("sort_order"),
  client.from("activities").select("*,madrasahs(name),programs(name)").eq("is_published",true).order("activity_date",{ascending:false}),
  client.from("reports").select("*,madrasahs(name),programs(name)").eq("is_published",true).order("report_date",{ascending:false}),
  client.from("publications").select("*").eq("is_published",true).order("published_date",{ascending:false}),
  client.from("gallery").select("*").eq("is_published",true).order("taken_at",{ascending:false})
 ]);
 const errors=[m,p,a,r,pub,g].filter(x=>x.error);
 if(errors.length){console.warn("Mahistik Supabase belum dapat dibaca; menampilkan data cadangan.",errors);return local;}
 const val=(x)=>x||"";
 return {...local,
  madrasah:(m.data||[]).map(x=>({name:x.name,level:val(x.level),area:[x.district,x.regency].filter(Boolean).join(", "),summary:val(x.profile),address:val(x.address),vision:val(x.vision),mission:x.mission?x.mission.split(/\n|;/).map(t=>t.trim()).filter(Boolean):[]})),
  programCategories:(p.data||[]).map(x=>x.name),
  activities:(a.data||[]).map(x=>({title:x.title,date:x.activity_date,school:x.madrasahs?.name||"",time:[x.start_time,x.end_time].filter(Boolean).join("–"),status:x.status,description:x.description})),
  reports:(r.data||[]).map(x=>({title:x.title,date:x.report_date,school:x.madrasahs?.name||"",summary:[x.summary,x.findings,x.follow_up].filter(Boolean).join(" · "),url:x.document_url})),
  scholarlyWorks:(pub.data||[]).filter(x=>/ilmiah|penelitian|makalah|best practice/i.test(x.publication_type||"")).map(x=>({title:x.title,type:x.publication_type,year:x.published_date?.slice(0,4),summary:x.abstract,url:x.file_url})),
  posts:(pub.data||[]).filter(x=>!/ilmiah|penelitian|makalah|best practice/i.test(x.publication_type||"")).map(x=>({title:x.title,summary:x.abstract||x.content,url:x.file_url})),
  gallery:(g.data||[]).map(x=>({caption:x.title,description:x.description,image_url:x.image_url}))
 };
}
loadPublicData().then(render).catch(err=>{$("#schoolGrid").innerHTML=empty("Tidak dapat memuat data website. "+err.message);});
$("#schoolSearch").addEventListener("input",()=>{const q=$("#schoolSearch").value.toLowerCase();document.querySelectorAll("#schoolGrid .school-card").forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(q)})});
$("#reportSearch").addEventListener("input",renderReports);$("#schoolFilter").addEventListener("change",renderReports);$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
