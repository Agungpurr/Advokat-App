import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function BerkasPage() {
  const navigate = useNavigate();
  const { kasus } = useApp();
  const [search, setSearch] = useState("");

  const filteredKasus = kasus.filter(
    (k) =>
      k.nama.toLowerCase().includes(search.toLowerCase()) ||
      k.klien.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container d-flex flex-column min-vh-100 py-4">
      <div className="flex-grow-1">
        <h2 className="mb-3">📂 Arsip Dokumen Hukum</h2>

        {/* Input pencarian */}
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Cari berdasarkan nama kasus atau nama klien..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Daftar kasus */}
        {filteredKasus.length === 0 ? (
          <p className="text-muted">Tidak ada arsip ditemukan.</p>
        ) : (
          <div className="row">
            {filteredKasus.map((k) => (
              <div key={k.id} className="col-md-6 mb-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{k.nama}</h5>
                    <p className="card-text text-muted">👤 Klien: {k.klien}</p>

                    {k.dokumen && k.dokumen.length > 0 ? (
                      <ul className="list-group list-group-flush">
                        {k.dokumen.map((d, idx) => (
                          <li
                            key={idx}
                            className="list-group-item d-flex justify-content-between align-items-center"
                          >
                            <div>
                              <span className="fw-semibold">{d.nama}</span>{" "}
                              <span className="badge bg-info text-dark ms-2">
                                {d.status}
                              </span>
                            </div>
                            {d.file && (
                              <a
                                href={URL.createObjectURL(d.file)}
                                download={d.nama}
                                className="btn btn-sm btn-outline-primary"
                              >
                                ⬇ Download
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted small">
                        Tidak ada dokumen diunggah.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <button className="btn btn-success mt-3" onClick={() => navigate(-1)}>
          ⬅ Kembali
        </button>
      </div>
    </div>
  );
}

export default BerkasPage;
