import { useState } from "react";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";

const useMedicine = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [medicines, setMedicines] = useState([]);

  // Fetch all medicines
  const fetchAllMedicines = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}medicine/all`,
      });
      if (res?.success && Array.isArray(res.medicines)) {
        setMedicines(res?.medicines);
      } else if (Array.isArray(res)) {
        setMedicines(res);
      } else {
        setMedicines([]);
        toast.error(res?.message || "Failed to fetch medicines");
      }
    } catch (error) {
      setMedicines([]);
      toast.error(error.message);
    }
    setLoading(false);
  };

  // Add a medicine
  const addMedicine = async (medicineData) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}medicine/add`,
        data: medicineData,
      });
      if (res?.success) {
        toast.success(res?.message );
        fetchAllMedicines();
      } else {
        toast.error(res?.message || "Failed to add medicine");
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return {
    medicines,
    loading,
    fetchAllMedicines,
    addMedicine,
  };
};

export default useMedicine;
