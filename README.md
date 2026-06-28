# Stok Takip Uygulaması

Malzeme envanter yönetimi için Node.js, Express ve SQLite ile geliştirilmiş web tabanlı bir stok takip sistemidir.

## Özellikler

-  **Malzeme Ekleme**: Yeni malzeme adı, fiyat ve detaylarıyla ekleyin
-  **Malzeme Listeleme**: Tüm malzemeleri tarihine göre sıralanmış şekilde görüntüleyin
-  **Malzeme Güncelleme**: Mevcut malzemelerin bilgilerini düzenleyin
-  **Malzeme Silme**: İstenmeyen malzemeleri silin
-  **Otomatik ID**: Her malzemeye otomatik olarak ID atanır
-  **Otomatik Tarih**: Malzeme ekleme tarihi otomatik olarak kaydedilir
-  **RESTful API**: Tüm işlemler için REST API endpoints
-  **Responsive UI**: Tüm cihazlarda kullanılabilen arayüz

## Teknoloji Stack

- **Backend**: Node.js + Express.js
- **Veritabanı**: SQLite3
- **Frontend**: HTML5 + CSS3 + JavaScript (Vanilla)

## Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Uygulamayı Başlatın

**Geliştirme Modu (nodemon ile)**:
```bash
npm run dev
```

**Üretim Modu**:
```bash
npm start
```

### 3. Web Arayüzüne Erişin

Tarayıcınızda açın: `http://localhost:3000`

## API Endpoints

### GET /api/malzeme
Tüm malzemeleri getirir.

**Yanıt**:
```json
[
  {
    "id": 1,
    "isim": "Demirçelik Vida",
    "fiyat": 0.50,
    "detaylar": "M8x20 vidası",
    "giris_tarihi": "2026-06-28T10:30:00.000Z"
  }
]
```

### GET /api/malzeme/:id
Belirli bir malzemeyi getirir.

### POST /api/malzeme
Yeni bir malzeme ekler.

**İstek Body**:
```json
{
  "isim": "Malzeme Adı",
  "fiyat": 10.50,
  "detaylar": "Ek bilgiler (isteğe bağlı)"
}
```

### PUT /api/malzeme/:id
Belirli bir malzemeyi günceller.

**İstek Body**:
```json
{
  "isim": "Yeni Adı",
  "fiyat": 15.00,
  "detaylar": "Güncellenmiş detaylar"
}
```

### DELETE /api/malzeme/:id
Belirli bir malzemeyi siler.

## Veritabanı Şeması

```sql
CREATE TABLE malzeme (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  isim TEXT NOT NULL,
  fiyat REAL NOT NULL,
  detaylar TEXT,
  giris_tarihi DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## Proje Yapısı

```
STOK TAKİP/
├── server.js           # Ana sunucu dosyası
├── db.js              # Veritabanı bağlantısı ve başlatması
├── package.json       # Proje bağımlılıkları
├── database.sqlite    # SQLite veritabanı dosyası
├── routes/
│   └── api.js         # API endpoints
├── public/
│   ├── index.html     # Ana HTML sayfası
│   ├── css/
│   │   └── style.css  # Stil dosyası
│   └── js/
│       └── app.js     # İstemci tarafı JavaScript
└── README.md          # Bu dosya
```

## Geliştirme İçin İpuçları

1. **Nodemon Kurma**: Dosya değişikliklerinde otomatik olarak sunucuyu yeniden başlatır
   ```bash
   npm install -g nodemon
   ```

2. **Veritabanını Temizleme**: database.sqlite dosyasını silin ve yeniden başlatın

3. **Console Çıktı**: Tarayıcı geliştirici araçlarını (F12) açarak tüm işlemleri takip edin

## Olası Geliştirmeler

- [ ] Kategori desteği
- [ ] Malzeme arama ve filtreleme
- [ ] Toplu silme işlemi
- [ ] Excel/CSV dışa aktarma
- [ ] Kullanıcı kimlik doğrulaması
- [ ] Malzeme arama geçmişi
- [ ] Raporlama özellikleri

## Lisans

MIT

## Destek

Herhangi bir sorun ile karşılaşırsanız, lütfen bir issue açın.
