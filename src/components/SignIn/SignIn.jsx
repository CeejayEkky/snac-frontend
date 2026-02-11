import { useContext, useState } from "react";
import "./SignIn.css";
import { assets } from "../../assets/frontend_assets/assets";
import { MealContext } from "../../context/MealContext";
import axios from "axios";

const SignIn = ({ setShowLog }) => {
  const { url, setToken } = useContext(MealContext);

  const [currState, setCurrState] = useState("Sign Up");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onSignin = async (e) => {
    e.preventDefault();
    let newUrl = url;
    if (currState === "Sign In") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/signin";
    }

    const response = await axios.post(newUrl, data);
    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setShowLog(false);
    } else {
      alert(response.data.message);
    }
  };

  return (
    <div className="signin">
      <form onSubmit={onSignin} className="signin-contain">
        <div className="signin-title">
          <h2>{currState}</h2>
          <img
            src={assets.cross_icon}
            alt=""
            onClick={() => setShowLog(false)}
          />
        </div>
        <div className="signin-inps">
          {currState === "Sign In" ? (
            <></>
          ) : (
            <input
              type="text"
              name="name"
              onChange={onChangeHandler}
              value={data.name}
              placeholder="Your name"
              required
            />
          )}
          <input
            type="email"
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            placeholder="Your email"
            required
          />
          <input
            type="password"
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            placeholder="Password"
            required
          />
        </div>
        <button type="submit">
          {currState === "Sign Up" ? "Create" : "Login"}
        </button>
        <div className="signin-terms">
          <input type="checkbox" required />
          <p>By continuing, i agree to the terms of use & privacy policy</p>
        </div>
        {currState === "Sign In" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrState("Sign Up")}>click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrState("Sign In")}>sign here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default SignIn;
