# SudoVivo Sudoku · eraysercan

## GitHub Pages

1. Mevcut sürümü Git geçmişinde sakla. Web ZIP dosyasını aç ve içindeki dosyaları sudoku deposunun yayın köküne yükle. index.html doğrudan kökte kalsın. ZIP dosyasını yükleme.
2. Aynı isimli dosyaları güncelle. Başka dosyaları ve varsa CNAME dosyanı silme.
3. Yayın tamamlanınca açık oyun sekmelerini kapatıp yeniden aç. Tarayıcı verilerini temizlemek yerel kayıtları siler. Aynı tarayıcı ve site adresindeki eski kayıtlar okunur.
4. ☰ → Profil → Oyuncu merkezi üzerinden profil, avatar, seri ve temaları aç. İlk klasik zaferin o gün 10 XP kazandırır. Seri boyunca günlük ödül 5 XP artarak 40 XP’ye ulaşır. Diğer türlerde kazanılan XP ayrı tutulur. Klasik ödüller cihazın yerel gününe göre verilir.
5. İlk zafer İris, hatasız zafer Lagün, üç günlük seri Kehribar temasını açar. Mevcut rozetler de geçerlidir. Hayatta Kalma’da ses açıksa son 30 saniyeye girildiğinde bir kez iki ton çalar. Hareket azaltma tercihi ceza animasyonunu kapatır.

İlk çevrimiçi ziyaretten ve önbellek kurulduktan sonra klasik oyun ve diğer Sudoku türleri çevrimdışı çalışabilir. Dünya sıralaması, haftalık sıralı turnuva, canlı 1v1 ve bulut yedeği için sunucu bağlantısı gerekir. Sunucu olmadan haftalık antrenman oynanabilir. diğer Sudoku türleri ve oyuncu merkezinde Türkçe ile İngilizce arayüz bulunur. Diğer dillerde İngilizce gösterilir.

## Çevrimiçi bağlantı

Tüm kaynak paketinde KURULUM.md ve server klasörü bulunur. Sunucuyu ayrı yayınladıysan bu web paketindeki config.js dosyasında ranking değerini örneğin "https://api.sudovivo.com/api" yap. Sondaki /api bölümünü koru, sona eğik çizgi ekleme. Bu örnek bir adrestir. Sunucuda SITE_ORIGIN değerini sitenin tam kökenine ayarla. GitHub Pages örneği https://eraysercan.github.io şeklindedir. Sonuna /sudoku/ ekleme.

Klasik kayıtlarla diğer türlerin kayıtları farklıdır. Alan adı değişimi kendiliğinden kayıt taşımaz. Taşınmadan önce iki adreste de aynı sunucuya erişim sağlayıp eski adreste bulut yedeği oluştur ve yeni adreste geri yükle. Gizli kodu başkalarıyla paylaşma. Aynı anda bir oyun sekmesi kullan.

Marka, sayfa adresleri ve ücretsiz PDF mevcut GitHub Pages adresine göre hazırlanmıştır. Alan adı değişirse canonical, sitemap, PDF ve paylaşım adreslerini denetle. Kitaplıkta ücretsiz örnek bulunur. Reklam, ödeme ve ücretli kitap dağıtımı kapalıdır.

## Ücretsiz oyun

Gizlilik sayfası gizlilik.html, kullanım koşulları kosullar.html içindedir. Her sayfada bağlantıları bulunur. İlk girişte takma adı atlayabilirsin. Veri kopyası JSON biçimindedir ve otomatik geri yükleme dosyası olarak kullanılmaz. Yerel silme işlemi sunucu verilerini silmez.

Yayın öncesinde eraysercan proje kimliğini, GitHub Issues bağlantısının çalıştığını ve barındırma ayarlarını kontrol et. Özel başvurular için proje e-postası oluştuğunda iki sayfanın da Türkçe ve İngilizce iletişim bölümlerini güncelle. Veri sorumlusunun hukuken gerekli kimlik ve iletişim bilgilerini doğrula. Özel başvurularda kamuya açık GitHub gönderilerinden kişisel veri isteme.

