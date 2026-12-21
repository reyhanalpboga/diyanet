import { useState } from 'react'
import './App.css'
import ProfilKarti from './components/ProfilKarti.jsx'
import KayitKarti from './components/KayitKarti.jsx'

const baslangicKayitlari = [
  { id: 1, baslik: 'React', konu: 'Bileşenleri öğreniyorum', durum: 'Tamamlandı' },
  { id: 2, baslik: 'Props', konu: 'Bileşenlere veri gönderiyorum', durum: 'Tamamlandı' },
  { id: 3, baslik: 'State', konu: 'Değişen bilgiyi tutuyorum', durum: 'Devam ediyor' },
  { id: 4, baslik: 'Sekmeler', konu: 'State ile içerik değiştiriyorum', durum: 'Bekliyor' },
  { id: 5, baslik: 'Kontrollü input', konu: 'Input değerini state’e bağlıyorum', durum: 'Tamamlandı' },
  { id: 6, baslik: 'map ve key', konu: 'Liste elemanlarını gösteriyorum', durum: 'Devam ediyor' },
]

const profilBilgileri = {
  Hakkımda: 'Ben Reyhan Alpboğa. Stajyer Gelişim Paneli üzerinde çalışıyorum.',
  Öğrendiklerim: 'Bileşen, props, state, kontrollü form ve listelemeyi öğreniyorum.',
  Hedef: 'React ile etkileşimli ve düzenli uygulamalar geliştirmek.',
}

const sekmeler = ['Kayıtlar', ...Object.keys(profilBilgileri)]

function App() {
  const [aktifSekme, setAktifSekme] = useState('Kayıtlar')
  const [kayitlar, setKayitlar] = useState(baslangicKayitlari)
  const [form, setForm] = useState({
    baslik: '',
    konu: '',
    durum: 'Bekliyor',
  })
  const [formHatasi, setFormHatasi] = useState('')
  const [formMesaji, setFormMesaji] = useState('')

  const formuGuncelle = (event) => {
    const { name, value } = event.target
    setForm((mevcutForm) => ({ ...mevcutForm, [name]: value }))
    setFormHatasi('')
    setFormMesaji('')
  }

  const kayitEkle = (event) => {
    event.preventDefault()

    const baslik = form.baslik.trim()
    const konu = form.konu.trim()

    if (!baslik || !konu) {
      setFormHatasi('Başlık ve konu alanlarını doldur.')
      return
    }

    const yeniKayit = {
      id: Date.now(),
      baslik,
      konu,
      durum: form.durum,
    }

    setKayitlar((mevcutKayitlar) => [yeniKayit, ...mevcutKayitlar])
    setForm({ baslik: '', konu: '', durum: 'Bekliyor' })
    setFormHatasi('')
    setFormMesaji('Kayıt listeye eklendi.')
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">SG</div>
        <div>
          <p className="eyebrow">REACT ÖĞRENME ALANI</p>
          <h1>Stajyer Gelişim Paneli</h1>
          <p className="page-description">
            Öğrenme kayıtlarını ekle, listele ve profil sekmelerinde kendini tanıt.
          </p>
        </div>
      </header>

      <section className="panel app-panel" aria-label="Öğrenme uygulaması">
        <div className="tab-buttons" role="tablist" aria-label="Uygulama bölümleri">
          {sekmeler.map((sekme) => (
            <button
              key={sekme}
              id={`tab-${sekme}`}
              type="button"
              role="tab"
              aria-selected={aktifSekme === sekme}
              aria-controls="tab-content"
              className={aktifSekme === sekme ? 'active-tab' : ''}
              onClick={() => setAktifSekme(sekme)}
            >
              {sekme}
            </button>
          ))}
        </div>

        <div
          id="tab-content"
          className="tab-content"
          role="tabpanel"
          aria-labelledby={`tab-${aktifSekme}`}
        >
          {aktifSekme === 'Kayıtlar' ? (
            <div className="records-view">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">ÖĞRENME TAKİBİ</p>
                  <h2>Kayıtlarım</h2>
                  <p className="section-description">
                    Formu doldur; yeni kayıt listenin başına eklensin.
                  </p>
                </div>
              </div>

              <form className="record-form" onSubmit={kayitEkle}>
                <div className="form-fields">
                  <label>
                    Kayıt başlığı
                    <input
                      name="baslik"
                      type="text"
                      value={form.baslik}
                      onChange={formuGuncelle}
                      placeholder="Örn. Bileşenler"
                      required
                    />
                  </label>

                  <label>
                    Konu açıklaması
                    <input
                      name="konu"
                      type="text"
                      value={form.konu}
                      onChange={formuGuncelle}
                      placeholder="Ne öğrendiğini kısaca yaz"
                      required
                    />
                  </label>

                  <label>
                    Durum
                    <select name="durum" value={form.durum} onChange={formuGuncelle}>
                      <option>Bekliyor</option>
                      <option>Devam ediyor</option>
                      <option>Tamamlandı</option>
                    </select>
                  </label>
                </div>

                <div className="form-footer">
                  <div aria-live="polite">
                    {formHatasi && <p className="form-message form-error">{formHatasi}</p>}
                    {formMesaji && <p className="form-message form-success">{formMesaji}</p>}
                  </div>
                  <button type="submit" className="button button-primary">
                    Kaydı ekle
                  </button>
                </div>
              </form>

              <div className="list-heading">
                <h2>Öğrenme listesi</h2>
                <span className="record-count">{kayitlar.length} kayıt</span>
              </div>

              {kayitlar.length === 0 ? (
                <p className="empty-state">Henüz kayıt yok. İlk kaydını formdan ekleyebilirsin.</p>
              ) : (
                <ul className="entry-list" aria-label="Öğrenme kayıtları">
                  {kayitlar.map((kayit) => (
                    <KayitKarti
                      key={kayit.id}
                      baslik={kayit.baslik}
                      konu={kayit.konu}
                      durum={kayit.durum}
                    />
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <ProfilKarti
              baslik={aktifSekme}
              aciklama={profilBilgileri[aktifSekme]}
            />
          )}
        </div>
      </section>
    </main>
  )
}

export default App
