import { useState } from "react";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";

const useDoctor = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);

  // Fetch all doctors
  const fetchAllDoctors = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}doctor/all`,
      });
      if (res?.success ) {
        setDoctors(res?.doctors);
      } 
      else {
        setDoctors([]);
        toast.error(res?.message || "Failed to fetch doctors");
      }
    } catch (error) {
      setDoctors([]);
      toast.error(error.message);
    }
    setLoading(false);
  };

  // Add a doctor
  const addDoctor = async (doctorData) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}doctor/add`,
        data: doctorData,
      });
      if (res?.success) {
        toast.success(res?.message || "Doctor added successfully");
        fetchAllDoctors();
      } else {
        toast.error(res?.message || "Failed to add doctor");
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return {
    doctors,
    loading,
    fetchAllDoctors,
    addDoctor,
  };
};

export default useDoctor;
