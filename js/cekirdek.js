// Oyun çekirdeği: ekonomi, işler, seferler, zaman. DOM kullanmaz; Node altında test edilebilir.
'use strict';
var IL={};ILLER.forEach(i=>IL[i.p]=i);
var TIP={};ARACLAR.forEach(a=>TIP[a.id]=a);
var KAT={};KATEGORI.forEach((k,i)=>{k.no=i;KAT[k.id]=k});
var ILCE={};ILCELER.forEach((c,i)=>{(ILCE[c[0]]=ILCE[c[0]]||[]).push(i)});
var rnd=Math.random;
function R(a,b){return a+rnd()*(b-a)}
function RI(a,b){return Math.floor(R(a,b+1))}
function sec(d){return d[Math.floor(rnd()*d.length)]}
function kis(v,a,b){return v<a?a:v>b?b:v}
function agirSec(d,w){let t=0;for(const x of d)t+=w(x);let r=rnd()*t;for(const x of d){r-=w(x);if(r<=0)return x}return d[d.length-1]}
function yuvar(x){const m=x<200?1:x<2000?5:x<20000?50:x<2e5?500:x<2e6?5000:x<2e7?50000:500000;return Math.round(x/m)*m}
var S=null;
var OLAY={}; // arayüzün dinlediği kancalar: OLAY.bildir(metin,tür), OLAY.karar(olay), OLAY.asama(n)
function bildir(m,t){if(OLAY.bildir)OLAY.bildir(m,t);if(S){S.haber.unshift([S.dk,m,t||'']);if(S.haber.length>40)S.haber.length=40}}

function yeniOyun(o){
  const il=o.il||14,bas=IL[il];
  S={v:1,ad:o.ad||'Benim Kuryem',logo:o.logo||0,r1:o.r1||'#f28c28',r2:o.r2||'#16294d',merkez:il,ofis:il,
  dk:480,nakit:100,itibar:0,mem:70,asama:1,nid:1,
  arac:[],cal:[],depo:[],iller:[il],isler:{},kabul:[],yolda:[],soz:[],sozT:[],kredi:[],aday:[],kp:900,
  eko:{benzin:REEL.benzin,motorin:REEL.motorin,elektrik:REEL.elektrik,jet:REEL.jet,fueloil:REEL.fueloil,usd:REEL.usd,eur:REEL.eur,tufe:1},
  hava:{},mod:[],rakip:[],bas:{},gorev:[],hafta:[],haber:[],sad:{},atolye:0,otoBakim:false,yakitAg:-1,arge:[0,0,0],bagli:[],nadirT:null,
  defter:[],st:{teslim:0,manuel:0,zamaninda:0,hasarsiz:0,gec:0,mukemmelyuk:0,coklu:0,km:0,disteslim:0,zincir:0,sozlesme:0,ceza:0,gece:0,karda:0,firtinada:0,bayram:0,istanbul:0,yakitsiz:0,karar:0,satinalma:0,kredi:0,dip:0,gelir:0,ulkeler:{},kitalar:{},ustacalisan:0},
  ayar:{ses:1,muzik:.0,titresim:1,mod:'aktif',yardim:1,hiz:1,direksiyon:'kaydir',kalite:'yuksek'},son:0,ogretici:0};
  S.arac.push(yeniArac('bisiklet',il,{m:62,l:58,g:55,ad:'Eski bisiklet'}));
  defterAc();havaGuncelle(true);
  RAKIP_AD.forEach((ad,i)=>S.rakip.push(yeniRakip(ad,4e4*Math.pow(1.52,i)*R(.8,1.25))));
  gorevYenile();haftaYenile();adayYenile();sozTeklif();EK.hazir();EK.ikinciYenile();isDoldur(il);
  return S;
}
function yeniRakip(ad,d){return{ad,d,z:d,t:R(-.004,.012),f:Math.max(1,Math.round(d/9e5*R(.6,1.4)+R(1,4))),n:Math.round(d/2500*R(.5,1.5)),k:Math.round(d/9000*R(.3,1.4)),m:RI(48,93),r:Math.min(180,Math.round(Math.max(0,Math.log10(d)-6)*22*R(.6,1.3)))}}
function yeniArac(t,il,o){const T=TIP[t];o=o||{};return{id:S.nid++,t,ad:o.ad||T.ad,il,l:o.l||100,m:o.m||100,g:o.g||100,yk:depoKap({t,u:{}}),u:{},renk:o.renk||0,sofor:0,oto:false,km:0,soz:0,kira:0,alis:o.alis||0,gelir:0,gider:0}}
var T_=v=>TIP[v.t];
function lv(v,k){return(v.u&&v.u[k])||0}
function depoKap(v){const T=T_(v);return T.depo*(1+.15*lv(v,'depo'))*(1+.18*lv(v,'batarya'))}
function kgKap(v){return Math.round(T_(v).kg*(1+.1*lv(v,'yuk')))}
function izgara(v){const T=T_(v),b=lv(v,'bolme');return[T.g[0],T.g[1]+(b>=2?1:0)+(b>=4?1:0)]}
function sogukSatir(v){const T=T_(v),s=lv(v,'sogutma'),g=izgara(v);return T.sogutma?g[1]:Math.min(g[1],s*(T.tk>2?2:1))}
function menzil(v){const T=T_(v);return T.y==='insan'?T.menzil:T.menzil*(depoKap(v)/T.depo)}
function aracHiz(v){return T_(v).hiz*(1+.05*lv(v,'motor'))*(v.m<35?.85:1)}
function saglik(v){return Math.min(v.l,v.m,v.g)}
function aracDeger(v){const T=T_(v);let u=0;for(const g of GELISTIRME)u+=T.f*g.c*lv(v,g.id)*.6;const tam=(T.f+u)*S.eko.tufe;return Math.round(tam*(T.nadir?1:.78)*(.45+.55*(v.l+v.m+v.g)/300)*Math.max(.55,1-v.km/(T.menzil*400)))}
function aracFiyat(t){return yuvar(TIP[t].f*S.eko.tufe*M('arac'))}
// etkiler
function M(k){let c=EK.carpan(k);for(const m of S.mod)if(m.e[k])c*=m.e[k];for(const m of mevsimler())if(m.e[k])c*=m.e[k];return c}
var AYLAR=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
var GUNMS=864e5;
function gun(){return Math.floor(S.dk/1440)+1}
function tarih(g){return new Date(Date.UTC(2027,3,5)+((g||gun())-1)*3*GUNMS+(S&&S.gunOfs||0)*GUNMS)}
function tarihYazi(g){const t=tarih(g);return t.getUTCDate()+' '+AYLAR[t.getUTCMonth()]+' '+t.getUTCFullYear()}
function saat(){return(S.dk%1440)/60}
// Hicrî takvim yaklaşık 354,37 günde bir öne kayar; başlangıç 2027 Ramazan (8 Şubat) ve bayramları.
function dini(t){const y=354.367*GUNMS,f=(a,s)=>{const d=((t-a)%y+y)%y;return d<s*GUNMS};return{ramazan:f(Date.UTC(2027,1,8),30),bayram:f(Date.UTC(2027,2,9),4)||f(Date.UTC(2027,4,15),5)}}
var _mv=null,_mvg=-1;
function mevsimler(){const g=gun();if(_mvg===g&&_mv)return _mv;_mvg=g;const t=tarih(),a=t.getUTCMonth(),d=dini(+t),r=[];
  if(d.ramazan)r.push({ad:'Ramazan',m:'İftar siparişleri yoğun',e:{kat_yemek:1.3,kat_market:1.15,kat_gidadag:1.15}});
  if(d.bayram)r.push({ad:'Bayram yoğunluğu',m:'Kargo ve yollar dolu',e:{k1:1.25,kat_toplu:1.2,kat_aktarma:1.25,trafik:1.25}});
  if(a>=5&&a<=7)r.push({ad:'Yaz sezonu',m:'Kıyı illerinde talep yüksek',e:{kat_gidadag:1.1,kat_sogukzincir:1.12}});
  if(a>=7&&a<=9)r.push({ad:'Hasat dönemi',m:'Tarım ürünleri yola çıkıyor',e:{kat_hasat:1.25,kat_gidatas:1.08}});
  if(a===10)r.push({ad:'Kasım indirimleri',m:'E-ticaret siparişleri zirvede',e:{kat_paket:1.3,kat_hizli:1.25,kat_toplu:1.25,kat_aktarma:1.2}});
  if(a===11||a<2)r.push({ad:'Kış koşulları',m:'Doğu ve İç Anadolu’da kar',e:{}});
  return _mv=r}
function kosul(k){const a=tarih().getUTCMonth();return !k||(k==='kis'&&(a===11||a<2))||(k==='hasat'&&a>=6&&a<=9)||(k==='yaz'&&a>=5&&a<=8)||(k==='ramazan'&&dini(+tarih()).ramazan)||(k==='personel'&&S.cal.length>0)}
// defter
function defterAc(){S.defter.unshift({g:gun(),a:{},b:{}});if(S.defter.length>60)S.defter.length=60}
function para(x,k){if(!x||!isFinite(x))return;x=Math.round(x*100)/100;S.nakit=Math.round((S.nakit+x)*100)/100;const d=S.defter[0],y=x>0?d.a:d.b;y[k]=(y[k]||0)+Math.abs(x);if(x>0&&k!=='Kredi')S.st.gelir+=x;
  if(S.nakit<10)S.st.dipte=1;else if(S.st.dipte&&S.nakit>100){S.st.dipte=0;S.st.dip++}}
function borc(){return S.kredi.reduce((t,k)=>t+k.kalan,0)}
function servet(){let s=S.nakit-borc();for(const v of S.arac)s+=aracDeger(v);for(const d of S.depo)s+=depoDeger(d);for(const b of S.bagli)s+=b.d;s+=atolyeDeger();return s}
function sirketDeger(){return Math.max(0,servet())*1.15+S.itibar*S.itibar*8*S.eko.tufe+S.arge.reduce((a,b)=>a+b,0)*2000}
// ---- hava ve trafik
var HAVA_AD={acik:'Açık',bulut:'Bulutlu',yagmur:'Yağmur',sis:'Sis',kar:'Kar',firtina:'Fırtına'};
var HAVA_HIZ={acik:1,bulut:1,yagmur:.9,sis:.86,kar:.74,firtina:.68};
var BOLGELER=['Marmara','Ege','Akdeniz','İç Anadolu','Karadeniz','Doğu Anadolu','Güneydoğu Anadolu'];
function havaGuncelle(ilk){const a=tarih().getUTCMonth(),kis_=a===11||a<2,yaz=a>=5&&a<=7;
  for(const b of BOLGELER){if(!ilk&&rnd()<.55)continue;let w={acik:5,bulut:3,yagmur:yaz?.5:2,sis:kis_?1:.5,kar:0,firtina:.4};
    if(b==='Karadeniz')w.yagmur+=1.6;if(b==='Akdeniz'||b==='Güneydoğu Anadolu')w.acik+=2;
    if(kis_){if(b==='Doğu Anadolu')w.kar=6;else if(b==='İç Anadolu'||b==='Karadeniz')w.kar=2.5;else if(b==='Marmara')w.kar=1;else if(b==='Ege')w.kar=.3}
    if(ilk&&gun()===1)w={acik:3,bulut:1};S.hava[b]=agirSec(Object.keys(w),k=>w[k])}}
