// DOM Elemanları
const malzemeForm = document.getElementById('malzemeForm');
const malzemeListesi = document.getElementById('malzemeListesi');
const malzemeTablosu = document.getElementById('malzemeTablosu');
const bosListe = document.getElementById('bosListe');
const loading = document.getElementById('loading');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const cancelBtn = document.getElementById('cancelBtn');
const closeBtn = document.querySelector('.close');

// Modal kontrolü
closeBtn.onclick = () => {
  editModal.style.display = 'none';
};

cancelBtn.onclick = () => {
  editModal.style.display = 'none';
};

window.onclick = (event) => {
  if (event.target == editModal) {
    editModal.style.display = 'none';
  }
};

// Malzemeleri API'den getir
async function malzemeleriYukle() {
  try {
    loading.style.display = 'block';
    malzemeTablosu.style.display = 'none';
    bosListe.style.display = 'none';

    const response = await fetch('/api/malzeme');
    if (!response.ok) throw new Error('Veri alınamadı');

    const malzemeler = await response.json();
    loading.style.display = 'none';

    if (malzemeler.length === 0) {
      bosListe.style.display = 'block';
      malzemeTablosu.style.display = 'none';
      return;
    }

    malzemeListesi.innerHTML = '';
    malzemeler.forEach((malzeme) => {
      const satir = document.createElement('tr');
      const tarih = new Date(malzeme.giris_tarihi).toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });

      satir.innerHTML = `
        <td>${malzeme.id}</td>
        <td><strong>${malzeme.isim}</strong></td>
        <td class="price">₺${malzeme.fiyat.toFixed(2)}</td>
        <td>${malzeme.detaylar || '-'}</td>
        <td class="date">${tarih}</td>
        <td>
          <div class="action-buttons">
            <button class="btn btn-success" onclick="duzenleAc(${malzeme.id})">Düzenle</button>
            <button class="btn btn-danger" onclick="sil(${malzeme.id})">Sil</button>
          </div>
        </td>
      `;
      malzemeListesi.appendChild(satir);
    });

    malzemeTablosu.style.display = 'table';
  } catch (error) {
    console.error('Hata:', error);
    loading.innerHTML = '<span style="color: red;">Veri yüklenirken hata oluştu!</span>';
  }
}

// Yeni malzeme ekle
malzemeForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const isim = document.getElementById('isim').value.trim();
  const fiyat = parseFloat(document.getElementById('fiyat').value);
  const detaylar = document.getElementById('detaylar').value.trim();

  if (!isim || isNaN(fiyat) || fiyat < 0) {
    alert('Lütfen geçerli değerler girin!');
    return;
  }

  try {
    const response = await fetch('/api/malzeme', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        isim,
        fiyat,
        detaylar: detaylar || null
      })
    });

    if (!response.ok) throw new Error('Malzeme eklenemedi');

    const yeniMalzeme = await response.json();
    console.log('Malzeme eklendi:', yeniMalzeme);

    // Formu temizle
    malzemeForm.reset();

    // Listeyi yenile
    malzemeleriYukle();
  } catch (error) {
    console.error('Hata:', error);
    alert('Malzeme eklenirken hata oluştu!');
  }
});

// Düzenleme için modal aç
async function duzenleAc(id) {
  try {
    const response = await fetch(`/api/malzeme/${id}`);
    if (!response.ok) throw new Error('Malzeme bulunamadı');

    const malzeme = await response.json();

    document.getElementById('editId').value = malzeme.id;
    document.getElementById('editIsim').value = malzeme.isim;
    document.getElementById('editFiyat').value = malzeme.fiyat;
    document.getElementById('editDetaylar').value = malzeme.detaylar || '';

    editModal.style.display = 'block';
  } catch (error) {
    console.error('Hata:', error);
    alert('Malzeme yüklenirken hata oluştu!');
  }
}

// Malzemeyi güncelle
editForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('editId').value;
  const isim = document.getElementById('editIsim').value.trim();
  const fiyat = parseFloat(document.getElementById('editFiyat').value);
  const detaylar = document.getElementById('editDetaylar').value.trim();

  if (!isim || isNaN(fiyat) || fiyat < 0) {
    alert('Lütfen geçerli değerler girin!');
    return;
  }

  try {
    const response = await fetch(`/api/malzeme/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        isim,
        fiyat,
        detaylar: detaylar || null
      })
    });

    if (!response.ok) throw new Error('Güncelleme başarısız');

    console.log('Malzeme güncellendi');
    editModal.style.display = 'none';
    malzemeleriYukle();
  } catch (error) {
    console.error('Hata:', error);
    alert('Güncelleme sırasında hata oluştu!');
  }
});

// Malzemeyi sil
async function sil(id) {
  if (!confirm('Bu malzemeyi silmek istediğinizden emin misiniz?')) {
    return;
  }

  try {
    const response = await fetch(`/api/malzeme/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Silme başarısız');

    console.log('Malzeme silindi');
    malzemeleriYukle();
  } catch (error) {
    console.error('Hata:', error);
    alert('Silme sırasında hata oluştu!');
  }
}

// Sayfa yüklendiğinde malzemeleri getir
window.addEventListener('DOMContentLoaded', () => {
  malzemeleriYukle();
});
