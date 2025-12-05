import { useState } from "react";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";

const usePatient = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);

  // Fetch all patients
  const fetchAllPatients = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}patient/all`,
      });
      if (res?.success && Array.isArray(res.patients)) {
        setPatients(res.patients);
      } else if (Array.isArray(res)) {
        setPatients(res);
      } else {
        setPatients([]);
        toast.error(res?.message || "Failed to fetch patients");
      }
    } catch (error) {
      setPatients([]);
      toast.error(error.message);
    }
    setLoading(false);
  };
  const fetchAllPatientsDoctor = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}patient/doctor/all`,
      });
      if (res?.success && Array.isArray(res.patients)) {
        setPatients(res.patients);
      } else if (Array.isArray(res)) {
        setPatients(res);
      } else {
        setPatients([]);
        toast.error(res?.message || "Failed to fetch patients");
      }
    } catch (error) {
      setPatients([]);
      toast.error(error.message);
    }
    setLoading(false);
  };

  // Add a patient
  const addPatient = async (patientData) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}patient/add`,
        data: patientData,
      });
      if (res?.success) {
        toast.success(res?.message || "Patient added successfully");
        fetchAllPatients();
      } else {
        toast.error(res?.message || "Failed to add patient");
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return {
    patients,
    loading,
    fetchAllPatients,
    fetchAllPatientsDoctor,
    addPatient,
  };
};

export default usePatient;
