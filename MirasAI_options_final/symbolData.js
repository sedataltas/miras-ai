// Sembol verileri — anlam, köken, Anadolu örnekleri ve kullanım
const symbolData = {
  "Çift Başlı Kartal": {
    anlam:
      "Gücü, hâkimiyeti ve iki yönlü (doğu-batı / dünyevi-uhrevi) otoriteyi simgeler. Selçuklu sultanının hem siyasi hem de manevi gücünü temsil eden koruyucu bir armadır.",
    koken:
      "Orta Asya bozkır kültürlerinde görülen kartal kültünün, Mezopotamya ve Bizans etkileriyle harmanlanmış hâlidir. Türkler bu sembolü, gök tanrı inancı ve hakanlık otoritesiyle ilişkilendirerek Anadolu’ya taşımışlardır.",
    anadolu:
      "En bilinen örnekler: Konya Kalesi kabartmaları, Sivas Divriği Ulu Camii süslemeleri, Konya ve Kayseri çevresindeki Selçuklu kervansarayları ile taş kapı üstü kabartmaları.",
    kullanim:
      "Saray, kale, kervansaray ve resmi yapılarda devlet arması gibi kullanılır; sultanın koruyucu kuşu olarak güç, adalet ve merkezi otoriteyi vurgular.",
  },
  Ejder: {
    anlam:
      "Kozmik güç, yağmur/bereket ve koruyuculuk; kaos ve düzen arasındaki dengeyi betimler. Çoğu zaman hayat ağacıyla birlikte tasvir edilerek göksel enerjiyi sembolleştirir.",
    koken:
      "Orta Asya şamanik inanışında su ve yer altı ruhlarıyla bağlantılı ejder/imge, Çin ve İran etkileriyle Selçuklu dünyasına taşınmış; Uygur freskleri ve Türkistan çinilerinde erken örnekleri görülmüştür.",
    anadolu:
      "Kubadâbâd Sarayı çinileri, Konya ve çevresindeki saray-köşk kalıntılarında, özellikle Sultan Alâeddin Keykubad devrine ait çini panolarda ejder tasvirleri yer alır.",
    kullanim:
      "Saray çinilerinde ve bazı taç kapı süslemelerinde hayat ağacını koruyan varlık olarak, hükümdarın gücünü ve âlemi düzenleme rolünü vurgulamak için kullanılır.",
  },
  Aslan: {
    anlam:
      "Yiğitlik, cesaret, hükümdarlık ve adalet sembolüdür. Aslan tasvirleri çoğu zaman sultanı, bazen de İslam öncesi bozkır geleneğindeki koruyucu hayvan ruhunu temsil eder.",
    koken:
      "Orta Asya hayvan üslubu geleneğinde yaygın bir motiftir. Türklerin İslamiyet’i kabulünden sonra aslan, hem Kur’an’daki güç-adalet imgeleriyle hem de eski Türk alp tipiyle ilişkilendirilerek yaşatılmıştır.",
    anadolu:
      "Kayseri ve Sivas çevresindeki medrese ve kervansaray cephelerinde, Divriği Ulu Camii taç kapısında, ayrıca mezar taşları ve kale kabartmalarında aslan figürleri görülür.",
    kullanim:
      "Taç kapılarda, köşe kulelerinde ve kitabeler yanında koruyucu figür olarak yer alır; hükümdarın gücünü, düşmana karşı caydırıcı rolünü ve ilahi adaleti simgeler.",
  },
  "Hayat Ağacı": {
    anlam:
      "Evrenin dikey eksenini, gök-yer-yeraltı arasındaki bağı ve sonsuz hayatı simgeler. Dallarında kuşlar, gövdesinde ejder ya da aslan bulunan kompozisyonlar, evrensel düzen fikrini anlatır.",
    koken:
      "Orta Asya ağaç ve dağ kültü, şaman davullarındaki dünya ağacı motifi ve İslam tasavvufundaki ‘ağaç-ı hayat’ anlayışı Selçuklu sanatında birleşmiştir.",
    anadolu:
      "Kubadâbâd Sarayı çinileri, Konya Karatay Medresesi çini panoları, Sivas ve Tokat çevresi mezar taşlarında farklı hayat ağacı üslupları görülür.",
    kullanim:
      "Çini panolarda, mihrap çevresinde ve kitabeye yakın yüzeylerde ilahi rahmeti, cenneti ve nesillerin devamını anlatmak için kullanılır.",
  },
  "Sekiz Köşeli Selçuklu Yıldızı": {
    anlam:
      "Sekiz köşe, cennet kapıları, sekiz erdem veya bütün yönlere yayılan adalet gibi anlamlarla yorumlanır. Geometri üzerinden kurulan kozmik düzen fikrini taşır.",
    koken:
      "Türkistan ve İran bölgesindeki İslam geometrik tezyinat geleneğinin, Orta Asya’dan gelen geometrik düşünceyle birleşmiş hâlidir. Selçuklular bu yıldızı kimlik unsuru gibi sıkça kullanmıştır.",
    anadolu:
      "Selçuklu çinilerinde, halılarda, taç kapı mukarnaslarının arasında, Konya, Sivas, Kayseri ve Tokat çevresindeki medrese ve kervansaray süslemelerinde yaygındır.",
    kullanim:
      "Duvar kaplaması, mihrap bordürü, ahşap kapı ve minber süslemelerinde ritmik olarak tekrar eder; hem estetik hem de metafizik bir düzen duygusu verir.",
  },
  "Siren/Harpi": {
    anlam:
      "Çoğunlukla kadın başlı, kuş gövdeli bir varlık olarak tasvir edilir; bazen kötülük getirici, bazen de uyarıcı ve koruyucu ara varlık olarak yorumlanır.",
    koken:
      "Kökleri Yunan ve Yakın Doğu mitolojisindeki siren/harpi figürlerine dayanır. Ancak Selçuklu sanatında Orta Asya hayvan üslubu ile birleşerek yeni bir anlam kazanmıştır; Mehmet Önder’in Kubadâbâd Sarayı harpi tasvirleri üzerine çalışmasında, bu figürün Orta Asya kökenli unsurlarla yeniden yorumlandığı vurgulanır.",
    anadolu:
      "En belirgin örnekleri, Beyşehir Kubadâbâd Sarayı çinilerinde ve bazı saray köşk kalıntılarında görülür; kuş gövdeli, kadın başlı yaratıklar şeklinde işlenmiştir.",
    kullanim:
      "Özellikle saray çinilerinde, kenar bordürlerinde veya köşelerde yer alarak hükümdarı kötücül güçlere karşı uyaran/koruyan bir ara varlık olarak kullanılır; aynı zamanda dönemin kültürel etkileşimini ve mitolojik çeşitliliğini yansıtır.",
  },
};
