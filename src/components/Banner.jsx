function Banner({ message, ctaText }) {
  return (
    <section className="banner" id="features">
      <div>
        <h2>{message}</h2>
        <p>Build reusable components and clean layouts with React.</p>
      </div>
      <button type="button" className="button outline md">
        {ctaText}
      </button>
    </section>
  )
}

export default Banner
