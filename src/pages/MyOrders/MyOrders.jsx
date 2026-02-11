import { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import { MealContext } from "../../context/MealContext";
import axios from "axios";
import { assets } from "../../assets/frontend_assets/assets";

const MyOrders = () => {
  const [data, setData] = useState([]);
  const { url, token } = useContext(MealContext);

  const fetchOrders = async () => {
    const res = await axios.post(
      url + "/api/order/userorders",
      {},
      { headers: { token } },
    );
    setData(res.data.data);
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>
      <div className="container">
        {data.map((ord, i) => {
          return (
            <div key={i} className="my-order">
              <img src={assets.parcel_icon} alt="" />
              <p>{ord.items.map((it, i) => {
                if(i === ord.items.length-1){
                    return it.name+" x "+it.quantity
                } else{
                    return it.name+" x "+it.quantity+", "
                }
              })}</p>
              <p>₦{ord.amount}.00</p>
              <p>Items: {ord.items.length}</p>
              <p><span>&#x25cf;</span> <b>{ord.status}</b></p>
              <button onClick={fetchOrders}>Track Order</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;
