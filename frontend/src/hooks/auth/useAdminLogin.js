import { useState } from "react";
import { useNavigate } from "react-router-dom";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";

const useAdminLogin = () => {
  const [fetchData] = useFetch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const adminLogin = async (email, password) => {
    const data = { email, password };
    console.log("data :-", data);
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}auth/admin/login`,
        data,
      });

      if (res?.success) {
        setLoading(false);
        toast.success(res?.message);
        sessionStorage.setItem("token", res?.token);
        sessionStorage.setItem("role", "admin" );
        navigate("/admin/Hospitals");
      } else {
        toast.error(res?.message);
      }
    } catch (error) {
        console.log("error" , error)
      toast.error(error.message);
    }
  };


  return {
    adminLogin,
    loading,
  };
};

export default useAdminLogin;
