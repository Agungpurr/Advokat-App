import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import Card from "../components/UI/Card";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function InputPage() {
  const { addKasus } = useApp();
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [klien, setKlien] = useState("");
  const [lawan, setLawan] = useState("");
  const [jenis, setJenis] = useState("Perdata");
  const [tanggalSidang, setTanggalSidang] = useState(null);
  const [waktuSidang, setWaktuSidang] = useState("08:00");
  const [dokumen, setDokumen] = useState([]); // array object {nama, status}

  // ✅ konversi File → object {nama, status}
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newDokumen = files.map((file) => ({
      nama: file.name,
      status: "diunggah", // default status
    }));
    setDokumen(newDokumen);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const tanggalWaktuSidang = tanggalSidang
      ? `${tanggalSidang.toISOString().split("T")[0]} ${waktuSidang}`
      : "";

    addKasus({
      nama: nama.trim(),
      klien: klien.trim(),
      lawan: lawan.trim(),
      jenis,
      tanggalSidang: tanggalWaktuSidang,
      dokumen, // sudah dalam bentuk {nama, status}
    });

    navigate("/"); // kembali ke KasusPage setelah tambah
  };

  return (
    <div className="container mt-4">
      <Card className="p-4">
        <h4 className="mb-3">Tambah Kasus Baru</h4>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* Nama Kasus */}
            <div className="col-md-6">
              <label className="form-label small fw-bold">Nama Kasus</label>
              <Input value={nama} onChange={(e) => setNama(e.target.value)} />
            </div>

            {/* Nama Klien */}
            <div className="col-md-6">
              <label className="form-label small fw-bold">Nama Klien</label>
              <Input value={klien} onChange={(e) => setKlien(e.target.value)} />
            </div>

            {/* Pihak Lawan */}
            <div className="col-md-6">
              <label className="form-label small fw-bold">Pihak Lawan</label>
              <Input value={lawan} onChange={(e) => setLawan(e.target.value)} />
            </div>

            {/* Jenis Kasus */}
            <div className="col-md-6">
              <label className="form-label small fw-bold">Jenis Kasus</label>
              <select
                className="form-select border-0 bg-light"
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
              >
                <option value="Perdata">Perdata</option>
                <option value="Pidana">Pidana</option>
                <option value="Niaga">Niaga</option>
                <option value="TUN">TUN</option>
              </select>
            </div>

            {/* Tanggal Sidang pakai DatePicker */}
            <div className="col-md-6">
              <label className="form-label small fw-bold">Tanggal Sidang</label>
              <DatePicker
                selected={tanggalSidang}
                onChange={(date) => setTanggalSidang(date)}
                dateFormat="dd/MM/yyyy"
                className="form-control border-0 bg-light"
                placeholderText="Pilih tanggal sidang"
                showMonthDropdown
                showYearDropdown
                dropdownMode="select"
              />
            </div>

            {/* Waktu Sidang */}
            <div className="col-md-6">
              <label className="form-label small fw-bold">Waktu Sidang</label>
              <select
                className="form-select border-0 bg-light"
                value={waktuSidang}
                onChange={(e) => setWaktuSidang(e.target.value)}
              >
                <option value="08:00">08:00</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
              </select>
            </div>

            {/* Upload Dokumen */}
            <div className="col-12">
              <label className="form-label small fw-bold">
                Dokumen Hukum (PDF/DOC/Gambar)
              </label>
              <input
                type="file"
                className="form-control border-0 bg-light"
                multiple
                onChange={handleFileChange}
              />
              {dokumen.length > 0 && (
                <ul className="mt-2 small">
                  {dokumen.map((d, idx) => (
                    <li key={idx}>
                      {d.nama}{" "}
                      <span className="badge bg-info text-dark">
                        {d.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Tombol Simpan */}
            <div className="col-12">
              <Button type="submit" variant="primary" className="w-100 fw-bold">
                ✅ Simpan Kasus
              </Button>
            </div>
          </div>
        </form>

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
      </Card>
    </div>
  );
}

export default InputPage;
