function Button({ variant = "primary", size = "md", children }) {
  return (
    <button type="button" className={`button ${variant} ${size}`}>
      {children}
    </button>
  )
}

export default Button