function havaIl(p){return S.hava[IL[p].b]||'acik'}
function trafik(p,s){s=s===undefined?saat():s;const h=s>=7.5&&s<9.5?1:s>=17&&s<20?1.1:s>=9.5&&s<17?.55:s>=20&&s<23?.35:.08;return 1+Math.min(1,Math.sqrt(IL[p].n/1.2e7))*h*.85*M('trafik')}
// ---- yakıt ve gider
function yakitF(y){if(y==='insan')return 0;const ag=S.yakitAg>=0&&(y==='benzin'||y==='motorin')?.96:1;return S.eko[y]*M('yakit')*(y==='elektrik'?M('elektrik'):1)*ag}
function tuketim(v,oran){return T_(v).tuk*(1-.02*lv(v,'lastik'))*(v.m<40?1.12:1)*(.72+.4*kis(oran===undefined?.6:oran,0,1))*(1-.01*Math.min(25,S.arge[1]))}
function yipranmaKm(T){return T.day*(T.s==='kara'||T.id==='drone'?(T.tk===1?.15:T.tk===2?.04:.012):.02)}
function bakimF(v){return T_(v).bakim*S.eko.tufe*M('bakim')*(1-.12*S.atolye)*(1-.04*Math.min(5,S.cal.filter(c=>c.r==='mekanik').length))}
function kmGider(t,km,oran){const T=TIP[t],v={t,u:{},m:100};return T.tuk*(.72+.4*(oran===undefined?.6:oran))*km/100*(T.y==='insan'?0:S.eko[T.y])+yipranmaKm(T)*km/60*T.bakim*S.eko.tufe}
function yiprat(v,km,k){const y=yipranmaKm(T_(v))*km*(k||1);v.l=Math.max(0,v.l-y*(1.35-.05*lv(v,'lastik')));v.m=Math.max(0,v.m-y);v.g=Math.max(0,v.g-y*.75);v.km+=km;S.st.km+=km}
function bakimTutar(v,p){const c={l:.35,m:.45,g:.2}[p];return Math.max(1,Math.round(bakimF(v)*c*(100-v[p])/55))}
function bakimYap(v,p){if(v[p]>=99.5)return'Bu bölüm zaten bakımlı.';const f=bakimTutar(v,p);if(S.nakit<f)return'Bakım için '+tl(f)+' gerekiyor.';para(-f,'Bakım');v.gider+=f;v[p]=100;return''}
function dolum(v){const f=(depoKap(v)-v.yk)*yakitF(T_(v).y);return Math.max(0,f)}
function doldur(v){const T=T_(v);if(T.y==='insan')return'Bu aracın yakıtı sensin!';let f=dolum(v);if(f<.5)return'Depo zaten dolu.';let o=1;if(S.nakit<f){o=S.nakit/f;f=S.nakit}if(f<1)return'Kasada para yok.';para(-f,'Yakıt');v.gider+=f;v.yk+=(depoKap(v)-v.yk)*o;return''}
// ---- yol ağı
var KENAR={};MESAFE.kenar.forEach((k,i)=>{const o=OTOYOL[Math.min(k[0],k[1])+'-'+Math.max(k[0],k[1])];(KENAR[k[0]]=KENAR[k[0]]||[]).push([k[1],k[2],o,i,0]);(KENAR[k[1]]=KENAR[k[1]]||[]).push([k[0],k[2],o,i,1])});
function ilKm(a,b){return a===b?0:MESAFE.km[a-1][b-1]}
function aracSinif(T){return T.tk===1?0:T.id==='otomobil'?1:T.tk===2?2:T.id==='tir'||T.id==='konteyner'||T.id==='n_altintir'?5:3}
var _rota={};
function yolBul(a,b,mod){const an=a+'_'+b+'_'+mod;if(_rota[an])return _rota[an];
  const D={},P={},Q=new Set(ILLER.map(i=>i.p));for(const q of Q)D[q]=1e9;D[a]=0;
  while(Q.size){let u=-1,m=1e9;for(const q of Q)if(D[q]<m){m=D[q];u=q}if(u<0||u===b)break;Q.delete(u);
    for(const e of KENAR[u]){const fb=mod==='feribot'&&FERIBOT[Math.min(u,e[0])+'-'+Math.max(u,e[0])],oto=e[2]&&mod!=='ucretsiz'&&mod!=='feribot';let w=fb?.35:mod==='kisa'?e[1]:oto?e[1]/98+(mod==='dengeli'?e[2][0]/(e[1]*2.2)*.6:0):e[1]/76;if((mod==='ucretsiz'||mod==='feribot'&&!fb)&&e[2]&&e[2][0]>1000)w+=1.3;if(D[u]+w<D[e[0]]){D[e[0]]=D[u]+w;P[e[0]]=[u,e]}}}
  const yol=[b],kn=[];let x=b;while(x!==a){const p=P[x];if(!p)return null;kn.unshift(p[1]);x=p[0];yol.unshift(x)}
  return _rota[an]={iller:yol,kn,km0:kn.reduce((t,e)=>t+e[1],0)}}
function rota(v,a,b,mod,oran){const T=T_(v),y=yolBul(a,b,mod),k=yolBul(a,b,'kisa');const o=kis(ilKm(a,b)/k.km0,.88,1.12);let km=0,saatT=0,uc=0;const gec=[],hz=aracHiz(v),sn=aracSinif(T);
  let ox=a;for(const e of y.kn){const fk=Math.min(ox,e[0])+'-'+Math.max(ox,e[0]),fb=mod==='feribot'&&FERIBOT[fk];ox=e[0];if(fb){km+=Math.max(4,e[1]*o*(fk==='34-41'?.9:.6));saatT+=fb[2]/60+e[1]*o*.6/65;uc+=fb[1]*(sn?SINIF_KAT[sn]*.75:.4)*S.eko.tufe;gec.push(fb[0]);continue}let oto=e[2]&&mod!=='ucretsiz'&&mod!=='feribot';if(oto&&mod==='dengeli'&&e[2][0]*SINIF_KAT[Math.max(1,sn)]/e[1]>9)oto=false;let d=e[1]*o;if(!oto&&e[2]&&e[2][0]>1000){if(e[3]!==undefined&&e[2][1].startsWith('Osman'))d+=80;else saatT+=.9}
    km+=d;const h=Math.min(hz*(oto?1.12:.92),oto?110:92);saatT+=d/(h*HAVA_HIZ[havaIl(e[0])]*(1+.15*(1-trafik(e[0])))*M('hiz')*(1+.03*lv(v,'navi')));if(oto){uc+=e[2][0]*(sn?SINIF_KAT[sn]:.65)*S.eko.tufe;gec.push(e[2][1])}}
  if(T.s==='kara'&&T.tk>=3)saatT+=Math.floor(km/360)*.75;
  const yk=tuketim(v,oran)*km/100;return{mod,km,dk:saatT*60,ucret:uc,yakit:yk*yakitF(T.y),lt:yk,gecis:gec,iller:y.iller,kn:y.kn}}
function kusKm(x1,y1,x2,y2){return Math.hypot(x1-x2,y1-y2)/10}
// ---- iş üretimi
var ILCEK={}; // ilçe merkez noktaları (harita modülü doldurur; testte il merkezi kullanılır)
function firmaSec(kat,il){let L=[];for(let i=0;i<FIRMALAR.length;i++){const f=FIRMALAR[i];if(!kat.m.includes(f[1]))continue;if(kat.sk&&![].concat(kat.sk).includes(f[2])&&f[1]!=='restoran')continue;if(f[3].length&&!f[3].includes(il))continue;L.push(i)}
  if(!L.length)for(let i=0;i<FIRMALAR.length;i++)if(FIRMALAR[i][1]==='uretici'||(kat.k===1&&FIRMALAR[i][1]==='bireysel'))L.push(i);
  return agirSec(L,i=>1+(S.sad[i]||0)/25+(FIRMALAR[i][3].length?2:0))}
function ilTalep(p){return .55+Math.min(1.6,Math.sqrt(IL[p].n/3e6))}
function aktifIlce(p){if(S.ilceA&&S.ilceA[p]!==undefined)return S.ilceA[p];const L=ILCE[p],m=L.find(i=>ILCELER[i][1]==='Merkez');return m!==undefined?m:L.slice().sort((a,b)=>ILCELER[b][3]-ILCELER[a][3])[0]}
function ilceSec(p,i){(S.ilceA=S.ilceA||{})[p]=i;S.isler[p]=(S.isler[p]||[]).filter(j=>j.k>2)}
var REF={1:['bisiklet','ebisiklet','scooter','motosiklet'],2:['kargomoto','otomobil','kamyonet','panelvan'],3:['kkamyon','bkamyon','tir'],4:['konteyner']};
function parcalar(kat,ref,oran,parti){const T=TIP[ref],alan=T.g[0]*T.g[1]*oran,L=[];let a=0,kg=0;const kap=T.kg*.92;let n=0;
  while(n++<40){const id=sec(kat.p),p=PARCALAR[id],fark=T.tk>p[1]?1:p[2][0]*p[2][1];if(a+fark>alan&&L.length)break;let w=R(p[3],p[4])*(parti||1);if(kg+w>kap){if(L.length)break;w=kap*.8}L.push({p:id,kg:w<10?Math.round(w*10)/10:Math.round(w),n:parti||1});a+=fark;kg+=w;if(L.length>=(T.tk===1?6:18))break}
  return L}
