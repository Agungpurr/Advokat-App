import { useApp } from "../context/AppContext";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import EmptyState from "../components/UI/EmptyState";
import { Link } from "react-router-dom";

const KasusPage = () => {
  const {
    kasus,
    deleteKasus,
    addTimeline,
    setHasil,
    addDokumen,
    totalKasus,
    selesai,
    menang,
    winRate,
  } = useApp();

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus kasus ini?")) {
      deleteKasus(id);
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="h3 fw-bold text-dark mb-2">AdvokatApp</h1>
            <h2 className="h5 text-muted mb-3">Daftar Kasus</h2>
            <p className="text-muted">
              Kelola semua kasus hukum Anda dengan mudah
            </p>
          </div>

          {/* Statistik */}
          <div className="row g-3 mb-4">
            <div className="col-6 col-md-3">
              <Card className="text-center p-3 border-0 bg-light">
                <h6 className="text-muted small">Total</h6>
                <p className="h4 mb-0 fw-bold">{totalKasus}</p>
              </Card>
            </div>
            <div className="col-6 col-md-3">
              <Card className="text-center p-3 border-0 bg-light">
                <h6 className="text-muted small">Selesai</h6>
                <p className="h4 mb-0 fw-bold">{selesai}</p>
              </Card>
            </div>
            <div className="col-6 col-md-3">
              <Card className="text-center p-3 border-0 bg-light">
                <h6 className="text-muted small">Menang</h6>
                <p className="h4 mb-0 fw-bold text-success">{menang}</p>
              </Card>
            </div>
            <div className="col-6 col-md-3">
              <Card className="text-center p-3 border-0 bg-light">
                <h6 className="text-muted small">Win Rate</h6>
                <p className="h4 mb-0 fw-bold">{winRate}%</p>
              </Card>
            </div>
          </div>

          {/* Tombol ke Input Page */}
          <div className="mb-4 text-end">
            <Link to="/input" className="btn btn-primary fw-bold">
              + Tambah Kasus
            </Link>
          </div>

          {/* Cases List */}
          {kasus.length > 0 ? (
            <div className="row g-3 mb-4">
              {kasus.map((k) => (
                <div key={k.id} className="col-12 col-md-6 col-lg-4">
                  <Card hover className="h-100">
                    <div className="card-body d-flex flex-column">
                      <h6 className="card-title fw-bold text-primary mb-2 text-truncate">
                        {k.nama}
                      </h6>
                      <p className="mb-1">
                        <small>Klien: {k.klien}</small>
                      </p>
                      <p className="mb-1">
                        <small>Lawan: {k.lawan}</small>
                      </p>
                      <p className="mb-1">
                        <small>Jenis: {k.jenis}</small>
                      </p>
                      {k.tanggalSidang && (
                        <p className="mb-1">
                          <small>
                            Sidang:{" "}
                            {new Date(k.tanggalSidang).toLocaleDateString(
                              "id-ID"
                            )}
                          </small>
                        </p>
                      )}

                      <div className="mb-2">
                        <small className="text-muted">Status: </small>
                        <span
                          className={`badge ${
                            k.hasil === "menang"
                              ? "bg-success"
                              : k.hasil === "kalah"
                              ? "bg-danger"
                              : "bg-info text-dark"
                          }`}
                        >
                          {k.hasil}
                        </span>
                      </div>

                      {/* Timeline */}
                      <div className="mb-2">
                        <h6 className="small fw-bold">Timeline</h6>
                        <ul className="small ps-3">
                          {k.timeline.map((t, i) => (
                            <li key={i}>
                              {t.step} (
                              {new Date(t.date).toLocaleDateString("id-ID")})
                            </li>
                          ))}
                        </ul>
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          onClick={() => addTimeline(k.id, "Update kasus")}
                        >
                          + Timeline
                        </Button>
                      </div>

                      {/* Dokumen */}
                      <div className="mb-2">
                        <h6 className="small fw-bold">Dokumen</h6>
                        {k.dokumen.length === 0 ? (
                          <p className="small text-muted">Belum ada dokumen</p>
                        ) : (
                          <ul className="small ps-3">
                            {k.dokumen.map((d, i) => (
                              <li key={i}>
                                {d.nama}{" "}
                                <span className="badge bg-info text-dark">
                                  {d.status}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          onClick={() =>
                            addDokumen(k.id, {
                              nama: `Dokumen-${Date.now()}.pdf`,
                              status: "baru",
                            })
                          }
                        >
                          + Dokumen
                        </Button>
                      </div>

                      {/* Aksi hasil */}
                      <div className="d-flex gap-2 mb-3">
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => setHasil(k.id, "menang")}
                        >
                          ✅ Menang
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => setHasil(k.id, "kalah")}
                        >
                          ❌ Kalah
                        </Button>
                      </div>

                      <div className="d-grid gap-2 mt-auto">
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(k.id)}
                        >
                          🗑️ Hapus
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="📋"
              title="Belum ada kasus"
              description="Mulai tambahkan kasus pertama Anda lewat tombol Tambah Kasus"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default KasusPage;
