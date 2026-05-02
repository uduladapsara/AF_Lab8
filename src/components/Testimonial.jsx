function Testimonial({ quote, name, role, photoUrl }) {
  return (
    <figure className="testimonial">
      <img src={photoUrl} alt={name} />
      <blockquote>{quote}</blockquote>
      <figcaption>
        <strong>{name}</strong>
        <span>{role}</span>
      </figcaption>
    </figure>
  )
}

export default Testimonial
