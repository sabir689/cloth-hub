import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import cloth from '../../assets/banner/clothing.webp';
import sunglass from '../../assets/banner/sunglass.jpg';
import bags from '../../assets/banner/bag.jpg';
import fashion from '../../assets/banner/fashion.jpg';
import accessories from '../../assets/banner/shoe.jpg';

const Category = () => {
  const swiperRef = useRef(null);

  const categories = [
    { name: 'Clothing', img: cloth },
    { name: 'Sunglasses', img: sunglass },
    { name: 'Bags', img: bags },
    { name: 'Fashion', img: fashion },
    { name: 'Accessories', img: accessories },
  ];

  return (
    <div className='bg-white text-black p-6 md:p-10 font-sans'>
      {/* Header Row */}
      <div className="flex items-center justify-between mb-8">
        <h3 className="font-bold text-xs tracking-[0.2em] uppercase">Shop by Categories</h3>

        <div className="flex gap-2">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="p-3 border border-gray-300 rounded-full hover:bg-black hover:text-white transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="p-3 border border-gray-300 rounded-full hover:bg-black hover:text-white transition-all shadow-sm active:scale-95"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* SLIDER SECTION */}
        <div className="flex-1 min-w-0">
          <Swiper
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={2}
            breakpoints={{
              320: { slidesPerView: 1.2, spaceBetween: 16 }, // Improved mobile peek
              640: { slidesPerView: 1.5 },
              1024: { slidesPerView: 2.2 },
            }}
            className="mySwiper"
          >
            {categories.map((cat, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-[250px] md:h-[440px] rounded-2xl group cursor-pointer overflow-hidden bg-gray-100">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={cat.img}
                    alt={cat.name}
                  />
                  <div className="absolute bottom-8 left-8">
                    <span className="bg-white px-8 py-3 rounded-lg text-[13px] font-bold shadow-md tracking-tight 
hover:bg-black hover:text-white transition-colors duration-300 cursor-pointer">
                      {cat.name}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* FIXED DISCOVER CARD - Updated for Mobile Visibility */}
        <div className="lg:w-[350px] w-full border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-row lg:flex-col items-center lg:items-start justify-between lg:justify-end relative h-auto lg:h-[480px] shrink-0 hover:border-black transition-all group cursor-pointer">
          <div className="lg:mb-8">
            <h2 className="text-xl md:text-2xl lg:text-4xl font-normal leading-[1.1] tracking-tight text-gray-800">
              Discover <br className="hidden lg:block" />
              <span className="text-gray-500 ml-1 lg:ml-0">all new items</span>
            </h2>
          </div>
          <button className="w-12 h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
            <ArrowUpRight size={24} lg:size={28} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Category;