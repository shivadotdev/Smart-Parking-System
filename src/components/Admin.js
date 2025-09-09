import React, { useState, useEffect } from 'react';
import { Settings, Users, DollarSign, Bell, Shield, BarChart3, PieChart, TrendingUp, Clock, AlertTriangle, Eye, MapPin, Leaf, Brain, Zap, Activity, TrendingDown, Globe, Car, Camera, QrCode, Lock, User, LogIn, LogOut } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const Admin = ({ slots = [] }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [showLogin, setShowLogin] = useState(true);
  
  // Admin Credentials
  const ADMIN_CREDENTIALS = {
    username: 'shivakumar',
    password: 'shivakumar123'
  };
  const [settings, setSettings] = useState({
    hourlyRate: 2.00,
    dailyMax: 15.00,
    reservationFee: 1.00,
    maxReservationHours: 8,
    autoReleaseMinutes: 15
  });

  const [analytics, setAnalytics] = useState({
    hourlyData: [],
    dailyData: [],
    peakHours: [],
    utilizationRate: 0
  });

  // Smart Governance Features State
  const [revenueData, setRevenueData] = useState({
    daily: [],
    monthly: [],
    totalRevenue: 0,
    currency: '₹', // Indian Rupees
    trends: {}
  });

  const [fraudDetection, setFraudDetection] = useState({
    alerts: [],
    suspiciousVehicles: [],
    aiConfidence: 0,
    totalFraudAttempts: 0
  });

  const [heatmapData, setHeatmapData] = useState({
    zones: [],
    intensity: {},
    peakTimes: {}
  });

  const [environmentalImpact, setEnvironmentalImpact] = useState({
    co2Saved: 0,
    searchTimeReduced: 0,
    fuelSaved: 0,
    treesEquivalent: 0
  });

  // Generate analytics data
  useEffect(() => {
    // Generate hourly data for the last 24 hours
    const hourlyData = Array.from({ length: 24 }, (_, i) => ({
      hour: `${i}:00`,
      occupancy: Math.floor(Math.random() * 100),
      revenue: Math.floor(Math.random() * 50) + 10
    }));

    // Generate daily data for the last 7 days
    const dailyData = Array.from({ length: 7 }, (_, i) => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      return {
        day: days[i],
        occupancy: Math.floor(Math.random() * 100),
        revenue: Math.floor(Math.random() * 200) + 50
      };
    });

    // Find peak hours
    const peakHours = hourlyData
      .sort((a, b) => b.occupancy - a.occupancy)
      .slice(0, 3)
      .map(item => item.hour);

    // Calculate current utilization
    const occupiedSlots = slots.filter(s => s.status === 'occupied').length;
    const totalSlots = slots.length;
    const utilizationRate = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

    setAnalytics({
      hourlyData,
      dailyData,
      peakHours,
      utilizationRate
    });

    // Generate Revenue Data
    const dailyRevenue = Array.from({ length: 30 }, (_, i) => ({
      date: `Day ${i + 1}`,
      revenue: Math.floor(Math.random() * 5000) + 2000,
      transactions: Math.floor(Math.random() * 200) + 50
    }));

    const monthlyRevenue = Array.from({ length: 12 }, (_, i) => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return {
        month: months[i],
        revenue: Math.floor(Math.random() * 50000) + 20000,
        growth: Math.floor(Math.random() * 20) - 5
      };
    });

    const totalRevenue = dailyRevenue.reduce((sum, day) => sum + day.revenue, 0);

    setRevenueData({
      daily: dailyRevenue,
      monthly: monthlyRevenue,
      totalRevenue,
      currency: '₹',
      trends: {
        dailyGrowth: 12.5,
        weeklyGrowth: 8.3,
        monthlyGrowth: 15.7
      }
    });

    // Generate Fraud Detection Data
    const fraudAlerts = [
      {
        id: 1,
        vehicle: 'KA-01-AB-1234',
        location: 'Zone A - Slot 15',
        time: '14:32',
        type: 'Unauthorized Parking',
        confidence: 95,
        status: 'Active'
      },
      {
        id: 2,
        vehicle: 'MH-02-CD-5678',
        location: 'Zone B - Slot 8',
        time: '13:15',
        type: 'Expired Booking',
        confidence: 88,
        status: 'Resolved'
      },
      {
        id: 3,
        vehicle: 'DL-03-EF-9012',
        location: 'Zone C - Slot 22',
        time: '12:45',
        type: 'Duplicate License Plate',
        confidence: 92,
        status: 'Under Review'
      }
    ];

    setFraudDetection({
      alerts: fraudAlerts,
      suspiciousVehicles: ['KA-01-AB-1234', 'MH-02-CD-5678'],
      aiConfidence: 89,
      totalFraudAttempts: 23
    });

    // Generate Heatmap Data
    const heatmapZones = [
      { id: 'A', name: 'Downtown Core', intensity: 95, color: 'red' },
      { id: 'B', name: 'Business District', intensity: 78, color: 'orange' },
      { id: 'C', name: 'Shopping Mall', intensity: 82, color: 'orange' },
      { id: 'D', name: 'Residential Area', intensity: 45, color: 'green' },
      { id: 'E', name: 'Airport Terminal', intensity: 88, color: 'orange' },
      { id: 'F', name: 'University Campus', intensity: 65, color: 'yellow' }
    ];

    setHeatmapData({
      zones: heatmapZones,
      intensity: {
        peak: '14:00-16:00',
        low: '02:00-06:00'
      },
      peakTimes: {
        morning: '08:00-10:00',
        afternoon: '14:00-16:00',
        evening: '18:00-20:00'
      }
    });

    // Generate Environmental Impact Data
    setEnvironmentalImpact({
      co2Saved: 125.7, // kg CO2
      searchTimeReduced: 45.2, // minutes per day
      fuelSaved: 8.3, // liters per day
      treesEquivalent: 5.7 // trees equivalent
    });
  }, [slots]);

  // Calculate slot statistics
  const slotStats = {
    total: slots.length,
    free: slots.filter(s => s.status === 'free').length,
    occupied: slots.filter(s => s.status === 'occupied').length,
    reserved: slots.filter(s => s.status === 'reserved').length
  };

  // Pie chart data
  const pieData = [
    { name: 'Free', value: slotStats.free, color: '#10B981' },
    { name: 'Occupied', value: slotStats.occupied, color: '#EF4444' },
    { name: 'Reserved', value: slotStats.reserved, color: '#F59E0B' }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Authentication Functions
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    if (loginData.username === ADMIN_CREDENTIALS.username && 
        loginData.password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
      setShowLogin(false);
      // Store authentication in sessionStorage
      sessionStorage.setItem('adminAuthenticated', 'true');
    } else {
      setLoginError('Invalid username or password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowLogin(true);
    setLoginData({ username: '', password: '' });
    setLoginError('');
    sessionStorage.removeItem('adminAuthenticated');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Check if user is already authenticated on component mount
  useEffect(() => {
    const isAuth = sessionStorage.getItem('adminAuthenticated');
    if (isAuth === 'true') {
      setIsAuthenticated(true);
      setShowLogin(false);
    }
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'revenue', label: 'Revenue', icon: DollarSign },
    { id: 'fraud', label: 'Fraud Detection', icon: Shield },
    { id: 'heatmap', label: 'Heatmap Analytics', icon: MapPin },
    { id: 'environment', label: 'Environmental Impact', icon: Leaf },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'pricing', label: 'Pricing', icon: TrendingUp },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  const renderSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">System Settings</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-medium text-gray-700 mb-4">Parking Configuration</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Max Reservation Hours
              </label>
              <input
                type="number"
                value={settings.maxReservationHours}
                onChange={(e) => handleSettingChange('maxReservationHours', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Auto Release Time (minutes)
              </label>
              <input
                type="number"
                value={settings.autoReleaseMinutes}
                onChange={(e) => handleSettingChange('autoReleaseMinutes', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-medium text-gray-700 mb-4">System Status</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">IoT Sensors</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Payment Gateway</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Database</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">Healthy</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">API Services</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">Running</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPricing = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Pricing Configuration</h3>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Hourly Rate ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={settings.hourlyRate}
              onChange={(e) => handleSettingChange('hourlyRate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Daily Maximum ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={settings.dailyMax}
              onChange={(e) => handleSettingChange('dailyMax', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Reservation Fee ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={settings.reservationFee}
              onChange={(e) => handleSettingChange('reservationFee', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">User Management</h3>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h4 className="text-lg font-medium text-gray-700">Registered Users</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">John Doe</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">john@example.com</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button className="text-blue-600 hover:text-blue-900">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Admin Dashboard</h3>
      
      {/* Live Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Slots</p>
              <p className="text-2xl font-bold text-gray-900">{slotStats.total}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-500">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Free Slots</p>
              <p className="text-2xl font-bold text-green-600">{slotStats.free}</p>
            </div>
            <div className="p-3 rounded-full bg-green-500">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Occupied</p>
              <p className="text-2xl font-bold text-red-600">{slotStats.occupied}</p>
            </div>
            <div className="p-3 rounded-full bg-red-500">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Reserved</p>
              <p className="text-2xl font-bold text-yellow-600">{slotStats.reserved}</p>
            </div>
            <div className="p-3 rounded-full bg-yellow-500">
              <PieChart className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Status Pie Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Live Slot Status</h4>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>

        {/* Hourly Occupancy Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">24-Hour Occupancy Pattern</h4>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.hourlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="occupancy" stroke="#3B82F6" strokeWidth={2} name="Occupancy %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Daily Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Pattern */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Weekly Occupancy Pattern</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="occupancy" fill="#10B981" name="Occupancy %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Hours & Insights */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Peak Hours & Insights</h4>
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <h5 className="font-semibold text-blue-800 mb-2">Top 3 Busiest Hours</h5>
              <div className="space-y-2">
                {analytics.peakHours.map((hour, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-blue-700">{hour}</span>
                    <span className="px-2 py-1 bg-blue-200 text-blue-800 rounded-full text-sm">
                      {index === 0 ? 'Peak' : index === 1 ? 'High' : 'Busy'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h5 className="font-semibold text-green-800 mb-2">Current Utilization</h5>
              <div className="text-3xl font-bold text-green-600">{analytics.utilizationRate}%</div>
              <div className="text-sm text-green-600 mt-1">
                {analytics.utilizationRate > 80 ? 'High Demand' : 
                 analytics.utilizationRate > 50 ? 'Moderate Usage' : 'Low Usage'}
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4">
              <h5 className="font-semibold text-yellow-800 mb-2">Revenue Insights</h5>
              <div className="space-y-1 text-sm text-yellow-700">
                <div>Today's Revenue: $245</div>
                <div>Weekly Average: $1,680</div>
                <div>Peak Hour Revenue: $89</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Revenue Dashboard Component
  const renderRevenueDashboard = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">💰 Revenue Dashboard</h3>
      
      {/* Revenue Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">{revenueData.currency}{revenueData.totalRevenue.toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-full bg-green-500">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Daily Growth</p>
              <p className="text-2xl font-bold text-blue-600">+{revenueData.trends.dailyGrowth}%</p>
            </div>
            <div className="p-3 rounded-full bg-blue-500">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Weekly Growth</p>
              <p className="text-2xl font-bold text-purple-600">+{revenueData.trends.weeklyGrowth}%</p>
            </div>
            <div className="p-3 rounded-full bg-purple-500">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Growth</p>
              <p className="text-2xl font-bold text-orange-600">+{revenueData.trends.monthlyGrowth}%</p>
            </div>
            <div className="p-3 rounded-full bg-orange-500">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Daily Revenue Trend (30 Days)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData.daily}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => [`${revenueData.currency}${value}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Monthly Revenue Growth</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData.monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`${revenueData.currency}${value}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  // Fraud Detection Component
  const renderFraudDetection = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">🛡️ Fraud Detection AI</h3>
      
      {/* AI Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">AI Confidence</p>
              <p className="text-2xl font-bold text-blue-600">{fraudDetection.aiConfidence}%</p>
            </div>
            <div className="p-3 rounded-full bg-blue-500">
              <Brain className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-2xl font-bold text-red-600">{fraudDetection.alerts.filter(a => a.status === 'Active').length}</p>
            </div>
            <div className="p-3 rounded-full bg-red-500">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Fraud Attempts</p>
              <p className="text-2xl font-bold text-orange-600">{fraudDetection.totalFraudAttempts}</p>
            </div>
            <div className="p-3 rounded-full bg-orange-500">
              <Shield className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Fraud Alerts Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h4 className="text-lg font-medium text-gray-700">🚨 Live Fraud Alerts</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fraudDetection.alerts.map((alert) => (
                <tr key={alert.id} className={alert.status === 'Active' ? 'bg-red-50' : ''}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Car className="h-4 w-4 text-gray-400 mr-2" />
                      <div className="text-sm font-medium text-gray-900">{alert.vehicle}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{alert.location}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">{alert.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{width: `${alert.confidence}%`}}></div>
                      </div>
                      <span className="text-sm text-gray-600">{alert.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      alert.status === 'Active' ? 'bg-red-100 text-red-800' :
                      alert.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{alert.time}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Heatmap Analytics Component
  const renderHeatmapAnalytics = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">🔥 Heatmap Analytics</h3>
      
      {/* Zone Intensity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {heatmapData.zones.map((zone) => (
          <div key={zone.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-medium text-gray-800">Zone {zone.id}</h4>
                <p className="text-sm text-gray-600">{zone.name}</p>
              </div>
              <div className={`w-4 h-4 rounded-full ${
                zone.color === 'red' ? 'bg-red-500' :
                zone.color === 'orange' ? 'bg-orange-500' :
                zone.color === 'yellow' ? 'bg-yellow-500' :
                'bg-green-500'
              }`}></div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Intensity</span>
                <span className="text-lg font-bold text-gray-800">{zone.intensity}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    zone.color === 'red' ? 'bg-red-500' :
                    zone.color === 'orange' ? 'bg-orange-500' :
                    zone.color === 'yellow' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}
                  style={{width: `${zone.intensity}%`}}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Peak Times Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">⏰ Peak Time Analysis</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-700">Peak Hours</span>
              </div>
              <span className="text-sm text-gray-600">{heatmapData.intensity.peak}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm font-medium text-gray-700">Low Activity</span>
              </div>
              <span className="text-sm text-gray-600">{heatmapData.intensity.low}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">📊 Daily Patterns</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Morning Rush</span>
              <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">{heatmapData.peakTimes.morning}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Afternoon Peak</span>
              <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">{heatmapData.peakTimes.afternoon}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Evening Rush</span>
              <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">{heatmapData.peakTimes.evening}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Environmental Impact Component
  const renderEnvironmentalImpact = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">🌱 Environmental Impact Report</h3>
      
      {/* Impact Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">CO₂ Saved</p>
              <p className="text-2xl font-bold text-green-600">{environmentalImpact.co2Saved} kg</p>
            </div>
            <div className="p-3 rounded-full bg-green-500">
              <Leaf className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Search Time Reduced</p>
              <p className="text-2xl font-bold text-blue-600">{environmentalImpact.searchTimeReduced} min/day</p>
            </div>
            <div className="p-3 rounded-full bg-blue-500">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Fuel Saved</p>
              <p className="text-2xl font-bold text-purple-600">{environmentalImpact.fuelSaved} L/day</p>
            </div>
            <div className="p-3 rounded-full bg-purple-500">
              <Zap className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Trees Equivalent</p>
              <p className="text-2xl font-bold text-emerald-600">{environmentalImpact.treesEquivalent}</p>
            </div>
            <div className="p-3 rounded-full bg-emerald-500">
              <Globe className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Impact Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">🌍 Environmental Benefits</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <Leaf className="h-5 w-5 text-green-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Carbon Footprint Reduction</span>
              </div>
              <span className="text-lg font-bold text-green-600">-{environmentalImpact.co2Saved} kg CO₂</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Time Efficiency</span>
              </div>
              <span className="text-lg font-bold text-blue-600">-{environmentalImpact.searchTimeReduced} min</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center">
                <Zap className="h-5 w-5 text-purple-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Fuel Conservation</span>
              </div>
              <span className="text-lg font-bold text-purple-600">-{environmentalImpact.fuelSaved} L</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">📈 Impact Trends</h4>
          <div className="space-y-4">
            <div className="text-center p-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg text-white">
              <div className="text-3xl font-bold mb-2">{environmentalImpact.treesEquivalent}</div>
              <div className="text-sm opacity-90">Trees Equivalent Planted</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-xl font-bold text-gray-800">{Math.round(environmentalImpact.co2Saved * 30)}</div>
                <div className="text-xs text-gray-600">kg CO₂/month</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-xl font-bold text-gray-800">{Math.round(environmentalImpact.fuelSaved * 30)}</div>
                <div className="text-xs text-gray-600">L fuel/month</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Login Component
  const renderLogin = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-blue-100">
            <Lock className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Admin Panel Access
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter your credentials to access the Smart Parking System Admin Panel
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Username"
                value={loginData.username}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={loginData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {loginError && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Authentication Failed
                  </h3>
                  <div className="mt-2 text-sm text-red-700">
                    {loginError}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <LogIn className="h-5 w-5 text-blue-500 group-hover:text-blue-400" />
              </span>
              Sign in to Admin Panel
            </button>
          </div>

          <div className="text-center">
            <div className="text-sm text-gray-600">
              <p className="font-medium">Demo Credentials:</p>
              <p>Username: <span className="font-mono bg-gray-100 px-2 py-1 rounded">shivakumar</span></p>
              <p>Password: <span className="font-mono bg-gray-100 px-2 py-1 rounded">shivakumar123</span></p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'revenue':
        return renderRevenueDashboard();
      case 'fraud':
        return renderFraudDetection();
      case 'heatmap':
        return renderHeatmapAnalytics();
      case 'environment':
        return renderEnvironmentalImpact();
      case 'settings':
        return renderSettings();
      case 'pricing':
        return renderPricing();
      case 'users':
        return renderUsers();
      case 'notifications':
        return <div className="text-center py-12 text-gray-500">Notifications settings coming soon...</div>;
      default:
        return renderDashboard();
    }
  };

  // Show login form if not authenticated
  if (!isAuthenticated || showLogin) {
    return renderLogin();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Settings className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        </div>
        
        {/* User Info and Logout */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <User className="h-4 w-4" />
            <span>Welcome, <span className="font-semibold text-blue-600">{ADMIN_CREDENTIALS.username}</span></span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {renderContent()}
    </div>
  );
};

export default Admin;
