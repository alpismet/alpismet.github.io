# Final B2: varlıklar ve lisanslar

Final B'nin listesi aynen geçerli; Tur 2'de değişen iki satır aşağıda işaretli (açılış ve F-16 medyası). Yeni font, yeni
üçüncü taraf varlık ya da paket eklenmedi.

Sitedeki olgular (kurum, tarih, rol, sayı) `GERCEK-ICERIK.md`'den gelir; denetim tablosu `surec/olgu-denetimi.md`.
Görsellerin tamamı temsili yeniden üretimdir: bu sitenin kendi kodu (three.js sahneleri, HTML ile kurulmuş arayüzler,
kendi oyun prototipleri) ile ya da Birleşim A/B ve Demo 1–3'teki kendi üretimimiz olan medyadan türetildi. Alp'ın gerçek
görsel, video ve ekran kayıtlarından (`malzeme/`, `web/`, `bakilacak*/`) ve referans sitelerden hiçbir dosya alınmadı.
Gerçek kurum logosu, amblem, bayrak, borda numarası veya tanınabilir kişi yok.

## Fontlar (site içine gömülü; dış font isteği yok)

| Font | Kaynak | Lisans | Kullanım |
| --- | --- | --- | --- |
| Zodiak (değişken, normal + italik) | Fontshare, Indian Type Foundry | ITF Free Font License | Başlıklar |
| Switzer (değişken, normal + italik) | Fontshare, Indian Type Foundry | ITF Free Font License | Gövde, arayüz, Motorista yeniden üretimi |
| Supreme (değişken) | Fontshare, Indian Type Foundry | ITF Free Font License | Birkaç küçük arayüz etiketi |
| Anybody (değişken) | Google Fonts deposu, `ofl/anybody` | SIL Open Font License 1.1 | Yalnız oynanabilir prototiplerin içi (`play.html`) |

## HDRI (üçüncü taraf, CC0)

| Varlık | Adres | Nerede |
| --- | --- | --- |
| monochrome_studio_01 (1k) | https://polyhaven.com/a/monochrome_studio_01 | `media/env-studio.hdr`: hangar, dizel motor, taktik harita, F-16 ve telsiz sahnelerinin yansıma ortamı |

## 3B model (üçüncü taraf, MIT) · Paket B, 30 Kasım 2026

| Varlık | Kaynak | Lisans | Nerede |
| --- | --- | --- | --- |
| WebXR Input Profiles `generic-hand` (`left.glb`, `right.glb`; derili el, 25 eklem) | `@webxr-input-profiles/assets` 1.0.20, `dist/profiles/generic-hand/` (depo: https://github.com/immersive-web/webxr-input-profiles, `packages/assets`) | MIT, Copyright (c) 2019 Amazon (paketin `LICENSE.md` dosyası; deponun kökü "aksi belirtilmedikçe" W3C lisansıdır, `assets` paketi MIT'i ayrıca belirtir). Lisans metni dosyaların yanında: `media/milgem/eller/LICENSE.md` | `media/milgem/eller/`: MİLGEM 02 canlı ders sahnesi, eğitmen konsolu ve izleyici ekranı görüntüleri (`view-a/b/c.jpg`), yedek kare dizisi (`seq-lesson/`). Malzeme ve pozlar kendi kodumuz (`kaynak/uretim/milgem/eller.js`) |

## Yazılım (npm)

| Paket | Lisans |
| --- | --- |
| three 0.187.0 (addons: RoundedBoxGeometry, RoomEnvironment, HDRLoader, GLTFLoader dahil) | MIT |
| postprocessing 6.39.6 | Zlib |
| gsap 3.15.1 (ScrollTrigger dahil) | GSAP Standard "No Charge" License |
| lenis 1.3.27 | MIT |
| vite 5.4.21 (yalnız derleme) | MIT |
| playwright-core 1.65.1 (yalnız kayıt ve doğrulama araçları) | Apache-2.0 |

## Medya: hangi vaka, hangi kaynak

| Vaka | Klasör | Kaynak |
| --- | --- | --- |
| Açılış (Tur 2: "The right position") | canlı sahne | Açılış 3'ün anamorfik sahnesi, bu sürüm için yeniden kuruldu (`src/sahne/aci.js`): prosedürel metal parçalar, Final B'nin malzemeleri (`turbofan.js`) ve hangarı. Dışarıdan model, doku ya da görsel yok |
| MİLGEM 6-12 SGTES | `media/milgem/` | Bu final için üretildi: genel gri fırkateyn, köprüüstü yağmurlu cam (About açılışı da bunu kullanır), STOP tipi top kulesi ders sahnesi (Paket B'den beri sayfada canlı, `uretim/milgem/ders.js`; kare dizisi yedek), eğitmen konsolu ve izleyici ekranı (HTML), KULAÇ konsolu (`uretim/milgem/`) |
| Motorista | `media/motorista/` | Bu final için HTML ile yeniden kuruldu (uydurma nötr renkler, düz yazı adı, örnek veri; `uretim/motorista/`); araba çizimleri Paket B'de (30 Kasım 2026) yeniden çizildi: gerçek oranlı, işaretsiz, kendi prosedürel SVG'miz (`uretim/motorista/lib/car.js`) |
| Engine Introduction and Maintenance | `media/dimosag/` | Bu final için: genel sıra tip dizel motor (canlı, `src/sahne/dizel*.js`), VR sınıfı render'ları (`uretim/dimosag/`) |
| Global Champions | `media/pocket-arcade/` | Demo 2 / Birleşim B'nin kendi oynanabilir prototipleri (`src/play/`) ve onların kayıtları; yeni önizleme kareleri onlardan türetildi |
| Mixed Reality Training Product | `media/bites/` | Canlı taktik harita (`src/sahne/atlas-vaka.js`, Birleşim B'den, birimler araziye oturtuldu), genel zeytin rengi telsiz (`uretim/bites/`), ürün diyagramı (SVG) |
| F-16 Trainer Content Authoring | `media/f16/` | Tur 2'de uçak yeniden modellendi ve bütün uçak görselleri yeniden üretildi (`kaynak/uretim/f16/jet.js`): işaretsiz, tek motorlu, kırpık delta kanatlı, karın altı hava alıklı prosedürel jet; amblem, bayrak, numara yok. Tur 3'te gövdeye kokpit açıklığı ve küveti, hava alığına işaretsiz kırmızı yer emniyet kapağı eklendi; uçağın göründüğü bütün medya yeniden üretildi (`kaynak/uretim/f16/yayin.sh`). Ayrı kokpit küveti sahnesi ve yazarlık aracı arayüzü (canlı HTML) Final B'deki gibi |
| TÜMMER | `media/tummer/` | Bu final için: basamaklı mermer ocağı (`uretim/tummer/`), senaryo editörü (adım listesi + önizleme, HTML) |
| Tooling | `media/tooling/` | Bu final için canlı HTML araç pencereleri ve onlardan render edilmiş döngü |
| RL Driving Simulator | `media/rl/` | Birleşim A'nın kendi sürüş simülasyonu kare dizisi (A kamerası) ve Birleşim B / Demo 2 simülasyon kayıtları; nesil sayıları kaldırıldı |

Kullanılmayan eski kurgusal medya (`atlas`, `formwork`, `driftnet`, `dock`, `tidewatch`, `rotorline`) yayından çıkarıldı;
`kaynak/arsiv-medya/` altında duruyor (sitede yok, istenirse silinebilir).
