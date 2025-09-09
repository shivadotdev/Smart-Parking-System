import React, { useState, useEffect } from 'react';
import ParkingGrid from './ParkingGrid';
import { Car, Clock, TrendingUp, Users } from 'lucide-react';

const Dashboard = ({ slots, onSlotClick, onReserveSlot, onCancelReservation }) => {
  const [stats, setStats] = useState({
    totalSlots: 36,
    occupiedSlots: 0,
    freeSlots: 0,
    reservedSlots: 0,
    occupancyRate: 0
  });

  const [showCapacityWarning, setShowCapacityWarning] = useState(false);

  useEffect(() => {
    const occupied = slots.filter(s => s.status === 'occupied').length;
    const free = slots.filter(s => s.status === 'free').length;
    const reserved = slots.filter(s => s.status === 'reserved').length;
    const total = slots.length;
    const occupancyRate = total > 0 ? Math.round((occupied / total) * 100) : 0;

    setStats({
      totalSlots: total,
      occupiedSlots: occupied,
      freeSlots: free,
      reservedSlots: reserved,
      occupancyRate
    });

    // Show capacity warning if >90% full
    setShowCapacityWarning(occupancyRate > 90);
  }, [slots]);

  const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Capacity Warning Banner */}
      {showCapacityWarning && (
        <div className="bg-orange-100 dark:bg-orange-900 border-l-4 border-orange-500 p-4 rounded-lg animate-pulse">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                ⚠️ Limited Slots Available
              </p>
              <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                Parking lot is {stats.occupancyRate}% full. Only {stats.freeSlots} slots remaining.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Slots"
          value={stats.totalSlots}
          icon={Car}
          color="bg-blue-500"
        />
        <StatCard
          title="Occupied"
          value={stats.occupiedSlots}
          icon={Clock}
          color="bg-red-500"
          subtitle={`${stats.occupancyRate}% occupancy`}
        />
        <StatCard
          title="Available"
          value={stats.freeSlots}
          icon={TrendingUp}
          color="bg-green-500"
        />
        <StatCard
          title="Reserved"
          value={stats.reservedSlots}
          icon={Users}
          color="bg-yellow-500"
        />
      </div>

      {/* Parking Grid */}
      <ParkingGrid 
        slots={slots} 
        onSlotClick={onSlotClick}
        onReserveSlot={onReserveSlot}
        onCancelReservation={onCancelReservation}
      />
    </div>
  );
};

export default Dashboard;
