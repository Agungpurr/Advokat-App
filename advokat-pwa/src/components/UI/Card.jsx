// src/components/UI/Card.jsx
const Card = ({ children, className = "", hover = false, ...props }) => {
  const hoverClass = hover ? "card-hover" : "";

  return (
    <div
      className={`card shadow-sm border-0 ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
