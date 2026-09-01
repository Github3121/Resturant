import FetchData from '@/components/FetchData';
import OrderForm from '@/components/OrderForm';
import React from 'react';

const Order = async ({params}) => {
    const {id} = await params;
    const foodData = await fetch('https://raw.githubusercontent.com/Github3121/Resturant/refs/heads/main/public/foods.json');
    const res = await foodData.json();
    const rocs = res.menu;
    const food = rocs.find((res) => res.id == id);
    return (
        <div className='mx-[30%] bg-amber-500 p-10 rounded-2xl border-2 border-white'>
            <OrderForm food={food} />
        </div>
    );
};

export default Order;