Bu sürüm oyun içi reklam, ödeme veya ziyaretçi ölçümü içermez. Bricolage Grotesque yerel sunulur. Fontsource 5.3.2 üzerinden sağlanan dosyalara FONT-LICENSE.txt eşlik eder. GitHub Pages, güvenlik amacıyla IP adresi kaydeder. Başka bir sağlayıcıya geçişte veya oyun sunucusunu açmadan önce sağlayıcıları, sunucuların ülkelerini, saklama sürelerini, veri aktarımı güvencelerini ve geçerli hukuki dayanakları gizlilik bildirimine yansıt. Bu belgeler hukuki uygunluk garantisi vermez.

## Yeni seçenekler

☰ → Oyna → Modlar

- Sonsuz mod Kolay, Orta, Zor ve Uzman sırasıyla ilerler, ardından yeni Uzman tablolarıyla sürer. Kör Sudoku’da doğru girilen rakamlar üç saniye sonra gizlenir. Tek hatada ilk yanlış turu bitirir. Zaman saldırısında beş dakika boyunca doğru doldurulan kareler sayılır. Ek modlarda ipucu ve otomatik not kapalıdır. Klasiğe dön seçeneği yarım kalan kayıt içindir.
- Fotoğraftan Sudoku bölümünde kamerayı veya galeriyi seç. Özellikle iyi aydınlatılmış, karşıdan çekilmiş, basılı tabloları kullan. Tahta tam kadrajda değilse sol üst, sağ üst, sağ alt ve sol alt köşelere sırayla dokun. Okunan rakamları kontrol et. Yanlış kareyi seçip düzelt. Yalnızca tek çözümü doğrulanan tablolar açılır. El yazısı ve gölgeli ya da eğik fotoğraflarda düzeltme gerekebilir.
- Klasik ipucunu açmak bir hakkı kullanır. Satır, sütun veya kutuda tek aday yoksa çözüm doğrulamasına dayalı öneri verir. İstersen öneriyi uygula.
- Gelişim ve tekrar bölümünde 3 günlük görev, 5 basamaklı kişisel aylık lig, son 7 günlük süre grafiği, aylık rozetler ve son oyunun en fazla 450 rakam değişikliği görünür. Not ve imleç hareketleri kayda girmez. Lig XP’si diğer XP’lerden ayrıdır. Ayda bir gün seri otomatik korunur.
- Oyun ayarlarında sol el düzeni, renk dışında şekil işaretleri, odak, tam ekran, ses seviyesi, titreşim ve tamamlanan rakamları gizleme seçenekleri vardır. Tam ekran ve titreşim tarayıcı desteğine bağlıdır.
- Günlük site hatırlatması klasik oyun sayfası açıkken çalışır. Tarayıcı arka plan işlemlerini durdurabilir. Site kapalıyken bildirim almak için .ics dosyasını takvimine aktar ve takvim bildirimlerini aç. İçe aktarılan etkinlik takvimden silinir.

☰ → Profil → Oyuncu merkezi

Sunucu bağlıysa Arkadaşlar bölümünde kodunu paylaşabilirsin. Karşılıklı istek gerekmez. Eklediğin kodlara yerel ad verip son 29 günün tamamlanan sıralı turlarını ve en iyi sürelerini görebilirsin. 4, 8 ve 16 kişilik özel turnuvalar tek tablo üzerinde hız yarışıdır. Davet linkini paylaş. Oda dolunca sayaç başlar. Sunucunun ilk doğruladığı tam çözüm kazanır. Tek kişi kalırsa galibiyet ona geçer. Açık odaların süresi iki saattir.

## Açılış ve Keşfet

Açılış aynı sekmede bir kez gösterilir. Dokunarak atlayabilirsin. Azaltılmış hareket tercihinde ve doğrudan davetlerde gösterilmez. ☰ → Keşfet → Görünüm ve açılış içinden kapatabilir, rakam tipini ve boyutları değiştirebilirsin. Saat teması cihaz saatine göre 07.00 ve 19.00'da değişir.

