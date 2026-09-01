'use client'
import React, { useContext, useState } from "react";
import { Minus, Plus, ShoppingBag, User, Phone, MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ContextApi } from "./ContextProvider";
const OrderForm = ({ food }) => {
  const [quantity, setQuantity] = useState(1);

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
    note: "",
  });

  const totalPrice = (food.price * quantity).toFixed(2);

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const { setArrayOrder } = useContext(ContextApi);
  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      foodId: food.id,
      foodName: food.name,
      category: food.category,
      price: food.price,
      quantity,
      totalPrice: Number(totalPrice),
      image: food.image,

      customer: {
        name: formData.customerName,
        phone: formData.phone,
        address: formData.address,
        note: formData.note,
      },
    };

    setArrayOrder(orderData);
  };


  return (
    <form onSubmit={handleSubmit} className="relative space-y-5">

      {/*Back Button*/}
      <Link href={'/foods'}>
        <button title="Back" className="absolute -top-8 -left-8 bg-[#ffffff7a] backdrop-blur-2xl p-2 rounded-full hover:bg-[white] hover:text-black cursor-pointer">
          <ArrowLeft size={20} />
        </button>
      </Link>

      {/* ================= FOOD INFO ================= */}
      <div className="flex gap-4 rounded-2xl bg-[#FFF8D9] p-4">

        {/* Food Image */}
        <img
          src={food.image}
          alt={food.name}
          className="h-24 w-24 shrink-0 rounded-xl object-cover"
        />

        {/* Food Details */}
        <div className="min-w-0 flex-1">

          <span className="inline-block rounded-full bg-[#FFD12F] px-3 py-1 text-xs font-bold text-black">
            {food.category}
          </span>

          <h3 className="mt-2 truncate text-lg font-black text-[#171717]">
            {food.name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            ${food.price} per item
          </p>

        </div>
      </div>


      {/* ================= QUANTITY ================= */}
      <div>
        <label className="mb-2 block text-sm font-bold text-white">
          Quantity
        </label>

        <div className="flex h-12 w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-3">

          <button
            type="button"
            onClick={decreaseQuantity}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFD12F] transition hover:bg-[#ffc400]"
          >
            <Minus size={17} />
          </button>

          <span className="text-lg font-black text-gray-500">
            {quantity}
          </span>

          <button
            type="button"
            onClick={increaseQuantity}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFD12F] transition hover:bg-[#ffc400]"
          >
            <Plus size={17} />
          </button>

        </div>
      </div>


      {/* ================= CUSTOMER NAME ================= */}
      <div>
        <label className="mb-2 block text-sm font-bold text-white">
          Your Name
        </label>

        <div className="relative">
          <User
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            className="text-gray-500 h-12 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#FFD12F] focus:ring-2 focus:ring-[#FFD12F]/30"
          />
        </div>
      </div>


      {/* ================= PHONE ================= */}
      <div>
        <label className="mb-2 block text-sm font-bold text-white">
          Phone Number
        </label>

        <div className="relative">
          <Phone
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="01XXXXXXXXX"
            required
            className="text-gray-500 h-12 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#FFD12F] focus:ring-2 focus:ring-[#FFD12F]/30"
          />
        </div>
      </div>


      {/* ================= DELIVERY ADDRESS ================= */}
      <div>
        <label className="mb-2 block text-sm font-bold text-white">
          Delivery Address
        </label>

        <div className="relative">
          <MapPin
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your complete delivery address"
            required
            rows={3}
            className="text-gray-500 w-full resize-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#FFD12F] focus:ring-2 focus:ring-[#FFD12F]/30"
          />
        </div>
      </div>


      {/* ================= SPECIAL NOTE ================= */}
      <div>
        <label className="mb-2 block text-sm font-bold text-white">
          Special Instructions
          <span className="ml-1 font-normal text-gray-50">
            (Optional)
          </span>
        </label>

        <textarea
          name="note"
          value={formData.note}
          onChange={handleChange}
          placeholder="Any special request for your order?"
          rows={2}
          className="text-gray-500 w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#FFD12F] focus:ring-2 focus:ring-[#FFD12F]/30"
        />
      </div>


      {/* ================= ORDER SUMMARY ================= */}
      <div className="rounded-2xl bg-[#171717] p-4 text-white">

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-300">
            {food.name}
          </span>

          <span>
            ${food.price}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-gray-300">
            Quantity
          </span>

          <span>
            × {quantity}
          </span>
        </div>

        <div className="my-3 border-t border-white/10" />

        <div className="flex items-center justify-between">
          <span className="font-bold">
            Total
          </span>

          <span className="text-2xl font-black text-[#FFD12F]">
            ${totalPrice}
          </span>
        </div>

      </div>


      {/* ================= SUBMIT BUTTON ================= */}
      <button
        type="submit"
        className="flex h-13 w-full cursor-pointer active:shadow-amber-50 items-center justify-center gap-2 rounded-full bg-[#FFD12F] px-6 py-3.5 font-black text-black shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#ffc928] hover:shadow-lg active:translate-y-0"
      >
        <ShoppingBag size={19} />
        Confirm Order
      </button>

    </form>
  );
};

export default OrderForm;