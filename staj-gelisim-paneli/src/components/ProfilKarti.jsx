function ProfilKarti({ baslik, aciklama }) {
  return (
    <article className="profile-note">
      <h3>{baslik}</h3>
      <p>{aciklama}</p>
    </article>
  )
}

export default ProfilKarti