'use client';
import React, { useContext, useState } from "react";
import {
    Package,
    MapPin,
    Phone,
    ChevronDown,
    ChevronUp,
    ShoppingBag,
    X,
    Trash2,
} from "lucide-react";
import { ContextApi } from "@/components/ContextProvider";

const Orders = () => {
    const { order, setOrder } = useContext(ContextApi);

    const deleteFN = (ID) => {
        const index = order.findIndex((res) => res.foodId === ID);

        if (index !== -1) {
            setOrder((prev) => prev.filter((_, i) => i !== index));
        }
    };

    const [expandedOrder, setExpandedOrder] = useState(null);

    const toggleOrder = (index) => {
        setExpandedOrder((prev) =>
            prev === index ? null : index
        );
    };

    // Empty Orders
    if (order.length === 0) {
        return (
            <section className="min-h-screen bg-[#FFD12F] px-4 py-12">
                <div className="mx-auto max-w-6xl">

                    <div className="rounded-[30px] bg-white px-6 py-20 text-center shadow-xl">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF5C4]">
                            <ShoppingBag
                                size={35}
                                className="text-orange-500"
                            />
                        </div>

                        <h2 className="mt-6 font-serif text-3xl font-black text-[#171717]">
                            No Orders Yet
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                            You haven't placed any orders yet.
                            Explore our delicious menu and order
                            something you love!
                        </p>

                    </div>

                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-[#FFD12F] px-4 py-10 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-6xl">

                {/* ================= HEADER ================= */}

                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                    <div>
                        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                            Pooke Foods
                        </p>

                        <h1 className="font-serif text-4xl font-black text-[#171717] sm:text-5xl">
                            My Orders
                        </h1>

                        <p className="mt-2 text-sm text-gray-700">
                            Check your food orders and order details.
                        </p>
                    </div>

                    {/* Total Orders */}

                    <div className="flex w-fit items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-md">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD12F]">
                            <ShoppingBag size={20} />
                        </div>

                        <div>
                            <p className="text-xs text-gray-500">
                                Total Orders
                            </p>

                            <p className="text-xl font-black text-orange-400">
                                {order.length}
                            </p>
                        </div>

                    </div>

                </div>


                {/* ================= ORDER LIST ================= */}

                <div className="space-y-5">

                    {order.map((singleOrder, index) => (

                        <div key={index} className="overflow-hidden rounded-[26px] bg-[#ffffffb4] backdrop-blur-2xl shadow-[0_12px_35px_rgba(0,0,0,0.12)]">
                            <div className="p-4 sm:p-5">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                    <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-2xl bg-[#ffe771] sm:h-24 sm:w-24">
                                        <img src={singleOrder.image} className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <span className="inline-flex rounded-full bg-[#FFD12F] px-3 py-1 text-xs font-bold text-black">
                                            {singleOrder.category}
                                        </span>
                                        <h2 className="mt-2 font-serif text-2xl font-black text-[#171717]">
                                            {singleOrder.foodName}
                                        </h2>
                                        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                                            <span className="text-gray-500">
                                                ${Number(singleOrder.price).toFixed(2)} ×{" "}
                                                {singleOrder.quantity}
                                            </span>
                                            <span className="font-black text-orange-600">
                                                ${Number(singleOrder.totalPrice).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="hidden text-center sm:block">
                                        <p className="text-xs font-bold uppercase text-amber-400">
                                            Quantity
                                        </p>
                                        <p className="mt-1 text-2xl font-black text-amber-700 ">
                                            {singleOrder.quantity}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => toggleOrder(index)}
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${expandedOrder === index ? 'bg-[#FFD12F]' : 'bg-gray-300'} text-black cursor-pointer duration-200 transition`}
                                    >
                                        {expandedOrder === index ? (
                                            <ChevronUp size={20} />
                                        ) : (
                                            <ChevronDown size={20} />
                                        )}
                                    </button>

                                </div>


                                {/* ================= DETAILS ================= */}

                                {expandedOrder === index && (

                                    <div className="mt-5 border-t border-gray-300 pt-5">

                                        <div className="grid gap-4 md:grid-cols-3">
                                            <div className="rounded-2xl bg-[#FFF9DF] p-5">

                                                <div className="mb-4 flex items-center gap-2">
                                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD12F]">
                                                        <Package size={18} />
                                                    </div>

                                                    <h3 className="font-black text-[#FFD12F]">
                                                        Customer
                                                    </h3>
                                                </div>

                                                <p className="font-bold text-[#171717]">
                                                    {singleOrder.customer.name}
                                                </p>

                                                <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                                    <Phone size={15} />
                                                    {singleOrder.customer.phone}
                                                </div>

                                            </div>


                                            {/* DELIVERY ADDRESS */}

                                            <div className="rounded-2xl bg-[#FFF9DF] p-5">

                                                <div className="mb-4 flex items-center gap-2">
                                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD12F]">
                                                        <MapPin size={18} />
                                                    </div>

                                                    <h3 className="font-black text-[#FFD12F]">
                                                        Delivery Address
                                                    </h3>
                                                </div>

                                                <p className="text-sm leading-6 text-gray-600">
                                                    {singleOrder.customer.address}
                                                </p>

                                            </div>


                                            {/* ORDER SUMMARY */}

                                            <div className="rounded-2xl bg-[#171717] p-5 text-white">

                                                <h3 className="mb-4 font-black">
                                                    Order Summary
                                                </h3>

                                                <div className="flex justify-between text-sm">

                                                    <span className="text-gray-400">
                                                        Unit Price
                                                    </span>

                                                    <span>
                                                        ${Number(singleOrder.price).toFixed(2)}
                                                    </span>

                                                </div>

                                                <div className="mt-2 flex justify-between text-sm">

                                                    <span className="text-gray-400">
                                                        Quantity
                                                    </span>

                                                    <span>
                                                        × {singleOrder.quantity}
                                                    </span>

                                                </div>

                                                <div className="my-3 border-t border-white/10" />

                                                <div className="flex items-center justify-between">

                                                    <span className="font-bold flex items-center">
                                                        Total <span onClick={() => deleteFN(singleOrder.foodId)} className="ml-2 hover:bg-gray-300 cursor-pointer p-1 rounded-full"><Trash2 color="red" size={15} /></span>
                                                    </span>

                                                    <span className="text-2xl font-black text-[#FFD12F]">
                                                        ${Number(singleOrder.totalPrice).toFixed(2)}
                                                    </span>

                                                </div>

                                            </div>

                                        </div>


                                        {/* SPECIAL NOTE */}

                                        {singleOrder.customer.note && (
                                            <div className="mt-4 rounded-2xl border border-orange-100 bg-orange-50 p-4">

                                                <p className="text-xs font-black uppercase tracking-wider text-orange-600">
                                                    Special Instructions
                                                </p>

                                                <p className="mt-1 text-sm text-gray-600">
                                                    {singleOrder.customer.note}
                                                </p>

                                            </div>
                                        )}

                                    </div>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default Orders;