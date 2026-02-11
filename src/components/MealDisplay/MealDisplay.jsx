import { useContext } from 'react'
import './MealDisplay.css'
import { MealContext } from '../../context/MealContext'
import MealItem from '../MealItem/MealItem'

const MealDisplay = ({category}) => {

    const {food_list} = useContext(MealContext)

  return (
    <div className='meal-display' id='meal-display'>
        <h2>Best Culinary Dishes to be Served</h2>
        <div className="meal-list">
            {food_list.map((it, i) => {
                if (category==="All"||category===it.category) {
                    return <MealItem key={i}
                    id={it._id} name={it.name} description={it.description} 
                    price={it.price} image={it.image}/>   
                }
            })}
        </div>
    </div>
  )
}

export default MealDisplay