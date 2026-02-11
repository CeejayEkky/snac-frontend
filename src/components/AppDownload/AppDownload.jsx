import { assets } from '../../assets/frontend_assets/assets'
import './AppDownload.css'
const AppDownload = () => {
  return (
    <div className='app-load' id='app-load'>
        <p>For Better Experience Download <br /> SnacXpress App</p>
        <div className="app-taps">
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />
        </div>
    </div>
  )
}

export default AppDownload