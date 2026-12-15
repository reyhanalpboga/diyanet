function KayitKarti({ baslik, konu, durum }) {
  return (
    <li className="record-card">
      <h3>{baslik}</h3>
      <p>{konu}</p>
      <p>Durum: {durum}</p>
    </li>
  )
}

export default KayitKarti
