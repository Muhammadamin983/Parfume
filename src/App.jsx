import { Routes,Route } from "react-router-dom"
import Navbar from "./Companents/Navbar"
import Home from "./Pages/Home"
import Aboutus from "./Pages/Aboutus"
import Shop from "./Pages/Shop"
import Service from "./Pages/Service"
import Blog from "./Pages/Blog"


export default function App() {
  return (
    <div >
         <Navbar/> 
       <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/shop" element={<Shop/>}></Route>
        <Route path="/aboutus" element={<Aboutus/>}></Route>
        <Route path="/service" element={<Service/>}></Route>
        <Route path="/blog" element={<Blog/>}></Route>
      </Routes> 
    </div>
  )
}
