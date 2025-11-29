import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper to determine active state
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* --- Desktop Header (Website Mode) --- */}
      <header className="bg-white shadow-sm sticky top-0 z-50 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Area */}
            <div className="flex items-center gap-3">
              <div className="bg-brand-600 text-white p-2 rounded-lg">
                <i className="fa-solid fa-house-chimney text-2xl"></i>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">鸿钰纳装饰</h1>
                <p className="text-xs text-gray-500 tracking-widest">HONGYU DECORATION 2025</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="flex space-x-8">
              <Link to="/" className={`${isActive('/') ? 'text-brand-600 font-bold' : 'text-gray-600 hover:text-brand-500'} transition-colors`}>首页</Link>
              <Link to="/gallery" className={`${isActive('/gallery') ? 'text-brand-600 font-bold' : 'text-gray-600 hover:text-brand-500'} transition-colors`}>案例展厅</Link>
              <Link to="/system" className={`${isActive('/system') ? 'text-brand-600 font-bold' : 'text-gray-600 hover:text-brand-500'} transition-colors`}>鸿钰家居APP系统</Link>
              <Link to="/ai-design" className={`${isActive('/ai-design') ? 'text-brand-600 font-bold' : 'text-gray-600 hover:text-brand-500'} transition-colors`}>
                 <i className="fa-solid fa-robot mr-1"></i>智能顾问
              </Link>
            </nav>

            {/* CTA Button */}
            <button className="bg-brand-600 text-white px-6 py-2 rounded-full hover:bg-brand-700 transition shadow-lg shadow-brand-200">
              免费报价
            </button>
          </div>
        </div>
      </header>

      {/* --- Mobile Header (App Mode) --- */}
      <header className="md:hidden bg-white shadow-sm sticky top-0 z-50 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <div className="bg-brand-600 text-white p-1.5 rounded-md">
                <i className="fa-solid fa-house-chimney text-lg"></i>
           </div>
           <span className="font-bold text-lg text-gray-800">鸿钰纳</span>
        </div>
        <div className="flex gap-4 text-gray-600">
          <i className="fa-regular fa-bell text-xl"></i>
          <i className="fa-solid fa-bars text-xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}></i>
        </div>
      </header>

      {/* --- Main Content --- */}
      <main className="flex-grow pb-20 md:pb-0">
        {children}
      </main>

      {/* --- Mobile Bottom Tab Bar (App Mode) --- */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-between items-center z-50">
        <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-brand-600' : 'text-gray-400'}`}>
          <i className="fa-solid fa-house text-xl"></i>
          <span className="text-[10px]">首页</span>
        </Link>
        <Link to="/gallery" className={`flex flex-col items-center gap-1 ${isActive('/gallery') ? 'text-brand-600' : 'text-gray-400'}`}>
          <i className="fa-solid fa-images text-xl"></i>
          <span className="text-[10px]">案例</span>
        </Link>
        
        {/* Central Action Button */}
        <div className="relative -top-5">
          <Link to="/ai-design" className="bg-brand-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-brand-300">
             <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
          </Link>
        </div>

        <Link to="/system" className={`flex flex-col items-center gap-1 ${isActive('/system') ? 'text-brand-600' : 'text-gray-400'}`}>
          <i className="fa-solid fa-briefcase text-xl"></i>
          <span className="text-[10px]">工地</span>
        </Link>
        <Link to="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-gray-400' : 'text-gray-400'}`}> 
          <i className="fa-solid fa-user text-xl"></i>
          <span className="text-[10px]">我的</span>
        </Link>
      </div>

      {/* --- Desktop Footer --- */}
      <footer className="bg-gray-900 text-white py-12 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
               <div className="bg-brand-600 text-white p-1.5 rounded-md">
                    <i className="fa-solid fa-house-chimney text-lg"></i>
               </div>
               <h3 className="text-xl font-bold">鸿钰纳装饰</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              惠州市鸿钰纳装饰工程有限公司<br/>
              专注办公空间设计、商业装修、住宅全案及鸿钰家居定制服务。
            </p>
            <p className="text-gray-500 text-xs mt-6">© 2025 Hongyu Decoration. All rights reserved.</p>
          </div>

          {/* Services Column */}
          <div className="md:pl-8">
            <h4 className="font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">服务与支持</h4>
            <ul className="text-gray-400 text-sm space-y-3">
              <li className="hover:text-brand-500 transition"><i className="fa-solid fa-check mr-2 text-xs"></i>全案装修设计</li>
              <li className="hover:text-brand-500 transition"><i className="fa-solid fa-check mr-2 text-xs"></i>鸿钰家居定制 (柜体/楼梯)</li>
              <li className="hover:text-brand-500 transition"><i className="fa-solid fa-check mr-2 text-xs"></i>商业办公空间</li>
              <li className="hover:text-brand-500 transition"><i className="fa-solid fa-check mr-2 text-xs"></i>智能家居系统</li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
             <h4 className="font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">联系我们</h4>
             <ul className="text-gray-300 text-sm space-y-4">
               <li className="flex items-center group">
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center mr-3 group-hover:bg-brand-600 transition">
                    <i className="fa-solid fa-phone text-sm"></i>
                 </div>
                 <div>
                    <p className="text-xs text-gray-500">咨询热线 (白女士)</p>
                    <p className="font-bold text-lg">182 4405 9995</p>
                 </div>
               </li>
               <li className="flex items-center group">
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center mr-3 group-hover:bg-brand-600 transition">
                    <i className="fa-solid fa-envelope text-sm"></i>
                 </div>
                 <div>
                    <p className="text-xs text-gray-500">电子邮箱</p>
                    <p className="font-medium">1052160519@qq.com</p>
                 </div>
               </li>
               <li className="flex items-start group">
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center mr-3 mt-1 group-hover:bg-brand-600 transition">
                    <i className="fa-solid fa-location-dot text-sm"></i>
                 </div>
                 <div>
                    <p className="text-xs text-gray-500">公司地址</p>
                    <p className="font-medium leading-relaxed">
                      广东省惠州市惠阳区人民六路<br/>
                      中梁尚园 1 栋 815 室
                    </p>
                 </div>
               </li>
             </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;