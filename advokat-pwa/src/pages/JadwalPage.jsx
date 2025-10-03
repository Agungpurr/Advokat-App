import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import { useApp } from "../context/AppContext";
import "react-big-calendar/lib/css/react-big-calendar.css";

function JadwalPage() {
  const navigate = useNavigate();
  const { jadwal, kasus, setHasil } = useApp();
  const localizer = momentLocalizer(moment);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  // custom warna event
  const eventPropGetter = (event) => {
    const relatedKasus = kasus.find((k) => k.id === event.idKasus);

    let backgroundColor = "#3174ad"; // default
    if (relatedKasus) {
      if (relatedKasus.hasil === "menang") backgroundColor = "green";
      else if (relatedKasus.hasil === "kalah") backgroundColor = "red";
    }

    return { style: { backgroundColor, color: "white" } };
  };

  // klik event -> buka detail
  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
  };

  // ubah hasil dari modal
  const handleSetHasil = (hasil) => {
    if (selectedEvent) {
      setHasil(selectedEvent.idKasus, hasil);
      setSelectedEvent(null); // tutup modal
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Jadwal Sidang</h2>
      <button className="btn btn-primary mb-3" onClick={() => navigate(-1)}>
        ⬅ Kembali
      </button>

      <div style={{ height: "80vh" }}>
        <Calendar
          localizer={localizer}
          events={jadwal}
          startAccessor="start"
          endAccessor="end"
          style={{ height: "100%" }}
          views={["month", "week", "day"]}
          defaultView="month"
          date={currentDate}
          onNavigate={(date) => setCurrentDate(date)}
          eventPropGetter={eventPropGetter}
          onSelectEvent={handleSelectEvent} // 🔥 klik event buka modal
        />
      </div>

      {/* Modal Detail */}
      {selectedEvent && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Detail Sidang</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedEvent(null)}
                ></button>
              </div>
              <div className="modal-body">
                {(() => {
                  const kasusDetail = kasus.find(
                    (k) => k.id === selectedEvent.idKasus
                  );
                  return (
                    <>
                      <p>
                        <strong>Kasus:</strong> {kasusDetail?.nama}
                      </p>
                      <p>
                        <strong>Tanggal:</strong>{" "}
                        {moment(selectedEvent.start).format("DD MMMM YYYY")}
                      </p>
                      <p>
                        <strong>Jam:</strong>{" "}
                        {moment(selectedEvent.start).format("HH:mm")} -{" "}
                        {moment(selectedEvent.end).format("HH:mm")}
                      </p>
                      <p>
                        <strong>Status:</strong>{" "}
                        {kasusDetail?.hasil || "ongoing"}
                      </p>
                    </>
                  );
                })()}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-warning"
                  onClick={() => {
                    if ("Notification" in window) {
                      if (Notification.permission === "granted") {
                        new Notification(
                          `📅 Pengingat Sidang: ${moment(
                            selectedEvent.start
                          ).format("DD MMM YYYY HH:mm")}`,
                          {
                            body: `Kasus: ${
                              kasus.find((k) => k.id === selectedEvent.idKasus)
                                ?.nama
                            }`,
                            icon: "/icon.png", // optional, bisa logo app kamu
                          }
                        );
                      } else if (Notification.permission !== "denied") {
                        Notification.requestPermission().then((permission) => {
                          if (permission === "granted") {
                            new Notification(
                              `📅 Pengingat Sidang: ${moment(
                                selectedEvent.start
                              ).format("DD MMM YYYY HH:mm")}`,
                              {
                                body: `Kasus: ${
                                  kasus.find(
                                    (k) => k.id === selectedEvent.idKasus
                                  )?.nama
                                }`,
                                icon: "/icon.png",
                              }
                            );
                          }
                        });
                      } else {
                        alert("❌ Notifikasi diblokir di browser.");
                      }
                    } else {
                      alert("❌ Browser tidak mendukung notifikasi.");
                    }
                  }}
                >
                  🔔 Notifikasi
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedEvent(null)}
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JadwalPage;
