import { useContext } from 'react'
import './MealItem.css'
import { assets } from '../../assets/frontend_assets/assets'
import { MealContext } from '../../context/MealContext'

const MealItem = ({id,name,price,description,image}) => {

    const {caItems,addToCart,delFromCart, url} = useContext(MealContext);

  return (
    <div className='meal-item'>
        <div className="meal-item-contain">
            <img src={ url+"/images/"+image } alt="" className="meal-item-img" />
            {!caItems[id]
            ?<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt=''/> 
            :<div className='meal-count'>
                <img onClick={()=>delFromCart(id)} src={assets.remove_icon_red} alt="" />
                <p>{caItems[id]}</p>
                <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
            </div>}
        </div>
        <div className="meal-info">
            <div className="meal-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt="" />
            </div>
            <p className="meal-desc">{description}</p>
            <p className="meal-price">₦{price}</p>
        </div>
    </div>
  )
}

export default MealItem