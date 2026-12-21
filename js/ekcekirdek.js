// 2. sürüm kuralları (DOM'suz): hikâyeler, baş rakip, rozetler, müze, ikinci el, kişilikler, senaryolar, depo yerleşimi
'use strict';
var EK={
 hazir(o){o=o||S;if(!o)return;if(!o.ek)o.ek={};const e=o.ek,d={hik:{},perk:{},rozet:{},muze:[],muzeAc:0,gr:{},grSeri:0,ikinci:[],radyo:0,sen:{},izinOto:0,br:null};for(const k in d)if(e[k]===undefined)e[k]=d[k];if(!e.br){e.br={guc:1,pay:{},is:{},bitti:0,kamp:{},laf:0,ilk:0};for(const b of BOLGELER)e.br.pay[b]=[0,b===IL[o.merkez].b?.3:.18]}
  o.cal.concat(o.aday).forEach(c=>EK.kisi(c));if(!e.muze.length){e.muze.push({g:1,ad:'İlk bisiklet',m:'Her şey bu eski bisikletle başladı.',t:'bisiklet',eski:1})}
  for(const k of['rampa','rampaiyi','rozet','hikaye','hakim','basrakip','gunrota','senaryo','restore','ambulans','simit','cay'])o.st[k]=o.st[k]||0;return o},
 kisi(c){if(!c.ki){const L=Object.keys(KISILIK);c.ki=L[(c.id*7+c.ad.length)%L.length]}if(!c.yt)c.yt=[];return c},
 yt(c,y){return!!(c&&c.yt&&c.yt.includes(y))},
 verim(c,v){const k=c.ki;return v*(k==='caliskan'?1.07:k==='huysuz'?1.1:k==='uykucu'?.95:1)*(EK.yt(c,'azim')?1.08:1)*(EK.yt(c,'duzen')?1.15:1)},
 izinli(c){return!!c&&c.izB>gun()},
 hasarK(c){return c?(c.ki==='dikkatli'?.5:c.ki==='hizli'?1.25:1)*(EK.yt(c,'titiz')?.4:1):1},
 sureK(c){return c?(c.ki==='hizli'?.92:1)*(EK.yt(c,'seri')?.92:1):1},
 yakitK(c){return EK.yt(c,'eko')?.92:1},
 carpan(k){if(!S||!S.ek)return 1;let c=S.ek.perk[k]||1;if(k==='odul')c*=1+.02*EK.bolgeTam();return c},
 // ---- hikâyeler
 hik(id){return S.ek.hik[id]=S.ek.hik[id]||{b:0,d:10,bek:0}},
 isler(il,L){EK.hazir();if(S.sen)return;const e=S.ek;
  for(const K of KISILER){const h=EK.hik(K.id);if(S.asama<K.as||h.b>=5||S.dk<h.bek)continue;const var_=j=>j.hk===K.id;if(L.some(var_)||S.kabul.some(var_)||S.yolda.some(t=>t.is.some(var_))||Object.values(S.isler).some(q=>q&&q.some(var_)))continue;if(il!==S.ofis||!S.iller.includes(il))continue;const kat=K.b[h.b][2];
   const ref=K.k===1?(S.asama===1?'bisiklet':'scooter'):K.k===2?'kamyonet':'kkamyon';const j=isYap(il,K.k,{kat,ref,mx:700});if(!j)continue;j.hk=K.id;j.odul=yuvar(j.odul*(1.25+.12*h.b));j.sure=Math.round(j.sure*1.15);j.son=S.dk+4320;L.push(j)}
  if(!e.rozet[il]&&S.iller.includes(il)&&!L.some(j=>j.yor)&&!S.kabul.some(j=>j.yor&&j.il===il)&&!S.yolda.some(t=>t.is.some(j=>j.yor&&j.il===il))){const k=S.asama<3?1:S.asama<4?2:3,j=isYap(il,k,k===1?{kat:'paket',ref:S.asama===1?'bisiklet':'scooter'}:k===2?{kat:'gidadag',ref:'kamyonet'}:{kat:'gidatas',ref:'kkamyon',mx:900});if(j){j.yor=IL[il].u[0];j.odul=yuvar(j.odul*1.4);j.sure=Math.round(j.sure*1.2);j.son=S.dk+4320;L.push(j)}}},
 teslim(j,r){EK.hazir();if(S.sen)return;const iyi=r.zam&&r.hs<=12,b=IL[j.il].b,br=S.ek.br;br.is[b]=(br.is[b]||0)+(j.k===1?1:j.k===2?1.6:j.k===3?3:5)*(r.oto?.25:1);
  if(j.yor&&iyi&&!S.ek.rozet[j.il]){S.ek.rozet[j.il]=gun();say('rozet');itibar(1);const n=Object.keys(S.ek.rozet).length;EK.an(IL[j.il].ad+' rozeti',j.yor+' teslimatıyla kazanıldı.',0,n>1&&n%9);bildir(IL[j.il].ad+' rozeti kazanıldı: '+j.yor+' ('+n+'/81)','iyi')}
  if(j.hk){const K=KISILER.find(k=>k.id===j.hk),h=EK.hik(j.hk);if(iyi){const s=K.b[h.b][1],n=h.b;h.b++;h.d=kis(h.d+16,0,100);h.bek=S.dk+(h.b<2?240:900);const od=h.b>=5;if(od){say('hikaye');if(K.perk)for(const k in K.perk)S.ek.perk[k]=(S.ek.perk[k]||1)*K.perk[k];if(K.arac&&!S.arac.some(v=>v.t===K.arac))S.arac.push(yeniArac(K.arac,S.ofis));EK.an(K.ad+' hikâyesi','“'+s+'”',K.arac)}if(OLAY.hikaye)OLAY.hikaye(K,n,s,od)}else{h.d=kis(h.d-10,0,100);h.bek=S.dk+600;if(OLAY.hikaye)OLAY.hikaye(K,-1,r.zam?'Bu paket ezilmiş... Bir dahakine daha dikkatli ol, olur mu?':'Çok bekledim. Bir şans daha vereyim.')}}},
 karar(K,i){const h=EK.hik(K.id),e=K.s[i+1][2];h.kr=1;h.d=kis(h.d+(e.il||0),0,100);if(e.itibar)itibar(e.itibar);const p=e.para?Math.round(olcekPara()*e.para*2):0;if(p)para(p<0?Math.max(p,-Math.max(0,S.nakit)):p,'Olaylar');return K.s[i+1][1]+(p?' ('+tl(p)+')':'')},
 // ---- baş rakip ve pazar payı
 bolgeC(il){return S&&S.ek&&S.ek.br&&!S.sen&&EK.hakim(IL[il].b)?1.04:1},
 hakim(b){const p=S.ek.br.pay[b];return p[0]>.05&&p[0]>p[1]},
 brGun(){const br=S.ek.br;if(S.sen)return;if(!br.bitti)br.guc=1+S.asama*.32+Math.min(1.5,gun()*.01);let h=0;for(const b of BOLGELER){const p=br.pay[b],n=ILLER.filter(i=>i.b===b).length,su=S.iller.filter(q=>IL[q].b===b).length;if(br.kamp[b]&&br.kamp[b]<gun())delete br.kamp[b];const guc=su/n*3.2+Math.sqrt(br.is[b]||0)*.42+S.depo.filter(d=>IL[d.il].b===b).length*.35+(br.kamp[b]?1.3:0),rk=br.bitti?0:br.guc*(b===IL[S.merkez].b?1.1:.8),t=guc+rk+2.2;p[0]+=(guc/t-p[0])*.22;p[1]+=(rk/t-p[1])*.16;br.is[b]=(br.is[b]||0)*.86;if(EK.hakim(b))h++}if(h>(S.st.hakim||0))S.st.hakim=h;
  if(!br.bitti&&gun()>1){br.laf++;if(br.laf>=4&&rnd()<.5){br.laf=0;const i=Math.min(BASRAKIP.laf.length-1,RI(0,2)+Math.round(h*1.6)+(S.asama>5?2:0));bildir(BASRAKIP.patron+': “'+BASRAKIP.laf[i]+'”','olay')}if(rnd()<.12)S.mod.push({ad:'Şimşekoğlu fiyat kırdı',m:'Rakip fiyat kırıyor',bit:S.dk+2880,e:{odul:.95}})}},
 kampF(b){return yuvar((900+S.asama**3*420)*(1+EK.payim(b)*1.5)*S.eko.tufe)},payim(b){return S.ek.br.pay[b][0]},
 kampanya(b){const f=EK.kampF(b);if(S.ek.br.kamp[b])return'Bu bölgede kampanya sürüyor.';if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Reklam');S.ek.br.kamp[b]=gun()+5;return''},
 brFiyat(){return yuvar(Math.max(4e6,sirketDeger()*.3))},
 brAl(){const n=BOLGELER.filter(EK.hakim).length,f=EK.brFiyat();if(n<4)return'Önce en az 4 bölgede onu geçmelisin (şu an '+n+').';if(S.nakit<f)return'Gerekli tutar '+tl(f)+'.';para(-f,'Satın alma');S.ek.br.bitti=1;say('basrakip');S.bagli.push({ad:BASRAKIP.ad,d:f*.9,b:0});itibar(4);EK.an(BASRAKIP.ad+' devralındı','Cevdet Bey anahtarları masaya bıraktı.');return''},
 kap(){const br=S.ek.br;if(br.bitti||S.sen||S.dk<2000||rnd()>.2)return;const L=S.isler[S.ofis];if(!L)return;const Q=L.filter(j=>!j.hk&&!j.yor&&!j.soz&&!j.day&&!(typeof U!=='undefined'&&U.sec.includes(j.id)));if(Q.length<4)return;const j=Q.slice().sort((a,b)=>b.odul-a.odul)[RI(0,2)];S.isler[S.ofis]=L.filter(x=>x!==j);bildir(BASRAKIP.ad+' bir işi kaptı: '+KAT[j.kat].ad+' ('+tl(j.odul)+')','kotu')},
 bolgeTam(){let n=0;for(const b of BOLGELER)if(ILLER.every(i=>i.b!==b||S.ek.rozet[i.p]))n++;return n},
 // ---- müze
 an(ad,m,t,gizle){if(gizle||S.sen)return;const M_=S.ek.muze;if(M_.some(x=>x.ad===ad))return;M_.push({g:gun(),ad,m,t:t||''});if(M_.length>90)M_.splice(1,1)},
 muzeF(){return yuvar(45000*S.eko.tufe*Math.pow(3.2,S.ek.muzeAc))},
 muzeKur(){const f=EK.muzeF();if(S.asama<3)return'3. aşama gerekiyor.';if(S.ek.muzeAc>=6)return'Müze en büyük hâlinde.';if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Yatırım');S.ek.muzeAc++;return''},
 muzeGelir(){return S.ek.muzeAc?Math.round((S.ek.muze.length*42+S.arac.filter(v=>T_(v).nadir||v.rst).length*260)*Math.pow(1.9,S.ek.muzeAc-1)*(.4+S.itibar/100)*S.eko.tufe):0},
 // ---- ikinci el
 ikinciYenile(){const L=ARACLAR.filter(a=>a.asama<=S.asama&&!a.nadir&&a.f>=600&&a.s==='kara');S.ek.ikinci=[];const satici=['Galerici Orhan','Emekli Nuri Bey','Kurye Sinem','Hurdacı Kazım','Çiftçi Durmuş','Filo müdürü Aylin','Tamirci Yavuz','Üniversiteli Mert'];for(let i=0;i<5;i++){const T=agirSec(L,a=>.4+a.asama/S.asama),h=i===4||rnd()<.12,sg=h?RI(3,10):RI(28,88);const gizli=!h&&rnd()<.35?RI(15,40):0;const og=T.f*S.eko.tufe*(h?.17:.78*(.8+.2*sg/100)*(gizli?.93:1));const ist=yuvar(og*R(1.04,1.24));S.ek.ikinci.push({id:S.nid++,t:T.id,l:kis(sg+RI(-8,8),2,99),m:kis(sg+RI(-8,8),2,99),g:kis(sg+RI(-8,8),2,99),km:Math.round(T.menzil*R(12,90)),gz:gizli,h:h?1:0,f:ist,min:og*R(.84,.96),sb:3,ad:sec(satici),eks:0})}},
 teklif(q,x){if(x>=q.f)return{al:1,f:q.f};const o=x/q.min;if(o>=1)return{al:1,f:x};q.sb--;if(q.sb<=0){S.ek.ikinci=S.ek.ikinci.filter(y=>y!==q);return{git:1,m:'“Vaktimi harcama kardeşim.” Satıcı ilanı kaldırdı.'}}const yn=yuvar(Math.max(q.min*1.02,q.f-(q.f-Math.max(x,q.min))*(o>.85?.5:.2)));q.f=Math.min(q.f,yn);return{m:o>.93?'“Yaklaştın. '+tl(q.f)+' de, el sıkışalım.”':o>.78?'“O fiyata vermem. Son '+tl(q.f)+'.”':'“Şaka mı bu? Biraz ciddi ol.”'}},
 ikinciAl(q,f){if(S.nakit<f)return'Yetersiz bakiye.';if(S.arac.length>=150)return'Garaj dolu.';para(-f,'Araç alımı');const v=yeniArac(q.t,S.ofis,{l:q.l,m:Math.max(3,q.m-q.gz),g:q.g,alis:f});v.km=q.km;if(q.h)v.hurda=1;S.arac.push(v);S.ek.ikinci=S.ek.ikinci.filter(x=>x!==q);return v},
 resF(v){return yuvar(T_(v).f*S.eko.tufe*.13)},
 restore(v){const f=EK.resF(v);if(S.nakit<f)return'Yetersiz bakiye.';para(-f,'Restorasyon');v.hurda++;v.l=v.m=v.g=Math.min(100,v.hurda*25);if(v.hurda>3){v.hurda=0;v.rst=1;v.l=v.m=v.g=100;v.km=Math.round(v.km*.3);say('restore');itibar(1.5);EK.an('Restore: '+v.ad,'Hurdalıktan yeniden yollara.',v.t)}return''},
 boyaF(v,d){return yuvar(Math.max(15,T_(v).f*(d?.012:.006)*S.eko.tufe))},
 // ---- depo yerleşimi: 8×6; 0 boş koridor, 1 raf, 2 bant, 3 rampa (alt sıra), 4 paketleme, 5 şarj
 yerPuan(d){const Y=d.yer;if(!Y)return{v:1,k:1,p:50,n:['Henüz sen düzenlemedin']};const W=8,H=6,U_=new Array(48).fill(-1),q=[];for(let i=0;i<48;i++)if(Y[i]===3){U_[i]=0;q.push(i)}const ko=i=>{const x=i%W,y=i/W|0,r=[];if(x)r.push(i-1);if(x<W-1)r.push(i+1);if(y)r.push(i-W);if(y<H-1)r.push(i+W);return r};while(q.length){const u=q.shift();for(const w of ko(u))if(U_[w]<0&&(Y[w]===0||Y[w]===2)){U_[w]=U_[u]+(Y[w]===2?.5:1);q.push(w)}}
  let r=0,ul=0,uz=0,bn=0;const rm=Y.filter(x=>x===3).length,pk=Y.filter((x,i)=>x===4&&ko(i).some(w=>U_[w]>=0)).length,sj=Y.filter((x,i)=>x===5&&ko(i).some(w=>U_[w]>=0)).length;for(let i=0;i<48;i++)if(Y[i]===1){r++;const K=ko(i).filter(w=>U_[w]>=0);if(K.length){ul++;uz+=Math.min(...K.map(w=>U_[w]));if(K.some(w=>Y[w]===2))bn++}}const n=[];if(!rm)n.push('Rampa yok: mal girip çıkamaz');if(r>ul)n.push((r-ul)+' rafa forklift ulaşamıyor');if(!pk)n.push('Paketleme masası ekle');if(!sj)n.push('Forklift şarj noktası ekle');const o=ul?uz/ul:9;if(o>3.6)n.push('Raflar rampaya uzak');if(!n.length)n.push('Akış çok iyi');
  const v=rm?.78+.2*kis(1-(o-1)/6,0,1)+.12*(ul?bn/ul:0)+.05*Math.min(2,pk)+.05*Math.min(1,sj)+.04*Math.min(3,rm):.4,k=.55+.65*Math.min(1,ul/22);return{v:kis(v,.4,1.35),k,p:Math.round(kis((v*k-.35)/1.15,0,1)*100),n}},
 yerOner(){const Y=new Array(48).fill(0);for(let y=0;y<5;y++)for(let x=0;x<8;x++)if([0,2,3,5,6].includes(x))Y[y*8+x]=1;else Y[y*8+x]=x===4?2:0;for(let x=0;x<8;x++)Y[40+x]=0;Y[41]=Y[44]=Y[47]=3;Y[42]=4;Y[43]=5;Y[45]=4;return Y},
 // ---- senaryolar
 senBasla(id){const Q=SENARYO.find(s=>s.id===id),e=S?{ad:S.ad,logo:S.logo,r1:S.r1,r2:S.r2,ayar:S.ayar}:{};yeniOyun({ad:e.ad,logo:e.logo,r1:e.r1,r2:e.r2,il:Q.il});S.sen={id,bas:gun(),bit:Q.gun+1};if(e.ayar)S.ayar={...e.ayar,mod:'aktif'};S.asama=Q.as;S.nakit=Q.nakit;S.itibar=Q.itibar;S.st.teslim=0;S.gunOfs=Q.ofs||0;_mvg=-1;S.arac=Q.arac.map(a=>yeniArac(a[0],Q.il,{l:a[1],m:a[1],g:a[1]}));if(Q.mod)S.mod.push({ad:Q.ad,m:Q.m,bit:1e9,e:Q.mod});if(Q.borc)S.kredi.push({id:S.nid++,ad:'Devralınan borç',ana:Q.borc,kalan:Q.borc,tak:Math.round(Q.borc/20),sonra:8,gec:0});adayYenile();gorevYenile();haftaYenile();sozTeklif();havaGuncelle(true);S.isler={};isDoldur(Q.il);return S},
 senBak(){if(!S.sen||S.sen.son)return;const Q=SENARYO.find(s=>s.id===S.sen.id);if(Q.k(S)){S.sen.son=1;const o=(S.dk-480)/(Q.gun*1440);if(OLAY.senaryo)OLAY.senaryo(Q,o<.4?3:o<.7?2:1)}else if(gun()>=S.sen.bit&&S.dk>=480+Q.gun*1440){S.sen.son=1;if(OLAY.senaryo)OLAY.senaryo(Q,0)}},
 // ---- gün sonu
 gun(){EK.hazir();EK.brGun();EK.ikinciYenile();const mg=EK.muzeGelir();if(mg)para(mg,'Müze');let sk=0;for(const c of S.cal){EK.kisi(c);if(c.ki==='sakaci')sk+=.5;if(c.ki==='huysuz')sk-=.35;if(EK.yt(c,'lider'))sk+=1}for(const c of S.cal){c.moral=kis(c.moral+sk*.6-(c.ki==='sadik'?0:.25),10,98);if(c.izB&&c.izB<=gun()){c.izB=0;c.moral=Math.min(98,c.moral+16)}if(c.iz){if(++c.iz>4){c.iz=0;c.moral=kis(c.moral-8,10,98)}}else if(!c.izB&&rnd()<(c.ki==='uykucu'?.1:.045)){c.iz=1;if(S.ek.izinOto)EK.izin(c,1)}}},
 izin(c,ok){c.iz=0;if(ok){if(S.arac.some(v=>v.sofor===c.id&&v.mesgul)){c.izB=gun()+3}else c.izB=gun()+2;c.moral=kis(c.moral+6,10,98)}else c.moral=kis(c.moral-(c.ki==='sadik'?4:13),10,98)},
 hak(c){return Math.max(0,Math.min(4,Math.floor(c.sv/4))-(c.yt||[]).length)},
 terfi(c,y){if(!EK.hak(c)||c.yt.includes(y))return;c.yt.push(y);c.maas=Math.round(c.maas*1.07);c.moral=Math.min(98,c.moral+15)},
 unvan(c){return UNVAN[(c.yt||[]).length]}
};
function renkV(v){const b=v&&v.b;return{r1:b&&b.r1||S.r1,r2:b&&b.r2||S.r2,logo:S.logo,u:v?v.u:{},desen:b?b.d||0:0}}
