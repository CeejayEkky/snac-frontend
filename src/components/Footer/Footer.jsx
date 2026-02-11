import { assets } from "../../assets/frontend_assets/assets";
import "./Footer.css";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="f-tents">
        <div className="f-left">
          <img src={assets.logoo} className="logo" alt="" />
          <p>
            Created and owned by JayProTech Company, it is a versatile food
            delivery website that enables customers to get valid meals straight
            to their doorstep by just tapping. What a fast food sale!! Check out
            our menu and have your taste buds tantalized with our finest dishes.
          </p>
          <div className="f-medias">
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="f-middle">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="f-right">
          <h2>REACH OUT</h2>
          <ul>
            <li>+234-907-461-4559</li>
            <li>ceejayekky300@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="f-copy">
        Copyright 2026 &copy; SnacXpress.com - All Right Reserved.
      </p>
    </div>
  );
};

export default Footer;
