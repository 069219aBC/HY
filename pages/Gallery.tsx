import React from 'react';
import { IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const categories = ['全部', '办公空间', '住宅', '定制家具', '智能展厅'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">实景案例展厅</h1>
      
      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
        {categories.map((cat, idx) => (
          <button 
            key={idx}
            className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition ${idx === 0 ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Layout Simulation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Office Main */}
        <div className="group relative overflow-hidden rounded-xl break-inside-avoid">
          <img src={IMAGES.OFFICE_AREA} alt="办公区" className="w-full h-72 object-cover transition duration-500 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
            <h3 className="text-white font-bold text-xl">现代开放式办公区</h3>
            <p className="text-gray-200 text-sm mt-1">玻璃隔断与工位设计</p>
          </div>
        </div>

        {/* Card 2: Tea Table */}
        <div className="group relative overflow-hidden rounded-xl break-inside-avoid">
          <img src={IMAGES.TEA_AREA} alt="洽谈区" className="w-full h-72 object-cover transition duration-500 group-hover:scale-110" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
            <h3 className="text-white font-bold text-xl">休闲洽谈区</h3>
            <p className="text-gray-200 text-sm mt-1">实木茶台与接待空间</p>
          </div>
        </div>

        {/* Card 3: Storage */}
        <div className="group relative overflow-hidden rounded-xl break-inside-avoid">
          <img src={IMAGES.STORAGE} alt="楼梯收纳" className="w-full h-72 object-cover transition duration-500 group-hover:scale-110" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
            <h3 className="text-white font-bold text-xl">楼梯下空间利用</h3>
            <p className="text-gray-200 text-sm mt-1">鸿钰家居定制柜体</p>
          </div>
        </div>

        {/* Card 4: Meeting Room */}
        <div className="group relative overflow-hidden rounded-xl break-inside-avoid lg:col-span-2">
          <img src={IMAGES.MEETING_ROOM} alt="会议室" className="w-full h-72 object-cover transition duration-500 group-hover:scale-110" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
            <h3 className="text-white font-bold text-xl">多功能会议室</h3>
            <p className="text-gray-200 text-sm mt-1">商务洽谈与团队协作</p>
          </div>
        </div>

         {/* Card 5: Workstation */}
         <div className="group relative overflow-hidden rounded-xl break-inside-avoid">
          <img src={IMAGES.WORKSTATION} alt="工位细节" className="w-full h-72 object-cover transition duration-500 group-hover:scale-110" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
            <h3 className="text-white font-bold text-xl">员工工位细节</h3>
            <p className="text-gray-200 text-sm mt-1">人性化办公配置</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;