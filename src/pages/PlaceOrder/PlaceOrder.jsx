import "./PlaceOrder.css";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom'
import { MealContext } from "../../context/MealContext";
import axios from "axios";

const PlaceOrder = () => {
  const { getAllCartAmount, token, food_list, url, caItems } = useContext(MealContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email:"",
    street: "",
    city:"",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  })

  const onchangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData(data=> ({...data,[name]:value}))
  }

  const onOrderUp = async (e) => {
    e.preventDefault();
    let orderItems = [];
    food_list.map((it) => {
      if(caItems[it._id]>0){
        let itInfo = it;
        itInfo["quantity"] = caItems[it._id];
        orderItems.push(itInfo)
      }
    })

    let orderData = {
      address: data,
      items: orderItems,
      amount: getAllCartAmount()+500,
    }
    let response = await axios.post(url+ "/api/order/place", orderData, {headers: {token}})
    if(response.data.success){
      const {session_url} = response.data;
      window.location.replace(session_url);
    }else{
      alert("Error")
    }
  }

  const navigate = useNavigate();

  useEffect(() => {
    if(!token){
      navigate("/cart")
    } else if(getAllCartAmount()===0){
      navigate("/cart")
    }
  }, [token, navigate, getAllCartAmount])

  return (
    <form onSubmit={onOrderUp} className="order-up">
      <div className="order-left">
        <p className="title">Delivery Information</p>
        <div className="fields">
          <input name="firstName" onChange={onchangeHandler} value={data.firstName} type="text" placeholder="First Name" required />
          <input name="lastName" onChange={onchangeHandler} value={data.lastName} type="text" placeholder="Last Name" />
        </div>
        <input type="email" name="email" onChange={onchangeHandler} value={data.email} placeholder="Email Address" required />
        <input type="text" name="street" onChange={onchangeHandler} value={data.street} placeholder="Street" />
        <div className="fields">
          <input type="text" name="phone" onChange={onchangeHandler} value={data.phone} placeholder="Phone Number" required />
          <input type="text" name="city" onChange={onchangeHandler} value={data.city} placeholder="City" required />
          <input type="text" name="state" onChange={onchangeHandler} value={data.state} placeholder="State" required />
        </div>
        <div className="fields">
          <input type="text" name="zipcode" onChange={onchangeHandler} value={data.zipcode} placeholder="Zip code" required />
          <input type="text" name="country" onChange={onchangeHandler} value={data.country} placeholder="Country" required/>
        </div>
      </div>
      <div className="order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-detas">
              <p>Subtotal</p>
              <p>₦ {getAllCartAmount()}</p>
            </div>
            <div className="cart-detas">
              <p>Delivery Fee</p>
              <p>₦ {getAllCartAmount()===0?0:500}</p>
            </div>
            <hr />
            <div className="cart-detas">
              <p>Total</p>
              <p>₦ {getAllCartAmount()===0?0:getAllCartAmount()+500}</p>
            </div>
          </div>
          <button type="submit">PAY NOW</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
