
import { useNavigate } from "react-router"

const NavBar = () => {
  const navigate = useNavigate()

    return (
        <nav className="fixed flex w-full h-20  items-center justify-between">
        
            <div className="w-full h-20 flex items-center justify-between 
    bg-blue-900  shadow-md justify-self-end">

                <ul className="flex-1 flex justify-start pl-20 items-center gap-10 text-white text-xl">
                    <li className="hover:text-yellow-400 hover:scale-[1.1] duration-300 font-medium 
                    cursor-pointer transition"
                    onClick={() => navigate("/")}
                    >Family Budget</li>
                    <li className="hover:text-yellow-400  hover:scale-[1.1] duration-300 font-medium 
                     cursor-pointer transition"
                     onClick={() => navigate("/products")}
                     >Products</li>
                     <li className="hover:text-yellow-400  hover:scale-[1.1] duration-300 font-medium 
                     cursor-pointer transition"
                     onClick={() => navigate("/register")}
                     >Profile</li>
                      <li className="hover:text-yellow-400  hover:scale-[1.1] duration-300 font-medium 
                     cursor-pointer transition"
                     onClick={() => navigate("/resturant-order")}
                     >Resturant</li>
                       <li className="hover:text-yellow-400  hover:scale-[1.1] duration-300 font-medium 
                     cursor-pointer transition"
                     onClick={() => navigate("/feed_back")}
                     >FeedBack</li>
                </ul>
            </div>

        </nav>
    )
}

export default NavBar
