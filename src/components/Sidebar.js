import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  BarChart3, 
  Settings,
  Car,
  Map,
  FileText
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'booking', label: 'Booking', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'map', label: 'City Map', icon: Map },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'admin', label: 'Admin', icon: Settings },
  ];

  return (
    <div className="w-64 bg-gray-900 dark:bg-gray-800 text-white min-h-screen transition-colors duration-200">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <Car className="h-8 w-8 text-blue-400" />
          <h1 className="text-xl font-bold">Smart Parking</h1>
        </div>
      </div>
      
      <nav className="mt-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-6 py-3 text-left hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors ${
                activeTab === item.id ? 'bg-blue-600 border-r-4 border-blue-400' : ''
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
