import { createContext, useContext, useReducer } from "react";

const AppContext = createContext();

const initialState = {
  kasus: [],
  jadwal: [],
  feedback: [],
  loading: false,
  error: null,
};

const appReducer = (state, action) => {
  switch (action.type) {
    case "ADD_KASUS": {
      const newKasus = {
        id: Date.now(),
        ...action.payload,
        timeline: [{ step: "Kasus dibuat", date: new Date().toISOString() }],
        hasil: "ongoing",
        dokumen: action.payload.dokumen || [],
        createdAt: new Date().toISOString(),
      };

      let updatedJadwal = [...state.jadwal];

      if (action.payload.tanggalSidang) {
        const [tgl, jam] = action.payload.tanggalSidang.split(" ");
        const start = new Date(`${tgl}T${jam}`);
        const end = new Date(start.getTime() + 60 * 60 * 1000);

        const newJadwal = {
          id: Date.now(),
          title: `Sidang: ${action.payload.nama}`,
          start,
          end,
          createdAt: new Date().toISOString(),
          idKasus: newKasus.id,
        };

        updatedJadwal = [...state.jadwal, newJadwal];
      }

      return {
        ...state,
        kasus: [...state.kasus, newKasus],
        jadwal: updatedJadwal,
      };
    }

    case "SET_HASIL":
      return {
        ...state,
        kasus: state.kasus.map((k) =>
          k.id === action.payload.id ? { ...k, hasil: action.payload.hasil } : k
        ),
      };

    case "DELETE_KASUS":
      return {
        ...state,
        kasus: state.kasus.filter((k) => k.id !== action.payload),
        jadwal: state.jadwal.filter((j) => j.idKasus !== action.payload),
      };

    case "ADD_DOKUMEN":
      return {
        ...state,
        kasus: state.kasus.map((k) =>
          k.id === action.payload.id
            ? { ...k, dokumen: [...k.dokumen, action.payload.dokumen] }
            : k
        ),
      };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // ==== ACTION ====
  const addKasus = (kasusData) =>
    dispatch({ type: "ADD_KASUS", payload: kasusData });

  const setHasil = (id, hasil) =>
    dispatch({ type: "SET_HASIL", payload: { id, hasil } });

  const deleteKasus = (id) => dispatch({ type: "DELETE_KASUS", payload: id });

  const addDokumen = (kasusId, file) => {
    setKasus((prev) =>
      prev.map((k) =>
        k.id === kasusId
          ? {
              ...k,
              dokumen: [
                ...k.dokumen,
                {
                  nama: file.name || file, // bisa string atau file.name
                  status: "baru",
                  file: file instanceof File ? file : null,
                },
              ],
            }
          : k
      )
    );
  };

  // ==== STATISTIK ====
  const totalKasus = state.kasus.length;
  const selesai = state.kasus.filter((k) => k.hasil !== "ongoing").length;
  const menang = state.kasus.filter((k) => k.hasil === "menang").length;
  const winRate = selesai > 0 ? Math.round((menang / selesai) * 100) : 0;

  const value = {
    ...state,
    addKasus,
    setHasil,
    deleteKasus, // ⬅️ jangan lupa tambahkan di sini
    addDokumen,
    // statistik
    totalKasus,
    selesai,
    menang,
    winRate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