function mahalle(c){const m=ILCELER[c][4];return m.length?sec(m)+' Mah.':'Merkez'}
function isYap(il,k,o){o=o||{};const as=S.asama;let L=KATEGORI.filter(x=>x.k===k&&x.as<=as&&(!o.kat||x.id===o.kat)&&(!x.nadir||rnd()<.35)&&(!x.dis||!o.ic)&&(!o.dis||x.dis));if(o.kat&&!L.length)L=[KAT[o.kat]];if(!L.length)return null;
  const kat=agirSec(L,x=>M('kat_'+x.id)*(x.nadir?.4:1)),fm=o.fm!==undefined?o.fm:firmaSec(kat,il);
  const j={id:S.nid++,kat:kat.id,k,fm,il,hil:il,dis:-1,ilce:k<=2?aktifIlce(il):sec(ILCE[il]),tas:S.dk};
  let ref=o.ref,taban;
  if(k===1){ref=ref||sec(REF[1].slice(0,Math.min(4,as+1)));j.km=Math.round(R(.8,ref==='bisiklet'?2.6:ref==='ebisiklet'?4:7)*10)/10;j.par=parcalar(kat,ref,R(.22,.5));j.hilce=j.ilce;j.mah=mahalle(j.hilce);
    const kg=j.par.reduce((t,p)=>t+p.kg,0);taban=(40+16.5*j.km+3.4*Math.pow(kg,.78))*S.eko.tufe}
  else if(k===2){ref=ref||sec(REF[2].slice(as<3?0:1));{const m=ILCEK[j.ilce];j.hilce=rnd()<.35||!m?j.ilce:agirSec(ILCE[il],i=>i===j.ilce?0.01:1/(20+Math.hypot(ILCEK[i][0]-m[0],ILCEK[i][1]-m[1])/10))}const c=ILCEK[j.ilce],h=ILCEK[j.hilce];j.km=c&&h&&j.ilce!==j.hilce?kis(kusKm(c[0],c[1],h[0],h[1])*1.3,4,140):R(3,14);j.km=Math.round(j.km*10)/10;j.mah=mahalle(j.hilce);j.par=parcalar(kat,ref,R(.35,.75))}
  else if(k===3){const T=as===4?['kkamyon','kkamyon','bkamyon']:REF[3];ref=ref||(kat.p.some(p=>PARCALAR[p][5]==='s')?(as===4?'soguk':sec(['soguk','tir'])):sec(T));const mx=as===4?420:1400;
    const H=ILLER.filter(i=>i.p!==il&&ilKm(il,i.p)<=(o.mx||mx));j.hil=agirSec(H,i=>Math.sqrt(i.n)/Math.pow(ilKm(il,i.p)+80,1.05)*(S.iller.includes(i.p)?1.7:1)).p;j.km=ilKm(il,j.hil);j.hilce=sec(ILCE[j.hil]);j.par=parcalar(kat,ref,R(.5,.88))}
  else{let ol=o.olcek||agirSec(['kara','ray','deniz','hava'],x=>x==='kara'?3:x==='ray'?(as>=6?3:0):x==='deniz'?(as>=8?3:as>=6?1:0):0);if(kat.hava)ol='hava';const ky=p=>IL[p].f.includes('c');if(kat.id==='maden'&&ol==='kara')ol='ray';if(kat.dis&&ol==='ray'&&!o.olcek)ol=as>=8?'deniz':'kara';if(ol==='deniz'&&!kat.dis&&!ky(il)&&!o.olcek)ol='ray';if(kat.id==='proje'&&ol==='kara')ol='ray';
    if(ol==='hava')ref=ref||(as>=10?sec(['ortaucak','buyukucak']):as>=9?sec(['kucukucak','ortaucak']):'kucukucak');else if(ol==='deniz')ref=ref||(as>=9?sec(['kargogemisi','konteynergemisi','buyukgemi']):as>=8?sec(['kargogemisi','konteynergemisi']):'kargogemisi');else if(ol==='ray')ref=ref||(as>=7?sec(['yuktreni','konteynertreni','agirtren']):sec(['yuktreni','konteynertreni']));else ref='konteyner';
    if(ref==='kucukucak'&&!o.ref)kat.p; const parti={kargogemisi:8,konteynergemisi:26,buyukgemi:90,agirtren:1.6}[ref]||1;
    const disi=kat.dis&&(ol!=='ray')&&(!o.ic);
    if(disi){let W=DUNYA.map((d,i)=>i).filter(i=>{const d=DUNYA[i];return ol==='kara'?d[5]:ol==='deniz'?d[7]:true});if(ol==='hava'&&ref!=='buyukucak')W=W.filter(i=>havaKm(il,i)<(ref==='kucukucak'?2100:5300));if(ref==='kargogemisi')W=W.filter(i=>DUNYA[i][7]<9000);j.dis=sec(W);j.km=Math.round(ol==='kara'?disKaraKm(il,j.dis):ol==='deniz'?DUNYA[j.dis][7]+200:havaKm(il,j.dis))}
    else{const U=ol==='ray'?ULASIM.tren.map(t=>t[1]):ol==='deniz'?ULASIM.liman.map(t=>t[1]):ILLER.map(i=>i.p);const H=ILLER.filter(i=>i.p!==il&&ilKm(il,i.p)>220&&(U.includes(i.p)||(ol!=='deniz'&&rnd()<.25)));j.hil=agirSec(H,i=>Math.sqrt(i.n)).p;j.km=ilKm(il,j.hil)}
    j.olcek=ol;j.hilce=sec(ILCE[j.hil]);j.par=parcalar(kat,ref,ol==='kara'?R(.3,.95):R(.5,.85),parti)}
  j.kg=Math.round(j.par.reduce((t,p)=>t+p.kg,0)*10)/10;j.ref=ref;
  const T=TIP[ref];
  if(k>1){const or=kis(j.kg/T.kg,.2,1),kr=k===2?14:k===3?450:T.s==='ray'?750:T.s==='deniz'?(T.id==='kargogemisi'?3000:9000):T.s==='hava'?(T.id==='kucukucak'?900:T.id==='ortaucak'?2600:7000):700;
    taban=kmGider(ref,j.km,or)*1.2+T.f*S.eko.tufe/(k===2?52:k===3?46:T.s==='kara'?46:T.s==='ray'?42:34)*Math.pow(kis(j.km/kr,.12,3.2),.75)*(.55+.45*j.par.length/Math.max(3,parcaOrt(kat,ref)));
    if(k===3)taban+=j.km*4*S.eko.tufe}
  const zor=1+(1.35-Math.min(1.35,kat.sure))*.18;
  j.odul=yuvar(taban*kat.o*zor*R(.9,1.14)*M('odul')*M('k'+k)*M('kat_'+kat.id)*(1+.0018*S.itibar)*(1+(S.sad[fm]||0)*.0016)*(1+.01*Math.min(60,S.arge[0]))*(o.carp||1)*EK.bolgeC(il));
  const hz=T.hiz*(T.s==='kara'&&k<3?.62:.86);
  j.sure=Math.round((j.km/hz*60*(k===1?2.1:1.75)+(k===1?35:k===2?70:k===3?240:900))*kat.sure*(k===1?1.25:1));
  if(j.dis>=0||k===4)j.sure+=900;
  j.son=S.dk+RI(k===1?90:240,k===1?260:900);
  return j}
function parcaOrt(kat,ref){const T=TIP[ref];const p=PARCALAR[kat.p[0]];return kis(T.g[0]*T.g[1]*.6/(T.tk>p[1]?1:p[2][0]*p[2][1]),1,18)}
function havaKm(il,i){const d=DUNYA[i],la=42.6-IL[il].y/1110,lo=25+IL[il].x/865;return buyukDaire(la,lo,d[3],d[4])}
function buyukDaire(a,b,c,d){const r=Math.PI/180,x=Math.sin(a*r)*Math.sin(c*r)+Math.cos(a*r)*Math.cos(c*r)*Math.cos((b-d)*r);return Math.acos(kis(x,-1,1))*6371}
function kapiBul(ad){return ULASIM.gumruk.find(g=>g[0]===ad)}
function disKaraKm(il,i){const d=DUNYA[i];return ilKm(il,kapiBul(d[6])[1])+d[5]}
function isSayi(il){const a=S.asama,t=ilTalep(il)*M('talep')*(1+.01*Math.min(40,S.arge[2]));const D=S.depo.filter(d=>d.il===il);const ek=k=>D.some(d=>(k===1&&d.t==='kucuk')||(k===2&&d.t==='sehir')||(k===3&&d.t==='buyuk'))?2:0;return{1:Math.round(4+t*2)+ek(1),2:a>=3?Math.round(2+t*2)+ek(2):a===2?2:0,3:a>=4?Math.round(3+t*1.6)+ek(3):0,4:a>=6?Math.round(3+t*2):0}}
function isDoldur(il){let L=S.isler[il]=(S.isler[il]||[]).filter(j=>j.son>S.dk);const n=isSayi(il);
  for(let k=1;k<=4;k++){let c=L.filter(j=>j.k===k).length;while(c<n[k]){const j=isYap(il,k,k===1&&S.asama===1?{ref:rnd()<.8?'bisiklet':'ebisiklet'}:{});if(!j)break;L.push(j);c++}}
  for(const z of S.soz)if(!z.bitti&&(z.il===il)&&!L.some(j=>j.soz===z.id)){const j=isYap(il,z.k,{kat:z.kat,fm:z.fm,ref:z.ref,carp:1+z.ek});if(j){j.soz=z.id;j.son=S.dk+1440;L.push(j)}}
  if(S.nakit<60&&!L.some(j=>j.day)){const j=isYap(il,1,{kat:'paket',ref:'bisiklet'});j.day=1;j.odul=Math.round(55*S.eko.tufe);j.sure=400;j.son=S.dk+900;L.push(j)}
  EK.isler(il,L);
  const an=Object.keys(S.isler);if(an.length>5)for(const a of an)if(+a!==il&&+a!==S.ofis&&Object.keys(S.isler).length>5)delete S.isler[a];
  return L}
function isKabul(j){if(S.kabul.length>=12)return'En çok 12 iş bekletebilirsin.';const L=S.isler[j.il];if(L)S.isler[j.il]=L.filter(x=>x!==j);j.vade=S.dk+j.sure;S.kabul.push(j);return''}
function isIptal(j){S.kabul=S.kabul.filter(x=>x!==j);itibar(-1.2);sadakat(j.fm,-4);S.mem=kis(S.mem-1,0,100)}
function itibar(x){S.itibar=kis(S.itibar+(x>0?x*Math.pow(1-S.itibar/100,1.1):x),0,100)}
function sadakat(f,x){S.sad[f]=kis((S.sad[f]||0)+x,0,100)}
// ---- uygunluk
function uygun(v,isler){const T=T_(v);if(v.mesgul)return'Araç seferde.';if(v.hurda)return'Hurda araç: önce Araçlar bölümünde restore et.';const kg=isler.reduce((t,j)=>t+j.kg,0);if(kg>kgKap(v))return'Ağırlık sınırı aşılıyor ('+kgYaz(kg)+' / '+kgYaz(kgKap(v))+').';
  const g=izgara(v);let al=0,sg=0;for(const j of isler)for(const p of j.par){const P=PARCALAR[p.p];if(P[1]>T.tk)return P[0]+' bu araca sığmaz.';al+=T.tk>P[1]?1:P[2][0]*P[2][1];if(P[5]==='s'&&T.tk>1)sg=1}
  if(al>g[0]*g[1])return'Hacim yetersiz.';if(sg&&!sogukSatir(v))return'Soğutma sistemi gerekiyor.';
  for(const j of isler){if(j.il!==v.il)return'Araç '+IL[v.il].ad+' ilinde; yük '+IL[j.il].ad+' ilinde.';if(T.s==='kara'||T.id==='drone'){if(j.k<=2&&j.km*1.6>menzil(v))return'Menzil yetmiyor.';if(j.k>=3&&T.tk<3)return'Şehirler arası bu yük için kamyon gerekir.';}else if(j.k<3)return'Bu araç şehir içi teslimat yapamaz.'}
  if(saglik(v)<8)return'Araç bakımsız: önce atölyeye götür.';return''}
