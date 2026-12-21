// Araç kataloğu. Bütün marka/modeller kurgusaldır. Fiyatlar oyun dengesine göre ölçeklenmiştir.
// tk: taşıyabildiği en büyük yük katmanı (1 paket,2 kutu/mobilya,3 palet,4 konteyner) — g: [sütun,satır] yük ızgarası
// tuk: 100 km'de litre veya kWh; depo: litre/kWh; asama: gereken şirket aşaması; cz: çizim ailesi; olcu: [boy,en] m
// sur: [ivme, fren, dönüş, tutuş]
var ARACLAR=[
{id:'bisiklet',ad:'Emektar 28',tur:'Bisiklet',s:'kara',f:600,kg:15,tk:1,g:[3,3],hiz:18,y:'insan',tuk:0,depo:0,menzil:25,day:1.0,bakim:35,alan:'Mahalle içi',rol:'bkurye',asama:1,cz:'bisiklet',olcu:[1.8,.6],sur:[3.2,7,2.6,1]},
{id:'ebisiklet',ad:'Kırlangıç E-20',tur:'Elektrikli bisiklet',s:'kara',f:1900,kg:25,tk:1,g:[4,3],hiz:25,y:'elektrik',tuk:.9,depo:.6,menzil:60,day:.9,bakim:70,alan:'Şehir içi kısa',rol:'bkurye',asama:1,cz:'bisiklet',olcu:[1.8,.6],sur:[4.5,7.5,2.6,1]},
{id:'scooter',ad:'Vızır 125',tur:'Scooter',s:'kara',f:5200,kg:40,tk:1,g:[4,3],hiz:45,y:'benzin',tuk:2.3,depo:6,menzil:220,day:.8,bakim:190,alan:'Şehir içi',rol:'mkurye',asama:2,cz:'motor',olcu:[1.9,.7],sur:[6,9,2.4,1]},
{id:'motosiklet',ad:'Poyraz 250',tur:'Motosiklet',s:'kara',f:11500,kg:55,tk:1,g:[4,4],hiz:62,y:'benzin',tuk:3.2,depo:13,menzil:380,day:.7,bakim:330,alan:'Şehir içi ve ilçeler',rol:'mkurye',asama:2,cz:'motor',olcu:[2.1,.75],sur:[8,10,2.3,1]},
{id:'kargomoto',ad:'Karınca Üçteker',tur:'Kargo motosikleti',s:'kara',f:21000,kg:320,tk:2,g:[4,4],hiz:48,y:'benzin',tuk:4.4,depo:14,menzil:300,day:.8,bakim:420,alan:'Şehir içi hacimli',rol:'mkurye',asama:2,cz:'ucteker',olcu:[3.0,1.3],sur:[5,8,2,1]},
{id:'otomobil',ad:'Ihlamur Kombi',tur:'Otomobil',s:'kara',f:48000,kg:420,tk:2,g:[4,3],hiz:88,y:'benzin',tuk:6.6,depo:48,menzil:700,day:.5,bakim:900,alan:'Şehir içi ve yakın iller',rol:'kamyonet',asama:3,cz:'otomobil',olcu:[4.4,1.8],sur:[7,11,1.9,1.05]},
{id:'kamyonet',ad:'Çakıl 1500',tur:'Kamyonet',s:'kara',f:92000,kg:1300,tk:2,g:[4,5],hiz:82,y:'motorin',tuk:9.5,depo:70,menzil:720,day:.55,bakim:1400,alan:'Şehir içi, mobilya',rol:'kamyonet',asama:3,cz:'kamyonet',olcu:[5.3,2],sur:[5.5,9,1.7,1]},
{id:'panelvan',ad:'Bozkır Maxi',tur:'Panelvan',s:'kara',f:155000,kg:1600,tk:2,g:[4,6],hiz:85,y:'motorin',tuk:10.5,depo:80,menzil:760,day:.5,bakim:1800,alan:'Dağıtım rotaları',rol:'kamyonet',asama:3,cz:'panelvan',olcu:[6,2.1],sur:[5,9,1.6,1]},
{id:'kkamyon',ad:'Kavaklı K8',tur:'Küçük kamyon',s:'kara',f:290000,kg:4500,tk:3,g:[5,7],hiz:75,y:'motorin',tuk:16,depo:130,menzil:800,day:.5,bakim:3200,alan:'Bölgesel dağıtım',rol:'kamyon',asama:4,cz:'kamyon',olcu:[7.2,2.4],sur:[3.6,7.5,1.35,1]},
{id:'soguk',ad:'Ayaz F12',tur:'Soğutuculu kamyon',s:'kara',f:560000,kg:9000,tk:3,g:[5,8],hiz:74,y:'motorin',tuk:25,depo:240,menzil:950,day:.5,bakim:5200,alan:'Soğuk zincir',rol:'kamyon',asama:4,sogutma:1,cz:'kamyon',olcu:[8.6,2.5],sur:[3.1,7,1.2,1]},
{id:'bkamyon',ad:'Kavaklı K18',tur:'Büyük kamyon',s:'kara',f:690000,kg:14000,tk:3,g:[5,9],hiz:74,y:'motorin',tuk:26,depo:300,menzil:1100,day:.45,bakim:6000,alan:'Şehirler arası',rol:'kamyon',asama:5,cz:'kamyon',olcu:[9.6,2.5],sur:[2.9,6.8,1.1,1]},
{id:'tir',ad:'Demirkır 480',tur:'Tır',s:'kara',f:1450000,kg:25000,tk:3,g:[5,12],hiz:75,y:'motorin',tuk:32,depo:900,menzil:2600,day:.4,bakim:9500,alan:'Uzun yol',rol:'tir',asama:5,cz:'tir',olcu:[15.5,2.55],sur:[2.3,6,.95,1]},
{id:'konteyner',ad:'Demirkır C40',tur:'Konteyner taşıyıcı',s:'kara',f:1750000,kg:27000,tk:4,g:[4,8],hiz:73,y:'motorin',tuk:33,depo:900,menzil:2500,day:.4,bakim:9800,alan:'Liman ve terminal',rol:'tir',asama:6,cz:'konteyner',olcu:[15.5,2.55],sur:[2.3,6,.95,1]},
{id:'ekamyon',ad:'Kavaklı Volt',tur:'Elektrikli kamyon',s:'kara',f:2300000,kg:13000,tk:3,g:[5,9],hiz:76,y:'elektrik',tuk:105,depo:420,menzil:390,day:.3,bakim:3800,alan:'Düşük giderli bölgesel',rol:'kamyon',asama:6,cz:'kamyon',olcu:[9.6,2.5],sur:[4.6,8,1.15,1.05]},
{id:'drone',ad:'Arıkuşu D6',tur:'Kargo drone’u',s:'hava',f:380000,kg:12,tk:1,g:[3,2],hiz:70,y:'elektrik',tuk:3,depo:1.6,menzil:40,day:1.1,bakim:1500,alan:'Acil hafif paket',rol:'pilot',asama:4,cz:'drone',olcu:[1.8,1.8],sur:[8,8,3,1]},
{id:'yuktreni',ad:'Rayova 1200',tur:'Yük treni',s:'ray',f:14000000,kg:620000,tk:4,g:[6,9],hiz:55,y:'motorin',tuk:300,depo:3200,menzil:950,day:.15,bakim:70000,alan:'Terminaller arası',rol:'tren',asama:6,cz:'tren',olcu:[60,3],sur:[.8,1.3,0,1]},
{id:'konteynertreni',ad:'Rayova C2000',tur:'Konteyner treni',s:'ray',f:22000000,kg:900000,tk:4,g:[6,10],hiz:65,y:'motorin',tuk:360,depo:4000,menzil:1000,day:.15,bakim:95000,alan:'Liman–iç terminal',rol:'tren',asama:6,cz:'tren',olcu:[70,3],sur:[.8,1.3,0,1]},
{id:'agirtren',ad:'Rayova H3300',tur:'Ağır yük treni',s:'ray',f:34000000,kg:1700000,tk:4,g:[6,12],hiz:48,y:'motorin',tuk:520,depo:5200,menzil:900,day:.14,bakim:140000,alan:'Maden, çelik',rol:'tren',asama:7,cz:'tren',olcu:[80,3],sur:[.6,1.1,0,1]},
{id:'elektriktren',ad:'Rayova Volt E5',tur:'Elektrikli yük treni',s:'ray',f:48000000,kg:1500000,tk:4,g:[6,12],hiz:75,y:'elektrik',tuk:1900,depo:46000,menzil:2300,day:.1,bakim:90000,alan:'Düşük giderli hat',rol:'tren',asama:7,cz:'tren',olcu:[80,3],sur:[1,1.4,0,1]},
{id:'tekne',ad:'Martı 24',tur:'Küçük yük teknesi',s:'deniz',f:4200000,kg:90000,tk:3,g:[5,7],hiz:20,y:'motorin',tuk:900,depo:12000,menzil:1300,day:.25,bakim:26000,alan:'Kıyı limanları',rol:'kaptan',asama:6,cz:'gemi',olcu:[24,7],sur:[1.4,.7,.55,1]},
{id:'kargogemisi',ad:'Lodos 5000',tur:'Kargo gemisi',s:'deniz',f:45000000,kg:5000000,tk:4,g:[7,9],hiz:24,y:'fueloil',tuk:4300,depo:420000,menzil:9500,day:.05,bakim:330000,alan:'Bölgesel denizler',rol:'kaptan',asama:8,cz:'gemi',olcu:[70,14],sur:[.9,.4,.32,1]},
{id:'konteynergemisi',ad:'Meltem C1800',tur:'Konteyner gemisi',s:'deniz',f:120000000,kg:22000000,tk:4,g:[8,11],hiz:33,y:'fueloil',tuk:8800,depo:1600000,menzil:18000,day:.04,bakim:800000,alan:'Kıtalar arası',rol:'kaptan',asama:8,cz:'gemi',olcu:[95,18],sur:[.8,.35,.27,1]},
{id:'buyukgemi',ad:'Karayel 90K',tur:'Büyük yük gemisi',s:'deniz',f:260000000,kg:80000000,tk:4,g:[9,12],hiz:27,y:'fueloil',tuk:12500,depo:2600000,menzil:20000,day:.03,bakim:1500000,alan:'Dökme ve dev partiler',rol:'kaptan',asama:9,cz:'gemi',olcu:[120,22],sur:[.65,.28,.22,1]},
{id:'kucukucak',ad:'Turna 20F',tur:'Küçük kargo uçağı',s:'hava',f:28000000,kg:3000,tk:3,g:[4,6],hiz:420,y:'jet',tuk:95,depo:2400,menzil:2300,day:.12,bakim:120000,alan:'Yurt içi ekspres',rol:'pilot',asama:8,cz:'ucak',olcu:[18,20],sur:[3,2,1,1]},
{id:'ortaucak',ad:'Turna 70F',tur:'Orta boy kargo uçağı',s:'hava',f:95000000,kg:20000,tk:4,g:[5,9],hiz:720,y:'jet',tuk:330,depo:21000,menzil:5600,day:.1,bakim:380000,alan:'Avrupa ve Asya',rol:'pilot',asama:9,cz:'ucak',olcu:[36,34],sur:[2.6,1.7,.8,1]},
{id:'buyukucak',ad:'Turna 400F',tur:'Büyük kargo uçağı',s:'hava',f:320000000,kg:110000,tk:4,g:[6,12],hiz:860,y:'jet',tuk:980,depo:190000,menzil:17000,day:.08,bakim:1200000,alan:'Kıtalar arası',rol:'pilot',asama:10,cz:'ucak',olcu:[62,60],sur:[2.2,1.4,.6,1]},
// Nadir koleksiyon araçları (mezat etkinliklerinde ve başarımlarda çıkar)
{id:'n_bakkal',ad:'Bakkal Çırağı 1952',tur:'Nadir sepetli bisiklet',s:'kara',f:9000,nadir:1,kg:22,tk:1,g:[4,4],hiz:21,y:'insan',tuk:0,depo:0,menzil:30,day:.6,bakim:50,alan:'Mahalle içi',rol:'bkurye',asama:1,cz:'bisiklet',olcu:[1.8,.6],sur:[3.8,7.5,2.7,1.05]},
{id:'n_sepetli',ad:'Sepetli Rüzgâr 1961',tur:'Nadir sepetli motosiklet',s:'kara',f:68000,nadir:1,kg:160,tk:1,g:[5,4],hiz:66,y:'benzin',tuk:4,depo:18,menzil:430,day:.5,bakim:480,alan:'Şehir içi',rol:'mkurye',asama:2,cz:'ucteker',olcu:[2.6,1.4],sur:[7,9.5,2.1,1.05]},
{id:'n_burunlu',ad:'Burunlu Yayla 1967',tur:'Nadir burunlu kamyon',s:'kara',f:950000,nadir:1,kg:11000,tk:3,g:[5,9],hiz:70,y:'motorin',tuk:24,depo:260,menzil:1050,day:.35,bakim:4200,alan:'Şehirler arası',rol:'kamyon',asama:4,cz:'kamyon',olcu:[8.8,2.5],sur:[3,6.8,1.2,1.1]},
{id:'n_vagonet',ad:'Boğaziçi Kuryesi 1974',tur:'Nadir panelvan',s:'kara',f:260000,nadir:1,kg:1500,tk:2,g:[5,6],hiz:84,y:'benzin',tuk:10,depo:60,menzil:600,day:.4,bakim:1500,alan:'Dağıtım rotaları',rol:'kamyonet',asama:3,cz:'panelvan',olcu:[4.9,2],sur:[5.6,9,1.8,1.05]},
{id:'n_altintir',ad:'Altın Kervan 700',tur:'Nadir uzun yol tırı',s:'kara',f:4800000,nadir:1,kg:27000,tk:3,g:[6,12],hiz:82,y:'motorin',tuk:28,depo:1200,menzil:3800,day:.25,bakim:9000,alan:'Uzun yol',rol:'tir',asama:6,cz:'tir',olcu:[15.5,2.55],sur:[2.9,7,1,1.1]}
];
// Geliştirmeler: 5 seviye. et: hangi araçlarda; carp: fiyatın yüzdesi
var GELISTIRME=[
{id:'motor',ad:'Motor / güç aktarma',a:'Hız ve ivme +%5/seviye',c:.09},
{id:'lastik',ad:'Lastikler',a:'Tutuş +%6, tüketim −%2/seviye',c:.05,t:['kara']},
{id:'fren',ad:'Frenler',a:'Frenleme +%9, kaza hasarı −%8/seviye',c:.05},
{id:'depo',ad:'Yakıt kapasitesi',a:'Depo +%15/seviye',c:.04,y:['benzin','motorin','jet','fueloil']},
{id:'batarya',ad:'Batarya kapasitesi',a:'Batarya +%18/seviye',c:.07,y:['elektrik']},
{id:'yuk',ad:'Yük taşıma kapasitesi',a:'Ağırlık sınırı +%10/seviye',c:.07},
{id:'bolme',ad:'Depolama bölmeleri',a:'2. ve 4. seviyede ızgaraya bir satır ekler, kırılma riski −%10',c:.08},
{id:'sogutma',ad:'Soğutma sistemi',a:'Soğuk bölme açar; seviye başına bir satır soğuk alan',c:.12,ozel:'sogutma'},
{id:'navi',ad:'Navigasyon sistemi',a:'Süre −%3, trafik etkisi −%8/seviye',c:.04},
{id:'gorunum',ad:'Dış görünüm paketi',a:'Şirket kaplaması, jant ve aydınlatma; itibar kazancı +%4/seviye',c:.03}
];
