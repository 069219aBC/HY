import { Project, ServiceItem } from './types';

// NOTE: These placeholder images simulate the "Real Company Images" provided by the user
// (Office glass partition, Tea table area, Under-stair storage, Meeting room).
export const IMAGES = {
  // Simulating the user's "Office Cubicle/Glass Partition" photo
  OFFICE_AREA: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
  // Simulating the "Tea Table/Stairs" photo
  TEA_AREA: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000",
  // Simulating "Under-stair storage/shelving"
  STORAGE: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000",
  // Simulating "Desk/Monitor"
  WORKSTATION: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000",
  // Simulating "Conference Table"
  MEETING_ROOM: "https://images.unsplash.com/photo-1517502884422-41e157d4ed30?auto=format&fit=crop&q=80&w=1000",
  
  HERO_BG: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600",
};

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: '鸿钰纳运营中心 (中梁尚园)',
    status: 'Completed',
    progress: 100,
    startDate: '2025-01-01',
    image: IMAGES.OFFICE_AREA,
    type: 'Office'
  },
  {
    id: 'p2',
    title: '金山湖畔·私人茶室定制',
    status: 'Construction',
    progress: 65,
    startDate: '2025-02-10',
    image: IMAGES.TEA_AREA,
    type: 'Commercial'
  },
  {
    id: 'p3',
    title: '江北CBD·智能家居样板间',
    status: 'Design',
    progress: 30,
    startDate: '2025-03-01',
    image: IMAGES.STORAGE,
    type: 'Residential'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    icon: 'fa-paint-roller',
    title: '全案装修',
    desc: '从设计到施工，一站式专业服务，打造理想空间。'
  },
  {
    icon: 'fa-couch',
    title: '鸿钰家居定制',
    desc: '自有工厂，量身定制柜体、楼梯及办公家具。'
  },
  {
    icon: 'fa-microchip',
    title: '智能系统',
    desc: '引入2025最新智能家居中控，科技赋能生活。'
  },
  {
    icon: 'fa-ruler-combined',
    title: '免费量房',
    desc: '惠州全城免费上门量尺，出具精准平面方案。'
  }
];

export const SYSTEM_MENU = [
  { name: '施工进度', icon: 'fa-hard-hat', path: '/system' },
  { name: '预算清单', icon: 'fa-file-invoice-dollar', path: '/system/budget' },
  { name: '设计图纸', icon: 'fa-layer-group', path: '/system/drawings' },
  { name: '售后服务', icon: 'fa-headset', path: '/system/service' },
];