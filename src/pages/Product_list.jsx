import { useState, useEffect } from "react";

const Product_list = () => {
  const [products, setProduct] = useState([]);
  const [name, setName] = useState(null);
  const [price, setPrice] = useState(null);
  const [discount, setDiscount] = useState(null);

  const handleChangeName = (e) => {
    setName(e.target.value);
  };

  const handleChangePrice = (e) => {
    setPrice(e.target.value);
  };

  const handleChangeDiscount = (e) => {
    setDiscount(e.target.value);
  };

  const OnClickAdd = () => {
    if (name === "" || price <= 0 || discount < 0 || discount > 100) {
      setName("");
      setPrice("");
      setDiscount("");
      alert("Some Data Are Wrong Re Enter Please...");
      return;
    } else {
      let total = (price * discount) / 100;
      const newProduct = {
        name: name,
        price: price,
        discount: discount,
        totalPrice: total,
      };
      setProduct([...products, newProduct]);
    }
    setName("");
    setPrice("");
    setDiscount("");
  };

  return (
    <div>
      <h1 className="mb-20 font-black text-yellow-300 pt-30">
        
        Calculation With Discount
      </h1>
      <div className="flex flex-row justify-center items-center gap-3">
        <input
          onChange={handleChangeName}
          value={name || ""}
          className="p-2 border-2 border-blue-700 focus:border-2
          focus:border-amber-400"
          type="text"
          placeholder="Enter title"
        ></input>
        <input
          onChange={handleChangePrice}
          value={price || ""}
          className="p-2 border-2 border-green-500"
          type="number"
          placeholder="Enter Price"
        ></input>
        <input
          onChange={handleChangeDiscount}
          value={discount || ""}
          className="p-2 border-2 border-red-500"
          type="number"
          placeholder="Enter Discount"
        ></input>
        <button className="bg-green-500 " onClick={OnClickAdd}>
          Add Product
        </button>
      </div>
      <div className=" flex flex-row justify-center items-start gap-10 mt-10">
        <div>
          <p className="text-green-400 mb-4 text-start font-bold text-xl">
            {" "}
            The Products :
          </p>
          <table className="w-[90vw]">
            <th className="mb-2 mt-2  bg-gray-800 p-5 rounded-xs flex flex-row justify-between items-center">
              <td className="text-xl">id</td>
              <td className="text-xl ">title</td>
              <td className="text-xl ">Price</td>
              <td className="text-xl ">Discount</td>
              <td className="text-xl ">Total-Price</td>
            </th>
            {products.map((e, index) => (
              <tr className="mb-2 mt-2 bg-gray-400 p-5 rounded-xs flex flex-row justify-between items-center ">
                <td className="text-xl text-black">{index + 1}</td>
                <td className="text-xl text-black">{e.name}</td>
                <td className="text-xl text-black">{e.price}</td>
                <td className="text-xl text-black">{e.discount}</td>
                <td className="text-xl text-black">{e.totalPrice}</td>
              </tr>
            ))}
          </table>
        </div>
      </div>
    </div>
  );
};

export default Product_list;
