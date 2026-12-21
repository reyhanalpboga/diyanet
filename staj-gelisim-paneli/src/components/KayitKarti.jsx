function KayitKarti({ baslik, konu, durum }) {
  const durumSiniflari = {
  Bekliyor: "status-pending",
  "Devam ediyor": "status-progress",
  Tamamlandı: "status-done",
  }

  return (
    <li className="record-card">
      <h3>{baslik}</h3>
      <p>{konu}</p>
      <p>
        Durum: <span className={`status-badge ${durumSiniflari[durum]}`}>{durum}</span>
      </p>
      {durum === "Tamamlandı" && <span>Bitti</span>}
    </li>
  )
}

export default KayitKarti    
    