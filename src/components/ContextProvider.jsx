'use client';
import { createContext, useContext, useState } from "react";

export const ContextApi = createContext();

const ContextProvider = ({ children }) => {
    const [order, setOrder] = useState([]);
    const setArrayOrder = (food) => {
        setOrder([...order, food])
    }
    const [inputValue, setInputValue] = useState();
    return (
        <ContextApi.Provider value={{order, setOrder, setArrayOrder, inputValue, setInputValue}}>
            {children}
        </ContextApi.Provider>
    );
};

export default ContextProvider;