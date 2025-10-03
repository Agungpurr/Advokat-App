// src/components/UI/Button.jsx
const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  onClick,
  className = "",
  ...props
}) => {
  const baseClass = `btn btn-${variant}`;
  const sizeClass = size !== "md" ? `btn-${size}` : "";
  const disabledClass = disabled || loading ? "disabled" : "";

  return (
    <button
      className={`${baseClass} ${sizeClass} ${disabledClass} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="spinner-border spinner-border-sm me-2" />}
      {children}
    </button>
  );
};

export default Button;
