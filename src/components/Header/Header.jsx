import './Header.css'
import {assets} from '../../assets/frontend_assets/assets'

const Header = () => {
  return (
    <div className='header'>
      <img src={assets.header_img} className='hero-img' alt="" />
        <div className="h-tents">
            <h2>Bringing Local Flavors Straight to your Doorstep</h2>
            <p>Savor the extraordinary with our culinary masterpiece crafted to perfection</p>
            <button>Check out our menu</button>
        </div>
    </div>
  )
}

export default Header