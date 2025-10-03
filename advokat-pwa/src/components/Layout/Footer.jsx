// src/components/Layout/Footer.jsx
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5 mt-auto">
      <div className="container">
        <div className="row d-flex justify-content-between">
          <div className="col-lg-5">
            <h3 className="fw-bold text-white">
              <span className="me-2">⚖️</span>
              AdvokatApp
            </h3>
            <p className="text-white-80 mb-4">
              Solusi digital terpercaya untuk mengelola praktik hukum Anda
              dengan efisien dan profesional.
            </p>
            <div className="contact mb-3">
              <div className="text-white-90">
                <span className="me-2">📞</span>
                <span>+62 021-234-567</span>
              </div>
            </div>
            <div className="contact">
              <div className="text-white-90">
                <span className="me-2">✉️</span>
                <span>advokatapp@lawfirm.com</span>
              </div>
            </div>
          </div>

          <div className="col-lg-2 col mt-lg-0 mt-4 d-flex flex-column">
            <h5 className="fw-bold text-white mb-3">Navigasi</h5>
            {/* <Link to="/" className="text-white-80 mb-2 text-decoration-none">
              Beranda
            </Link> */}
            <Link
              to="/jadwal"
              className="text-white-80 mb-2 text-decoration-none"
            >
              Jadwal
            </Link>
            <Link
              to="/berkas"
              className="text-white-80 mb-2 text-decoration-none"
            >
              Feedback
            </Link>
            <Link to="/" className="text-white-80 mb-2 text-decoration-none">
              Kasus
            </Link>
            {/* <Link to="/tentang" className="text-white-80 text-decoration-none">
              Tentang Kami
            </Link> */}
          </div>

          <div className="col-lg-4 mt-lg-0 mt-4">
            <h5 className="fw-bold text-white mb-3">Berlangganan Newsletter</h5>
            <div className="subscribe-section">
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control rounded-0 border-0"
                  placeholder="Email Anda..."
                  aria-label="Email"
                />
                <button className="btn btn-primary rounded-0 text-white px-3">
                  Subscribe
                </button>
              </div>
            </div>
            <div className="social mt-4">
              <h6 className="fw-bold text-white mb-3">Ikuti Kami</h6>
              <div className="social-icons">
                <a href="#" className="text-white me-3" aria-label="Facebook">
                  <i className="fab fa-facebook fa-lg"></i>
                </a>
                <a href="#" className="text-white me-3" aria-label="Twitter">
                  <i className="fab fa-twitter fa-lg"></i>
                </a>
                <a href="#" className="text-white me-3" aria-label="LinkedIn">
                  <i className="fab fa-linkedin fa-lg"></i>
                </a>
                <a href="#" className="text-white" aria-label="Instagram">
                  <i className="fab fa-instagram fa-lg"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5 pt-4 border-top border-secondary">
          <div className="col">
            <p className="text-center text-white-80 mb-0">
              &copy; {new Date().getFullYear()}{" "}
              <span className="fw-bold text-white">AdvokatApp</span>. Semua Hak
              Dilindungi Undang-Undang
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
