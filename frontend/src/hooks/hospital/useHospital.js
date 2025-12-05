import { useState } from "react";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import { getAllHospitalAtom } from "../../state/hospital/hospitalState";

const useHospital = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [hospitals, setHospitals] = useRecoilState(getAllHospitalAtom);

  // Fetch all hospitals
  const fetchAllHospital = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}hospital/all`,
      });
      if (res?.success) {
        setHospitals(res?.hospitals || []);
      } else {
        toast.error(res?.message || "Failed to fetch hospitals");
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  // Add a hospital
  const addHospital = async (hospitalData) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}hospital/add`,
        data: hospitalData,
      });
      if (res?.success) {
        toast.success(res?.message || "Hospital added successfully");
        fetchAllHospital();
      } else {
        toast.error("Failed to add hospital");
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return {
    hospitals,
    loading,
    fetchAllHospital,
    addHospital,
  };
};

export default useHospital;
