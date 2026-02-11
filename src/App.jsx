import { useState } from 'react'
import Navbar from './components/NavBar/Navbar'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import SignIn from './components/SignIn/SignIn'
import Verify from './pages/Verify/Verify'
import MyOrders from './pages/MyOrders/MyOrders'

const App = () => {

  const [showLog, setShowLog] = useState(false)

  return (
    <>
    {showLog?<SignIn setShowLog={setShowLog}/>:<></>}
      <div className='app'>
        <Navbar setShowLog={setShowLog}/>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/orders' element={<PlaceOrder />}/>
          <Route path='/verify' element={<Verify />}/>
          <Route path='/myorders' element={<MyOrders />}/>
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App