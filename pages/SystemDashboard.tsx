import React, { useState } from 'react';
import { SYSTEM_MENU, PROJECTS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data for the chart
const budgetData = [
  { name: '硬装', amount: 85000 },
  { name: '定制', amount: 45000 },
  { name: '设备', amount: 20000 },
  { name: '软装', amount: 15000 },
];

const SystemDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('施工进度');
  const currentProject = PROJECTS[0]; // Assume first project is active

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* System Header */}
      <div className="bg-brand-600 text-white p-6 pb-12 rounded-b-3xl md:rounded-b-none md:p-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">我的工地系统</h1>
            <p className="text-brand-100 text-sm mt-1">欢迎回来, 尊贵的鸿钰纳业主</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
            <i className="fa-solid fa-user-check text-xl"></i>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-8">
        {/* Project Overview Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex gap-4">
            <img src={currentProject.image} className="w-20 h-20 rounded-lg object-cover" alt="Project" />
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-900">{currentProject.title}</h3>
              <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${currentProject.progress}%` }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>当前阶段: {currentProject.status === 'Completed' ? '竣工验收' : '油漆工程'}</span>
                <span>进度: {currentProject.progress}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Function Grid (App Icons) */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {SYSTEM_MENU.map((item) => (
            <button 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition ${activeTab === item.name ? 'bg-brand-50 text-brand-600 ring-2 ring-brand-200' : 'bg-white text-gray-600 shadow-sm'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activeTab === item.name ? 'bg-brand-600 text-white' : 'bg-gray-100'}`}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <span className="text-xs font-medium">{item.name}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Content Area */}
        <div className="bg-white rounded-xl shadow-sm p-6 min-h-[300px]">
          <h2 className="font-bold text-gray-800 text-lg mb-4 border-l-4 border-brand-500 pl-3">
            {activeTab} (2025年度)
          </h2>

          {activeTab === '施工进度' && (
            <div className="space-y-6">
              {[
                { date: '2025-02-15', title: '全屋定制家具安装', status: '进行中', color: 'blue' },
                { date: '2025-02-10', title: '第二遍油漆验收', status: '已完成', color: 'green' },
                { date: '2025-01-28', title: '木工吊顶验收', status: '已完成', color: 'green' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full bg-${log.color}-500 ring-4 ring-${log.color}-100`}></div>
                    {i !== 2 && <div className="w-0.5 h-full bg-gray-200 my-1"></div>}
                  </div>
                  <div className="pb-4">
                    <p className="text-xs text-gray-500">{log.date}</p>
                    <h4 className="font-medium text-gray-800">{log.title}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded bg-${log.color}-50 text-${log.color}-600 mt-1 inline-block`}>
                      {log.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === '预算清单' && (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="amount" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
              <div className="text-center text-sm text-gray-500 mt-2">
                总预算: ¥165,000 (已支付 80%)
              </div>
            </div>
          )}

          {(activeTab === '设计图纸' || activeTab === '售后服务') && (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400">
               <i className="fa-solid fa-folder-open text-4xl mb-3"></i>
               <p>暂无相关记录</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SystemDashboard;