import React from 'react';

const About = () => {
    return (
        <div className='flex justify-center items-center h-[80vh] border-b border-gray-300 shadow'>
            <div className='flex justify-between items-center gap-[115px] border-2 px-10 py-5 border-white bg-[#ffffff80] backdrop-blur-2xl'>
                <img src='/burger.png' width={500} className='rounded-4xl' />
                <div className='mr-10'>
                    <h1 className='caprasimo-regular text-[45px]'>About Us</h1>
                    <p className='wrap-break-word text-[20px]'>We have been serving <br />irresistible comfort food since <br />2011. Our mission is to keep <br />you smiling with every bite. <br />Treat yourself to a feel-good <br />meal today!</p>
                </div>
            </div>
        </div>
    );
};

export default About;