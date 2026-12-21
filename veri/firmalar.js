// Firma veri tabanı — genişletmek için satır ekleyin.
// [ad, tür, sektör, [üretim/merkez il plakaları; boş = ülke geneli], not]
// Yalnızca firma ADI müşteri olarak geçer; logo kullanılmaz, şube adresi verilmez. Teslimat noktaları temsilîdir.
// 21.12.2026'da basından doğrulananlar: DHL eCommerce, Borusan Lojistik, Ekol, Getir, Uber Eats, Petrol Ofisi (not alanı dolu satırlar).
// Diğer adlar ve üretim illeri genel bilgiye dayanır, tek tek doğrulanmadı.
var FIRMALAR=[
// ulusal marketler
['BİM','market','perakende',[]],['A101','market','perakende',[]],['ŞOK','market','perakende',[]],['Migros','market','perakende',[]],
['CarrefourSA','market','perakende',[]],['File Market','market','perakende',[34,6,16,41]],['Tarım Kredi Kooperatif Market','market','perakende',[]],
['Bizim Toptan','market','toptan',[]],['Metro Türkiye','market','toptan',[34,6,35,7,16,1]],
// yerel/bölgesel marketler
['Hakmar','market','perakende',[34,41]],['Çağrı Market','market','perakende',[34]],['Onur Market','market','perakende',[34,59]],
// kargo ve lojistik (alt yüklenici işi verirler)
['Yurtiçi Kargo','kargo','kargo',[]],['Aras Kargo','kargo','kargo',[]],['DHL eCommerce','kargo','kargo',[],'Eski adı MNG Kargo; 22.05.2025’te ad değişti'],
['Sürat Kargo','kargo','kargo',[]],['PTT Kargo','kargo','kargo',[]],['Trendyol Express','kargo','e-ticaret kargosu',[]],['HepsiJET','kargo','e-ticaret kargosu',[]],
['Borusan Lojistik','kargo','kontrat lojistiği',[34,16,41],'Borusan Tedarik, CEVA Logistics’e devredildi'],
['Ekol Lojistik','kargo','uluslararası',[34,41,35,33],'Uluslararası taşımacılık birimi DFDS’ye devredildi'],
['Netlog Lojistik','kargo','gıda lojistiği',[34,6,35]],['Mars Logistics','kargo','uluslararası',[34,41]],['Horoz Lojistik','kargo','kontrat lojistiği',[34,16,6]],['Omsan Lojistik','kargo','ağır taşıma',[34,41,67]],
// e-ticaret ve yemek
['Trendyol','eticaret','pazaryeri',[]],['Hepsiburada','eticaret','pazaryeri',[]],['n11','eticaret','pazaryeri',[]],['Amazon Türkiye','eticaret','pazaryeri',[]],
['Getir','yemek','hızlı teslimat',[],'Teslimat işi Uber’e devredildi (2026)'],['Yemeksepeti','yemek','yemek',[]],['Uber Eats','yemek','yemek',[],'Trendyol Go’nun yeni markası'],
// sanayi
['TOGG','sanayi','otomotiv',[16]],['Tofaş','sanayi','otomotiv',[16]],['Ford Otosan','sanayi','otomotiv',[41,26]],['Oyak Renault','sanayi','otomotiv',[16]],['Hyundai Türkiye','sanayi','otomotiv',[41]],['Toyota Türkiye','sanayi','otomotiv',[54]],['Mercedes-Benz Türk','sanayi','otomotiv',[68,34]],['TürkTraktör','sanayi','tarım makinesi',[6,54]],
['Arçelik','sanayi','elektronik',[26,6,14,45,59]],['Vestel','sanayi','elektronik',[45]],
['Şişecam','sanayi','cam',[33,39,16,26,6]],['Erdemir','sanayi','metal',[67]],['İsdemir','sanayi','metal',[31]],['Kardemir','sanayi','metal',[78]],
['Petkim','sanayi','kimya',[35]],['Tüpraş','sanayi','akaryakıt',[41,35,71,72]],
['Ülker','sanayi','gıda',[34,6,41,70]],['Eti','sanayi','gıda',[26,11]],['Sütaş','sanayi','süt',[16,68,35,12]],['Pınar','sanayi','süt',[35,26,63]],['Torku','sanayi','gıda',[42]],['Çaykur','sanayi','gıda',[53]],['Fiskobirlik','sanayi','gıda',[28]],['Banvit','sanayi','gıda',[10]],
['İstikbal','sanayi','mobilya',[38]],['Bellona','sanayi','mobilya',[38]],['Doğtaş','sanayi','mobilya',[17]],['Sanko','sanayi','tekstil',[27]],['Merinos','sanayi','tekstil',[27]],
// akaryakıt ve şarj ağları (yakıt alımında indirim anlaşması yapılabilir)
['Petrol Ofisi','yakit','akaryakıt',[],'bp istasyonlarını devraldı (2025)'],['Opet','yakit','akaryakıt',[]],['Shell','yakit','akaryakıt',[]],['TotalEnergies','yakit','akaryakıt',[],'Ağustos 2026 haberlerine göre marka değişikliği gündemde'],['Aytemiz','yakit','akaryakıt',[]],['Türkiye Petrolleri','yakit','akaryakıt',[]],
// temsilî (kurgusal/genel) müşteri türleri
['Bireysel müşteri','bireysel','hane',[]],['Mahalle lokantası','restoran','yemek',[]],['Pide salonu','restoran','yemek',[]],['Ev yemekleri dükkânı','restoran','yemek',[]],['Dönerci','restoran','yemek',[]],['Mahalle bakkalı','yerel','perakende',[]],['Semt eczanesi','yerel','sağlık',[]],['Çiçekçi','yerel','hediyelik',[]],['Mobilya mağazası','magaza','mobilya',[]],['Beyaz eşya bayii','magaza','elektronik',[]],['İnternet mağazası','magaza','e-ticaret',[]],['Sanayi sitesi esnafı','yerel','sanayi',[]],['OSB üreticisi','uretici','sanayi',[]],['Üretici kooperatifi','uretici','tarım',[]],['İnşaat firması','uretici','inşaat',[]],['İhracatçı firma','ihracat','dış ticaret',[]],['İthalatçı firma','ihracat','dış ticaret',[]]
];
