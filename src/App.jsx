
import "./App.css";
import Family_budget from "./pages/Family_budget";
import Product_list from "./pages/Product_list";
import NavBar from "./components/NavBar";
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import UserProfile from "./pages/UserProfile";
import Resturant_Order from "./pages/Resturant_Order";
import FeedBack from "./pages/FeedBack";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
         <Route path="/" element={<Family_budget />} />
        <Route path="/register" element={<UserProfile />} />
        <Route path="/products" element={<Product_list />} />
        <Route path="/resturant-order" element={<Resturant_Order />} />
        <Route path="/feed_back" element={<FeedBack />} />
      </Routes>
    </>
  );
}

export default App;
