const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const identityFields=[
 ["school_status","Status madrasah"],["madrasah_deed","Akta pendirian madrasah"],["nsm","NSM"],["npsn","NPSN"],["npwp","NPWP"],["established_year","Tahun berdiri"],["accreditation","Akreditasi"],["accreditation_date","Tanggal penetapan akreditasi"]
];
const organizerFields=[
 ["organizer_name","Yayasan / lembaga penyelenggara"],["foundation_deed","Nomor akta pendirian yayasan"],["founder_name","Nama pendiri"],["foundation_address","Alamat yayasan / pesantren"],["pesantren_character","Karakteristik pesantren"]
];
const ownershipFields=[
 ["ownership_status","Status kepemilikan madrasah"],["land_ownership_status","Status kepemilikan tanah"],["land_ownership_document","Dokumen kepemilikan tanah"]
];
const contactFields=[
 ["address","Alamat"],["village","Desa / kelurahan"],["district","Kecamatan"],["regency","Kabupaten / kota"],["province","Provinsi"],["postal_code","Kode pos"],["phone","Telepon / WhatsApp"],["email","Email"],["geographic_location","Letak geografis"],["coordinates","Titik koordinat"]
];
const headFields=[
 ["head_name","Kepala madrasah"],["head_phone","Nomor HP kepala madrasah"],["head_sk_number","Nomor SK kepala madrasah"],["head_service_period","Masa kerja kepala madrasah"]
];
const physicalFields=[
 ["land_area","Luas tanah"],["building_area","Luas bangunan"],["pesantren_area","Luas area pesantren"]
];
function section(title,html){return html?`<section class="school-profile-section"><h2>${title}</h2>${html}</section>`:""}
function prose(title,value){return value?`<h3>${title}</h3><div class="profile-prose">${esc(value)}</div>`:""}
function render(s,gallery){const d={...(s.profile_details||{}),...s};const area=[d.village,d.district,d.regency,d.province].filter(Boolean).join(", ");document.title=`${s.name} | Profil Madrasah Mahistik`;
 const factsFor=list=>list.map(([k,label])=>d[k]?`<div class="profile-fact"><b>${label}</b><span>${esc(d[k])}</span></div>`:"").filter(Boolean).join("");
 const facts=factsFor(identityFields);
 const organizer=factsFor(organizerFields);
 const ownership=factsFor(ownershipFields);
 const contact=factsFor(contactFields);
 const head=factsFor(headFields);
 const physical=factsFor(physicalFields);
 const profile=prose("Sejarah dan Gambaran Umum",d.profile);
 const vision=prose("Visi",d.vision)+prose("Misi",d.mission)+prose("Tujuan Madrasah",d.goals);
 const human=prose("Pendidik dan Tenaga Kependidikan",d.educator_data)+prose("Data Peserta Didik",d.student_data);
 const photos=gallery.length?`<div class="school-gallery">${gallery.map(x=>`<figure><a href="${esc(x.image_url)}" target="_blank" rel="noopener"><img src="${esc(x.image_url)}" alt="${esc(x.title||s.name)}" loading="lazy"></a>${x.title||x.description?`<figcaption>${esc(x.title||x.description)}</figcaption>`:""}</figure>`).join("")}</div>`:`<p class="profile-empty">Galeri foto belum tersedia.</p>`;
 const phone=String(d.phone||"").replace(/\D/g,"").replace(/^0/,"62");
 $("#schoolProfile").innerHTML=`<section class="school-cover"><div class="wrap school-cover-grid"><div><span class="eyebrow">PROFIL MADRASAH DAMPINGAN</span><h1>${esc(s.name)}</h1><p>${esc([d.level,area].filter(Boolean).join(" · "))}</p>${d.profile?`<p>${esc(d.profile.slice(0,260))}${d.profile.length>260?"…":""}</p>`:""}</div>${d.logo_url?`<img src="${esc(d.logo_url)}" alt="Foto ${esc(s.name)}">`:""}</div></section>
 ${section("Identitas Madrasah",facts?`<div class="profile-facts">${facts}</div>`:"<p class=\"profile-empty\">Informasi identitas belum dilengkapi.</p>")}
 ${section("Identitas Penyelenggara",organizer?`<div class="profile-facts">${organizer}</div>`:"<p class=\"profile-empty\">Informasi penyelenggara belum dilengkapi.</p>")}
 ${section("Status Kepemilikan",ownership?`<div class="profile-facts">${ownership}</div>`:"<p class=\"profile-empty\">Informasi kepemilikan belum dilengkapi.</p>")}
 ${section("Alamat dan Kontak",contact?`<div class="profile-facts">${contact}</div>`:"<p class=\"profile-empty\">Alamat dan kontak belum dilengkapi.</p>")}
 ${section("Kepala Madrasah",head?`<div class="profile-facts">${head}</div>`:"<p class=\"profile-empty\">Informasi kepala madrasah belum dilengkapi.</p>")}
 ${section("Kondisi Fisik Madrasah",physical?`<div class="profile-facts">${physical}</div>`:"")+prose("Data Demografis dan Lingkungan",d.demographic_data)+prose("Sarana dan Prasarana",d.facilities_description)||section("Kondisi Fisik Madrasah","<p class=\"profile-empty\">Informasi kondisi fisik belum dilengkapi.</p>")}
 ${section("Profil Madrasah",profile||"<p class=\"profile-empty\">Profil belum dilengkapi.</p>")}
 ${section("Visi, Misi, dan Tujuan",vision||"<p class=\"profile-empty\">Informasi visi, misi, dan tujuan belum dilengkapi.</p>")}
 ${section("Data Pendidik dan Peserta Didik",human||"<p class=\"profile-empty\">Data belum dilengkapi.</p>")}
 ${section("Galeri Madrasah",photos)}
`;
}
(async()=>{const id=new URLSearchParams(location.search).get("id");if(!id){$("#schoolProfile").innerHTML='<div class="wrap profile-error">Profil madrasah tidak ditemukan. <a href="index.html#madrasah">Kembali ke direktori</a>.</div>';return}
 if(!window.supabase||!window.MAHISTIK_SUPABASE_URL){$("#schoolProfile").innerHTML='<div class="wrap profile-error">Koneksi data belum tersedia.</div>';return}
 const db=window.supabase.createClient(window.MAHISTIK_SUPABASE_URL,window.MAHISTIK_SUPABASE_ANON_KEY);
 const {data:s,error}=await db.from("madrasahs").select("*").eq("id",id).eq("is_published",true).maybeSingle();
 if(error||!s){$("#schoolProfile").innerHTML='<div class="wrap profile-error">Profil tidak ditemukan atau belum dipublikasikan. <a href="index.html#madrasah">Kembali ke direktori</a>.</div>';return}
 const {data:g,error:ge}=await db.from("gallery").select("id,title,description,image_url,taken_at").eq("madrasah_id",id).eq("is_published",true).order("taken_at",{ascending:false});
 render(s,ge?[]:(g||[]).filter(x=>x.image_url));
})();
