import React from 'react';
import { SERVICES, PROJECTS, IMAGES } from '../constants';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 md:gap-16">
      
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.HERO_BG} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/30"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            匠心筑梦 · 鸿钰生活
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
            惠州鸿钰纳装饰 2025 全新启航，定义您的理想空间
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/system" className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-full font-semibold transition shadow-lg shadow-brand-500/30">
              预约 2025 档期
            </Link>
            <Link to="/gallery" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-3 rounded-full font-semibold transition">
              浏览完工实景
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">核心服务</h2>
          <div className="w-16 h-1 bg-brand-500 mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mb-4 text-2xl group-hover:bg-brand-600 group-hover:text-white transition">
                <i className={`fa-solid ${service.icon}`}></i>
              </div>
              <h3 className="font-bold text-lg mb-2">{service.title}</h3>
              <p className="text-sm text-gray-500">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects (App Style Horizontal Scroll on Mobile) */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">2025 精选案例</h2>
              <p className="text-gray-500 mt-2">见证品质，所见即所得</p>
            </div>
            <Link to="/gallery" className="text-brand-600 hover:text-brand-700 font-semibold text-sm">
              查看全部 <i className="fa-solid fa-arrow-right ml-1"></i>
            </Link>
          </div>

          <div className="flex overflow-x-auto pb-6 gap-6 md:grid md:grid-cols-3 md:overflow-visible no-scrollbar">
            {PROJECTS.map((project) => (
              <div key={project.id} className="min-w-[280px] md:min-w-0 bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
                <div className="h-48 overflow-hidden relative">
                   <img src={project.image} alt={project.title} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                   <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
                     {project.type}
                   </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 truncate">{project.title}</h3>
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span><i className="fa-regular fa-calendar mr-1"></i>{project.startDate}</span>
                    <span className={`px-2 py-1 rounded-full ${project.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {project.status === 'Completed' ? '已完工' : '施工中'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Office Preview (Using the user's specific context) */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          <div className="md:w-1/2 relative h-64 md:h-auto">
             <img src={IMAGES.OFFICE_AREA} alt="Office" className="absolute inset-0 w-full h-full object-cover" />
             <div className="absolute inset-0 bg-brand-900/20"></div>
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">走进鸿钰纳</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              我们位于惠州市惠阳区中梁尚园，拥有专业的办公环境与设计团队。
              从舒适的洽谈区到精密的材料展厅，鸿钰纳致力于为您提供最优质的装修体验。
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <img src={IMAGES.TEA_AREA} className="rounded-lg h-24 w-full object-cover" alt="Tea" />
              <img src={IMAGES.MEETING_ROOM} className="rounded-lg h-24 w-full object-cover" alt="Meeting" />
            </div>
            <button className="self-start text-brand-600 font-bold hover:underline">
              预约参观公司 (中梁尚园店) <i className="fa-solid fa-chevron-right ml-1"></i>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;