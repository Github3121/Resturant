'use server';
import React from "react";
import FetchData from "@/components/FetchData";
import SearchInput from "@/components/SearchInput";
import ControlCards from "@/components/ControlCards";

const FoodCard = async () => {
    const data = await FetchData();
    return (
        <div className="flex flex-col justify-center items-center">
            <SearchInput />
            <ControlCards data={data} />
        </div>
    );
};

export default FoodCard;