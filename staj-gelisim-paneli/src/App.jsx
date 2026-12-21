import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ProfilKarti from './components/ProfilKarti.jsx'
import KayitKarti from './components/KayitKarti.jsx'

const sabitKayitlar = [
  { id: 1, baslik: "React", konu: "Bileşenleri öğreniyorum", durum: "Tamamlandı" },
  { id: 2, baslik: "Props", konu: "Bileşenlere veri gönderiyorum", durum: "Tamamlandı" },
  { id: 3, baslik: "State", konu: "Değişen bilgiyi tutuyorum", durum: "Devam ediyor" },
  { id: 4, baslik: "Sekmeler", konu: "State ile içerik değiştiriyorum", durum: "Bekliyor" },
  { id: 5, baslik: "Kontrollü input", konu: "Input değerini state'e bağlıyorum", durum: "Tamamlandı" },
  { id: 6, baslik: "map ve key", konu: "Liste elemanlarını gösteriyorum", durum: "Devam ediyor" },
]

function App() {
  const [count, setCount] = useState(0)
  let plainCount = 0
  const [activeTab, setActiveTab] = useState("Hakkımda")
  const [yazi, setYazi] = useState("")
  const [listeBosMu, setListeBosMu] = useState(false)
  const [yukleniyor, setYukleniyor] = useState(false)
  const [kayitlarYuklendi, setKayitlarYuklendi] = useState(false)
  const gosterilecekKayitlar = listeBosMu ? [] : sabitKayitlar
  const tabContents = {
  Hakkımda: "Ben Reyhan Alpboğa.",
  Öğrendiklerim: "React, props ve useState öğreniyorum.",
  Hedef: "React ile etkileşimli sayfalar geliştirmek.",
}



        const arttir = () => {
          setCount(count + 1)
        }

        const azalt = () => {
          setCount(count - 1)
        }

        const kayitlariGetir = () => {
          setKayitlarYuklendi(false)
          setYukleniyor(true)

          setTimeout(() => {
            setYukleniyor(false)
            setKayitlarYuklendi(true)
          }, 1000)
       }

        const duzArttir = () => {
        plainCount = plainCount + 1
}

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Stajyer Gelişim Paneli</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>

<div>

  <p>Count: {count}</p>

  <button type="button" onClick={arttir}>
    Arttır
  </button>
  <br />
  <button type="button" onClick={azalt}>
    Azalt
  </button>
</div>

<p>Düz değişken: {plainCount}</p>

<button type="button" onClick={duzArttir}>
  Düz değişkeni artır
</button>
        
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

          <>
      <h3>Panel Başlığı</h3>
      <p>Panel açıklaması</p>

      <input className="text-input"
        type="text"
        value={yazi}
        onChange={(event) => setYazi(event.target.value)}
      />

      <p>Yazılan: {yazi}</p>

  
      <button
      type="button"
      className="demo-button"
      onClick={kayitlariGetir}
      disabled={yukleniyor}
      >
      Kayıtları getir
    </button>

    <button
      type="button"
      className="demo-button"
      onClick={() => setListeBosMu(!listeBosMu)}
    >
      {listeBosMu ? "Dolu listeyi göster" : "Boş listeyi göster"}
    </button>

      {yukleniyor ? (
        <p>Yükleniyor...</p>
      ) : kayitlarYuklendi ? (
        gosterilecekKayitlar.length === 0 ? (
          <p className="empty-list">Henüz kayıt yok</p>
        ) : (
          <ul className="entry-list">
            {gosterilecekKayitlar.map((kayit) => (
              <KayitKarti
                key={kayit.id}
                baslik={kayit.baslik}
                konu={kayit.konu}
                durum={kayit.durum}
              />
            ))}
          </ul>
        )
      ) : null}

      <div className="tab-buttons">
      <button type="button" className={activeTab === "Hakkımda" ? "active-tab" : ""} onClick={() => setActiveTab("Hakkımda")}>
        Hakkımda
      </button>


      <button type="button" className={activeTab === "Öğrendiklerim" ? "active-tab" : ""} onClick={() => setActiveTab("Öğrendiklerim")}>
        Öğrendiklerim
      </button>

      <button type="button" className={activeTab === "Hedef" ? "active-tab" : ""} onClick={() => setActiveTab("Hedef")}>
        Hedef
      </button>
    </div>


       <p>{tabContents[activeTab]}</p>
       
      <button type="button" className="demo-button">
        Deneme
      </button>
          </>

            
          <ProfilKarti
           baslik="Tailwind kartı"
           aciklama="Tailwind CSS ile kart tasarımını öğreniyorum."
          />

          <ProfilKarti
          baslik="Git commit"
          aciklama="Değişiklikleri anlamlı bir mesajla kaydetmeyi öğrendim."
          />
          
          <ProfilKarti
          baslik="React araştırması"
          aciklama="React bileşenlerinin tekrar kullanılabilirliğini araştırıyorum."
         
          />

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
