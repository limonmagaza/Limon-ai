(()=>{const B='https://raw.githubusercontent.com/limonmagaza/Limon-ai/hepsiburada-gorseller/';
const T={EAKSDYCPLLO2UC:['Capullo','Capullo V2',8,'Açık Mavi Kelebekli',/Capullo/i],EAKSDYRMNCEUC:['Romance','Romance V1',8,'Pembe Çiçekli',/Romance/i],EAKSDYSAHARAV2UC:['Sahara','Sahara V2',8,'Gri Pembe',/Uyku Seti$/i],HBV00000AJUJC:['Ivy','Ivy',7,'Beyaz Renkli Desenli',/[İIi]vy/],HBV000001YW0B:['Lal','Lal V1',8,'Beyaz Çiçekli',/Lal/],HBV00000CI6NJ:['Elvina','Elvina V1',7,'Mavi',/Elvina/i],HBV0000079G8G:['Medusa','Medusa V1',8,'Pembe Ekose',/Medusa/i],HBV0000079G8M:['Poem','Poem V1',8,'Renkli Çizgili',/Poem/i],EAKSDYBYGLUUC:['Beyoglu','Beyoğlu',8,'Beyaz Kırmızı',/Beyo/i]};
const w=t=>new Promise(r=>setTimeout(r,t));
const S=window.S={log:[],durum:'basladi'};
const until=async(f,ms,ad)=>{const s=Date.now();for(;;){const v=f();if(v)return v;if(Date.now()-s>ms)throw Error('zaman: '+ad);await w(300)}};
const vis=()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent);
const bt=re=>vis().filter(b=>re.test(b.innerText)).pop();
const gf=async(n,t)=>{const r=await fetch(B+n);if(!r.ok)throw Error('dosya '+n);return new File([await r.blob()],n,{type:t})};
const inp=()=>[...document.querySelectorAll('input[type=file]')].pop();
const koy=async f=>{const i=await until(inp,6000,'girdi');const d=new DataTransfer();d.items.add(f);i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))};
const sayi=()=>+((bt(/Yüklenenleri ekle/)?.innerText.match(/\((\d+)\)/)||[0,0])[1]);
S.is=async()=>{const sku=new URL(location.href).searchParams.get('sku');const t=T[sku];if(!t)throw Error('sku '+sku);const [k,ad,n,rk,re]=t;S.sku=sku;S.ad=ad;
const a=await until(()=>{const x=document.querySelector('textarea[maxlength]');return x&&x.value&&x},15000,'baslik');S.eski=a.value;if(!re.test(a.value.trim())&&!/Yorgan Dahil/.test(a.value))throw Error('urun eslesmiyor: '+a.value);
const fs=[];for(let i=1;i<6;i++)fs.push(await gf(`${k}_${i}.jpg`,'image/jpeg'));const v=await gf(`${k}_Video.mp4`,'video/mp4');
bt(/Görsel ekle/).click();await until(()=>bt(/Seçilenleri Yükle|Yüklenenleri ekle/),8000,'pencere');await w(600);
[...document.querySelectorAll('*')].filter(e=>e.children.length==0&&e.textContent.trim()=='Cihazdan Yükle'&&e.offsetParent).pop().click();await w(900);
for(let i=0;i<5;i++){if(!inp())bt(/Yeni görsel yükle/)?.click();await koy(fs[i]);await until(()=>sayi()==i+1,20000,'gorsel '+(i+1)+' sayi '+sayi());await w(300)}
bt(/Yüklenenleri ekle/).click();await until(()=>!bt(/Yüklenenleri ekle/),6000,'kapanma');await w(800);S.durum='gorseller tamam';
bt(/Video ekle/).click();await w(1500);await koy(v);await until(()=>sayi()==1,40000,'video');await w(300);bt(/Yüklenenleri ekle/).click();await until(()=>!bt(/Yüklenenleri ekle/),6000,'kapanma2');await w(800);S.durum='video tamam';
const bas=`Clasy ${ad} Çift Kişilik Uyku Seti Yorgan Dahil ${n} Parça Ranforce ${rk}`;
Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(a,bas);a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}));
const e=document.querySelector('.jodit-wysiwyg');e.focus();e.innerHTML=`<p>Clasy ${ad} çift kişilik uyku setidir. Yorganı içindedir, ayrıca almanız gerekmez.</p><p><strong>Paketten çıkanlar (${n} parça):</strong></p><ul><li>1 yorgan: 195 x 215 cm</li><li>1 çarşaf: 240 x 260 cm</li><li>1 yorgan koruyucu: 200 x 260 cm</li>${n==8?'<li>1 baza eteği</li>':''}<li>2 yastık kılıfı: 50 x 70 cm</li><li>2 pano yastık kılıfı: 50 x 70 cm</li></ul><p>Yastık dahil değildir.<br>Kumaşı %100 pamuk ranforcedir.<br>30 derecede yıkayın.<br>Renkler ekrana göre biraz farklı görünebilir.</p>`;e.dispatchEvent(new InputEvent('input',{bubbles:true}));await w(1200);e.blur();await w(800);
const ta=[...document.querySelectorAll('textarea')].map(x=>x.value);if(ta[0]!=bas||!ta.some(x=>x.includes('Paketten çıkanlar ('+n)))throw Error('metin tutmadi');
S.eklenen=[...document.querySelectorAll('*')].filter(e=>e.children.length==0&&e.textContent.trim()=='Eklenen').length;S.yeni=bas;S.durum='hazir';
if(window.KAYDET!==false){bt(/Değişiklikleri Kaydet/).click();await until(()=>/talebiniz alınmıştır/i.test(document.body.innerText),20000,'kayit');S.durum='KAYDEDILDI'}};
S.is().catch(e=>{S.durum='HATA '+e.message})})()
