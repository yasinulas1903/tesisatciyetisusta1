// Canlıda Cloudflare Worker bağladığında buraya Worker URL'ini yazacaksın (Örn: "https://api.yasinulas.com/api/jobs")
const API_ENDPOINT = "https://yetis-usta-api.yasinulas390.workers.dev/api/jobs";
const STORAGE_KEY = "yetis_usta_jobs_v4";
const LEGACY_KEYS = ["yetis_usta_jobs_v3", "yetis_usta_jobs_v2", "yetis_usta_jobs_v1"];

const GOOGLE_BUSINESS_URL = "https://share.google/ei0J75fByDOobGHvA";
const PHONE_TEL = "+905317740014";
const WHATSAPP_NUMBER = "905317740014";

// Sahadan gerçek önce / sonra uygulamalar ve tüm fotoğraf galerileri
const DEFAULT_JOBS = [
    {
        id: "uyg-full-banyo-tadilati",
        title: "Full Banyo Tadilatı Uygulamamız",
        category: "Banyo & Tadilat",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Nemden yıpranmış eski banyo tamamen söküldü; neme dayanıklı Boardex duvar kaplaması ve yeni PPRC/pis su tesisatı döşenerek modern banyo dolabı, klozet ve duş alanı ile teslim edildi.",
        beforeImg: "assets/images/uygulamalar/full-banyo-tadilati-uygulamamiz-1.jpg",
        afterImg: "assets/images/uygulamalar/full-banyo-tadilati-uygulamamiz-3.jpg",
        beforeLabel: "ÖNCESİ",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/full-banyo-tadilati-uygulamamiz-1.jpg",
                caption: "Tadilat öncesi: Nemlenme, küf ve eski tesisat sebebiyle yıpranmış mevcut banyo."
            },
            {
                src: "assets/images/uygulamalar/full-banyo-tadilati-uygulamamiz-2.jpg",
                caption: "Kırım ve altyapı: Tüm temiz ve pis su boruları yenilendi, duvarlar neme dayanıklı Boardex levha ile hazırlandı."
            },
            {
                src: "assets/images/uygulamalar/full-banyo-tadilati-uygulamamiz-3.jpg",
                caption: "Teslim aşaması: Yeni seramik kaplama, dolaplı lavabo, klozet ve duş bataryası montajı tamamlandı."
            }
        ]
    },
    {
        id: "uyg-banyoda-koklu-degisim",
        title: "Banyoda Köklü Değişim",
        category: "Banyo & Tadilat",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Kaba sıva ve su yalıtım aşamasından başlanarak gömme rezervuar, çift lavabolu dolap, gold armatürler ve temperli cam duşakabin montajıyla baştan sona lüks banyo dönüşümü.",
        beforeImg: "assets/images/uygulamalar/banyoda-koklu-degisim1.jpg",
        afterImg: "assets/images/uygulamalar/banyoda-koklu-degisim5.jpg",
        beforeLabel: "ALTYAPI",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/banyoda-koklu-degisim1.jpg",
                caption: "Sıva ve yalıtım: Duvar içi temiz su çıkışları oluşturuldu ve zemin su izolasyonu yapıldı."
            },
            {
                src: "assets/images/uygulamalar/banyoda-koklu-degisim2.jpg",
                caption: "Tesisat hazırlığı: Banyo duvar ve zemin hatları seramik döşemeye hazır hale getirildi."
            },
            {
                src: "assets/images/uygulamalar/banyoda-koklu-degisim3.jpg",
                caption: "Gömme rezervuar montajı: Asma klozet şasesi terazili şekilde duvar içine sabitlendi."
            },
            {
                src: "assets/images/uygulamalar/banyoda-koklu-degisim4.jpg",
                caption: "Final görünümü: Çift lavabolu banyo dolabı, aydınlatmalı aynalar ve cam duşakabin kurulumu tamamlandı."
            },
            {
                src: "assets/images/uygulamalar/banyoda-koklu-degisim5.jpg",
                caption: "Detay çekim: Gold profilli duşakabin, asma klozet ve batarya montajları sızdırmazlık testiyle teslim edildi."
            }
        ]
    },
    {
        id: "uyg-yetis-tadilat-tamirat",
        title: "Yetiş Tesisat Tadilat ve Tamirat Uygulaması",
        category: "Banyo & Tadilat",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Yıpranmış eski WC ve lavabo alanı tamamen söküldü; çift gömme rezervuar ve pis su gider hattı sıfırdan döşenerek modern ve hijyenik bir kullanım alanına dönüştürüldü.",
        beforeImg: "assets/images/uygulamalar/yetis-tesisat-tadilat-tamirat1.jpg",
        afterImg: "assets/images/uygulamalar/yetis-tesisat-tadilat-tamirat3.jpg",
        beforeLabel: "ÖNCESİ",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/yetis-tesisat-tadilat-tamirat1.jpg",
                caption: "Tadilat öncesi: Eski fayanslar, açık tesisat ve yıpranmış vitrifiye grubunun ilk durumu."
            },
            {
                src: "assets/images/uygulamalar/yetis-tesisat-tadilat-tamirat2.jpg",
                caption: "Altyapı yenileme: İki adet gömme rezervuar şasesi ve tüm temiz-pis su boruları sıfırdan döşendi."
            },
            {
                src: "assets/images/uygulamalar/yetis-tesisat-tadilat-tamirat3.jpg",
                caption: "Tamamlanmış hali: Modern asma klozet, çanak lavabo, ayna ve cam kapı montajıyla tertemiz teslimat."
            }
        ]
    },
    {
        id: "uyg-full-banyo-tamirat",
        title: "Full Banyo Tamirat ve Tadilat Uygulamamız",
        category: "Banyo & Tadilat",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Zemin gider hatları, gömme rezervuar altyapısı ve geniş ebat seramik uygulaması sonrası siyah çerçeveli duşakabin ve asma klozet montajıyla anahtar teslim banyo yenileme.",
        beforeImg: "assets/images/uygulamalar/full-banyo-tamirat-tadilat-uygulamamiz-2.jpg",
        afterImg: "assets/images/uygulamalar/full-banyo-tamirat-tadilat-uygulamamiz-3.jpg",
        beforeLabel: "UYGULAMA",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/full-banyo-tamirat-tadilat-uygulamamiz-1.jpg",
                caption: "Zemin giderleri: Banyo taban eğimi ve yer süzgeci/duş gideri bağlantıları özenle yerleştirildi."
            },
            {
                src: "assets/images/uygulamalar/full-banyo-tamirat-tadilat-uygulamamiz-2.jpg",
                caption: "Duvar kaplama ve rezervuar: Gömme rezervuar ve duvar tesisatı seramik altına gizlendi."
            },
            {
                src: "assets/images/uygulamalar/full-banyo-tamirat-tadilat-uygulamamiz-3.jpg",
                caption: "Bitmiş banyo: Siyah profilli duşakabin, asma klozet, LED ayna ve banyo dolabı montajı tamamlandı."
            }
        ]
    },
    {
        id: "uyg-kombi-montaji",
        title: "Her Türlü Kombi Montajı",
        category: "Petek & Kombi",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Balkon, mutfak dolabı içi veya kombi odalarında yoğuşmalı kombi montajı, doğalgaz hattı, yerden ısıtma ve petek kollektörü bağlantıları yönetmeliğe uygun ve estetik şekilde yapılır.",
        beforeImg: "assets/images/uygulamalar/her-turlu-kombi-montaji4.jpg",
        afterImg: "assets/images/uygulamalar/her-turlu-kombi-montaji6.jpg",
        beforeLabel: "KOLLEKTÖR",
        afterLabel: "KOMBİ MONTAJI",
        photos: [
            {
                src: "assets/images/uygulamalar/her-turlu-kombi-montaji1.jpg",
                caption: "Balkon dolabı içi kombi montajı: Alt kalorifer, sıcak su ve sarı doğalgaz hattı bağlantıları düzenli biçimde yapıldı."
            },
            {
                src: "assets/images/uygulamalar/her-turlu-kombi-montaji2.jpg",
                caption: "Duvar tipi kombi kurulumu: Balkon alanında PPRC tesisat boruları gönyeli ve kelepçeli olarak döşendi."
            },
            {
                src: "assets/images/uygulamalar/her-turlu-kombi-montaji3.jpg",
                caption: "Mutfak dolabı içi montaj: Dolap ölçülerine uygun, erişimi kolay ve temiz görünümlü kombi montajı."
            },
            {
                src: "assets/images/uygulamalar/her-turlu-kombi-montaji4.jpg",
                caption: "Kollektör ve vana grubu: Her hat için ayrı küresel vana ve yerden ısıtma/petek kollektörü bağlantısı."
            },
            {
                src: "assets/images/uygulamalar/her-turlu-kombi-montaji5.jpg",
                caption: "Yoğuşmalı kombi ve baca bağlantısı: Hermetik baca eğimi ve alt filtre/vana grubu montajı tamamlandı."
            },
            {
                src: "assets/images/uygulamalar/her-turlu-kombi-montaji6.jpg",
                caption: "Kombi ve alt tesisat bütünlüğü: Gaz vanası, pislik tutucu ve kollektör hattı basınç testinden geçirildi."
            }
        ]
    },
    {
        id: "uyg-mutfak-lavabo-gider-tamirat",
        title: "Mutfak Lavabo Gider Problemleri Tamiratları",
        category: "Tıkanıklık Açma",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Mutfak evyesi altında koku yapan, tıkanan veya su sızdıran eski gider boruları ve süzgeçler sökülerek koku önleyici yeni sifon ve duvar hattı sızdırmazlık bağlantıları yapıldı.",
        beforeImg: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari3.jpg",
        afterImg: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari5.jpg",
        beforeLabel: "ARIZALI HAT",
        afterLabel: "YENİ SİFON",
        photos: [
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari1.jpg",
                caption: "Eski sifon sökümü: Granit evye altında tıkanıklık ve koku yapan eski gider parçası söküldü."
            },
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari2.jpg",
                caption: "Evye süzgeç temizliği: Conta değişimi öncesi evye tahliye yuvasındaki kireç ve yağ birikintileri temizlendi."
            },
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari3.jpg",
                caption: "Duvar çıkışı arızası: Tezgah altında duvar girişinden sızıntı yapan eski gider bağlantısı tespit edildi."
            },
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari4.jpg",
                caption: "Tıkalı evye süzgeci: Su gitmeyen ve taşmaya neden olan evye süzgeci tamirata hazırlandı."
            },
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari5.jpg",
                caption: "Yeni U-sifon kurulumu: Koku önleyici sifon ve bulaşık makinesi gider bağlantısı sızdırmaz şekilde monte edildi."
            },
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gider-problemleri-tamiratlari6.jpg",
                caption: "Teslim kontrolü: Evye altı gider hattı ve duvar contası su akışı testi yapılarak sorunsuz teslim edildi."
            }
        ]
    },
    {
        id: "uyg-dus-mutfak-klozet-musluk",
        title: "Duş Musluğu, Mutfak Bataryası, Klozet Gizli Musluğu Onarım ve Yenileme",
        category: "Tamir & Montaj",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Duvar içinde kırılan veya kireçten sıkışan eski batarya bağlantıları özel aparatlarla çıkarılıp yenilendi; siyah duş seti, pirinç mutfak bataryası ve gizli musluk montajları tamamlandı.",
        beforeImg: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme6.jpg",
        afterImg: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme1.jpg",
        beforeLabel: "ARIZA",
        afterLabel: "YENİLENMİŞ",
        photos: [
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme1.jpg",
                caption: "Siyah fonksiyonel duş seti: Termostatik/tuşlu modern duş bataryası ve raylı sistem montajı tamamlandı."
            },
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme2.jpg",
                caption: "Pirinç mutfak bataryası: Tezgah üstü yeni nesil döner başlıklı mutfak bataryası sızdırmaz olarak takıldı."
            },
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme3.jpg",
                caption: "Banyo dolabı ve armatür: Asma lavabo dolabı, LED ayna ve lavabo bataryası montajı bitirildi."
            },
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme4.jpg",
                caption: "Arızalı eski batarya: Gövdeden su kaçıran ve kartuşu bozulan eski batarya yerinden söküldü."
            },
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme5.jpg",
                caption: "Duş başlığı ve spiral değişimi: Kireçten tıkanan duş hortumu ve başlığı yeni contalarla yenilendi."
            },
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme6.jpg",
                caption: "Duvar içi kırık bağlantı: Seramik içinde kırılıp kalan eski dişli uzatma fayansa zarar verilmeden çıkarıldı."
            },
            {
                src: "assets/images/uygulamalar/dus-muslugu-mutfak-bataryasi-klozet-gizli-muslugu-onarim-ve-yenileme7.jpg",
                caption: "Bağlantı onarımı: Duvar içi musluk yuvası temizlenip yeni bağlantı parçasıyla sızdırmaz hale getirildi."
            }
        ]
    },
    {
        id: "uyg-gomme-rezervuar-ic-takim",
        title: "Gömme Rezervuar ve Alafranga Klozetlerin Arızaları ve İç Takım Değişimleri",
        category: "Tamir & Montaj",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Sürekli su kaçıran gömme rezervuar iç takımları, arızalı şamandıralar, arka körük/gider sızıntıları ve taharet bağlantıları kırmadan veya lokal müdahaleyle kalıcı olarak onarıldı.",
        beforeImg: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri7.jpg",
        afterImg: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri9.jpg",
        beforeLabel: "ARIZA TESPİTİ",
        afterLabel: "TESLİMAT",
        photos: [
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri1.jpg",
                caption: "Gömme rezervuar paneli: Basma butonu arkasındaki mekanizma ve iç takım parçaları kontrol edildi."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri2.jpg",
                caption: "Şamandıra arızası: Kireçlenip su kesmeyen eski doldurma grubu tespit edilerek söküldü."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri3.jpg",
                caption: "Yeni iç takım montajı: Alafranga klozet haznesine sessiz çalışan yeni şamandıra ve boşaltma grubu takıldı."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri4.jpg",
                caption: "Körük bağlantı kaçağı: Klozet arkasındaki su sızıntısının kaynağı noktasal olarak belirlendi."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri5.jpg",
                caption: "Taharet nozulu kontrolü: Klozet içi taharet su girişi ve conta bağlantısı yenilendi."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri6.jpg",
                caption: "Arka gider ve fleks sökümü: Sızıntı yapan sertleşmiş klozet çıkış contası sökülerek yenisiyle değiştirildi."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri7.jpg",
                caption: "Duvar içi boru onarımı: Gömme rezervuarın duvar içindeki taharet ve besleme hattı onarıldı."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri8.jpg",
                caption: "Gövde ve çıkış ayarı: Gömme rezervuar hazne yuvası ve atık su ağzı sızdırmazlık kontrolünden geçirildi."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-alafranga-klozetlerin-arizalari-ve-ic-takim-degisimleri9.jpg",
                caption: "Sorunsuz teslimat: Klozet montajı ve temizlik tamamlanarak su kaçırmayan sessiz çalışma sağlandı."
            }
        ]
    },
    {
        id: "uyg-gomme-rezervuarli-klozet",
        title: "Gömme Rezervuarlı Klozet Uygulaması",
        category: "Tamir & Montaj",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Mevcut duvara gömme rezervuar şasesi ve su bağlantısı entegre edilip seramik kaplama sonrası asma klozet ve krom basma butonu montajı temiz işçilikle tamamlandı.",
        beforeImg: "assets/images/uygulamalar/gomme-rezervuarli-klozet-uygulamasi-1.jpg",
        afterImg: "assets/images/uygulamalar/gomme-rezervuarli-klozet-uygulamasi-2.jpg",
        beforeLabel: "ÖNCESİ",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/gomme-rezervuarli-klozet-uygulamasi-1.jpg",
                caption: "Rezervuar montajı: Duvar yuvası açılarak gömme rezervuar gövdesi, pis su ve temiz su bağlantıları yapıldı."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuarli-klozet-uygulamasi-2.jpg",
                caption: "Bitmiş uygulama: Mermer desenli seramik kaplama ardından asma klozet ve basma paneli monte edildi."
            }
        ]
    },
    {
        id: "uyg-gomme-taharet-degisimi",
        title: "Gömme Rezervuar Klozetin Taharet Musluk Değişimi",
        category: "Tamir & Montaj",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Duvar içinde kalan ve kapatmayan arızalı ankastre taharet musluğu seramiğe zarar verilmeden çıkarıldı, yeni krom rozetli gizli taharet musluğu takıldı.",
        beforeImg: "assets/images/uygulamalar/gomme-rezervuar-klozetin-taharet-musluk-degisimi-1.jpg",
        afterImg: "assets/images/uygulamalar/gomme-rezervuar-klozetin-taharet-musluk-degisimi-2.jpg",
        beforeLabel: "ÖNCESİ",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-klozetin-taharet-musluk-degisimi-1.jpg",
                caption: "Arızalı valf: Kireçten dolayı boşa dönen ve sızdıran eski taharet musluğu iç gövdesi açığa çıkarıldı."
            },
            {
                src: "assets/images/uygulamalar/gomme-rezervuar-klozetin-taharet-musluk-degisimi-2.jpg",
                caption: "Yeni musluk montajı: Parlak krom yeni ankastre taharet musluğu ve rozeti sızdırmaz şekilde monte edildi."
            }
        ]
    },
    {
        id: "uyg-taharet-muslugu-degisimi",
        title: "Taharet Musluğu Değişimi",
        category: "Tamir & Montaj",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Kolu kırılan veya su damlatan ankastre taharet musluğu iç mekanizmasıyla birlikte yenilenerek sorunsuz açma-kapama ve şık bir görünüm sağlandı.",
        beforeImg: "assets/images/uygulamalar/taharret-muslugu-degisimi1.jpg",
        afterImg: "assets/images/uygulamalar/taharret-muslugu-degisimi2.jpg",
        beforeLabel: "ÖNCESİ",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/taharret-muslugu-degisimi1.jpg",
                caption: "Kırık parça tespiti: Kolu kopan ve işlevini yitiren eski taharet musluğu mekanizması söküldü."
            },
            {
                src: "assets/images/uygulamalar/taharret-muslugu-degisimi2.jpg",
                caption: "Yeni taharet musluğu: Dayanıklı yeni krom musluk takılarak basınç ve sızdırmazlık kontrolü yapıldı."
            }
        ]
    },
    {
        id: "uyg-bina-hidrofor",
        title: "Bina Hidrofor Bağlantısı",
        category: "Tamir & Montaj",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Su deposu içi şamandıra (flatör) montajından Etna hidrofor pompa kurulumu, genleşme tankı, çekvalf ve bina ana dağıtım kollektörü bağlantısına kadar komple sistem kurulumu.",
        beforeImg: "assets/images/uygulamalar/bina-hidrofor-baglantisi3.jpg",
        afterImg: "assets/images/uygulamalar/bina-hidrofor-baglantisi1.jpg",
        beforeLabel: "DEPO HATTI",
        afterLabel: "HİDROFOR",
        photos: [
            {
                src: "assets/images/uygulamalar/bina-hidrofor-baglantisi1.jpg",
                caption: "Hidrofor kurulumu: Etna hidrofor ve genleşme tankı emiş-basma PPRC hatları ve çekvalf ile bağlandı."
            },
            {
                src: "assets/images/uygulamalar/bina-hidrofor-baglantisi2.jpg",
                caption: "Vana ve basınç düzeni: Bina ana çıkış vanası, manometre ve titreşim önleyici kaide montajı tamamlandı."
            },
            {
                src: "assets/images/uygulamalar/bina-hidrofor-baglantisi3.jpg",
                caption: "Depo şamandıra sistemi: Su deposu içi dolum şamandırası ve emiş bağlantısı taşma önleyecek şekilde ayarlandı."
            }
        ]
    },
    {
        id: "uyg-ciller-sogutma",
        title: "Çiller Sistemi Soğutma Tesisatı",
        category: "Petek & Kombi",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Endüstriyel ve ticari alanlar için chiller (çiller) soğutma ünitesi PPRC borulama, sirkülasyon hattı, vana grubu ve kontrol panosu bağlantı uygulamaları.",
        beforeImg: "assets/images/uygulamalar/ciller-sistemi-sogutma-tesisati1.jpg",
        afterImg: "assets/images/uygulamalar/ciller-sistemi-sogutma-tesisati3.jpg",
        beforeLabel: "BORULAMA",
        afterLabel: "KURULUM",
        photos: [
            {
                src: "assets/images/uygulamalar/ciller-sistemi-sogutma-tesisati1.jpg",
                caption: "Chiller tesisat bağlantısı: Soğutma üniteleri arası PPRC gidiş-dönüş boruları ve vana grubu döşendi."
            },
            {
                src: "assets/images/uygulamalar/ciller-sistemi-sogutma-tesisati2.jpg",
                caption: "Kontrol ve hat düzeni: Pompa bağlantıları, kesme vanaları ve teknik pano çevresi tesisatı düzenlendi."
            },
            {
                src: "assets/images/uygulamalar/ciller-sistemi-sogutma-tesisati3.jpg",
                caption: "Sistem teslimi: Chiller soğutma grubunun boru montajı ve sızdırmazlık kontrolleri tamamlandı."
            }
        ]
    },
    {
        id: "uyg-bina-atik-su-gider",
        title: "Bina Atık Su Gider Problemlerinin Giderilmesi",
        category: "Tıkanıklık Açma",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Bina bodrum ve otopark tavanlarında eğim bozukluğu, çatlama veya ek yeri ayrılması nedeniyle sızıntı yapan ana atık su gider boruları doğru eğim ve kelepçelerle yenilendi.",
        beforeImg: "assets/images/uygulamalar/bina-atik-su-gider-problemlerinin-giderilmesi-1.jpg",
        afterImg: "assets/images/uygulamalar/bina-atik-su-gider-problemlerinin-giderilmesi-3.jpg",
        beforeLabel: "TAVAN HATTI",
        afterLabel: "YENİLENDİ",
        photos: [
            {
                src: "assets/images/uygulamalar/bina-atik-su-gider-problemlerinin-giderilmesi-1.jpg",
                caption: "Dikey iniş bağlantısı: Tavandan geçen bina atık su borularındaki ek yeri ve kelepçe düzeni yenilendi."
            },
            {
                src: "assets/images/uygulamalar/bina-atik-su-gider-problemlerinin-giderilmesi-2.jpg",
                caption: "Yatay gider eğimi: Tıkanma ve geri tepmeyi önlemek için tavan altı gider hattına doğru akış eğimi verildi."
            },
            {
                src: "assets/images/uygulamalar/bina-atik-su-gider-problemlerinin-giderilmesi-3.jpg",
                caption: "Ana kolektör dönüşü: Çatal ve açık dirsek bağlantıları sızdırmazlık contalarıyla sağlamlaştırıldı."
            }
        ]
    },
    {
        id: "uyg-lavabo-pompa-tavandan",
        title: "Lavabo Giderinin Pompa ile Tavandan Atık Hattına Bağlantı Uygulaması",
        category: "Tıkanıklık Açma",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Ana gidere göre düşük kotta kalan zemin/bodrum kat lavabosu için öğütücü tahliye pompası kurularak atık su hattı duvar ve tavandan ana gidere güvenle bağlandı.",
        beforeImg: "assets/images/uygulamalar/lavabo-giderinin-pompa-ile-tavandan-atik-hattina-baglanti-uygulamasi1.jpg",
        afterImg: "assets/images/uygulamalar/lavabo-giderinin-pompa-ile-tavandan-atik-hattina-baglanti-uygulamasi3.jpg",
        beforeLabel: "POMPA HATTI",
        afterLabel: "TAVAN GEÇİŞİ",
        photos: [
            {
                src: "assets/images/uygulamalar/lavabo-giderinin-pompa-ile-tavandan-atik-hattina-baglanti-uygulamasi1.jpg",
                caption: "Tahliye pompası kurulumu: Düşük kotlu alan için zemin tahliye pompası ve dikey basma borusu monte edildi."
            },
            {
                src: "assets/images/uygulamalar/lavabo-giderinin-pompa-ile-tavandan-atik-hattina-baglanti-uygulamasi2.jpg",
                caption: "Duvar tesisat çıkışı: Lavabo temiz su ve pompa bağlantı noktası duvar içine sıva altı olarak hazırlandı."
            },
            {
                src: "assets/images/uygulamalar/lavabo-giderinin-pompa-ile-tavandan-atik-hattina-baglanti-uygulamasi3.jpg",
                caption: "Tavandan yatay hat: Pompadan basılan atık hat kelepçeli ve eğimli borulama ile ana gidere ulaştırıldı."
            }
        ]
    },
    {
        id: "uyg-mutfak-lavabo-gideri-uygulamasi",
        title: "Mutfak Lavabo Gideri Uygulaması",
        category: "Tıkanıklık Açma",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Yeni kurulan mutfak ve iş yeri alanlarında uzun mesafeli mutfak lavabo gideri ile sıcak-soğuk su hatları doğru akış eğimiyle çekildi.",
        beforeImg: "assets/images/uygulamalar/mutfak-lavabo-gideri-uygulamasi-1.jpg",
        afterImg: "assets/images/uygulamalar/mutfak-lavabo-gideri-uygulamasi-2.jpg",
        beforeLabel: "ŞANTİYE HATTI",
        afterLabel: "MONTAJ",
        photos: [
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gideri-uygulamasi-1.jpg",
                caption: "Zemin ve duvar hazırlığı: Geniş mutfak alanı için yeni tesisat güzergahı planlandı ve boru hattı çekildi."
            },
            {
                src: "assets/images/uygulamalar/mutfak-lavabo-gideri-uygulamasi-2.jpg",
                caption: "Eğimli gider hattı: Duvar boyunca kelepçeli mutfak lavabo gideri ve temiz su hatları sabitlendi."
            }
        ]
    },
    {
        id: "uyg-siva-alti-ankastre-dus",
        title: "Sıva Altı Banyo Ankastre Duş Tesisat Uygulaması",
        category: "Banyo & Tadilat",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Tuğla duvar kırılarak sıva altı ankastre duş mikseri, tepe duşu ve el duşu yönlendirici gövdesi su terazisiyle yerleştirilip PPRC sıcak-soğuk boru bağlantıları basınç testiyle tamamlandı.",
        beforeImg: "assets/images/uygulamalar/siva-alti-banyo-ankastre-dus-tesisat-uygulamasi.jpg",
        afterImg: "assets/images/uygulamalar/siva-alti-banyo-ankastre-dus-tesisat-uygulamasi.jpg",
        beforeLabel: "UYGULAMA",
        afterLabel: "UYGULAMA",
        singleImage: true,
        photos: [
            {
                src: "assets/images/uygulamalar/siva-alti-banyo-ankastre-dus-tesisat-uygulamasi.jpg",
                caption: "Ankastre duş altyapısı: Sıva altı duş batarya gövdesi terazili olarak duvar içine gömüldü ve basınç testi yapıldı."
            }
        ]
    },
    {
        id: "uyg-yer-suzgeci-derz",
        title: "Yer Süzgeci ve Banyo Tabanına Derz Uygulaması",
        category: "Su Kaçağı",
        location: "İstanbul Anadolu Yakası",
        date: "Gerçek Uygulama",
        description: "Alt kata su sızdıran eski banyo yer süzgeci değiştirildi, tabandaki boşalmış derzler kazınarak su yalıtımlı yeni derz dolgusu uygulandı.",
        beforeImg: "assets/images/uygulamalar/yer-suzgeci-ve-banyo-tabanina-derz-uygulamasi1.jpg",
        afterImg: "assets/images/uygulamalar/yer-suzgeci-ve-banyo-tabanina-derz-uygulamasi2.jpg",
        beforeLabel: "ÖNCESİ",
        afterLabel: "SONRASI",
        photos: [
            {
                src: "assets/images/uygulamalar/yer-suzgeci-ve-banyo-tabanina-derz-uygulamasi1.jpg",
                caption: "Derz ve süzgeç hasarı: Çevresi açılmış, alt kata su kaçıran eski yer süzgeci ve dökülmüş derzler."
            },
            {
                src: "assets/images/uygulamalar/yer-suzgeci-ve-banyo-tabanina-derz-uygulamasi2.jpg",
                caption: "Sızdırmaz teslimat: Yeni yer süzgeci montajı ve tüm banyo tabanına su yalıtımlı derz dolgusu yapıldı."
            }
        ]
    }
];

