import { useContext } from "react";
import "./Cart.css";
import { MealContext } from "../../context/MealContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { caItems, food_list, delFromCart, getAllCartAmount, url } = useContext(MealContext);
  const navigate = useNavigate();
  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Delete</p>
        </div>
        <br />
        <hr />
        {food_list.map((it, i) => {
          if(caItems[it._id]>0){
            return (
              <div key={i}>
                <div className="cart-title cart-item">
                  <img src={ url+"/images/"+it.image } alt="" />
                  <p>{it.name}</p>
                  <p>₦{it.price}</p>
                  <p>{caItems[it._id]}</p>
                  <p>₦{it.price*caItems[it._id]}</p>
                  <p onClick={()=>delFromCart(it._id)} className="cross">x</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cart-below">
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
          <button onClick={()=>navigate('/orders')}>CHECKOUT</button>
        </div>
        <div className="cart-promo">
          <div>
            <p>If you got promo code, enter it here</p>
            <div className="cart-pinput">
              <input type="text" placeholder="promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
