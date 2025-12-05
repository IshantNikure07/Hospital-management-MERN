import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const getAllMedicineAtom = atom({
    key: "MedicineList",
    default: [],
    effects_UNSTABLE:[persistAtom],
})