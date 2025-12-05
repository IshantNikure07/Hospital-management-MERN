import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const getAllDoctorsAtom = atom({
    key: "DoctorList",
    default: [],
    effects_UNSTABLE:[persistAtom],
})