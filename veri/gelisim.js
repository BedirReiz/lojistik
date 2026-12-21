// Şirket aşamaları: [ad, teslimat, itibar, net servet, açıklama]
var ASAMA=[
['Mahalle Kuryesi',0,0,0,'Bisikletle paket ve yemek taşı.'],
['Motosikletli Kurye',12,8,2500,'Scooter, motosiklet ve kargo motosikleti açılır.'],
['İlçe Dağıtım Şirketi',40,20,28000,'Otomobil, kamyonet, panelvan; küçük depo; kadro kurma genişler.'],
['Şehir İçi Nakliye Şirketi',90,32,160000,'Küçük kamyon, soğutuculu, drone; şehirler arası işler.'],
['Bölgesel Lojistik Şirketi',170,45,700000,'Büyük kamyon ve tır; büyük lojistik deposu.'],
['Türkiye Çapında Kargo Şirketi',300,56,3500000,'Trenler, küçük tekne, konteyner ve çoklu taşıma zinciri.'],
['Ulusal Taşımacılık Devi',500,66,18000000,'Uluslararası karayolu, ağır ve elektrikli trenler.'],
['Deniz Taşımacılığı Şirketi',750,74,60000000,'Kargo ve konteyner gemileri, küçük kargo uçağı.'],
['Hava Kargo Şirketi',1100,82,220000000,'Orta boy uçaklar, büyük yük gemileri.'],
['Uluslararası Lojistik İmparatorluğu',1700,88,800000000,'Dev uçaklar ve sınırsız büyüme.']
];
var ROLLER={
bkurye:['Bisikletli kurye',150,1,'🚲'],mkurye:['Motosikletli kurye',340,2,''],kamyonet:['Kamyonet şoförü',800,3,''],kamyon:['Kamyon şoförü',1700,4,''],tir:['Tır şoförü',2400,5,''],
depo:['Depo çalışanı',380,3,''],forklift:['Forklift operatörü',520,3,''],mekanik:['Mekanik ustası',800,3,''],planlama:['Rota planlama uzmanı',1300,4,''],
tren:['Tren operatörü',4200,6,''],kaptan:['Gemi kaptanı',5200,6,''],pilot:['Kargo pilotu',7000,4,''],yonetici:['Lojistik yöneticisi',3000,5,'']};
var AD=['Ahmet','Mehmet','Ayşe','Fatma','Mustafa','Emine','Ali','Hatice','Hüseyin','Zeynep','Hasan','Elif','İbrahim','Meryem','Yusuf','Şerife','Murat','Zehra','Ömer','Sultan','Kemal','Derya','Cem','Selin','Burak','Gizem','Emre','Ebru','Serkan','Pınar','Onur','Tuğçe','Kaan','Melis','Barış','Deniz','Volkan','Sevgi','Tolga','Nazlı'];
var SOYAD=['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Yıldırım','Öztürk','Aydın','Özdemir','Arslan','Doğan','Kılıç','Aslan','Çetin','Kara','Koç','Kurt','Özkan','Şimşek','Polat','Korkmaz','Acar','Tekin','Güneş','Bozkurt','Aksoy','Taş','Erdem','Uçar'];
// Depolar: [ad, fiyat, günlük gider, palet kapasitesi, aşama, palet başı günlük gelir, gereken: çalışan/forklift, koşul, açıklama]
var DEPOLAR={
kucuk:{ad:'Küçük paket deposu',f:32000,g:220,kap:60,as:3,gel:19,isci:1,fork:0,a:'İlde kurye işlerini %15 artırır.'},
sehir:{ad:'Şehir dağıtım merkezi',f:210000,g:1100,kap:260,as:4,gel:21,isci:3,fork:1,a:'Şehir içi işler +%20, yükleme süresi −%25.'},
buyuk:{ad:'Büyük lojistik deposu',f:1250000,g:5200,kap:1200,as:5,gel:23,isci:8,fork:3,a:'Şehirler arası işler +%25.'},
soguk:{ad:'Soğutmalı depo',f:1900000,g:9800,kap:700,as:5,gel:52,isci:6,fork:2,a:'Soğuk zincir ödülleri +%15.'},
konteyner:{ad:'Konteyner terminali',f:9500000,g:36000,kap:5200,as:6,gel:27,isci:16,fork:8,kos:'tren',a:'Tren aktarma gideri −%40.'},
liman:{ad:'Liman deposu',f:26000000,g:90000,kap:11000,as:7,gel:29,isci:26,fork:14,kos:'liman',a:'Gemi aktarma gideri −%40, liman geliri.'},
hava:{ad:'Havalimanı kargo merkezi',f:42000000,g:130000,kap:3600,as:8,gel:118,isci:24,fork:10,kos:'hava',a:'Hava aktarma gideri −%40.'},
otomatik:{ad:'Otomatik dağıtım tesisi',f:78000000,g:150000,kap:16000,as:8,gel:31,isci:6,fork:0,a:'Robotlu; az personelle tam verim.'}};
// Rakipler tamamen kurgusaldır (gerçek firmalar yalnızca müşteri olarak yer alır).
var RAKIP_AD=['Boğazhat Taşımacılık','Anadolu Kervanı','Yıldıray Kargo','Mavişerit Nakliyat','Ege Rüzgârı Lojistik','Karadeniz Kanat','Toroslu Taşıma','Altın Pusula Lojistik','Hızır Kurye Ağı','Güneydoğu Köprü','İpekşerit Lojistik','Kuzey Yıldızı Kargo','Beşyol Nakliyat','Çınaraltı Dağıtım','Doruk Hat','Efsane Kurye','Fenerhat Denizcilik','Gökkuşak Kargo','Horasan Yolları','Irmak Lojistik','Kale Taşımacılık','Lale Ekspres','Marmaray Yolu Nakliye','Nehirhan Lojistik','Ovalı Kamyonculuk','Pamukkale Sevkiyat','Rota34 Dağıtım','Sahil Konteyner','Tuna-Ege Taşıma','Ulukervan Global','Vadi Lojistik','Zirve Atlas Kargo','Okyanus Halkası','Kutup Hattı Freight','Atlas Meridyen'];
// Başarımlar: [ad, açıklama, ölçüt, hedef, gizli]
var BASARIM=[
['İlk Pedal','İlk teslimatını tamamla','teslim',1],['Isınma Turu','10 teslimat','teslim',10],['Mahallenin Kuryesi','50 teslimat','teslim',50],['Yorulmaz','200 teslimat','teslim',200],['Binlik','1.000 teslimat','teslim',1000],['Beş Binlik','5.000 teslimat','teslim',5000],['On Binler','20.000 teslimat','teslim',20000],
['Direksiyon Başında','25 teslimatı kendin sür','manuel',25],['Usta Şoför','100 teslimatı kendin sür','manuel',100],['Efsane Şoför','500 teslimatı kendin sür','manuel',500],
['Dakik','20 teslimatı zamanında yap','zamaninda',20],['Saat Gibi','200 zamanında teslimat','zamaninda',200],['Kusursuz','25 hasarsız teslimat','hasarsiz',25],['Pamuk Eller','250 hasarsız teslimat','hasarsiz',250],
['Tetris Ustası','10 kez 95+ yükleme puanı','mukemmelyuk',10],['Yükleme Sanatçısı','75 kez 95+ yükleme puanı','mukemmelyuk',75],['Çok Duraklı','10 çoklu rota tamamla','coklu',10],['Dağıtım Dehası','100 çoklu rota','coklu',100],
['İlk Bin','1.000 TL nakit','nakit',1000],['Yüz Bin','100.000 TL nakit','nakit',1e5],['Milyoner','1 milyon TL nakit','nakit',1e6],['Yüz Milyon','100 milyon TL nakit','nakit',1e8],['Milyarder','1 milyar TL nakit','nakit',1e9],
['Değer Artışı','Net servet 500.000 TL','servet',5e5],['Büyük Oyuncu','Net servet 50 milyon TL','servet',5e7],['Zirve Sermaye','Net servet 5 milyar TL','servet',5e9],
['İkinci Teker','2 araca sahip ol','filo',2],['Küçük Filo','5 araç','filo',5],['Büyük Filo','20 araç','filo',20],['Dev Filo','60 araç','filo',60],
['Elektrikli Gelecek','3 elektrikli araç','elektrikli',3],['Raylar Senin','İlk trenini al','tren',1],['Denize Açıl','İlk gemini al','gemi',1],['Gökyüzü','İlk hava aracını al','ucak',1],['Dört Element','Kara, ray, deniz ve havada araç','cesit',4],
['Koleksiyoncu','1 nadir araç','nadir',1],['Müze Müdürü','5 nadir araç','nadir',5],
['İlk İstihdam','Bir çalışan işe al','calisan',1],['Kadro Kuruldu','10 çalışan','calisan',10],['Büyük Aile','50 çalışan','calisan',50],['Usta Yetiştiren','Bir çalışanı 10. seviyeye çıkar','ustacalisan',10],
['Dört Duvar','İlk depo','depo',1],['Depo Ağı','6 depo','depo',6],['Terminal Beyi','20.000 palet kapasite','kapasite',20000],
['Komşu İl','2 ilde faaliyet','il',2],['Bölgesel','10 ilde faaliyet','il',10],['Yarı Yol','41 ilde faaliyet','il',41],['81 İl Tamam','81 ilde faaliyet','il',81],['Yedi Bölge','7 coğrafi bölgede faaliyet','bolge',7],
['Pasaport','İlk uluslararası teslimat','disteslim',1],['Dünya Vatandaşı','15 farklı ülkeye teslimat','ulke',15],['Beş Kıta','5 kıtaya teslimat','kita',5],
['Zincir Halkası','İlk çoklu taşıma zinciri','zincir',1],['Zincir Ustası','50 çoklu taşıma','zincir',50],
['Söz Senettir','Bir düzenli sözleşmeyi tamamla','sozlesme',1],['Güvenilir Ortak','20 sözleşme','sozlesme',20],
['Çıraklıktan Ustalığa','Bir aracı tam geliştir','tamgelistir',1],['Borçsuz','Bir krediyi kapat','kredi',1],
['İlk On','Sıralamada ilk 10','sira',10],['Zirve','Sıralamada 1. ol','sira',1],['Birleşme','Bir rakibi satın al','satinalma',1],['Konsolidasyon','8 rakibi satın al','satinalma',8],
// gizli
['Gece Kuşu','Gece 25 teslimat','gece',25,1],['Kar Kaplanı','Karda 10 teslimat','karda',10,1],['Fırtına Süvarisi','Fırtınada 5 teslimat','firtinada',5,1],['Kırmızı Işık Affetmez','10 trafik cezası öde','ceza',10,1],['Uzun Yol','Toplam 100.000 km','km',1e5,1],['Dünya Turu','Toplam 1 milyon km','km',1e6,1],['Zar Zor','Kasada 10 TL’nin altına düşüp toparlan','dip',1,1],['Bayram Mesaisi','Bayram döneminde 15 teslimat','bayram',15,1],['Boğaz Geçişi','İstanbul’da 30 teslimat','istanbul',30,1],['Yakıtsız Kaldım','Yolda yakıtın bitsin','yakitsiz',1,1],['Karar Adamı','30 olayda karar ver','karar',30,1],['Yıl Dönümü','122 oyun günü','gun',122,1]
];
