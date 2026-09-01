'use client';
import { Heart, ShoppingCart } from "lucide-react";
import Link from 'next/link';

const Card = ({ food }) => {
    const { name, category, price, description, image } = food;
    return (
        <>
            <div className="group w-full max-w-sm overflow-hidden rounded-[28px] bg-white shadow-[0_15px_40px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_55px_rgba(0,0,0,0.18)]">
                <div className="relative h-64 w-full cursor-move overflow-hidden">
                    <img
                        src={image}
                        alt={name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    <button
                        type="button"
                        aria-label="Add to favorites"
                        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition-all duration-200 hover:scale-110 hover:bg-orange-50"
                    >
                        <Heart
                            size={21}
                            strokeWidth={2.2}
                            className="text-orange-500"
                        />
                    </button>
                </div>
                <div className="p-6">
                    <span className="inline-flex rounded-full bg-[#FFD12F] px-4 py-1.5 text-sm font-bold text-black">
                        {category}
                    </span>
                    <h3 className="mt-4 font-serif text-3xl font-black leading-tight text-[#171717]">
                        {name}
                    </h3>
                    <p className="mt-3 min-h-[52px] text-[15px] leading-6 text-gray-500">
                        {description}
                    </p>
                    <div className="mt-6 flex items-center justify-between gap-4">
                        <div>
                            <span className="text-3xl font-black text-[#F45B0C]">
                                {price}
                            </span>
                        </div>
                        <Link href={`/foods/${food.id}`}>
                            <button
                                className="flex items-center gap-2 rounded-full bg-[#FFD12F] px-5 py-3 text-sm font-bold text-black shadow-sm transition-all cursor-pointer duration-200 hover:scale-105 hover:bg-[#ffc928] active:scale-95"
                            >
                                <ShoppingCart size={19} strokeWidth={2.5} />
                                <span>Add to Order</span>
                            </button></Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Card;