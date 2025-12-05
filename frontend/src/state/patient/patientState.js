import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const getAllPatientAtom = atom({
    key: "PatientList",
    default: [],
    effects_UNSTABLE:[persistAtom],
})