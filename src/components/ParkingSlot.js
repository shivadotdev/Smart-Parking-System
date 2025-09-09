import React, { useState } from 'react';
import { Car, Clock, User, X } from 'lucide-react';

const ParkingSlot = ({ slot, onClick, onReserveSlot, onCancelReservation }) => {
  const [showModal, setShowModal] = useState(false);

  const getSlotColor = () => {
    switch (slot.status) {
      case 'free':
        return 'bg-green-500 hover:bg-green-600';
      case 'occupied':
        return 'bg-red-500 hover:bg-red-600';
      case 'reserved':
        return 'bg-yellow-500 hover:bg-yellow-600';
      default:
        return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  const getSlotText = () => {
    switch (slot.status) {
      case 'free':
        return 'FREE';
      case 'occupied':
        return 'OCCUPIED';
      case 'reserved':
        return 'RESERVED';
      default:
        return 'UNKNOWN';
    }
  };

  const handleSlotClick = () => {
    setShowModal(true);
    onClick(slot);
  };

  const handleReserve = () => {
    onReserveSlot(slot.id);
    setShowModal(false);
  };

  const handleCancelReservation = () => {
    onCancelReservation(slot.id);
    setShowModal(false);
  };

  const getReservationTimeLeft = () => {
    if (slot.status === 'reserved' && slot.reservedAt) {
      const reservedTime = new Date(slot.reservedAt);
      const now = new Date();
      const diffMinutes = 15 - Math.floor((now - reservedTime) / (1000 * 60));
      return Math.max(0, diffMinutes);
    }
    return 0;
  };

  return (
    <>
      <div
        className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg border-2 border-white shadow-lg cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-white font-semibold text-xs ${getSlotColor()}`}
        onClick={handleSlotClick}
      >
        <div className="text-center">
          <div className="font-bold">{slot.id}</div>
          <div className="text-xs opacity-90">{getSlotText()}</div>
        </div>
        
        {slot.status === 'occupied' && (
          <Car className="absolute top-1 right-1 h-3 w-3 md:h-4 md:w-4 text-white opacity-80" />
        )}
        
        {slot.status === 'reserved' && (
          <div className="absolute top-1 right-1 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full opacity-80"></div>
        )}

        {slot.status === 'reserved' && (
          <div className="absolute bottom-1 left-1 text-xs bg-white bg-opacity-30 px-1 rounded font-bold">
            {getReservationTimeLeft()}m
          </div>
        )}

        {/* Pulse animation for newly reserved slots */}
        {slot.status === 'reserved' && getReservationTimeLeft() > 12 && (
          <div className="absolute inset-0 rounded-lg border-2 border-yellow-300 animate-pulse"></div>
        )}
      </div>

      {/* Slot Details Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Parking Slot {slot.id}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded ${getSlotColor().replace('hover:bg-', 'bg-')}`}></div>
                <span className="font-medium">Status: {getSlotText()}</span>
              </div>

              {slot.status === 'occupied' && (
                <div className="bg-red-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-700">
                    <Car className="h-4 w-4" />
                    <span className="font-medium">Vehicle: {slot.vehicleNumber}</span>
                  </div>
                  <div className="text-sm text-red-600 mt-1">
                    Occupied since: {new Date(slot.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              )}

              {slot.status === 'reserved' && (
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2 text-yellow-700">
                    <User className="h-4 w-4" />
                    <span className="font-medium">Reserved by: {slot.reservedBy}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-yellow-600 mt-1">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">
                      Time left: {getReservationTimeLeft()} minutes
                    </span>
                  </div>
                  <div className="text-sm text-yellow-600">
                    Reserved at: {new Date(slot.reservedAt).toLocaleTimeString()}
                  </div>
                </div>
              )}

              {slot.status === 'free' && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-green-700 font-medium mb-2">
                    This slot is available for parking or reservation
                  </div>
                  <div className="text-sm text-green-600">
                    • Reserve for 15 minutes<br/>
                    • Auto-release if not used<br/>
                    • First come, first served
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                {slot.status === 'free' && (
                  <button
                    onClick={handleReserve}
                    className="flex-1 bg-yellow-500 text-white py-3 px-4 rounded-md hover:bg-yellow-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    🚗 Reserve Slot
                  </button>
                )}
                
                {slot.status === 'reserved' && (
                  <button
                    onClick={handleCancelReservation}
                    className="flex-1 bg-red-500 text-white py-3 px-4 rounded-md hover:bg-red-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    ❌ Cancel Reservation
                  </button>
                )}
                
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-md hover:bg-gray-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ParkingSlot;
