import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Clock, Car } from 'lucide-react';

const Analytics = ({ slots }) => {
  const [analytics, setAnalytics] = useState({
    hourlyData: [],
    dailyData: [],
    peakHours: [],
    averageOccupancy: 0
  });

  useEffect(() => {
    // Simulate analytics data
    const hourlyData = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      occupancy: Math.floor(Math.random() * 100)
    }));

    const dailyData = Array.from({ length: 7 }, (_, i) => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      return {
        day: days[i],
        occupancy: Math.floor(Math.random() * 100)
      };
    });

    const peakHours = hourlyData
      .sort((a, b) => b.occupancy - a.occupancy)
      .slice(0, 3)
      .map(item => `${item.hour}:00`);

    const currentOccupancy = slots.filter(s => s.status === 'occupied').length;
    const totalSlots = slots.length;
    const averageOccupancy = totalSlots > 0 ? Math.round((currentOccupancy / totalSlots) * 100) : 0;

    setAnalytics({
      hourlyData,
      dailyData,
      peakHours,
      averageOccupancy
    });
  }, [slots]);

  const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  const SimpleBarChart = ({ data, title, xKey, yKey }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="space-y-2">
        {data.slice(0, 8).map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-12 text-sm text-gray-600">{item[xKey]}</div>
            <div className="flex-1 bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full transition-all duration-300"
                style={{ width: `${item[yKey]}%` }}
              ></div>
            </div>
            <div className="w-12 text-sm text-gray-600 text-right">{item[yKey]}%</div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <BarChart3 className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Current Occupancy"
          value={`${analytics.averageOccupancy}%`}
          icon={TrendingUp}
          color="bg-blue-500"
        />
        <StatCard
          title="Peak Hours"
          value={analytics.peakHours[0] || 'N/A'}
          icon={Clock}
          color="bg-red-500"
          subtitle="Most busy time"
        />
        <StatCard
          title="Total Revenue"
          value="$2,450"
          icon={Car}
          color="bg-green-500"
          subtitle="This month"
        />
        <StatCard
          title="Avg. Stay Time"
          value="2.5h"
          icon={Clock}
          color="bg-yellow-500"
          subtitle="Per vehicle"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleBarChart
          data={analytics.hourlyData}
          title="Hourly Occupancy"
          xKey="hour"
          yKey="occupancy"
        />
        <SimpleBarChart
          data={analytics.dailyData}
          title="Weekly Pattern"
          xKey="day"
          yKey="occupancy"
        />
      </div>

      {/* Peak Hours */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Peak Hours</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analytics.peakHours.map((hour, index) => (
            <div key={index} className="bg-red-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{hour}</div>
              <div className="text-sm text-red-500">
                {index === 0 ? 'Highest' : index === 1 ? 'Second' : 'Third'} Peak
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-4">Insights</h3>
        <div className="space-y-3 text-blue-700">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p>Peak occupancy occurs during {analytics.peakHours[0]} with high demand.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p>Weekend patterns show different usage compared to weekdays.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <p>Consider dynamic pricing during peak hours to optimize revenue.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
