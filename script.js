const BOOKS=[
{id:1,t:'Laskar Pelangi',a:'Andrea Hirata',g:'Novel',d:'perjuangan anak-anak Belitung bersekolah di sekolah sederhana, persahabatan, pendidikan, mimpi, inspiratif, guru'},
{id:2,t:'Bumi Manusia',a:'Pramoedya Ananta Toer',g:'Sejarah',d:'masa kolonial Belanda, kisah cinta Minke dan Annelies, perlawanan, keadilan, sejarah Indonesia'},
{id:3,t:'Laut Bercerita',a:'Leila S. Chudori',g:'Sejarah',d:'aktivis mahasiswa 1998, penghilangan paksa, kehilangan, keluarga, persahabatan, politik'},
{id:4,t:'Negeri 5 Menara',a:'Ahmad Fuadi',g:'Novel',d:'santri di pesantren, mimpi besar, persahabatan, kerja keras, merantau, semangat belajar'},
{id:5,t:'Dilan 1990',a:'Pidi Baiq',g:'Romansa',d:'cinta remaja SMA di Bandung, romantis, lucu, manis, kenangan masa sekolah'},
{id:6,t:'Bumi',a:'Tere Liye',g:'Fantasi',d:'remaja dengan kekuatan khusus, dunia paralel, petualangan, persahabatan, misteri'},
{id:7,t:'Harry Potter dan Batu Bertuah',a:'J.K. Rowling',g:'Fantasi',d:'sekolah sihir, penyihir muda, persahabatan, petualangan, magis, misteri'},
{id:8,t:'The Hobbit',a:'J.R.R. Tolkien',g:'Fantasi',d:'petualangan perjalanan jauh, naga, harta karun, kurcaci, dunia fantasi'},
{id:9,t:'Dune',a:'Frank Herbert',g:'Fiksi Ilmiah',d:'planet gurun, politik antarbangsa, masa depan, perjuangan bertahan hidup, ekologi'},
{id:10,t:'1984',a:'George Orwell',g:'Fiksi Ilmiah',d:'distopia, pengawasan totaliter, kebebasan berpikir, propaganda, pemerintah'},
{id:11,t:'A Study in Scarlet',a:'Arthur Conan Doyle',g:'Misteri',d:'detektif Sherlock Holmes, kasus pembunuhan, deduksi, penyelidikan, kriminal'},
{id:12,t:'Atomic Habits',a:'James Clear',g:'Pengembangan Diri',d:'membangun kebiasaan baik kecil, produktivitas, disiplin, perubahan diri, konsisten'},
{id:13,t:'Filosofi Teras',a:'Henry Manampiring',g:'Pengembangan Diri',d:'stoisisme, mengelola emosi, ketenangan pikiran, stres, filsafat praktis sehari-hari'},
{id:14,t:'Sapiens',a:'Yuval Noah Harari',g:'Sains',d:'sejarah umat manusia, evolusi, peradaban, antropologi, agama, uang'},
{id:15,t:'Clean Code',a:'Robert C. Martin',g:'Teknologi',d:'menulis kode program yang rapi, programmer, software developer, refactoring, praktik terbaik'},
{id:16,t:'The Pragmatic Programmer',a:'Andrew Hunt & David Thomas',g:'Teknologi',d:'karier programmer, pengembangan perangkat lunak, web developer, tips praktis coding'},
{id:17,t:'Rich Dad Poor Dad',a:'Robert Kiyosaki',g:'Keuangan',d:'literasi keuangan, aset, investasi, mindset kaya, uang, bisnis'},
{id:18,t:'The Psychology of Money',a:'Morgan Housel',g:'Keuangan',d:'perilaku manusia terhadap uang, menabung, investasi, kekayaan, kebiasaan finansial'}];
const STOP=new Set('yang di dan dengan ada ke dari pada untuk itu ini sebuah saya aku mau ingin cari buku bacaan tentang seperti yang agak sedikit atau bisa juga lebih'.split(' '));
const SYN=[[/romantis|romance|percintaan|pacaran/g,'cinta'],[/coding|ngoding|pemrograman|programming/g,'programmer'],[/investasi saham|duit|finansial|keuangan/g,'uang'],[/nyihir|sihir|penyihir/g,'magis'],[/kebiasaan|habit/g,'kebiasaan'],[/seram|horor|thriller/g,'misteri'],[/semangat|motivasi|motivasional/g,'inspiratif'],[/sekolah|kampus|kuliah/g,'sekolah']];
const CONTACT_EMAIL='halo@findybook.id';/* ganti dengan emailmu */
const KEY='findybook_fav';let fav=[];try{fav=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
const saveFav=()=>{try{localStorage.setItem(KEY,JSON.stringify(fav))}catch(e){}};
let view='home',genre='Semua',q='',res=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function tok(t){let s=' '+String(t).toLowerCase().replace(/[^a-z0-9\s]/g,' ')+' ';SYN.forEach(([r,v])=>s=s.replace(r,v));return s.split(/\s+/).filter(w=>w.length>1&&!STOP.has(w))}
function rank(query,list){const docs=[tok(query),...list.map(b=>tok(b.t+' '+b.g+' '+b.d))],N=docs.length,df={};
 docs.forEach(d=>new Set(d).forEach(w=>df[w]=(df[w]||0)+1));
 const vec=d=>{const v={};d.forEach(w=>v[w]=(v[w]||0)+1);for(const w in v)v[w]*=Math.log((N+1)/(df[w]+1))+1;return v};
 const vs=docs.map(vec),dot=(a,b)=>{let s=0;for(const w in a)if(b[w])s+=a[w]*b[w];return s},nr=a=>Math.sqrt(dot(a,a))||1;
 return list.map((b,i)=>({b,score:dot(vs[0],vs[i+1])/(nr(vs[0])*nr(vs[i+1]))})).filter(r=>r.score>0).sort((x,y)=>y.score-x.score)}
const cvr=b=>{const h=(b.id*47)%360;return`<div class="cv" style="background:linear-gradient(145deg,hsl(${220+h%40},80%,60%),hsl(${320+h%30},80%,65%))">${esc(b.t.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join('').toUpperCase()||b.t[0])}</div>`};
const favBtn=b=>`<button class="${fav.includes(b.id)?'p':'n'} s" onclick="toggleFav(${b.id})">${fav.includes(b.id)?'♥ Tersimpan':'♡ Simpan'}</button>`;
function card(b,sc){const p=sc!=null?Math.round(sc*1000)/10:null;return`<div class="c res"><div class="bk">${cvr(b)}<div style="flex:1;min-width:0"><div class="row"><h3>${esc(b.t)}</h3><span class="chip">${esc(b.g)}</span></div><div class="m">${esc(b.a)}</div><p style="margin:6px 0">${esc(b.d)}</p>
${p!=null?`<div class="row"><div class="bar" style="flex:1"><i style="width:${Math.min(100,p)}%"></i></div><b>${p.toFixed(1)}%</b></div>`:''}<p style="margin:8px 0 0">${favBtn(b)}</p></div></div></div>`}
function toggleFav(id){fav=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];saveFav();render()}
function go(v){view=v;render();scrollTo(0,0)}
function search(t){q=(t??document.getElementById('hq').value).trim();if(!q)return;const l=genre==='Semua'?BOOKS:BOOKS.filter(b=>b.g===genre);res=rank(q,l);view='rec';render();scrollTo(0,0)}
const genres=['Semua',...new Set(BOOKS.map(b=>b.g))];
const chips=()=>`<div class="row" style="margin:10px 0">${genres.map(g=>`<button class="${g===genre?'on':'n'} s" onclick="genre='${g}';render()">${g}</button>`).join('')}</div>`;
function nav(){return`<nav><div class="logo" onclick="go('home')">findy<b>book</b></div><button class="n" onclick="go('home')">Beranda</button><button class="n" onclick="go('all')">Semua buku</button><button class="n" onclick="go('fav')">Tersimpan (${fav.length})</button><button class="n" onclick="go('how')">Cara kerja</button><button class="n" onclick="go('about')">Tentang kami</button><button class="n" onclick="go('contact')">Kontak</button></nav>`}
function home(){const ex=['novel tentang persahabatan dan perjuangan sekolah','cara membangun kebiasaan baik','fantasi sihir petualangan','belajar jadi programmer yang rapi'];
 return`<div class="hero"><h1>Temukan buku yang pas untukmu.</h1><p>Ceritakan buku seperti apa yang ingin kamu baca. findybook mencocokkannya dengan koleksi dan mengurutkan rekomendasi terbaik.</p>
 <textarea id="hq" rows="2" placeholder="Contoh: aku suka cerita persahabatan di sekolah yang bikin semangat"></textarea><div class="row" style="margin-top:10px"><button class="p" onclick="search()">Cari rekomendasi</button></div>${chips()}
 <div class="m">Coba: ${ex.map(e=>`<a href="#" onclick="search('${e}');return false" style="color:var(--bl2)">${e}</a>`).join(' · ')}</div></div>
 <h2>Koleksi pilihan</h2><div class="g">${BOOKS.slice(0,6).map(b=>`<div class="c"><div class="bk">${cvr(b)}<div><h3>${esc(b.t)}</h3><div class="m">${esc(b.a)}</div><span class="chip">${esc(b.g)}</span></div></div></div>`).join('')}</div>`}
