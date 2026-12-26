# Türk Parasının Tarihi

Bugünkü liradan Göktürk bronzuna 1400 yıl, 57 devlet, 775 para.

Canlı adres: https://turk-parasi-tarihi.celik.dev

- **Dikey zaman çizgisi:** en üstte bugün cebimizdeki paralar var, aşağı indikçe geçmişe gidilir. Her para ilk çıktığı yılda durur, devletin adı üstünde yazar.
- **Filtreler:** devlet seçimi, arama ve iki kutu var. "Diğer Türk devletleri" ve "Hatıra paralar" kutuları kapanınca o paralar çizgiden çıkar. Telefonda bunları "Süz" düğmesi açar.
- **Tek para:** paraya dokununca iki yüzü, hikâyesi, ölçüleri ve bugünkü 1 lirayla boy karşılaştırması açılır.
- **Koyu mod:** sistem ayarını izler, düğmeyle değiştirilir.

## Dosyalar

Derleme adımı yoktur, `index.html` herhangi bir yerel sunucuyla açılır (örneğin `python -m http.server`).

- `index.html`, `style.css`, `app.js`: sayfa, görünüm ve davranış.
- `data.js`: devletler ve paralar. Bir betik üretir, elle düzenlenmez.
- `img/`: her paranın ön (`-a`) ve arka (`-b`) yüzü, `img/k/` küçük boyları.
- `_headers`, `wrangler.jsonc`, `.assetsignore`: Cloudflare yayın ayarları.
- `bump.sh`: CSS ve JS bağlantılarındaki sürüm numarasını yeniler.

## Kaynaklar

Her paranın fotoğraf kaynağı sitede kendi ekranında yazar: World Coin Gallery, banknote.ws, Classical Numismatic Group (CNG), Wikimedia Commons, Darphane, CoinWeek, Türkiye Today, qarakhanid.com ve Özbekistan Merkez Bankası. Cumhuriyet dönemi madeni paralarının yıl, çap ve ağırlıkları Darphane tablolarından alındı.