function kgYaz(k){return k>=1e6?sayi(k/1000,0)+' t':k>=1000?sayi(k/1000,1)+' t':sayi(k,k<10?1:0)+' kg'}
function sayi(x,b){return x.toLocaleString('tr-TR',{maximumFractionDigits:b||0})}
function tl(x){const a=Math.abs(x),s=x<0?'−':'';if(a>=1e9)return s+sayi(a/1e9,2)+' Mr ₺';if(a>=1e7)return s+sayi(a/1e6,1)+' Mn ₺';if(a>=1e6)return s+sayi(a/1e6,2)+' Mn ₺';return s+sayi(a,a<100&&a%1?2:0)+' ₺'}
function sureYaz(d){d=Math.max(0,Math.round(d));if(d<60)return d+' dk';if(d<2880)return Math.floor(d/60)+' sa '+(d%60?d%60+' dk':'');return sayi(d/1440,1)+' gün'}
// ---- şehir içi süre/gider tahmini
function sehirTahmin(v,isler){const km=isler.reduce((t,j,i)=>t+(i?j.km*.55:j.km),0),T=T_(v);const drone=T.id==='drone';const hz=Math.min(aracHiz(v),drone?70:T.y==='insan'?99:48)*(T.tk===1?.86:.6)*HAVA_HIZ[havaIl(v.il)]*M('hiz')/(drone?1:1+(trafik(v.il)-1)*(T.tk===1?.35:.8)*(1-.08*lv(v,'navi')));const lt=tuketim(v,.5)*km/100;return{km,dk:km/hz*60+isler.length*(T.tk===1?3:14)+4,yakit:lt*yakitF(T.y),lt,ucret:0}}
// ---- teslim sonucu
// s: {hasar 0..100, puan 0..100 yükleme, manuel, surus 0..100}
function teslimEt(j,v,s){const T=v?T_(v):null,gec=S.dk-j.vade;let od=j.odul,not=[];let zam=gec<=0;
  if(!zam){const o=kis(gec/Math.max(30,j.sure),0,1);od*=1-.12-.4*o;not.push('Gecikme')}
  const hs=kis(s.hasar||0,0,100);if(hs>4){od*=1-hs/100*.75;not.push('Hasar %'+Math.round(hs))}
  let bah=0;if(zam&&hs<=4&&s.manuel){bah=j.odul*(.04+.1*(s.puan||60)/100)*(j.k===1?1.2:.5);if(s.surus>80)bah*=1.4}
  od=Math.round(od);para(od,j.dis>=0?'Uluslararası taşıma':j.soz?'Sözleşmeli işler':'Teslimat');if(bah)para(Math.round(bah),'Bahşiş ve prim');
  const kt=KAT[j.kat];let r=.62*(j.k===1?1:1.15)*(kt.itibar||1)*(1+.04*(v?lv(v,'gorunum'):0));if(!zam)r=-.9;if(hs>25)r=Math.min(r,0)-1.2;if(s.oto)r*=.3;itibar(r);sadakat(j.fm,zam&&hs<=8?(s.oto?.5:2.4):-4);S.mem=kis(S.mem+(zam&&hs<=8?.5:-2.2)*(s.oto?.4:1),0,100);
  say('teslim');if(s.manuel)say('manuel');if(zam)say('zamaninda');else say('gec');if(hs<=1)say('hasarsiz');
  const h=saat();if(h>=22||h<5)say('gece');const hv=havaIl(j.il);if(hv==='kar')say('karda');if(hv==='firtina')say('firtinada');if(j.il===34||j.hil===34)say('istanbul');if(dini(+tarih()).bayram)say('bayram');
  say('k'+j.k);say('kat_'+j.kat);if(j.dis>=0){say('disteslim');S.st.ulkeler[DUNYA[j.dis][1]]=1;S.st.kitalar[DUNYA[j.dis][2]]=1}
  if(j.soz){const z=S.soz.find(z=>z.id===j.soz);if(z){z.yap++;sozKontrol(z)}}
  if(v)v.gelir+=od+bah;S.kabul=S.kabul.filter(x=>x!==j);EK.teslim(j,{zam,hs,oto:s.oto});return{od,bah:Math.round(bah),zam,hs,not,itibar:r}}
function say(k,n){n=n||1;S.st[k]=(S.st[k]||0)+n;S.gs=S.gs||{};S.hs=S.hs||{};S.gs[k]=(S.gs[k]||0)+n;S.hs[k]=(S.hs[k]||0)+n}
// ---- seferler
function soforBul(v){return S.cal.find(c=>c.id===v.sofor)}
function verim(c){return EK.izinli(c)?.02:kis(EK.verim(c,(.62+.028*c.sv+c.vr*.0022)*(.8+.002*c.moral)),.5,1.5)}
// Çalışanla gönderim: şehir içi ya da şehirler arası
function gonder(v,isler,mod,yukPuan){const c=soforBul(v);if(!c)return'Bu araca şoför atanmamış.';if(EK.izinli(c))return c.ad+' izinde. '+c.izB+'. gün dönecek.';const u=uygun(v,isler);if(u)return u;
  let r;if(isler[0].k<=2)r=sehirTahmin(v,isler);else r=rota(v,v.il,isler[0].hil,mod||'hizli',isler.reduce((t,j)=>t+j.kg,0)/kgKap(v));
  const vr=verim(c);r.dk=r.dk*EK.sureK(c)/(.7+.3*vr)*(1-.03*Math.min(3,S.cal.filter(x=>x.r==='planlama').length));seferAc(v,isler,r,{sofor:c.id,puan:yukPuan||62+c.sv*2});return''}
function seferAc(v,isler,r,o){const T=T_(v);yakitDus(v,(r.lt||0)*EK.yakitK(S.cal.find(c=>c.id===o.sofor)),true);if(r.ucret){para(-r.ucret,'Köprü ve otoyol');v.gider+=r.ucret}
  const t={id:S.nid++,v:v.id,is:isler,bas:S.dk,bit:S.dk+r.dk,km:r.km,a:v.il,b:isler.length?isler[isler.length-1].hil:o.b||v.il,iller:r.iller||null,mod:r.mod||'',...o};v.mesgul=t.id;S.yolda.push(t);S.kabul=S.kabul.filter(j=>!isler.includes(j));return t}
function yakitDus(v,lt,oto){v.yk-=lt;const T=T_(v);if(v.yk<depoKap(v)*.15&&oto&&T.y!=='insan'){let al=Math.max(0,depoKap(v)*.95-v.yk);if(al*yakitF(T.y)>Math.max(0,S.nakit)*.3)al=Math.max(0,-v.yk,Math.min(al,Math.max(0,S.nakit)*.3/yakitF(T.y)));const f=al*yakitF(T.y);para(-f,'Yakıt');v.gider+=f;v.yk+=al}if(v.yk<0)v.yk=0}
function bosGonder(v,b){const T=T_(v);if(v.mesgul)return'Araç seferde.';if(v.il===b)return'Araç zaten orada.';let r;
  if(T.s==='kara'){if(T.tk<2&&ilKm(v.il,b)>600)return'Bu küçük araçla en çok 600 km gidilebilir; araç nakliyesi için daha yakın bir il seç.';r=rota(v,v.il,b,'ucretsiz',0)}
  else{const H=T.s==='ray'?'tren':T.s==='deniz'?'liman':'hava';if(T.id!=='drone'&&!ULASIM[H].some(h=>h[1]===b))return'Bu ilde uygun '+(H==='tren'?'terminal':H)+' yok.';const km=ilKm(v.il,b);r={km,dk:km/aracHiz(v)*60+60,lt:tuketim(v,0)*km/100,ucret:0}}
  if(S.nakit<r.lt*yakitF(T.y)*.5&&T.y!=='insan')return'Yakıt için paran yetmiyor.';seferAc(v,[],r,{b,bos:1,sofor:v.sofor});return''}
function seferBitir(t){const v=S.arac.find(x=>x.id===t.v);S.yolda=S.yolda.filter(x=>x!==t);if(!v)return;v.mesgul=0;if(t.zin){zincirBitir(t,v);return}v.il=t.b;yiprat(v,t.km,EK.yt(S.cal.find(x=>x.id===t.sofor),'tamirci')?.7:1);
  const c=S.cal.find(x=>x.id===t.sofor);let top=0;
  for(const j of t.is){const kr=j.par.some(p=>PARCALAR[p.p][5]==='k')?1.7:1;let hs=0;const g=c?c.gv:60;if(rnd()<(.12-g*.0009)*EK.hasarK(c)*kr*(v.g<40?1.6:1))hs=R(5,30);const o=teslimEt(j,v,{hasar:hs,puan:t.puan||60,oto:t.oto});top+=o.od+o.bah;if(t.is.length>1&&!t.oto)t.cok=1}
  if(t.cok)say('coklu');
  if(c&&t.is.length)deneyim(c,t.is.length*(1+Math.min(4,t.km/300)));
  if(t.is.length&&!t.oto)bildir(v.ad+' '+IL[t.b].ad+' teslimatını tamamladı: +'+tl(top),'para');else if(t.bos)bildir(v.ad+' '+IL[t.b].ad+' iline vardı.');
  if(rnd()<(60-Math.min(60,v.m))/700+.002){const f=Math.round(bakimF(v)*R(.15,.45));para(-f,'Bakım');v.gider+=f;v.m=Math.max(5,v.m-6);if(!t.oto)bildir(v.ad+' yolda arızalandı, onarım '+tl(f)+'.','kotu')}
  otoBakim(v)}
function otoBakim(v){if(S.otoBakim&&S.cal.some(c=>c.r==='mekanik')&&saglik(v)<50)for(const p of['l','m','g'])if(v[p]<75&&S.nakit>bakimTutar(v,p)*3)bakimYap(v,p)}
function deneyim(c,x){c.xp+=(c.ki==='hirsli'?1.35:1)*x*(1+.1*(c.uz||0));const g=8+c.sv*7;if(c.xp>=g){c.xp-=g;c.sv++;c.maas=Math.round(c.maas*1.035);S.st.ustacalisan=Math.max(S.st.ustacalisan,c.sv);if(!S._sessiz)bildir(c.ad+' '+c.sv+'. seviyeye yükseldi.','iyi')}}
// Otomatik filo: boştaki araç kendi sınıfında iş bulur
function otoIs(v){const c=soforBul(v);if(!c||EK.izinli(c)||v.hurda)return;const T=T_(v),h=saat();if((T.tk<=2&&T.s==='kara'||T.id==='drone')&&(h<8||h>=22))return;if(saglik(v)<15){if(!v.uyari){v.uyari=1;bildir(v.ad+' bakımsız olduğu için otomatik çalışma durdu.','kotu')}return}v.uyari=0;
  const z=v.soz?S.soz.find(z=>z.id===v.soz&&!z.bitti):null;let k=T.id==='drone'||T.tk===1?1:T.s==='kara'?(T.tk===2?2:T.tk===3?3:4):4;let o={ref:v.t,carp:(EK.yt(c,'pazarlik')?1.08:1)*.8*(.72+.28*verim(c))*(1+.02*Math.min(5,S.cal.filter(x=>x.r==='yonetici').length))};
  if(v.t.startsWith('n_'))o.ref={n_bakkal:'bisiklet',n_sepetli:'motosiklet',n_vagonet:'panelvan',n_burunlu:'bkamyon',n_altintir:'tir'}[v.t];if(v.t==='drone')o.ref='motosiklet';if(v.t==='ekamyon')o.ref='bkamyon';if(v.t==='elektriktren')o.ref='agirtren';if(v.t==='tekne')o.ref='tekne';
  if(z){o.kat=z.kat;o.fm=z.fm;k=z.k;if(z.il!==v.il){o.kat=0;o.fm=undefined}}
  if(k===4){o.olcek=T.s;if(T.s==='kara'||T.s==='ray')o.ic=1;if(v.t==='tekne'){o.ic=1}
    if(T.s==='hava'){o.kat='havakargo'}else if(T.s==='deniz')o.kat=v.t==='tekne'?'zincir':'uluslararasi'}
  if(k===3)o.mx=Math.min(1400,menzil(v)*1.4);
  let isl=[];const n=k===1?RI(2,T.g[0]*T.g[1]>10?4:3):k===2?RI(1,2):1;for(let i=0;i<n;i++){const j=isYap(v.il,k,o);if(!j)return;j.vade=S.dk+j.sure*2;isl.push(j)}
  if(z&&z.il===v.il)isl.forEach(j=>j.soz=z.id);
  let r;const j=isl[0];if(k<=2)r=sehirTahmin(v,isl);else if(k===3||T.s==='kara')r=rota(v,v.il,j.hil,'dengeli',j.kg/kgKap(v));else{const km=j.km;r={km:km,dk:km/(aracHiz(v)*(T.s==='kara'?1:M({ray:'ray',deniz:'deniz',hava:'hava'}[T.s])))*60+(T.s==='hava'?240:600),lt:tuketim(v,.7)*km/100,ucret:0}}
  r.dk=r.dk*EK.sureK(c)/(.7+.3*verim(c))+(k===1?RI(14,42):k===2?RI(20,60):RI(120,360));
  if(j.dis>=0){r.dk*=1.9;r.lt*=1.0;j.vade=S.dk+r.dk+10}else if(rnd()<.95)isl.forEach(q=>q.vade=Math.max(q.vade,S.dk+r.dk+5));
  if((Math.max(0,(r.lt||0)-v.yk)*yakitF(T.y)+(r.ucret||0))>Math.max(0,S.nakit)*.7)return; /* kasa yetmiyorsa sefere çıkmaz */const t=seferAc(v,isl,r,{sofor:c.id,puan:70,oto:1});if(j.dis>=0||k<=2)t.b=v.il}
