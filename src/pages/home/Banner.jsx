import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// Images
import img1 from '../../assets/banner/portrait-young-happy-smiling-woman-model-with-bright-makeup-colorful-lips-with-two-pigtails-sunglasses-summer-red-clothes-isolated-showing-fuck-off-sign__1_-removebg-preview.png';
import img2 from '../../assets/banner/portrait-young-happy-smiling-woman-model-with-bright-makeup-colorful-lips-with-two-pigtails-sunglasses-summer-red-clothes-isolated-showing-fuck-off-sign__1_-removebg-preview.png';
import img3 from '../../assets/banner/portrait-young-happy-smiling-woman-model-with-bright-makeup-colorful-lips-with-two-pigtails-sunglasses-summer-red-clothes-isolated-showing-fuck-off-sign__1_-removebg-preview.png';

const Banner = () => {
    const slides = [
        {
            title: "Simple Style",
            subtitle: "From casual to formal, we've got you covered",
            image: img1,
            circleColor: "bg-red-200"
        },
        {
            title: "Modern Look",
            subtitle: "Discover the latest trends in urban fashion",
            image: img2,
            circleColor: "bg-blue-100"
        },
        {
            title: "Summer Vibes",
            subtitle: "Lightweight fabrics for the sunny days ahead",
            image: img3,
            circleColor: "bg-orange-100"
        }
    ];

    return (
        <div className="w-full bg-slate-50 overflow-hidden">
            <style>
                {`
                @keyframes slideUp {
                    from { 
                        opacity: 0; 
                        transform: translateY(30px); 
                    }
                    to { 
                        opacity: 1; 
                        transform: translateY(0); 
                    }
                }

                /* This class hides elements initially */
                .reveal-item {
                    opacity: 0;
                }

                /* When the slide is active, trigger the children one by one */
                .swiper-slide-active .title-anim {
                    animation: slideUp 0.8s ease-out forwards;
                    animation-delay: 0.3s;
                }

                .swiper-slide-active .subtitle-anim {
                    animation: slideUp 0.8s ease-out forwards;
                    animation-delay: 0.6s; /* Starts after title is halfway done */
                }

                .swiper-slide-active .btn-anim {
                    animation: slideUp 0.8s ease-out forwards;
                    animation-delay: 0.9s; /* Starts last */
                }

                .swiper-pagination-bullet-active {
                    background: black !important;
                    width: 20px !important;
                    border-radius: 5px !important;
                }
                `}
            </style>

            <Swiper
                effect={'fade'}
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                modules={[Autoplay, Pagination, EffectFade]}
                className="mySwiper"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="min-h-[500px] lg:min-h-[600px] flex items-center px-6 md:px-16 lg:px-24 py-12">
                            <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center">

                                {/* Left Text Section */}
                                <div className="space-y-6 text-center md:text-left">

                                    {/* 1. Title - First to arrive */}
                                    <h1 className="reveal-item title-anim text-5xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-tight">
                                        {slide.title}
                                    </h1>

                                    {/* 2. Subtitle - Second to arrive */}
                                    <p className="reveal-item subtitle-anim text-lg text-neutral-600 max-w-md mx-auto md:mx-0">
                                        {slide.subtitle}
                                    </p>

                                    {/* 3. Button - Third to arrive */}
                                    <div className="reveal-item btn-anim pt-3">
                                        <button className="btn bg-black hover:bg-neutral-800 text-white border-none rounded-sm px-10 text-lg flex items-center gap-3 mx-auto md:mx-0 transition-transform hover:scale-105">
                                            Shop collection
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* Right Image Section */}
                                <div className="relative flex justify-center md:justify-end items-center h-full">
                                    <div className={`absolute w-[300px] h-[300px] lg:w-[480px] lg:h-[480px] ${slide.circleColor} rounded-full z-0 transition-colors duration-1000`}></div>
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="relative z-10 w-full max-w-[450px] lg:max-w-[550px] h-auto object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Banner;