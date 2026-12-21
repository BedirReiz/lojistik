// Yük parçaları: [ad, katman, [g,y], kg alt, kg üst, özellik] özellik: k=kırılabilir s=soğuk a=ağır
var PARCALAR={
zarf:['Zarf/evrak',1,[1,1],.2,1,''],kucuk:['Küçük paket',1,[1,1],.5,3,''],orta:['Orta paket',1,[2,1],1,5,''],yassi:['Yassı kutu',1,[2,1],1,4,'k'],yemek:['Yemek paketi',1,[1,1],.8,2.5,''],corba:['Çorba kabı',1,[1,1],1,2,'k'],poset:['Market poşeti',1,[1,2],2,6,''],su:['Damacana',1,[1,1],5,7,'a'],cicek:['Çiçek',1,[1,2],.8,2,'k'],ilac:['İlaç kutusu',1,[1,1],.3,1.5,'s'],pasta:['Pasta',1,[2,2],1.5,3,'k'],telefon:['Elektronik kutu',1,[1,1],.4,2,'k'],kitap:['Kitap kolisi',1,[2,1],4,8,'a'],
koli:['Koli',2,[1,1],8,30,''],bkutu:['Büyük kutu',2,[2,1],15,45,''],tv:['Televizyon',2,[2,1],12,28,'k'],buzdolabi:['Buzdolabı',2,[1,2],60,95,'k'],camasir:['Çamaşır makinesi',2,[1,1],60,80,'a'],koltuk:['Koltuk',2,[2,2],50,90,''],dolap:['Gardırop',2,[1,3],70,130,'a'],masa:['Masa takımı',2,[2,2],40,70,''],yatak:['Yatak',2,[2,3],25,45,''],sut:['Süt kasası',2,[1,1],15,30,'s'],et:['Et kasası',2,[1,2],30,60,'s'],cam2:['Cam panel',2,[1,2],30,60,'k'],cimento:['Çimento torbaları',2,[1,1],90,150,'a'],yedek:['Yedek parça',2,[1,1],15,60,'a'],kumas:['Kumaş topu',2,[1,2],25,50,''],sebze:['Sebze kasası',2,[1,1],15,28,''],
palet:['Euro palet',3,[1,1],300,800,''],bpalet:['Büyük palet',3,[2,1],500,1300,''],spalet:['Soğuk palet',3,[1,1],300,700,'s'],kpalet:['Cam/seramik paleti',3,[1,1],400,900,'k'],rulo:['Çelik rulo',3,[2,2],3500,6500,'a'],makine:['Endüstriyel makine',3,[2,3],2500,5500,'a'],otomobilp:['Otomobil',3,[2,3],1100,1600,'k'],kereste:['Kereste demeti',3,[1,3],700,1500,''],balya:['Balya',3,[1,2],250,600,''],cuval:['Çuval paleti',3,[1,1],700,1100,'a'],mermer:['Mermer blok',3,[2,1],2500,5000,'a'],tekstilp:['Tekstil paleti',3,[1,1],150,400,''],
k20:['20’ konteyner',4,[1,2],9000,20000,''],k40:['40’ konteyner',4,[1,4],14000,27000,''],ks:['Soğuk konteyner',4,[1,2],10000,19000,'s'],tankk:['Tank konteyner',4,[1,2],14000,24000,'a'],proje:['Proje yükü',4,[3,3],30000,70000,'a'],vagon:['Dökme yük vagonu',4,[1,3],30000,55000,'a'],havapal:['Hava kargo paleti',4,[2,2],900,2800,''],havakonteyner:['Hava kargo konteyneri',4,[1,1],400,1300,'k']
};
// Teslimat kategorileri: k=görev sınıfı (1 kurye, 2 şehir içi/yakın hacimli, 3 şehirler arası, 4 konteyner/zincir)
// m: müşteri türleri; sk: firma sektörü süzgeci; sure: süre çarpanı (küçük=acele); o: ödül çarpanı; as: gereken aşama; hedef: teslim noktası türü
var KATEGORI=[
{id:'yemek',ad:'Yemek teslimatı',k:1,m:['restoran','yemek'],p:['yemek','yemek','corba'],sure:.8,o:1.05,as:1,al:'restoran',h:'ev'},
{id:'market',ad:'Market siparişi',k:1,m:['market','yemek'],p:['poset','poset','su'],sure:1.2,o:1.1,as:1,al:'market',h:'ev'},
{id:'paket',ad:'Küçük paket',k:1,m:['kargo','eticaret','bireysel'],p:['kucuk','orta'],sure:1.8,o:.95,as:1,al:'kargo',h:'ev'},
{id:'evrak',ad:'Evrak kuryesi',k:1,m:['bireysel','uretici'],p:['zarf'],sure:1,o:1,as:1,al:'ofis',h:'ofis'},
{id:'eczane',ad:'İlaç teslimatı',k:1,m:['yerel'],sk:'sağlık',p:['ilac','kucuk'],sure:.9,o:1.2,as:1,al:'hastane',h:'ev',itibar:1.3},
{id:'cicek',ad:'Çiçek ve hediye',k:1,m:['yerel'],sk:'hediyelik',p:['cicek','kucuk'],sure:1,o:1.15,as:1,al:'dukkan',h:'ev'},
{id:'pasta',ad:'Pasta ve özel gün',k:1,m:['restoran','bireysel'],p:['pasta','kucuk'],sure:1.1,o:1.3,as:1,al:'dukkan',h:'okul'},
{id:'hizli',ad:'Hızlı kargo',k:1,m:['kargo','eticaret'],p:['kucuk','orta','yassi'],sure:.7,o:1.35,as:1,al:'kargo',h:'ofis'},
{id:'elektronikp',ad:'Küçük elektronik',k:1,m:['eticaret'],p:['telefon','yassi'],sure:1.4,o:1.25,as:2,al:'kargo',h:'ev'},
{id:'kitap',ad:'Kitap ve kırtasiye',k:1,m:['eticaret','bireysel'],p:['kitap','orta'],sure:1.9,o:1.05,as:1,al:'okul',h:'okul'},
{id:'toplu',ad:'Toplu şube dağıtımı',k:2,m:['kargo'],p:['koli','bkutu','koli'],sure:1.6,o:1.1,as:3,al:'depo',h:'dukkan'},
{id:'marketdepo',ad:'Marketten şubeye dağıtım',k:2,m:['market'],p:['koli','sut','sebze'],sure:1.4,o:1.1,as:3,al:'depo',h:'market'},
{id:'mobilya',ad:'Mobilya teslimatı',k:2,m:['magaza','sanayi'],sk:'mobilya',p:['koltuk','masa','dolap','yatak'],sure:1.8,o:1.25,as:3,al:'dukkan',h:'ev'},
{id:'beyazesya',ad:'Beyaz eşya teslimatı',k:2,m:['magaza','sanayi'],sk:'elektronik',p:['buzdolabi','camasir','tv'],sure:1.6,o:1.25,as:3,al:'avm',h:'ev'},
{id:'evdeneve',ad:'Evden eve nakliyat',k:2,m:['bireysel'],p:['koltuk','dolap','yatak','camasir','koli','koli'],sure:2,o:1.35,as:3,al:'ev',h:'ev'},
{id:'gidadag',ad:'Taze gıda dağıtımı',k:2,m:['market','restoran'],p:['sebze','sebze','koli'],sure:1.1,o:1.15,as:3,al:'hal',h:'market'},
{id:'soguksehir',ad:'Şehir içi soğuk zincir',k:2,m:['market','sanayi'],sk:['süt','perakende','gıda'],p:['sut','et'],sure:1,o:1.5,as:4,al:'fabrika',h:'market'},
{id:'insaat',ad:'İnşaat malzemesi',k:2,m:['uretici'],sk:'inşaat',p:['cimento','cam2','yedek'],sure:1.8,o:1.2,as:3,al:'sanayi',h:'sanayi'},
{id:'yedekparca',ad:'Yedek parça',k:2,m:['yerel','sanayi'],sk:['sanayi','otomotiv'],p:['yedek','koli'],sure:1,o:1.2,as:3,al:'sanayi',h:'fabrika'},
{id:'hastane',ad:'Hastane malzemesi',k:2,m:['yerel','uretici'],p:['koli','bkutu','tv'],sure:.9,o:1.35,as:3,al:'depo',h:'hastane',itibar:1.5},
{id:'aktarma',ad:'Kargo ana hat aktarması',k:3,m:['kargo','eticaret'],p:['palet','bpalet','palet'],sure:1.3,o:1.05,as:4,al:'depo',h:'depo'},
{id:'gidatas',ad:'Gıda taşımacılığı',k:3,m:['sanayi','market','uretici'],sk:['gıda','perakende','tarım','toptan'],p:['palet','cuval'],sure:1.5,o:1.05,as:4,al:'fabrika',h:'depo'},
{id:'sogukzincir',ad:'Soğuk zincir taşımacılığı',k:3,m:['sanayi','market'],sk:['süt','gıda','perakende'],p:['spalet'],sure:1.2,o:1.4,as:4,al:'fabrika',h:'depo'},
{id:'elektronik',ad:'Elektronik taşımacılığı',k:3,m:['sanayi'],sk:'elektronik',p:['kpalet','bpalet'],sure:1.4,o:1.25,as:4,al:'fabrika',h:'depo'},
{id:'oto',ad:'Otomobil taşımacılığı',k:3,m:['sanayi'],sk:'otomotiv',p:['otomobilp'],sure:1.6,o:1.45,as:5,al:'fabrika',h:'bayi'},
{id:'tekstil',ad:'Tekstil sevkiyatı',k:3,m:['sanayi','uretici'],sk:['tekstil','sanayi'],p:['tekstilp','balya'],sure:1.6,o:1.1,as:4,al:'fabrika',h:'depo'},
{id:'hasat',ad:'Tarımsal hasat',k:3,m:['uretici'],sk:'tarım',p:['cuval','balya','palet'],sure:1.3,o:1.08,as:4,al:'hal',h:'fabrika'},
{id:'metal',ad:'Çelik ve metal',k:3,m:['sanayi'],sk:'metal',p:['rulo'],sure:1.8,o:1.1,as:5,al:'fabrika',h:'fabrika'},
{id:'makine',ad:'Endüstriyel makine',k:3,m:['sanayi','uretici'],sk:['tarım makinesi','sanayi','otomotiv'],p:['makine','palet'],sure:1.8,o:1.35,as:5,al:'fabrika',h:'fabrika'},
{id:'mermer',ad:'Mermer ve doğal taş',k:3,m:['uretici'],p:['mermer','kpalet'],sure:1.9,o:1.12,as:5,al:'sanayi',h:'liman'},
{id:'kereste',ad:'Kereste ve orman ürünü',k:3,m:['uretici'],p:['kereste'],sure:1.9,o:1.02,as:5,al:'sanayi',h:'fabrika'},
{id:'cam',ad:'Cam ve seramik',k:3,m:['sanayi'],sk:'cam',p:['kpalet'],sure:1.7,o:1.25,as:5,al:'fabrika',h:'depo'},
{id:'zincir',ad:'Çoklu taşıma konteyneri',k:4,m:['kargo','sanayi','uretici'],p:['k20','k40'],sure:2.2,o:1.05,as:6,al:'fabrika',h:'depo'},
{id:'uluslararasi',ad:'Uluslararası konteyner',k:4,m:['ihracat','kargo'],sk:['dış ticaret','uluslararası'],p:['k20','k40'],dis:1,sure:2.4,o:1.15,as:7,al:'liman',h:'liman'},
{id:'sogukihracat',ad:'Soğuk ihracat (yaş meyve)',k:4,m:['ihracat'],p:['ks'],dis:1,sure:1.8,o:1.4,as:7,al:'liman',h:'liman'},
{id:'kimya',ad:'Kimyasal tank taşıma',k:4,m:['sanayi'],sk:['kimya','akaryakıt'],p:['tankk'],sure:2,o:1.35,as:6,al:'fabrika',h:'fabrika'},
{id:'maden',ad:'Maden ve dökme yük',k:4,m:['uretici','sanayi'],sk:['metal','sanayi'],p:['vagon'],sure:2.6,o:.95,as:6,al:'fabrika',h:'liman'},
{id:'havakargo',ad:'Hava kargo ekspres',k:4,m:['eticaret','ihracat'],p:['havapal','havakonteyner'],dis:1,hava:1,sure:.35,o:1,as:8,al:'hava',h:'hava'},
{id:'proje',ad:'Proje ve ağır yük',k:4,m:['uretici','sanayi'],sk:['metal','sanayi','inşaat'],p:['proje','vagon'],sure:2.8,o:1.5,as:7,al:'fabrika',h:'liman'},
{id:'vip',ad:'Özel müşteri siparişi',k:1,m:['bireysel','uretici'],p:['yassi','telefon','kucuk'],sure:.75,o:2.1,as:2,al:'avm',h:'ofis',nadir:1,itibar:1.6}
];
var NOKTA_AD={ev:['apartmanı','sitesi','konutları','sokak no '],restoran:['Restoran'],market:['Market'],kargo:['Kargo şubesi'],ofis:['İş merkezi'],hastane:['Hastane'],dukkan:['Dükkân'],okul:['Okul'],depo:['Depo'],avm:['AVM'],hal:['Hal'],fabrika:['Fabrika'],sanayi:['Sanayi sitesi'],bayi:['Oto bayi'],liman:['Liman'],hava:['Hava kargo']};
