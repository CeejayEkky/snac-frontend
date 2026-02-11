import "./Verify.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { MealContext } from "../../context/MealContext";
import axios from 'axios'

const Verify = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const { url } = useContext(MealContext);
  const navigate = useNavigate();

  const verifyPay = async () => {
    const res = await axios.post(url+"/api/order/verify", {success, orderId});
    if(res.data.success) {
        navigate("/myorders");
    }else{
        navigate("/")
    }
  }

    useEffect(() => { 
            verifyPay() ;
        }, []
    )


    return (
        <div className="verify">
            <div className="loader">

            </div>
        </div>
    );
};

export default Verify;
