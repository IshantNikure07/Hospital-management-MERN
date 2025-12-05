import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const getAllHospitalAtom = atom({
    key: "HospitalList",
    default: [],
    effects_UNSTABLE:[persistAtom],
})