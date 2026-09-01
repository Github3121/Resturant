'use client'
import React, { useContext } from 'react';
import Card from './Card';
import { ContextApi } from './ContextProvider';
import { ShoppingBag } from 'lucide-react';

const ControlCards = ({ data }) => {
    const { inputValue = '' } = useContext(ContextApi);
    const findedFood = data.filter((res) => res.name.toLowerCase().includes(inputValue.toLowerCase()));

    if (findedFood.length === 0) {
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
        <div className="flex flex-wrap justify-center items-center gap-5 mt-5">
            {findedFood.map((food) => <Card key={food.id} food={food} />)}
        </div>
    );
};

export default ControlCards;