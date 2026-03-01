import { createContext, useEffect, useState } from "react";
import axios from "axios";
export const MealContext = createContext(null);

const MealContextProvider = (props) => {
  const [caItems, setCaItems] = useState({});
  const url = "https://snac-end.onrender.com";
  const [token, setToken] = useState("");
  const [food_list, setFoodList] = useState([]);

  const addToCart = async (itemId) => {
    if (!caItems[itemId]) {
      setCaItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCaItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
    if (token) {
      await axios.post(
        url + "/api/cart/add",
        { itemId },
        { headers: { token } },
      );
    }
  };

  const delFromCart = async (itemId) => {
    setCaItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    if (token) {
      await axios.post(
        url + "/api/cart/delete",
        { itemId },
        { headers: { token } },
      );
    }
  };

  const getAllCartAmount = () => {
    let totAmount = 0;
    for (const item in caItems) {
      if (caItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totAmount += itemInfo.price * caItems[item];
      }
    }
    return totAmount;
  };

  const fetchMealList = async () => {
    const response = await axios.get(url + "/api/meal/list");
    setFoodList(response.data.data);
  };

  const loadCartData = async (token) => {
    const response = await axios.post(
      url + "/api/cart/fetch",
      {},
      { headers: { token } },
    );
    setCaItems(response.data.cartData);
  };

  useEffect(() => {
    async function loadAll() {
      await fetchMealList();
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"));
        await loadCartData(localStorage.getItem("token"));
      }
    }
    loadAll();
  }, []);

  const contextVal = {
    food_list,
    caItems,
    setCaItems,
    addToCart,
    delFromCart,
    getAllCartAmount,
    url,
    token,
    setToken,
  };

  return (
    <MealContext.Provider value={contextVal}>
      {props.children}
    </MealContext.Provider>
  );
};

export default MealContextProvider;
