import React, { useState, useEffect } from 'react';
import { Heart, Eye, ArrowLeftRight, ShoppingCart } from 'lucide-react';

const BestSeller = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Note: Ensure products.json is located in your 'public' folder
    // or adjust the fetch/import path accordingly.
    import('../../../public/products.json').then((res) => {
      // Filtering based on the "badge" field in your JSON
      const filtered = res.default.filter(item => item.badge === "Best Seller");
      setProducts(filtered);
    });
  }, []);

  // Helper to convert descriptive color names to CSS-friendly values
  const getColorStyle = (color) => {
    const colorMap = {
      "Army Green": "#4B5320",
      "Navy Blue": "#000080",
      "Beige": "#F5F5DC",
      "Default": "#e5e5e5"
    };
    // If it's in our map, use it; otherwise, try standard CSS color conversion
    return colorMap[color] || color.toLowerCase().replace(/\s/g, '');
  };

  return (
    <section className="bg-white py-12 md:py-20 px-4 md:px-10 font-sans max-w-[1440px] mx-auto">
      {/* --- Section Header --- */}
      <div className="text-center mb-10 md:mb-16">
        <h2 className="text-3xl md:text-[40px] font-normal mb-3 tracking-tight text-[#111]">
          Best Seller
        </h2>
        <p className="text-[#717171] text-sm md:text-base">
          Shop the Latest Styles: Stay ahead of the curve with our newest arrivals
        </p>
      </div>

      {/* --- Product Grid --- */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-7 md:gap-y-12">
        {products.map((product) => {
          // Logic for Discount/Sale Badge
          const hasDiscount = product.salePrice && product.salePrice < product.price;
          const discountPercentage = hasDiscount 
            ? Math.round(((product.price - product.salePrice) / product.price) * 100) 
            : null;

          return (
            <div key={product.id} className="group cursor-pointer">
              
              {/* --- Image Container with Hover Effects --- */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#f6f6f6] mb-5 flex items-center justify-center">
                
                {/* Primary Image */}
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                
                {/* Secondary Image (Visible on Hover) */}
                <img
                  src={product.images[1] || product.images[0]}
                  alt={`${product.title} view 2`}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-0 group-hover:opacity-100 group-hover:scale-110"
                />
                
                {/* --- Action Sidebar (Wishlist, Compare, Quick View) --- */}
                <div className="absolute top-4 right-[-50px] group-hover:right-4 flex flex-col gap-2 transition-all duration-300 opacity-0 group-hover:opacity-100 z-10">
                  <button title="Add to Wishlist" className="bg-white p-2.5 rounded-full shadow-md hover:bg-black hover:text-white transition-all transform active:scale-90">
                    <Heart size={18} />
                  </button>
                  <button title="Compare" className="bg-white p-2.5 rounded-full shadow-md hover:bg-black hover:text-white transition-all transform active:scale-90">
                    <ArrowLeftRight size={18} />
                  </button>
                  <button title="Quick View" className="bg-white p-2.5 rounded-full shadow-md hover:bg-black hover:text-white transition-all transform active:scale-90">
                    <Eye size={18} />
                  </button>
                </div>

                {/* --- Quick Add / Sizes Drawer --- */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out border-t border-gray-100 z-10">
                  <p className="text-[10px] uppercase tracking-[0.15em] font-bold mb-3 text-center text-gray-400">
                    Quick Add
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {product.sizes.map((size) => (
                      <button 
                        key={size}
                        className="text-[11px] border border-gray-200 min-w-[36px] h-9 px-2 flex items-center justify-center rounded bg-white hover:bg-black hover:text-white hover:border-black transition-all font-medium"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* --- Badges --- */}
                <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                  {hasDiscount && (
                    <span className="bg-[#EB5757] text-white text-[11px] font-bold px-2.5 py-1 rounded">
                      -{discountPercentage}%
                    </span>
                  )}
                </div>
              </div>

              {/* --- Product Info --- */}
              <div className="flex flex-col gap-1 text-left px-1">
                <h3 className="text-sm md:text-[15px] font-medium text-[#111] line-clamp-1 group-hover:text-[#EB5757] transition-colors">
                  {product.title}
                </h3>
                
                <div className="flex items-center gap-2 mt-0.5">
                  {hasDiscount ? (
                    <>
                      <span className="text-[#EB5757] text-sm md:text-base font-bold">
                        ${product.salePrice.toFixed(2)}
                      </span>
                      <span className="text-[#717171] line-through text-xs md:text-sm">
                        ${product.price.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-sm md:text-base font-bold text-[#111]">
                      ${product.price.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* --- Color Swatches --- */}
                <div className="flex gap-2.5 mt-2.5">
                  {product.colors.map((color, index) => (
                    <span 
                      key={index}
                      title={color}
                      className="w-4 h-4 rounded-full border border-gray-200 cursor-pointer ring-1 ring-offset-2 ring-transparent hover:ring-black transition-all"
                      style={{ 
                        backgroundColor: getColorStyle(color),
                        boxShadow: color === 'White' ? 'inset 0 0 2px rgba(0,0,0,0.05)' : 'none'
                      }}
                    />
                  ))}
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BestSeller;