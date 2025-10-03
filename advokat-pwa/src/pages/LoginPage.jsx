// LoginPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("auth", JSON.stringify(user));
      alert(`Selamat datang, ${user.username}!`);
      navigate("/");
    } else {
      alert("Email atau password salah!");
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      {/* Main Content */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <div
          className="card p-4 shadow-sm border-0"
          style={{ maxWidth: "400px", width: "100%" }}
        >
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">⚖️ AdvokatApp</h2>
            <p className="text-muted">Login ke akun Anda</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control border-0 bg-light"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className="form-control border-0 bg-light"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password Anda"
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-semibold"
            >
              Login
            </button>
          </form>

          <p className="mt-4 text-center text-muted">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-primary text-decoration-none fw-semibold"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