// Google Haritalar yorum vitrini (js/data.js üzerinden kolayca güncellenebilir)
const GOOGLE_REVIEWS = [
    {
        author: "Serhat Bayar",
        region: "",
        date: "2 hafta önce",
        rating: 5,
        text: "Usta gerçekten işinde çok başarılı herkonuda yardımcı oldu teşekkür ediyorum kendisine..."
    },
    {
        author: "Yalçın İnci",
        region: "",
        date: "2 hafta önce",
        rating: 5,
        text: "Ustam işinin hakkını veren işini temiz yapan nadir bulunan kişii Allah yulunu bahtini açık etsin..."
    },
    {
        author: "Abdurrahman Bayraktar",
        region: "",
        date: "2 ay önce",
        rating: 5,
        text: "Sağolsun ustamız zamanında geldi işinin ehli titiz ve çabucak sorunumuzu çözdü eline sağlık. Tavsiye ederim."
    },
    {
        author: "Sefa Aydın",
        region: "",
        date: "bir ay önce",
        rating: 5,
        text: "Kendisiyle sabah görüştüm, gün içinde bilgilendirme yaptı, işlerinin uzun sürdüğünü ve biraz geç gelebileceğini önceden söyledi. Geldiğinde sorunu hızlıca ve temiz bir şekilde çözdü. İletişimi iyi, işçiliği özenliydi. Memnun kaldım, tavsiye ederim."
    },
    {
        author: "Akif Ozay",
        region: "",
        date: "3 ay önce",
        rating: 5,
        text: "Yetiş ustam elerine sağlık çok güzel olmuş gerçekten yine tam zamanında yaptın ve ömürlük oldu"
    },
    {
        author: "Sezer Türk",
        region: "",
        date: "bir ay önce",
        rating: 5,
        text: "Musluk damlatma sorunu ve duşakabin silikon yenileme işlemi için hizmet aldım. Her iki işlem de özenli ve temiz bir işçilikle tamamlandı. İşini titizlikle ..."
    },
    {
        author: "Pars Soğutma",
        region: "",
        date: "3 ay önce",
        rating: 5,
        text: "Daha önce gelen bir çok ustanın buraya gider olmaz yapılamaz dediği işi yaptı usta. Fabrikamızda dışarıya musluk istedik onuda halletti sağolsun işçiliğinden yana asla gözünüz arkada kalmaz."
    },
    {
        author: "Levent Bahar",
        region: "",
        date: "2 ay önce",
        rating: 5,
        text: "Yetiş ustaya sorunu bildirdik gelip hemen sorunumuzu çözdü damlayan dirseği degistirdi kısa süre içerisinde cok teşekkürler."
    },
    {
        author: "BAYRAM CAN KAYA",
        region: "",
        date: "2 ay önce",
        rating: 5,
        text: "Güzel ve temiz işçilik hizmeti aldık. Teşekkürler"
    },
    {
        author: "Dokunma Yanarsın",
        region: "",
        date: "2 ay önce",
        rating: 5,
        text: "Yetiş usta tam saatinde gelip işini çok güzel ve profesyonel bir şekilde yaptı. Kendisine çok teşekkür ediyorum."
    }
];

