import React, { useState } from "react";
import { ChevronDown, ShoppingBag, Zap } from "lucide-react"; 

export const MenuDropdown = ({ title, sections }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative inline-block text-right" 
      dir="rtl"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* دکمه اصلی منو */}
      <button className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-lg font-bold">
        {title}
        <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* منوی باز شونده */}
      {isOpen && (
        <div className="absolute right-0 z-50 mt-3 w-[600px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 flex gap-6">
          {sections?.map((section: any, idx: number) => (
            <div key={idx} className="flex-1">
              {section.type === "list" && (
                <div className="space-y-3">
                  <h3 className="text-indigo-600 font-bold text-sm mb-4 flex items-center gap-2">
                    <ShoppingBag size={16} /> دسته‌بندی‌ها
                  </h3>
                  {section.links?.map((link: any, lIdx: number) => (
                    <a key={lIdx} href={link.href} className={`block p-2 rounded-xl transition-all ${link.isHighlighted ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}>
                      {link.text}
                    </a>
                  ))}
                </div>
              )}

              {section.type === "featured" && (
                <div className="space-y-4">
                  <h3 className="text-orange-500 font-bold text-sm mb-4 flex items-center gap-2">
                    <Zap size={16} /> پیشنهاد ویژه
                  </h3>
                  {section.items?.map((item: any, iIdx: number) => (
                    <div key={iIdx} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-2xl h-32 bg-gray-100 mb-2">
                        <img src={item.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <h4 className="font-bold text-gray-800 text-sm">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};