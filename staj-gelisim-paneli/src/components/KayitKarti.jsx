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
      <p className="record-status">
        Durum <span className={`status-badge ${durumSiniflari[durum]}`}>{durum}</span>
      </p>
      {durum === 'Tamamlandı' && <span className="finished-label">Bitti</span>}
    </li>
  )
}

export default KayitKarti    
    