// ---- çoklu taşıma
function hubBul(tur,p){const L=ULASIM[tur];let e=null,d=1e9;for(const h of L){const k=h[1]===p?0:ilKm(p,h[1]);if(k<d){d=k;e=h}}return{h:e,km:d}}
function rayYol(a,b){const D={},P={},Q=new Set();RAY_KENAR.forEach(k=>{Q.add(k[0]);Q.add(k[1])});for(const q of Q)D[q]=1e9;if(D[a]===undefined||D[b]===undefined)return null;D[a]=0;while(Q.size){let u=-1,m=1e9;for(const q of Q)if(D[q]<m){m=D[q];u=q}if(u<0)return null;if(u===b)break;Q.delete(u);for(const k of RAY_KENAR){const w=k[0]===u?k[1]:k[1]===u?k[0]:0;if(w&&D[u]+ilKm(u,w)<D[w]){D[w]=D[u]+ilKm(u,w);P[w]=u}}}const y=[b];while(y[0]!==a)y.unshift(P[y[0]]);return{km:D[b]*1.06,iller:y}}
function denizKm(a,b){// kıyı seyri: Karadeniz / Marmara / Ege / Akdeniz sıralaması üzerinden
  const SI={8:0,53:60,61:130,28:250,52:310,55:430,37:640,57:560,74:760,67:820,54:930,41:1120,34:1060,59:1130,16:1130,10:1170,77:1110,17:1330,35:1620,48:1860,7:2280,33:2720,31:2850};return SI[a]===undefined||SI[b]===undefined?0:Math.max(60,Math.abs(SI[a]-SI[b])*1.05)}
function hubNokta(tur,h){return{ad:h[0],il:h[1],x:(h[3]-25)*865,y:(42.6-h[2])*1110}}
function zincirler(j){const A={ad:IL[j.il].ad+' (yükleme)',il:j.il,x:IL[j.il].x,y:IL[j.il].y},dis=j.dis>=0?DUNYA[j.dis]:null;const B=dis?{ad:dis[0]+' ('+dis[1]+')',dis:j.dis}:{ad:IL[j.hil].ad+' (teslim)',il:j.hil,x:IL[j.hil].x,y:IL[j.hil].y};const L=[];
  const kara=(a,b,km)=>({t:'kara',a,b,km:Math.max(8,km)});const ek=(ad,b)=>{b=b.filter(x=>x.km>0);L.push({ad,b})};
  if(!dis){ek('Yalnız karayolu',[kara(A,B,ilKm(j.il,j.hil))]);
    const t1=hubBul('tren',j.il),t2=hubBul('tren',j.hil),ry=t1.h[1]!==t2.h[1]&&rayYol(t1.h[1],t2.h[1]);if(ry)ek('Karayolu + demiryolu',[kara(A,hubNokta('tren',t1.h),t1.km||12),{t:'ray',a:hubNokta('tren',t1.h),b:hubNokta('tren',t2.h),km:ry.km,iller:ry.iller},kara(hubNokta('tren',t2.h),B,t2.km||12)]);
    const l1=hubBul('liman',j.il),l2=hubBul('liman',j.hil),dk=l1.h[1]!==l2.h[1]&&denizKm(l1.h[1],l2.h[1]);if(dk)ek('Karayolu + kabotaj gemisi',[kara(A,hubNokta('liman',l1.h),l1.km||10),{t:'deniz',a:hubNokta('liman',l1.h),b:hubNokta('liman',l2.h),km:dk},kara(hubNokta('liman',l2.h),B,l2.km||10)]);
    const h1=hubBul('hava',j.il),h2=hubBul('hava',j.hil);if(h1.h[1]!==h2.h[1]&&j.kg<120000)ek('Hava ekspres',[kara(A,hubNokta('hava',h1.h),h1.km||18),{t:'hava',a:hubNokta('hava',h1.h),b:hubNokta('hava',h2.h),km:ilKm(h1.h[1],h2.h[1])*.78},kara(hubNokta('hava',h2.h),B,h2.km||18)])}
  else{if(dis[5]){const kp=kapiBul(dis[6]),K={ad:kp[0]+' Sınır Kapısı',il:kp[1],x:(kp[3]-25)*865,y:(42.6-kp[2])*1110};ek('Karayolu, '+kp[0]+' üzerinden',[kara(A,K,ilKm(j.il,kp[1])||30),{t:'kara',a:K,b:B,km:dis[5],disari:1}])}
    if(dis[7]){const l=hubBul('liman',j.il);ek('Limandan gemiyle',[kara(A,hubNokta('liman',l.h),l.km||10),{t:'deniz',a:hubNokta('liman',l.h),b:B,km:dis[7]},]);
      const t1=hubBul('tren',j.il),lm=[33,35,41,31,34,55].filter(p=>p!==t1.h[1]).map(p=>[p,rayYol(t1.h[1],p)]).filter(x=>x[1]).sort((a,b)=>a[1].km-b[1].km)[0];if(lm&&l.km>120){const lh=ULASIM.liman.find(h=>h[1]===lm[0]),th=ULASIM.tren.find(h=>h[1]===lm[0]);ek('Tren + liman + gemi',[kara(A,hubNokta('tren',t1.h),t1.km||12),{t:'ray',a:hubNokta('tren',t1.h),b:hubNokta('tren',th),km:lm[1].km,iller:lm[1].iller},{t:'deniz',a:hubNokta('liman',lh),b:B,km:dis[7]}])}}
    if(j.kg<120000){const h=hubBul('hava',j.il),w=havaKm(h.h[1],j.dis);ek('Hava kargo',[kara(A,hubNokta('hava',h.h),h.km||18),{t:'hava',a:hubNokta('hava',h.h),b:B,km:w}])}}
  return L}
var TASERON={kara:[2.75,62],ray:[.98,48],deniz:[.44,26],hava:[46,650]}; // [TL/ton-km, km/sa]
function taseronF(b,kg){const t=TASERON[b.t],ton=kg/1000,ol=b.t==='deniz'?Math.pow(Math.max(1,ton/500),-.32):b.t==='hava'?Math.pow(Math.max(1,ton/3),-.24):1;return ton*Math.max(b.km,60)*t[0]*ol*S.eko.tufe*1.22+(b.t==='kara'?600:9000)*S.eko.tufe}
var AKTARMA={ray:42,deniz:36,hava:480,kara:14}; // TL/ton
function bacakGider(b,kg,v){let akt=AKTARMA[b.t]*kg/1000*S.eko.tufe;const D={ray:'konteyner',deniz:'liman',hava:'hava'}[b.t];if(D&&S.depo.some(d=>d.t===D))akt*=.6;if(b.t==='deniz')akt*=Math.pow(Math.max(1,kg/2e6),-.35);
  if(!v){return{gider:taseronF(b,kg)+akt,dk:b.km/TASERON[b.t][1]*60+(b.t==='kara'?40:300)}}
  const T=T_(v),bos=v.il!==b.a.il&&b.a.il?ilKm(v.il,b.a.il):0,or=kis(kg/kgKap(v),0,1);const lt=tuketim(v,or)*b.km/100+tuketim(v,0)*bos/100;return{gider:lt*yakitF(T.y)+akt+(b.disari?1500*S.eko.tufe:0),dk:(b.km+bos*.9)/(aracHiz(v)*(M(b.t)||1))*60+(b.t==='kara'?40:300),lt,bos}}
function bacakArac(b,j){return S.arac.filter(v=>{const T=T_(v);if(v.mesgul||T.s!==b.t||T.id==='drone')return false;if(kgKap(v)<j.kg||b.km>menzil(v)*(b.t==='kara'||b.t==='ray'?3:1.05))return false;const g=izgara(v);let al=0;for(const p of j.par){const P=PARCALAR[p.p];if(P[1]>T.tk)return false;al+=T.tk>P[1]?1:P[2][0]*P[2][1];if(P[5]==='s'&&T.s==='kara'&&!sogukSatir(v))return false}return al<=g[0]*g[1]&&(v.sofor||1)&&saglik(v)>12})}
function zincirOzet(j,z,secim){let g=0,d=0;z.b.forEach((b,i)=>{const v=secim[i]?S.arac.find(x=>x.id===secim[i]):null,r=bacakGider(b,j.kg,v);g+=r.gider;d+=r.dk});return{gider:g,dk:d,kar:j.odul-g,zam:S.dk+d<=(j.vade||S.dk+j.sure)}}
function zincirBaslat(j,z,secim,manuel){const o=zincirOzet(j,z,secim);const pesin=z.b.reduce((t,b,i)=>t+(secim[i]?0:bacakGider(b,j.kg).gider),0);if(S.nakit<pesin*.3)return'Taşeron ön ödemesi (%30) için '+tl(pesin*.3)+' gerekiyor.';
  for(let i=0;i<secim.length;i++)if(secim[i]){const v=S.arac.find(x=>x.id===secim[i]);if(!v||v.mesgul)return'Seçilen araç artık uygun değil.';if(!v.sofor&&manuel!==i)return v.ad+' için operatör ata ya da bu bacağı kendin sür.'}
  if(!j.vade){const e=isKabul(j);if(e)return e}j.zin={b:z.b.map((b,i)=>({t:b.t,km:b.km,a:b.a,b:b.b,iller:b.iller,disari:b.disari,v:secim[i]||0,man:manuel===i?1:0})),i:0,ad:z.ad,hasar:0};S.kabul=S.kabul.filter(x=>x!==j);S.zincir=S.zincir||[];S.zincir.push(j);bacakBaslat(j);return''}
function bacakBaslat(j,manuelBitti){const z=j.zin,b=z.b[z.i];if(b.man&&!manuelBitti){z.bekle=1;bildir('Zincirin '+(z.i+1)+'. bacağı direksiyonda seni bekliyor (Teslimatlar → Yoldaki).','olay');return}z.bekle=0;const v=b.v?S.arac.find(x=>x.id===b.v):null,r=bacakGider(b,j.kg,v);para(-(v?r.gider-(r.lt||0)*yakitF(T_(v).y):r.gider),v?'Aktarma ve terminal':'Taşeron');if(v){yakitDus(v,r.lt,true);v.gider+=r.gider}
  const t={id:S.nid++,v:v?v.id:0,is:[],zin:j.id,bas:S.dk,bit:S.dk+(manuelBitti?1:r.dk),km:b.km+(r.bos||0),a:b.a.il||0,b:b.b.il||0,sofor:v?v.sofor:0,tip:b.t};if(v)v.mesgul=t.id;S.yolda.push(t);b.t0=S.dk;b.t1=t.bit}
