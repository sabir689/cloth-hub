import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// Local images
import clothingImg from '../../assets/banner/cate1_b88e3840-6968-463e-813c-2fd50a66faf9.webp';
import sunglassesImg from '../../assets/banner/5_26d96db4-59e0-4b4d-89d5-c2f02c4c59b2.webp';
import bagsImg from '../../assets/banner/bag.jpg';
import accessories from '../../assets/banner/5k6g4b1d.jpg';

const Category = () => {
  const categories = [
    { name: "Clothing", image: clothingImg, bgColor: "bg-[#F9F3F0]" },
    { name: "Sunglasses", image: sunglassesImg, bgColor: "bg-[#F5F7F0]" },
    { name: "Bags", image: bagsImg, bgColor: "bg-[#F9F0F1]" },
    { name: "Fashion", image: clothingImg, bgColor: "bg-[#EBF2F7]" },
    { name: "Accessories", image: accessories, bgColor: "bg-[#F2F2F2]" },
  ];

  return (
    <section className="px-6 md:px-16 lg:px-24 py-16 bg-white text-black">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-xl md:text-2xl font-bold uppercase tracking-tight">
          Shop by Categories
        </h2>
        
        <div className="flex gap-3">
          <button className="prev-btn btn btn-circle btn-outline btn-sm hover:bg-black hover:text-white border-gray-300 transition-all">
            <ArrowLeft size={18} />
          </button>
          <button className="next-btn btn btn-circle btn-outline btn-sm hover:bg-black hover:text-white border-gray-300 transition-all">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Main Container: Slider on left, Fixed card on right */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* 1. The Category Slider (Flexible Width) */}
        <div className="w-full lg:w-[75%]">
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: '.prev-btn',
              nextEl: '.next-btn',
            }}
            spaceBetween={20}
            breakpoints={{
              320: { slidesPerView: 1.2 }, // Mobile
              640: { slidesPerView: 2.2 }, // Tablet
              1024: { slidesPerView: 3 },  // Desktop inside the 75% container
            }}
            className="mySwiper"
          >
            {categories.map((cat, index) => (
              <SwiperSlide key={index}>
                <div className={`relative group overflow-hidden rounded-2xl h-[400px] md:h-[450px] ${cat.bgColor} flex items-center justify-center`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-6 left-6">
                    <button className="bg-white text-black px-8 py-2.5 rounded-lg font-bold text-sm shadow-sm hover:bg-black hover:text-white transition-all duration-300 uppercase tracking-wide">
                      {cat.name}
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* 2. The Fixed "Discover" Card (Static Width) */}
        <div className="w-full lg:w-[25%]">
          <div className="border border-neutral-200 rounded-2xl h-[400px] md:h-[450px] flex flex-col justify-end p-10 group cursor-pointer hover:border-black transition-all duration-500 bg-white">
            <div className="mb-auto">
              {/* This pushes content to bottom like your mobile reference */}
            </div>
            <h3 className="text-3xl font-light leading-tight text-neutral-800 mb-8">
              Discover <br /> <span className="font-bold">all new items</span>
            </h3>
            <div className="w-14 h-14 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500 transform group-hover:rotate-45">
              <ArrowUpRight size={24} />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Category;