import React from 'react';
import asset1 from '../../assets/asset1.png';
import asset2 from '../../assets/asset2.png';
import asset3 from '../../assets/asset3.png';
import asset4 from '../../assets/asset4.png';


const slider = () => {
    return (
        <div>
            <div className="carousel w-full sm:w-auto h-[650px]">
                <div id="slide1" className="carousel-item relative w-full">
                    <div className="flex flex-col items-center justify-center w-full h-[650px] bg-gradient-to-r from-[#632EE3] via-[#9F62F2] to-[#dad4e3] bg-cover bg-center relative p-6 md:p-8">

                        <h2 className="text-5xl md:text-7xl font-bold text-red-500 mb-6 mt-8 text-center ">
                            11.11 MEGA DEAL
                        </h2>
                        <p className="text-lg md:text-xl font-medium text-black text-center px-4 sm:hidden md:block">
                            Don’t miss out on our exclusive deals!
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 mb-4 items-center">
                            <img
                                src={asset2}
                                alt="Asset 1"
                                className="w-38 md:w-64 h-auto rounded-lg"
                            />
                            <img
                                src={asset1}
                                alt="Asset 2"
                                className="w-56 md:w-72 h-auto rounded-lg"
                            />
                        </div>
                    </div>

                    {/* Navigation arrows */}
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
                        <a href="#slide3" className="btn btn-circle">❮</a>
                        <a href="#slide2" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide2" className="carousel-item relative w-full">
                    <div className="flex flex-col items-center justify-center w-full h-[650px] bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-cover bg-center relative p-6 md:p-8">

                        <h2 className="text-5xl md:text-7xl font-bold text-red-500 mb-6 mt-4 text-center ">
                            11.11 MEGA DEAL
                        </h2>
                        <p className="text-lg md:text-xl font-medium text-black text-center px-4 sm:hidden md:block">
                            Don’t miss out on our exclusive deals!
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 mb-6 items-center">
                            <img
                                src={asset2}
                                alt="Asset 1"
                                className="w-42 md:w-64 h-auto rounded-lg"
                            />
                            <img
                                src={asset3}
                                alt="Asset 2"
                                className="w-48 md:w-110 h-auto rounded-lg"
                            />
                        </div>
                    </div>

                    {/* Navigation arrows */}
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
                        <a href="#slide1" className="btn btn-circle">❮</a>
                        <a href="#slide3" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide3" className="carousel-item relative w-full">
                    <div className="flex flex-col items-center justify-center w-full h-[650px] bg-gradient-to-r from-[#43e32e] via-[#ead09d] to-[#f0c63c] bg-cover bg-center relative p-6 md:p-8">

                        <h2 className="text-5xl md:text-7xl font-bold text-red-500 mb-6 mt-4 text-center ">
                            11.11 MEGA DEAL
                        </h2>
                        <p className="text-lg md:text-xl font-medium text-black text-center px-4 sm:hidden md:block">
                            Don’t miss out on our exclusive deals!
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 mb-6 items-center">
                            <img
                                src={asset2}
                                alt="Asset 1"
                                className="w-42 md:w-64 h-auto rounded-lg"
                            />
                            <img
                                src={asset4}
                                alt="Asset 2"
                                className="w-72 md:w-120 h-auto rounded-lg"
                            />
                        </div>
                    </div>

                    {/* Navigation arrows */}
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
                        <a href="#slide2" className="btn btn-circle">❮</a>
                        <a href="#slide1" className="btn btn-circle">❯</a>
                    </div>
                </div>
            </div>
            </div>

    );
}


export default slider;