function zincirBitir(t,v){const j=(S.zincir||[]).find(x=>x.id===t.zin);if(v){yiprat(v,t.km);v.mesgul=0;if(t.b)v.il=t.b;const c=soforBul(v);if(c)deneyim(c,3+t.km/500);otoBakim(v)}if(!j)return;const z=j.zin,b=z.b[z.i];b.bitti=1;if(rnd()<(b.v?.03:.06))z.hasar+=R(4,14);z.i++;
  if(z.i<z.b.length){bildir('Zincir: '+b.b.ad+' aktarması tamam, sıradaki '+{kara:'karayolu',ray:'demiryolu',deniz:'deniz',hava:'hava'}[z.b[z.i].t]+' bacağı başladı.');bacakBaslat(j)}
  else{S.zincir=S.zincir.filter(x=>x!==j);if(z.b.length>1)say('zincir');const r=teslimEt(j,null,{hasar:z.hasar,puan:75});bildir('Zincir tamamlandı: '+(j.dis>=0?DUNYA[j.dis][0]:IL[j.hil].ad)+' +'+tl(r.od),'para')}}
// ---- depo
function depoFiyat(t){return yuvar(DEPOLAR[t].f*S.eko.tufe*(1+.18*S.depo.filter(d=>d.t===t).length))}
function depoKapas(d){return Math.round(DEPOLAR[d.t].kap*(1+.35*(d.sv-1))*EK.yerPuan(d).k)}
function depoIhtiyac(d){const D=DEPOLAR[d.t],k=1+.22*(d.sv-1);return{isci:Math.ceil(D.isci*k),fork:Math.ceil(D.fork*k)}}
function depoKadro(d){return{isci:S.cal.filter(c=>c.r==='depo'&&c.yer===d.id).length,fork:S.cal.filter(c=>c.r==='forklift'&&c.yer===d.id).length}}
function depoVerim(d){const i=depoIhtiyac(d),k=depoKadro(d),w=S.cal.filter(c=>c.yer===d.id&&(c.r==='depo'||c.r==='forklift'));const o=Math.min(1,i.isci?k.isci/i.isci:1,i.fork?.35+.65*k.fork/i.fork:1),u=w.length?w.reduce((t,c)=>t+verim(c),0)/w.length:.8;return(.22+.78*o*Math.min(1.3,u))*EK.yerPuan(d).v}
function depoDeger(d){return DEPOLAR[d.t].f*S.eko.tufe*.7*(1+.4*(d.sv-1))}
var FIYATP={ucuz:[.8,1.3],normal:[1,1],yuksek:[1.28,.72]};
function depoSaat(d,sa){const kap=depoKapas(d),v=depoVerim(d),p=FIYATP[d.fp||'normal'],hedef=kap*Math.min(1,(.5+.3*Math.min(1.4,Math.sqrt(IL[d.il].n/4e6))+S.itibar*.002)*p[1])*M('depo');const hiz=kap*.05*v*sa;d.gir=Math.max(0,Math.min(hiz,(hedef-d.stok)*.12*sa+kap*.012*v*sa));d.cik=Math.min(d.stok,kap*.012*v*sa);d.stok=kis(d.stok+d.gir-d.cik,0,kap);const g=d.stok*DEPOLAR[d.t].gel*S.eko.tufe*p[0]*v/24*sa;d.birik=(d.birik||0)+g}
function depoGun(d){para(Math.round(d.birik||0),{liman:'Liman işletmeciliği',hava:'Kargo terminalleri',konteyner:'Kargo terminalleri'}[d.t]||'Depolama');d.sonGelir=d.birik||0;d.birik=0;const g=DEPOLAR[d.t].g*(1+.25*(d.sv-1))*S.eko.tufe;para(-g,'Depo giderleri')}
function depoAl(t,il){const D=DEPOLAR[t],f=depoFiyat(t);if(S.asama<D.as)return D.as+'. aşama gerekiyor.';if(D.kos&&!ULASIM[D.kos].some(h=>h[1]===il))return IL[il].ad+' ilinde uygun '+{tren:'demiryolu terminali',liman:'liman',hava:'havalimanı'}[D.kos]+' yok.';if(S.depo.some(d=>d.t===t&&d.il===il))return'Bu ilde bu depodan zaten var; yükseltebilirsin.';if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Yatırım');S.depo.push({id:S.nid++,t,il,sv:1,stok:0,fp:'normal'});return''}
function depoYukselt(d){const f=yuvar(DEPOLAR[d.t].f*S.eko.tufe*.55*d.sv);if(d.sv>=8)return'En yüksek seviye.';if(S.nakit<f)return tl(f)+' gerekiyor.';para(-f,'Yatırım');d.sv++;return''}
var ATOLYE_F=[14000,95000,620000,4200000,30000000];
function atolyeDeger(){let t=0;for(let i=0;i<S.atolye;i++)t+=ATOLYE_F[i]*.6;return t*S.eko.tufe}
// ---- çalışan
function yeniAday(r){const Q=ROLLER[r],sv=Math.min(9,1+Math.floor(Math.pow(rnd(),2.2)*(2+S.asama*.7))),vr=RI(25,95),gv=RI(25,95),uz=RI(0,3);return EK.kisi({id:S.nid++,ad:sec(AD)+' '+sec(SOYAD),r,sv,xp:0,vr,gv,uz,moral:RI(65,90),maas:Math.round(Q[1]*(.86+.0022*vr+.0016*gv+.05*(sv-1))/10)*10,yer:0,ki:sec(Object.keys(KISILIK))})}
function adayYenile(){const L=Object.keys(ROLLER).filter(r=>ROLLER[r][2]<=S.asama);S.aday=[];for(const r of L)for(let i=0;i<(L.length<4?3:2);i++)S.aday.push(yeniAday(r))}
function iseAl(a){const u=a.maas*S.eko.tufe*2;if(S.cal.length>=kadroSinir())return'Kadro sınırı '+kadroSinir()+'. Şirketi büyüt ya da merkezi geliştir.';if(S.nakit<u)return'İşe giriş gideri '+tl(u)+'.';para(-u,'Maaşlar');S.aday=S.aday.filter(x=>x!==a);S.cal.push(a);return''}
function kadroSinir(){return[0,2,4,10,18,32,60,95,150,230,400][S.asama]+S.arge[0]+S.arge[1]+S.arge[2]}
function isten(c){S.cal=S.cal.filter(x=>x!==c);S.arac.forEach(v=>{if(v.sofor===c.id){v.sofor=0;v.oto=false}});para(-c.maas*S.eko.tufe,'Maaşlar')}
function ata(v,c){if(v.mesgul)return'Araç seferdeyken değiştirilemez.';if(c&&c.r!==T_(v).rol)return'Bu araç için '+ROLLER[T_(v).rol][0].toLowerCase()+' gerekir.';if(c)S.arac.forEach(x=>{if(x.sofor===c.id&&!x.mesgul)x.sofor=0});if(c&&S.arac.some(x=>x.sofor===c.id))return c.ad+' şu an seferde.';v.sofor=c?c.id:0;if(!c)v.oto=false;return''}
// ---- araç alım satım
function aracAl(t,o){o=o||{};const T=TIP[t],f=o.f||aracFiyat(t);if(S.asama<T.asama)return T.asama+'. aşama gerekiyor.';if(S.arac.length>=150)return'Garaj dolu (150).';if(o.taksit){const p=Math.round(f*.3);if(S.nakit<p)return'%30 peşinat: '+tl(p);if(S.kp<650)return'Kredi puanın araç finansmanı için düşük (en az 650).';if(borc()+f*.7>krediLimit()*1.6+f*.35)return'Borç yükün yüksek.';para(-p,'Araç alımı');krediAc('Araç finansmanı: '+T.ad,f*.7,16,.34)}else{if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Araç alımı')}
  let il=o.il||S.ofis;if(T.s!=='kara'&&T.id!=='drone'){const h=T.s==='ray'?'tren':T.s==='deniz'?'liman':'hava';if(!ULASIM[h].some(x=>x[1]===il))il=hubBul(h,il).h[1]}
  const v=yeniArac(t,il,{alis:f});S.arac.push(v);if(T.f>4e4)EK.an('İlk '+T.tur.toLocaleLowerCase('tr'),T.ad+' filoya katıldı.',t);return v}
function aracSat(v){if(v.mesgul)return'Araç seferde.';if(S.arac.filter(x=>T_(x).s==='kara').length<=1&&T_(v).s==='kara')return'Son kara aracını satamazsın.';const d=Math.round(aracDeger(v)*.92);para(d,'Araç satışı');S.arac=S.arac.filter(x=>x!==v);return''}
function gelistirilir(T){return GELISTIRME.filter(g=>(!g.t||g.t.includes(T.s))&&(!g.y||g.y.includes(T.y))&&!(g.ozel==='sogutma'&&(T.sogutma||T.tk<2||T.tk>3))&&!(T.y==='insan'&&g.id==='motor'&&0))}
function gelisF(v,g){return yuvar(Math.max(18,T_(v).f*g.c*(1+.45*lv(v,g.id))*S.eko.tufe))}
function gelistir(v,g){if(lv(v,g.id)>=5)return'En yüksek seviye.';const f=gelisF(v,g);if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Geliştirme');v.gider+=f;v.u[g.id]=lv(v,g.id)+1;if(gelistirilir(T_(v)).every(x=>lv(v,x.id)>=5))say('tamgelistir');return''}
// ---- il şubesi
function subeF(p){return yuvar((2600+Math.sqrt(IL[p].n)*5.5)*Math.pow(1.105,Math.min(40,S.iller.length-1))*S.eko.tufe*(S.asama>=4?3:1))}
function subeAc(p){if(S.iller.includes(p))return'Zaten faaliyettesin.';if(S.asama<3)return'Yeni il için 3. aşama gerekiyor.';const f=subeF(p);if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Yatırım');S.iller.push(p);itibar(.5);return''}
// ---- kredi
function krediLimit(){return Math.max(1500,Math.max(0,servet()+borc())*(S.kp/1900)*.9+S.itibar*60)*1}
function krediAc(ad,t,hafta,yil){const top=t*(1+yil*hafta/52*1.6);S.kredi.push({id:S.nid++,ad,ana:t,kalan:Math.round(top),tak:Math.round(top/hafta),sonra:gun()+7,gec:0})}
function krediAl(t){if(t>krediLimit()-borc())return'Kullanılabilir limit '+tl(Math.max(0,krediLimit()-borc()))+'.';if(t<200)return'En az 200 ₺.';krediAc('İşletme kredisi',t,20,.38);para(t,'Kredi');return''}
function krediOde(k,t){t=Math.min(t,k.kalan,S.nakit);if(t<=0)return'Kasada para yok.';para(-t,'Kredi taksidi');k.kalan=Math.round(k.kalan-t);if(k.kalan<=1){S.kredi=S.kredi.filter(x=>x!==k);say('kredi');S.kp=kis(S.kp+45,300,1900);bildir(k.ad+' kapandı. Kredi puanın arttı.','iyi')}return''}
function yapilandir(k){k.kalan=Math.round(k.kalan*1.08);k.tak=Math.max(1,Math.round(k.kalan/32));k.gec=0;k.sonra=gun()+10;S.kp=kis(S.kp-25,300,1900)}
// ---- sözleşme
function sozTeklif(){S.sozT=[];const n=S.asama<2?1:3;for(let i=0;i<n;i++){const il=sec(S.iller);const ks=[1];if(S.asama>=3)ks.push(2);if(S.asama>=4)ks.push(3,3);if(S.asama>=6)ks.push(4);const k=sec(ks);const j=isYap(il,k,{ic:1,olcek:k===4?'kara':undefined});if(!j||KAT[j.kat].nadir)continue;const sd=S.sad[j.fm]||0;const h=RI(k===1?8:5,k===1?18:12)+Math.floor(S.asama/2);const g=RI(5,9);S.sozT.push({id:S.nid++,fm:j.fm,kat:j.kat,k,il,ref:j.ref,hedef:h,gun:g,ek:Math.round((.08+sd*.0015+rnd()*.08)*100)/100,prim:yuvar(j.odul*h*(.18+sd*.001)),ceza:yuvar(j.odul*h*.06),yap:0,sad:k>1&&rnd()<.5?RI(5,20):0})}}
function sozAl(z){if((S.sad[z.fm]||0)<z.sad)return FIRMALAR[z.fm][0]+' için sadakat en az '+z.sad+' olmalı.';if(S.soz.filter(x=>!x.bitti).length>=2+Math.floor(S.asama/2)*2)return'Daha fazla sözleşme yürütemezsin.';S.sozT=S.sozT.filter(x=>x!==z);z.bit=gun()+z.gun;S.soz.push(z);return''}
function sozKontrol(z){if(!z.bitti&&z.yap>=z.hedef){z.bitti=1;para(z.prim,'Sözleşme primi');say('sozlesme');itibar(1.5);sadakat(z.fm,8);bildir(FIRMALAR[z.fm][0]+' sözleşmesi tamamlandı: +'+tl(z.prim),'iyi')}}
// ---- görevler
var GOREV=[['teslim','{n} teslimat tamamla',a=>3+a],['manuel','{n} teslimatı kendin sür',a=>2+Math.floor(a/3)],['zamaninda','{n} teslimatı zamanında yap',a=>3+a],['hasarsiz','{n} hasarsız teslimat',a=>3+a],['mukemmelyuk','{n} kez 95+ yükleme puanı al',a=>2],['coklu','{n} çoklu rota tamamla',a=>1],['kat_yemek','{n} yemek teslim et',a=>2],['kat_market','{n} market siparişi taşı',a=>2],['kat_paket','{n} küçük paket ulaştır',a=>2],['k2','{n} şehir içi büyük teslimat',a=>2,3],['k3','{n} şehirler arası sefer',a=>2,4],['zincir','{n} çoklu taşıma tamamla',a=>1,6],['disteslim','{n} uluslararası teslimat',a=>1,7]];
function gorevOdul(){return yuvar(Math.max(70,Math.pow(S.asama,3.1)*75)*S.eko.tufe)}
function gorevYenile(){S.gs={};const L=GOREV.filter(g=>(g[3]||1)<=S.asama);S.gorev=[];while(S.gorev.length<3){const g=sec(L);if(S.gorev.some(x=>x.k===g[0]))continue;const n=g[2](S.asama);S.gorev.push({k:g[0],m:g[1].replace('{n}',n),n,o:gorevOdul(),al:0})}}
function haftaYenile(){S.hs={};const a=S.asama;S.hafta=[{k:'teslim',m:18+a*9+' teslimat',n:18+a*9,o:gorevOdul()*6,al:0},{k:'zamaninda',m:14+a*7+' zamanında teslimat',n:14+a*7,o:gorevOdul()*5,al:0},{k:'manuel',m:12+' teslimatı kendin sür',n:12,o:gorevOdul()*5,al:0}]}
function gorevAl(g,h){const s=h?S.hs:S.gs;if(g.al||(s[g.k]||0)<g.n)return;g.al=1;para(g.o,'Görev ödülü');itibar(h?1.2:.4)}
// ---- başarımlar
function olcut(k){switch(k){case'nakit':return S.nakit;case'servet':return servet();case'filo':return S.arac.length;case'elektrikli':return S.arac.filter(v=>T_(v).y==='elektrik').length;case'tren':return S.arac.filter(v=>T_(v).s==='ray').length;case'gemi':return S.arac.filter(v=>T_(v).s==='deniz').length;case'ucak':return S.arac.filter(v=>T_(v).s==='hava').length;case'cesit':return new Set(S.arac.map(v=>T_(v).s)).size;case'nadir':return new Set(S.arac.filter(v=>T_(v).nadir).map(v=>v.t)).size;case'calisan':return S.cal.length;case'depo':return S.depo.length;case'kapasite':return S.depo.reduce((t,d)=>t+depoKapas(d),0);case'il':return S.iller.length;case'bolge':return new Set(S.iller.map(p=>IL[p].b)).size;case'ulke':return Object.keys(S.st.ulkeler).length;case'kita':return Object.keys(S.st.kitalar).length;case'sira':return -siralama('deger').findIndex(r=>r.ben)-1;case'gun':return gun();default:return S.st[k]||0}}
function basarimBak(){for(let i=0;i<BASARIM.length;i++){if(S.bas[i])continue;const b=BASARIM[i],v=olcut(b[2]);if(b[2]==='sira'?-v<=b[3]:v>=b[3]){S.bas[i]=gun();const o=yuvar(60*Math.pow(S.asama,2.6));para(o,'Başarım ödülü');if(OLAY.basarim)OLAY.basarim(b,o)}}}
// ---- sıralama ve rakipler
function siralama(k){const ben={ben:1,ad:S.ad,deger:sirketDeger(),servet:servet(),teslim:S.st.teslim,filo:S.arac.length,depo:S.depo.reduce((t,d)=>t+depoKapas(d),0),mem:S.mem,rota:Object.keys(S.st.ulkeler).length};const L=S.rakip.map(r=>({r,ad:r.ad,deger:r.d,servet:r.d*.82,teslim:r.n,filo:r.f,depo:r.k,mem:r.m,rota:r.r}));L.push(ben);return L.sort((a,b)=>b[k]-a[k])}
function rakipGun(){for(let i=0;i<S.rakip.length;i++){const r=S.rakip[i];r.t=kis(r.t+R(-.004,.0042),-.03,.028);const o=1+r.t*.6+R(-.008,.009);r.d*=o;r.z=Math.max(r.z,r.d);r.n+=Math.round(r.d/60000*R(.5,1.3))+1;r.f=Math.max(1,Math.round(r.f*(1+(o-1)*.8)+(rnd()<.05?1:0)));r.k=Math.round(r.k*(1+(o-1)*.7));r.m=kis(r.m+RI(-1,1),30,98);
  if(r.d<r.z*.32){const ad=r.ad;bildir(ad+' iflas etti. Pazarda yer açıldı.','iyi');const boş=RAKIP_AD.filter(a=>!S.rakip.some(x=>x.ad===a)&&!S.bagli.some(b=>b.ad===a));S.rakip[i]=yeniRakip(boş.length?sec(boş):'Yeni '+ad.split(' ')[0]+' Lojistik',r.z*R(.2,.6))}}}
function satinAlF(r){return Math.round(r.d*1.3)}
function rakipAl(r,birles){if(S.asama<5)return'Satın alma için 5. aşama gerekiyor.';const f=birles?Math.round(r.d*.45):satinAlF(r);if(birles&&(r.d>sirketDeger()*.9||r.d<sirketDeger()*.12))return'Birleşme için rakibin değeri seninkinin %12–90’ı arasında olmalı.';if(S.nakit<f)return'Gerekli tutar: '+tl(f);para(-f,birles?'Birleşme':'Satın alma');S.rakip=S.rakip.filter(x=>x!==r);S.bagli.push({ad:r.ad,d:r.d*(birles?.55:1),b:birles?1:0});S.st.teslim+=Math.round(r.n*.02);const b=ILLER.filter(i=>!S.iller.includes(i.p));for(let i=0;i<3&&b.length;i++)S.iller.push(b.splice(RI(0,b.length-1),1)[0].p);say('satinalma');itibar(2);const boş=RAKIP_AD.filter(a=>!S.rakip.some(x=>x.ad===a)&&!S.bagli.some(x=>x.ad===a));S.rakip.push(yeniRakip(boş.length?sec(boş):sec(SOYAD)+' '+sec(['Lojistik','Kargo','Taşımacılık'])+' '+RI(2,99),r.d*R(.4,1.6)));return''}
var ARGE=[['Operasyon mükemmelliği','Bütün iş ödülleri +%1'],['Filo mühendisliği','Yakıt tüketimi −%1'],['Pazarlama','İş sayısı ve talep +%1']];
function argeF(i){return yuvar(4000*Math.pow(1.38,S.arge[i])*S.eko.tufe)}
// ---- olaylar
function olayAt(zorla){const L=OLAYLAR.filter(o=>(o.as||1)<=S.asama&&kosul(o.ko)&&!S.mod.some(m=>m.ad===o.ad));const o=zorla||sec(L);if(!o)return;if(o.s){if(OLAY.karar)OLAY.karar(o);return}if(o.f==='kur'){S.eko.usd*=R(1.01,1.03);S.eko.eur*=R(1.005,1.03)}S.mod.push({ad:o.ad,m:o.m,bit:S.dk+o.g*1440,e:o.e});bildir(o.ad+': '+o.m,'olay')}
function olcekPara(){return Math.max(250,Math.min(servet()*.9,S.nakit*.3+Math.pow(S.asama,3.2)*160))}
function kararUygula(o,i){let e=o.s[i][2];S.st.karar++;let r=o.s[i][1];if(e.sans){const iyi=rnd()<e.sans[0];e=e.sans[iyi?1:2];r+=iyi?' Sonuç olumlu.':' Bu sefer olmadı.'}const p=e.para?Math.round(olcekPara()*e.para*2):0;if(p)para(p<0?Math.max(p,-Math.max(0,S.nakit)):p,'Olaylar');if(e.itibar)itibar(e.itibar);if(e.moral)S.cal.forEach(c=>c.moral=kis(c.moral+e.moral,10,100));if(e.maas&&S.cal.length)S.cal.slice().sort((a,b)=>b.sv-a.sv)[0].maas*=e.maas;if(e.bakim&&S.arac.length){const v=sec(S.arac);v.m=kis(v.m+e.bakim,5,100)}if(e.nadir){const L=ARACLAR.filter(a=>a.nadir&&a.asama<=S.asama+1&&!S.arac.some(v=>v.t===a.id));if(L.length){const a=sec(L);S.nadirT={t:a.id,f:yuvar(a.f*S.eko.tufe*R(.7,.95)),bit:gun()+3}}}if(e.mod)S.mod.push({ad:o.ad,m:r,bit:S.dk+(e.g||2)*1440,e:e.mod});return r+(p?' ('+(p>0?'+':'')+tl(p)+')':'')}
// ---- aşama
function asamaBak(){while(S.asama<10&&!S.sen){const a=ASAMA[S.asama];if(S.st.teslim>=a[1]&&S.itibar>=a[2]&&servet()>=a[3]){S.asama++;EK.an(S.asama+'. aşama',ASAMA[S.asama-1][0]+' oldun.');adayYenile();if(!S._sessiz)for(const p in S.isler)isDoldur(+p);if(OLAY.asama)OLAY.asama(S.asama)}else break}}
// ---- zaman
function gunSonu(){const E=S.eko;let mt=0;for(const c of S.cal){mt+=c.maas*E.tufe;c.moral=kis(c.moral+(S.nakit<0?-6:.4),10,95);if(['depo','forklift','mekanik','planlama','yonetici'].includes(c.r))deneyim(c,1.2)}if(mt)para(-mt,'Maaşlar');
  S.depo.forEach(depoGun);const fd=S.arac.reduce((t,v)=>t+aracDeger(v),0);if(fd>3000)para(-fd*.00035,'Sigorta (kurgusal)');
  let bg=0;S.bagli.forEach(b=>{b.d*=1+R(-.004,.007);bg+=b.d*.0032});if(bg)para(bg,'Bağlı şirketler');
  defterAc();const g=gun();
  if(g%7===1){let a=0,b=0;S.defter.slice(1,8).forEach(d=>{for(const k in d.a)if(k!=='Kredi'&&k!=='Araç satışı')a+=d.a[k];for(const k in d.b)if(!['Yatırım','Araç alımı','Geliştirme','Satın alma','Birleşme','Kredi taksidi'].includes(k))b+=d.b[k]});if(a-b>2000)para(-(a-b)*.12,'Vergiler (oyun gideri)');haftaYenile()}
  for(const k of S.kredi.slice())if(g>=k.sonra){const t=Math.min(k.tak,k.kalan);if(S.nakit>=t){krediOde(k,t);if(S.kredi.includes(k)){k.sonra+=7;S.kp=kis(S.kp+8,300,1900)}}else{k.gec++;k.kalan=Math.round(k.kalan*1.012);k.sonra=g+1;S.kp=kis(S.kp-18,300,1900);if(k.gec===1)bildir(k.ad+' taksidi ödenemedi. Finans ekranından yapılandırabilirsin.','kotu')}}
  for(const z of S.soz.slice())if(z.bitti||g>z.bit){S.soz=S.soz.filter(x=>x!==z);S.arac.forEach(v=>{if(v.soz===z.id)v.soz=0});if(!z.bitti){para(-Math.min(z.ceza,Math.max(0,S.nakit)*.25),'Sözleşme cezası');sadakat(z.fm,-10);itibar(-1.5);bildir(FIRMALAR[z.fm][0]+' sözleşmesi hedefe ulaşmadı.','kotu')}}
  E.tufe*=1+R(.0004,.0016);for(const y of['benzin','motorin','jet','fueloil','elektrik']){const h=REEL[y]*E.tufe;E[y]=kis(E[y]+(h-E[y])*.08+h*R(-.018,.018),h*.75,h*1.4)}E.usd*=1+R(-.002,.0034);E.eur*=1+R(-.002,.0034);
  rakipGun();gorevYenile();adayYenile();if(g%2===0||!S.sozT.length)sozTeklif();if(S.nadirT&&S.nadirT.bit<g)S.nadirT=null;_mvg=-1;EK.gun()}
// Simülasyonu dk dakika ilerletir. adim: büyük adımlarda (çevrimdışı) daha kaba
function ilerle(dk,adim){adim=adim||5;let kal=dk;while(kal>1e-6){let d=Math.min(adim,kal);const gs=Math.floor(S.dk/1440),as=Math.floor(S.dk/180);
    let ilk=S.dk+d;for(const t of S.yolda)if(t.bit<ilk)ilk=Math.max(S.dk,t.bit);d=Math.max(.01,ilk-S.dk);S.dk+=d;kal-=d;
    for(const t of S.yolda.slice())if(t.bit<=S.dk+1e-6){if(t.zin&&!t.v){S.yolda=S.yolda.filter(x=>x!==t);zincirBitir(t,null)}else seferBitir(t)}
    S._oto=(S._oto||0)+d;if(S._oto>=5){S._oto=0;for(const v of S.arac)if(v.oto&&!v.mesgul)otoIs(v)}
    const sb=d/60;for(const w of S.depo)depoSaat(w,sb);
    if(Math.floor(S.dk/180)!==as){havaGuncelle();S.mod=S.mod.filter(m=>m.bit>S.dk);if(!S._cevrimdisi){for(const p in S.isler)isDoldur(+p);EK.kap();if(S.dk>1500&&rnd()<.19)olayAt()}else if(rnd()<.05){const L=OLAYLAR.filter(o=>!o.s&&(o.as||1)<=S.asama&&kosul(o.ko));olayAt(sec(L))}
      for(const j of S.kabul.slice())if(S.dk>j.vade+Math.max(360,j.sure)){S.kabul=S.kabul.filter(x=>x!==j);itibar(-1.5);sadakat(j.fm,-6);bildir(KAT[j.kat].ad+' işi süresi geçtiği için iptal oldu.','kotu')}}
    if(Math.floor(S.dk/1440)!==gs)gunSonu()}
  asamaBak();if(!S.sen)basarimBak();EK.senBak()}
// ---- çevrimdışı
var CEVRIM_ORAN=.25; // 1 gerçek saniye = 0,25 oyun dakikası (açıkken 1)
function cevrimdisi(simdi){const son=S.son||simdi,fark=simdi-son;S.son=simdi;if(S.ayar.mod!=='oto'||fark<60000)return null;const sn=Math.min(12*3600,fark/1000),dk=sn*CEVRIM_ORAN;const topla=()=>{const o={a:{},b:{}};S.defter.forEach(d=>{for(const k in d.a)o.a[k]=(o.a[k]||0)+d.a[k];for(const k in d.b)o.b[k]=(o.b[k]||0)+d.b[k]});return o};
  const d0=S.defter;S.defter=[{g:gun(),a:{},b:{}}];const t0=S.st.teslim;S._cevrimdisi=1;S._sessiz=1;const eb=OLAY.bildir;OLAY.bildir=null;ilerle(dk,15);OLAY.bildir=eb;delete S._cevrimdisi;delete S._sessiz;const o=topla(),yeni=S.defter;
  const son0=yeni[yeni.length-1];if(d0[0]&&d0[0].g===son0.g){for(const k in d0[0].a)son0.a[k]=(son0.a[k]||0)+d0[0].a[k];for(const k in d0[0].b)son0.b[k]=(son0.b[k]||0)+d0[0].b[k];d0.shift()}S.defter=yeni.concat(d0).slice(0,60);
  for(const p in S.isler)isDoldur(+p);
  const ge=Object.values(o.a).reduce((a,b)=>a+b,0),gi=Object.values(o.b).reduce((a,b)=>a+b,0);return{sn:fark/1000,sinir:fark/1000>12*3600,dk,teslim:S.st.teslim-t0,gelir:ge,gider:gi,net:ge-gi,a:o.a,b:o.b}}
// ---- kayıt
function ozet(m){let h=5381;for(let i=0;i<m.length;i++)h=((h<<5)+h+m.charCodeAt(i))|0;return(h>>>0).toString(36)}
function paketle(){const m=JSON.stringify(S);return ozet(m)+'|'+m}
function ac(m){const i=m.indexOf('|');if(i<0)return null;const g=m.slice(i+1);if(ozet(g)!==m.slice(0,i))return null;const o=JSON.parse(g);return o&&o.v===1&&o.arac?EK.hazir(o):null}
if(typeof module!=='undefined')module.exports={};
// ---- yerleştirme (yükleme mini oyunu ve uygunluk denetimi ortak kullanır)
function yukParca(v,isler){const T=T_(v),L=[];isler.forEach((j,d)=>j.par.forEach(p=>{const P=PARCALAR[p.p],k=T.tk>P[1];L.push({p:p.p,ad:P[0],w:k?1:P[2][0],h:k?1:P[2][1],kg:p.kg,n:p.n||1,o:P[5],d,x:-1,y:-1})}));return L}
function sigar(L,g,p,x,y){if(x<0||y<0||x+p.w>g[0]||y+p.h>g[1])return false;for(const q of L)if(q!==p&&q.x>=0&&x<q.x+q.w&&x+p.w>q.x&&y<q.y+q.h&&y+p.h>q.y)return false;return true}
function otoYerlestir(L,g,sg){const alan=p=>p.w*p.h;for(let dene=0;dene<70;dene++){L.forEach(p=>p.x=p.y=-1);const s=L.slice().sort((a,b)=>(a.o==='s'?0:1)-(b.o==='s'?0:1)||(dene<8?b.d-a.d:0)||alan(b)-alan(a)||(dene?rnd()-.5:0));let ok=1;for(const p of s){let k=0;for(let dn=0;dn<2&&!k;dn++){if(dn){if(p.w===p.h)break;const t=p.w;p.w=p.h;p.h=t}for(let y=0;y<=g[1]-p.h&&!k;y++)for(let x=0;x<=g[0]-p.w;x++)if((p.o!=='s'||!sg||y+p.h<=sg)&&sigar(L,g,p,x,y)){p.x=x;p.y=y;k=1;break}}if(!k&&p.o==='s'&&dene>40)for(let y=0;y<=g[1]-p.h&&!k;y++)for(let x=0;x<=g[0]-p.w;x++)if(sigar(L,g,p,x,y)){p.x=x;p.y=y;k=1;break}if(!k){ok=0;break}}if(ok)return true}L.forEach(p=>p.x=p.y=-1);return false}
function komsu(a,b){return a.x<=b.x+b.w&&a.x+a.w>=b.x&&a.y<=b.y+b.h&&a.y+a.h>=b.y&&!((a.x+a.w===b.x||b.x+b.w===a.x)&&(a.y+a.h===b.y||b.y+b.h===a.y))}
function yukPuan(L,g,sg,sogutma){const n=[];let p=100;const K=L.filter(q=>q.x>=0);if(K.length<L.length)p-=100*(L.length-K.length)/L.length;let kr=0,bl=0,so=0;for(const a of K){if(a.o==='k')for(const b of K)if(b.o==='a'&&komsu(a,b))kr++;if(a.o==='s'&&sogutma&&a.y+a.h>sg)so++;for(const b of K)if(b.d>a.d&&b.y>=a.y+a.h&&b.x<a.x+a.w&&b.x+b.w>a.x)bl++}
  if(kr){p-=Math.min(36,kr*12);n.push([kr+' kırılgan yük ağır yüke bitişik',0])}if(so){p-=Math.min(45,so*22);n.push([so+' soğuk ürün soğuk bölmenin dışında',0])}if(bl){p-=Math.min(40,bl*8);n.push([bl+' parça önceki teslimatın önünü kapatıyor',0])}
  let kg=0,m=0;K.forEach(q=>{kg+=q.kg;m+=q.kg*(q.x+q.w/2-g[0]/2)});const den=kg?m/kg/(g[0]/2):0;if(Math.abs(den)>.16&&K.length>1){p-=Math.min(16,(Math.abs(den)-.16)*60);n.push(['Ağırlık '+(den>0?'sağa':'sola')+' kaymış',0])}if(!n.length&&K.length===L.length)n.push(['Kusursuz yerleşim',1]);return{p:Math.max(0,Math.round(p)),n,kg,den,so}}
function sigiyor(v,isler){const L=yukParca(v,isler);return otoYerlestir(L,izgara(v),sogukSatir(v))}
