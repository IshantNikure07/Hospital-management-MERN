import { useState } from "react";
import { useNavigate } from "react-router-dom";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";

const useDoctorLogin = () => {
  const [fetchData] = useFetch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const doctorLogin = async (email, password) => {
    const data = { email, password };
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}auth/doctor/login`,
        data,
      });
      if (res?.success) {
        setLoading(false);
        toast.success(res?.message);
        sessionStorage.setItem("token", res?.token);
        sessionStorage.setItem("role", "doctor" );
        navigate("/doctor/patients");
      } else {
        toast.error(res?.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return {
    doctorLogin,
    loading,
  };
};

export default useDoctorLogin;
