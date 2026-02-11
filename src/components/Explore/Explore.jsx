import "./Explore.css";
import { menu_list } from "../../assets/frontend_assets/assets";

const Explore = ({category, setCategory}) => {

  return (
    <div className="exp-menu" id="exp-menu">
      <h1>Check out what we offer from our grand menu</h1>
      <p className="exp-text">
        Discover our diverse collections having various delicate dishes made with the
        finest ingredients through specific expertise. Our goal is to satisfy
        your taste buds one click at a time to transform your meal into our
        culinary adventure with these exquisite flavors.
      </p>
      <div className="exp-menu-list">
        {menu_list.map((it, i) => {
            return (
                <div onClick={()=>setCategory(prev=>prev===it.menu_name?"All":it.menu_name)} key={i} className="exp-menu-it">
                    <img className={category===it.menu_name?"active":""} src={it.menu_image} alt="" />
                    <p>{it.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr />
    </div>
  );
};

export default Explore;
