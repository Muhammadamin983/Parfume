import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div>
        <nav className="bg-black ">
          <div className="container mx-auto max-w-[1200px] w-100% flex justify-between items-center ">
            <h2 className="text-yellow-500 text-[36px] font-medium font-DaniloCatalina">LocalFace</h2>
            <ul className="flex gap-[70px] text-[white]">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop</Link></li>
                <li><Link to="/aboutus">About us</Link></li>
                <li><Link to="/service">Service</Link></li>
                <li><Link to="/blog">Blog</Link></li>
            </ul>
        </div>
        </nav>
    </div>
  )
}