function normalizeJob(job) {
    if (!job || typeof job !== "object") return null;

    const rawPhotos = Array.isArray(job.photos) ? job.photos : [];
    const normalizedPhotos = rawPhotos
        .map((p, idx) => {
            if (typeof p === "string") {
                return { src: p, caption: `Fotoğraf ${idx + 1}` };
            }
            if (p && typeof p === "object" && p.src) {
                return {
                    src: p.src,
                    caption: p.caption || (idx === 0 ? (job.beforeLabel || "Öncesi") : (job.afterLabel || "Sonrası"))
                };
            }
            return null;
        })
        .filter(Boolean);

    const beforeImg = job.beforeImg || normalizedPhotos[0]?.src || "";
    const afterImg = job.afterImg || normalizedPhotos[1]?.src || beforeImg;
    const singleImage = Boolean(job.singleImage);

    const photos = normalizedPhotos.length > 0
        ? normalizedPhotos
        : [
            ...(beforeImg ? [{ src: beforeImg, caption: job.beforeLabel || "ÖNCESİ" }] : []),
            ...(!singleImage && afterImg && afterImg !== beforeImg
                ? [{ src: afterImg, caption: job.afterLabel || "SONRASI" }]
                : [])
        ];

    return {
        ...job,
        id: job.id || `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: job.title || "Uygulama",
        category: job.category || "Tamir & Montaj",
        location: job.location || "İstanbul Anadolu Yakası",
        date: job.date || "Yeni Eklendi",
        description: job.description || "",
        beforeImg,
        afterImg,
        beforeLabel: job.beforeLabel || "ÖNCESİ",
        afterLabel: job.afterLabel || "SONRASI",
        singleImage,
        photos
    };
}

function mergeWithDefaults(remoteJobs) {
    const cleanRemote = (Array.isArray(remoteJobs) ? remoteJobs : [])
        .map(normalizeJob)
        .filter(Boolean);
    const seenIds = new Set(cleanRemote.map(j => j.id));
    const defaults = DEFAULT_JOBS
        .map(normalizeJob)
        .filter(j => j && !seenIds.has(j.id));
    return [...cleanRemote, ...defaults];
}

async function getJobs() {
    if (API_ENDPOINT) {
        try {
            const res = await fetch(API_ENDPOINT, { cache: "no-store" });
            if (res.ok) {
                const apiData = await res.json();
                if (Array.isArray(apiData)) {
                    return mergeWithDefaults(apiData);
                }
            }
        } catch (err) {
            console.error("API bağlantı hatası, yerel veriye dönülüyor:", err);
        }
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
        for (const legacyKey of LEGACY_KEYS) {
            const legacyRaw = localStorage.getItem(legacyKey);
            if (!legacyRaw) continue;
            try {
                const customJobs = JSON.parse(legacyRaw).filter(
                    item => typeof item.beforeImg === "string" && item.beforeImg.startsWith("data:")
                );
                if (customJobs.length > 0) {
                    const merged = mergeWithDefaults(customJobs);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
                    return merged;
                }
            } catch (_) { /* ignore malformed legacy data */ }
        }
        const defaults = DEFAULT_JOBS.map(normalizeJob).filter(Boolean);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
        return defaults;
    }

    try {
        const parsed = JSON.parse(saved);
        return mergeWithDefaults(parsed);
    } catch (_) {
        return DEFAULT_JOBS.map(normalizeJob).filter(Boolean);
    }
}

async function saveJob(newJob, adminToken = "") {
    const normalizedNewJob = normalizeJob({
        ...newJob,
        id: newJob?.id || `uyg-${Date.now()}`
    });

    if (API_ENDPOINT) {
        const res = await fetch(API_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${adminToken}`
            },
            body: JSON.stringify(normalizedNewJob)
        });
        if (!res.ok) throw new Error("Sunucuya kaydedilemedi.");
        return normalizeJob(await res.json());
    }

    const jobs = await getJobs();
    jobs.unshift(normalizedNewJob);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
    return normalizedNewJob;
}

async function deleteJob(jobId, adminToken = "") {
    if (API_ENDPOINT) {
        const res = await fetch(`${API_ENDPOINT}/${encodeURIComponent(jobId)}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${adminToken}` }
        });
        if (!res.ok) throw new Error("Silme işlemi başarısız.");
        return;
    }

    const jobs = await getJobs();
    const filtered = jobs.filter(item => item.id !== jobId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}