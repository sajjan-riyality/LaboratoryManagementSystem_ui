function Card({ children, className = "" }) {
  return <div className={`card shadow-sm ${className}`}>{children}</div>;
}

export default Card;
