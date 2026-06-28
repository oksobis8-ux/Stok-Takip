# Stok Takip Uygulaması - Geliştirme Talimatları

## Proje Özeti
Node.js, Express ve SQLite kullanılarak geliştirilmiş, malzeme envanter yönetimi için web tabanlı bir stok takip sistemi.

## Teknoloji Stack
- Backend: Node.js + Express.js
- Veritabanı: SQLite3
- Frontend: HTML5, CSS3, Vanilla JavaScript

## Temel Özellikler
- CRUD işlemleri (Ekleme, Okuma, Güncelleme, Silme)
- Otomatik ID ve giriş tarihi
- RESTful API
- Responsive web arayüzü
- Real-time veri senkronizasyonu

## Dosya Yapısı
```
.
├── server.js          # Express sunucusu
├── db.js             # SQLite konfigürasyonu
├── routes/api.js     # API endpoints
├── public/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── package.json
└── README.md
```

## Başlangıç Komutları
```bash
npm install
npm start       # Sunucuyu başlat
npm run dev     # Geliştirme modu (nodemon)
```

## API Endpoints
- GET /api/malzeme - Tüm malzemeleri listele
- GET /api/malzeme/:id - Belirli malzemeyi getir
- POST /api/malzeme - Yeni malzeme ekle
- PUT /api/malzeme/:id - Malzemeyi güncelle
- DELETE /api/malzeme/:id - Malzemeyi sil

## Veritabanı Şeması
```
malzeme table:
- id (INTEGER, PRIMARY KEY)
- isim (TEXT, NOT NULL)
- fiyat (REAL, NOT NULL)
- detaylar (TEXT)
- giris_tarihi (DATETIME, DEFAULT NOW)
```

## Geliştirme Notları
- SQLite veritabanı otomatik olarak `database.sqlite` adıyla oluşturulur
- Sunucu varsayılan olarak port 3000'de çalışır
- Frontend dosyaları `/public` klasöründe bulunur
- Tüm API yanıtları JSON formatındadır
