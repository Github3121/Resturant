import React from 'react';

const Footer = () => {
    return (
        <div className='h-50vh flex flex-col justify-center items-center gap-[40px] py-[80px] z-100'>
            <h1 className='text-[45px] font-bold'>Swing by soon!</h1>
            <div className='text-center flex flex-col justify-center items-center gap-8'>
                <div>
                    <h3 className='text-[18px] font-bold'>The Foodie Club</h3>
                    <p className='text-[14px]'>123 Anywhere St., Any City, State, Country 12345</p>
                </div>
                <div>
                    <h1 className='text-[18px] font-bold'>Email Address</h1>
                    <p className='text-[14px]'>hello@reallygreatsite.com</p>
                </div>
                <div>
                    <h1 className='text-[18px] font-bold'>Phone Number</h1>
                    <p className='text-[14px]'>(123) 456 7890</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;