function rec(){return`<h2 style="margin-top:0">Rekomendasi untukmu</h2><p class="m">Pencarian: ${esc(q)}${genre!=='Semua'?' · genre '+esc(genre):''}</p>${res.length?res.map(r=>card(r.b,r.score)).join(''):'<div class="c">Belum ada buku yang cocok. Coba pakai kata lain, misalnya genre, suasana, atau topik.</div>'}<p class="m">Skor hanya membantu mengurutkan kecocokan. Pilihan akhir tetap di tanganmu.</p>`}
function all(){const l=genre==='Semua'?BOOKS:BOOKS.filter(b=>b.g===genre);return`<h2 style="margin-top:0">Semua buku (${l.length})</h2>${chips()}${l.map(b=>card(b)).join('')}`}
function favs(){const l=BOOKS.filter(b=>fav.includes(b.id));return`<h2 style="margin-top:0">Buku tersimpan</h2>${l.length?l.map(b=>card(b)).join(''):'<div class="c">Belum ada buku tersimpan. Tekan Simpan pada buku yang kamu suka.</div>'}`}
function how(){return`<h2 style="margin-top:0">Cara kerja</h2><div class="g"><div class="c" style="background:var(--bl)"><h3>1. Ceritakan seleramu</h3><div class="m">Tulis genre, suasana, atau topik yang kamu mau.</div></div>
<div class="c" style="background:var(--pk)"><h3>2. Sistem mencocokkan</h3><div class="m">Teks diproses (tokenisasi, stopword), dibobot dengan TF-IDF, lalu dibandingkan dengan cosine similarity.</div></div>
<div class="c" style="background:var(--bl)"><h3>3. Pilih dan simpan</h3><div class="m">Lihat urutan rekomendasi dan simpan favoritmu.</div></div></div>`}
function about(){return`<div class="hero" style="margin-top:0"><h1>Tentang findybook</h1><p>findybook membantu kamu menemukan buku yang pas tanpa harus bingung memilih dari ribuan judul.</p></div>
<div class="g"><div class="c" style="background:var(--bl)"><h3>Siapa kami</h3><div class="m">Tim kecil pencinta buku dan teknologi yang ingin membuat memilih bacaan jadi lebih mudah dan menyenangkan.</div></div>
<div class="c" style="background:var(--pk)"><h3>Misi kami</h3><div class="m">Mengajak lebih banyak orang membaca dengan rekomendasi yang sesuai selera, suasana hati, dan kebutuhan mereka.</div></div>
<div class="c" style="background:var(--bl)"><h3>Bagaimana cara kerjanya</h3><div class="m">Deskripsimu diproses dengan TF-IDF dan cosine similarity, lalu dicocokkan dengan koleksi buku kami.</div></div></div>
<p class="m" style="margin-top:16px">findybook adalah prototipe, jadi koleksi dan fiturnya terus kami kembangkan.</p>`}
function contact(){return`<h2 style="margin-top:0">Hubungi kami</h2><div class="g" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="c"><h3>Kirim pesan</h3><label>Nama</label><input id="cn"><label>Email kamu</label><input id="ce" type="email"><label>Pesan</label><textarea id="cm" rows="4" placeholder="Saran buku, masukan, atau pertanyaan"></textarea>
<p><button class="p" onclick="sendMsg()">Kirim pesan</button></p><div class="m" id="cf"></div></div>
<div class="c" style="background:var(--pk)"><h3>Info kontak</h3><p class="m">Email: ${esc(CONTACT_EMAIL)}</p><p class="m">Kami biasanya membalas dalam 1-2 hari kerja.</p></div></div>`}
function sendMsg(){const n=document.getElementById('cn').value.trim(),e=document.getElementById('ce').value.trim(),m=document.getElementById('cm').value.trim(),f=document.getElementById('cf');
 if(!n||!e||!m){f.textContent='Mohon isi nama, email, dan pesan.';return}
 f.textContent='Membuka aplikasi emailmu untuk mengirim pesan...';
 location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent('Pesan dari '+n+' (findybook)')+'&body='+encodeURIComponent(m+'\n\nEmail: '+e)}
function render(){const b=view==='rec'&&res?rec():view==='all'?all():view==='fav'?favs():view==='how'?how():view==='about'?about():view==='contact'?contact():home();
 document.getElementById('app').innerHTML=nav()+b+`<p class="m" style="margin-top:32px">findybook · prototipe rekomendasi buku. Favorit tersimpan di browser ini.</p>`}
render();