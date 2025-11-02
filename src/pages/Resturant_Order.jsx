import  { useState } from "react";
import { useOrderStore } from "../components/OrderStore";

const Resturant_Order = () => {
  const { orders, addOrder, updateStatus } = useOrderStore();
  const [orderNumber, setOrderNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [foodRequest, setFoodRequest] = useState("");

  const handleAddOrder = () => {
    if (orderNumber && customerName && foodRequest) {
      addOrder({ orderNumber, customerName, foodRequest });
      setOrderNumber("");
      setCustomerName("");
      setFoodRequest("");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center gap-15 pt-10 pb-10">
     <h1 className=" font-black text-yellow-300 mt-20"> Resturant Order </h1>

      <div className="flex flex-row justify-center items-center gap-3 ">
        <input
          type="text"
          placeholder="Order Number"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          className="p-2 border-2 border-blue-700 focus:border-2
          focus:border-amber-400"
        />
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
       className="p-2 border-2 border-red-500 focus:border-2
          focus:border-amber-400"        />
        <input
          type="text"
          placeholder="Food Request"
          value={foodRequest}
                 className="p-2 border-2 border-green-500 focus:border-2
          focus:border-amber-400"
          onChange={(e) => setFoodRequest(e.target.value)}
        />
        <button onClick={handleAddOrder} className="bg-green-500 " >Add Order</button>
      </div>

      {orders.length === 0 ? (
        <p>No orders yet...</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
          className="flex flex-col border-amber-50 bg-gray-800 w-[50%] justify-center items-center p-2 rounded-xl gap-2"
          >
      <div className="flex flex-row justify-center items-center gap-20">
              <p className="text-xl text-red-400"><strong>Order #{order.orderNumber}</strong> - {order.customerName}</p>
            <p className="text-xl text-amber-400">Food: {order.foodRequest}</p>
            <p className="text-xl text-blue-400">Status: <b>{order.status}</b></p>

      </div>
            <div className="flex gap-5 mt-4">
              {["New Order", "Preparing", "Ready for Delivery", "Delivered"].map((status) => (
                <button
                  key={status}
                  disabled={order.status === status}
                  onClick={() => updateStatus(order.id, status)}
                  className="border-b-2 border-b-blue-300"
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Resturant_Order;
