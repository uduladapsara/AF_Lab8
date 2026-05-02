function Card({ imageUrl, title, description }) {
  return (
    <article className="card">
      <img src={imageUrl} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default Card
