'use client'
import React, { useContext, useState } from 'react';
import { ContextApi } from './ContextProvider';

const SearchInput = () => {
    const [toggle, setToggle] = useState(false);
    const { setInputValue } = useContext(ContextApi);
    return (
        <label className={`duration-300 ${toggle ? 'input' : 'bg-white p-2'} rounded-2xl cursor-pointer outline-0`}>
            <svg onClick={() => setToggle(!toggle)} className="h-[26px] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                </g>
            </svg>
            <input onChange={(e) => setInputValue(e.target.value)} className={`${toggle ? 'block' : 'hidden'}`} type="search" required placeholder="Search Food" />
        </label>
    );
};

export default SearchInput;