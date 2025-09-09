import React from 'react';
import ParkingSlot from './ParkingSlot';

const ParkingGrid = ({ slots, onSlotClick, onReserveSlot, onCancelReservation }) => {
  const GRID_SIZE = 6; // 6x6 grid
  
  // Create a 6x6 grid layout
  const renderGrid = () => {
    const grid = [];
    for (let row = 0; row < GRID_SIZE; row++) {
      const rowSlots = [];
      for (let col = 0; col < GRID_SIZE; col++) {
        const slotIndex = row * GRID_SIZE + col;
        const slot = slots[slotIndex] || { id: `${row + 1}-${col + 1}`, status: 'free' };
        
        rowSlots.push(
          <ParkingSlot
            key={`${row}-${col}`}
            slot={slot}
            onClick={onSlotClick}
            onReserveSlot={onReserveSlot}
            onCancelReservation={onCancelReservation}
          />
        );
      }
      grid.push(
        <div key={row} className="flex space-x-2 mb-2">
          {rowSlots}
        </div>
      );
    }
    return grid;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 md:p-6 transition-colors duration-200">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-2">Parking Lot Status</h2>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-700 dark:text-gray-300">Free ({slots.filter(s => s.status === 'free').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-gray-700 dark:text-gray-300">Occupied ({slots.filter(s => s.status === 'occupied').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-gray-700 dark:text-gray-300">Reserved ({slots.filter(s => s.status === 'reserved').length})</span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center overflow-x-auto">
        <div className="grid gap-1 md:gap-2">
          {renderGrid()}
        </div>
      </div>
    </div>
  );
};

export default ParkingGrid;
