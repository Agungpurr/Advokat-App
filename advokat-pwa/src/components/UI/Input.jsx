// src/components/UI/Input.jsx
const Input = ({ label, error, className = "", ...props }) => {
  return (
    <div className={`form-group ${className}`}>
      {label && <label className="form-label fw-medium">{label}</label>}
      <input
        className={`form-control ${error ? "is-invalid" : ""}`}
        {...props}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
};

export default Input;
