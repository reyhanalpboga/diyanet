import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ProfilKarti from './components/ProfilKarti.jsx'

function App() {
  const [count, setCount] = useState(0)
  const [activeTab, setActiveTab] = useState("Hakkımda")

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
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

        <button
        type="button"
        className="counter"
        onClick={() => setCount((currentCount) => currentCount - 1)}  >
        Azalt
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


    <div>
      {activeTab === "Hakkımda" && <p>Ben Reyhan Alpboğa.</p>}
      {activeTab === "Öğrendiklerim" && (
        <p>React, props ve useState öğreniyorum.</p>
      )}
      {activeTab === "Hedef" && (
        <p>React ile etkileşimli sayfalar geliştirmek.</p>
      )}
    </div>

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