- Journey 500 tek çözümlü tablodan oluşur. Her 125 seviyede zorluk yükselir. Her 25 seviyede madalya, her 100 seviyede tema açılır.
- Dünya bulmacası tüm cihazlarda aynı UTC günü için aynıdır. Hafta sonu etkinliği cumartesi ve pazar UTC boyunca aynı zor tabloyu sunar.
- Koç son beş klasik turun sonuçlarına dayalı kurallarla seviye önerir. Hata alıştırmaları son 20 yanlış rakamı kullanır. Teknik akademisinde örnek adaylar üzerinden Naked Pair, X-Wing ve Swordfish çalışılır.
- Hayalet rakip, ipucusuz normal oyunlardaki en hızlı başarılı kaydını aynı tahta üzerinde karşılaştırır. Sayaç yanında kendi ilerlemen ve o saniyedeki rekor ilerlemen görünür.
- Bulmaca oluşturucuda rakamları gir, doğrula, yıldızla kaydet veya bağlantıyı gönder. Arşiv en son 150 tamamlanmış ana tahta kaydını ve favorileri tutar. Özel bir tablo açmadan önce varsa devam eden ek modun kaydının değişeceğini unutma. Klasik kayıt ayrıdır.
- Raporlar bu güncellemeden itibaren ana tahtada geçen süreyi ve rakam girişlerini ölçer. Diğer türlerdeki turlar ayrı tutulur. Wrapped mevcut takvim yılını gösterir. PNG kartını indirip paylaşabilirsin.
- Klasik tahtanın temel kontrolleri 22 dil seçeneği sunar. Ayrıntılı sayfalar ve yeni bölümler Türkçe ve İngilizce gösterilir. Menüdeki bağlantı göstergesi cihazın bildirdiği durumdur, oyun sunucusunun erişilebilirliğini garanti etmez.

Sunucu bağlıysa Oyuncu Merkezi’nde Birlikte çöz, Profil ve ligler ile özel oda seyirci bağlantısı kullanılabilir. Ortak oyunda doğru rakamlar iki oyuncuya da işlenir. Ülke seçimi isteğe bağlıdır. Seçimden sonraki haftalık sıralı sonuçlar ülke tablosuna katılır. Arkadaş ligi pazartesi UTC'den itibaren farklı sıralı tur sayılarını karşılaştırır. Profil bağlantısı arkadaş kodunu içerir. Seyirci linki davetten ayrıdır ve sadece ilerleme gösterir.

## Yeni özelliklere ulaşma

- [Sudoku türleri](plus.html#home) içinde Samurai, Çapraz, Jigsaw, Thermo, Anti-Knight, Sis ve 25×25 oynayabilirsin. Büyük tahtalarda yakınlaştırmayı kullan. 25×25 için 1–9 ve A–P birlikte kullanılır.
- [Vitrin](plus.html#awards) üzerinden 100 başarımın ilerlemesini gör ve üç favorini sabitle. Geliştikçe unvanlar ve çerçeveler açılır.
- [Görünüm](plus.html#design) bölümünde cam efekti, mevsim, rakam animasyonu, tahta, hücre ve simge seçeneklerini dene. Simge değişimi tarayıcıya bağlıdır. Önceden yüklenen bir kısayolu yeniden oluşturman gerekebilir.
- [Yardım](plus.html#help) ve [hesap](plus.html#account) menülerine oyuncu merkezi üzerinden ulaşabilirsin. Ayrıntı ekranları Türkçe ve İngilizce sunulur.
- Rövanş için eşleşme bittikten sonra iki oyuncu da rövanşı seçmeli. Çevrimiçi hizmetler için ayrı sunucu gerekir.
- Eşitleme isteğe bağlıdır. İkinci cihazda aynı özel kodu veya aynı Google hesabını kullan. Kodunu arkadaşlarınla paylaşma. Bir çakışmada hangi kaydın korunacağına karar vermeden önce yerel verilerini dışa aktar. Eski site adresinden başka bir alan adına geçmeden önce de yedek al.
