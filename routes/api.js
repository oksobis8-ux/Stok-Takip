const express = require('express');
const router = express.Router();
const db = require('../db');

function compactIds(callback) {
  db.serialize(() => {
    db.run('BEGIN TRANSACTION', (err) => {
      if (err) {
        return callback(err);
      }

      db.all('SELECT id, isim, fiyat, detaylar, giris_tarihi FROM malzeme ORDER BY id', [], (err, rows) => {
        if (err) {
          return db.run('ROLLBACK', () => callback(err));
        }

        const existingRows = rows.map((row, index) => ({
          id: index + 1,
          isim: row.isim,
          fiyat: row.fiyat,
          detaylar: row.detaylar,
          giris_tarihi: row.giris_tarihi
        }));

        db.run('CREATE TABLE IF NOT EXISTS malzeme_temp (id INTEGER PRIMARY KEY, isim TEXT NOT NULL, fiyat REAL NOT NULL, detaylar TEXT, giris_tarihi DATETIME)', (err) => {
          if (err) {
            return db.run('ROLLBACK', () => callback(err));
          }

          const insertTemp = db.prepare('INSERT INTO malzeme_temp (id, isim, fiyat, detaylar, giris_tarihi) VALUES (?, ?, ?, ?, ?)');
          let inserted = 0;

          const finalizeInsert = (insertErr) => {
            if (insertErr) {
              return insertTemp.finalize(() => db.run('ROLLBACK', () => callback(insertErr)));
            }
            inserted += 1;
            if (inserted === existingRows.length) {
              insertTemp.finalize((err) => {
                if (err) {
                  return db.run('ROLLBACK', () => callback(err));
                }

                db.run('DELETE FROM malzeme', (err) => {
                  if (err) {
                    return db.run('ROLLBACK', () => callback(err));
                  }

                  db.run('INSERT INTO malzeme (id, isim, fiyat, detaylar, giris_tarihi) SELECT id, isim, fiyat, detaylar, giris_tarihi FROM malzeme_temp ORDER BY id', (err) => {
                    if (err) {
                      return db.run('ROLLBACK', () => callback(err));
                    }

                    db.run('DROP TABLE malzeme_temp', (err) => {
                      if (err) {
                        return db.run('ROLLBACK', () => callback(err));
                      }
                      db.run('COMMIT', callback);
                    });
                  });
                });
              });
            }
          };

          if (existingRows.length === 0) {
            insertTemp.finalize((err) => {
              if (err) {
                return db.run('ROLLBACK', () => callback(err));
              }
              db.run('DELETE FROM malzeme', (err) => {
                if (err) {
                  return db.run('ROLLBACK', () => callback(err));
                }
                db.run('DROP TABLE malzeme_temp', (err) => {
                  if (err) {
                    return db.run('ROLLBACK', () => callback(err));
                  }
                  db.run('COMMIT', callback);
                });
              });
            });
            return;
          }

          existingRows.forEach((row) => {
            insertTemp.run([row.id, row.isim, row.fiyat, row.detaylar, row.giris_tarihi], finalizeInsert);
          });
        });
      });
    });
  });
}

// Tüm malzemeleri getir
router.get('/malzeme', (req, res) => {
  db.all(`
    SELECT * FROM malzeme ORDER BY giris_tarihi DESC
  `, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Belirli bir malzemeyi getir
router.get('/malzeme/:id', (req, res) => {
  const { id } = req.params;
  db.get(`
    SELECT * FROM malzeme WHERE id = ?
  `, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Malzeme bulunamadı' });
    }
    res.json(row);
  });
});

// Yeni malzeme ekle
router.post('/malzeme', (req, res) => {
  const { isim, fiyat, detaylar } = req.body;

  if (!isim || fiyat === undefined) {
    return res.status(400).json({ error: 'İsim ve fiyat gerekli' });
  }

  db.all(`
    SELECT id FROM malzeme ORDER BY id
  `, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const existingIds = new Set(rows.map((row) => row.id));
    let nextId = 1;

    while (existingIds.has(nextId)) {
      nextId += 1;
    }

    db.run(`
      INSERT INTO malzeme (id, isim, fiyat, detaylar)
      VALUES (?, ?, ?, ?)
    `, [nextId, isim, fiyat, detaylar || null], function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id: nextId,
        isim,
        fiyat,
        detaylar: detaylar || null,
        giris_tarihi: new Date().toISOString()
      });
    });
  });
});

// Malzeme güncelle
router.put('/malzeme/:id', (req, res) => {
  const { id } = req.params;
  const { isim, fiyat, detaylar } = req.body;

  if (!isim || fiyat === undefined) {
    return res.status(400).json({ error: 'İsim ve fiyat gerekli' });
  }

  db.run(`
    UPDATE malzeme
    SET isim = ?, fiyat = ?, detaylar = ?
    WHERE id = ?
  `, [isim, fiyat, detaylar || null, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Malzeme bulunamadı' });
    }
    res.json({ id, isim, fiyat, detaylar: detaylar || null });
  });
});

// Malzeme sil
router.delete('/malzeme/:id', (req, res) => {
  const { id } = req.params;

  db.run(`
    DELETE FROM malzeme WHERE id = ?
  `, [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Malzeme bulunamadı' });
    }

    compactIds((compactErr) => {
      if (compactErr) {
        return res.status(500).json({ error: compactErr.message });
      }
      res.json({ message: "Malzeme başarıyla silindi ve ID'ler sıkıştırıldı" });
    });
  });
});

module.exports = router;
