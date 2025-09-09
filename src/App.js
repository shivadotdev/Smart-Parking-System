import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Booking from './components/Booking';
import Analytics from './components/Analytics';
import Admin from './components/Admin';
import Notification from './components/Notification';
import CityMap from './components/CityMap';
import PDFExport from './components/PDFExport';
import DarkModeToggle from './components/DarkModeToggle';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [slots, setSlots] = useState([]);
  const [notification, setNotification] = useState(null);
  const [capacityWarningShown, setCapacityWarningShown] = useState(false);

  // Initialize parking slots
  useEffect(() => {
    const initialSlots = [];
    const GRID_SIZE = 6;
    
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const slotId = `${row + 1}-${col + 1}`;
        // Start with mostly free slots
        const randomStatus = Math.random() < 0.3 ? 'occupied' : 'free';
        
        initialSlots.push({
          id: slotId,
          status: randomStatus,
          vehicleNumber: randomStatus === 'occupied' ? `ABC-${Math.floor(Math.random() * 9999)}` : null,
          reservedBy: null,
          reservedAt: null,
          timestamp: new Date().toISOString()
        });
      }
    }
    
    setSlots(initialSlots);
  }, []);

  // Enhanced simulation with realistic car entries/exits
  useEffect(() => {
    const interval = setInterval(() => {
      setSlots(prevSlots => {
        const newSlots = [...prevSlots];
        
        // Check for auto-release of reserved slots (15 minutes)
        newSlots.forEach(slot => {
          if (slot.status === 'reserved' && slot.reservedAt) {
            const reservedTime = new Date(slot.reservedAt);
            const now = new Date();
            const diffMinutes = (now - reservedTime) / (1000 * 60);
            
            if (diffMinutes >= 15) {
              slot.status = 'free';
              slot.reservedBy = null;
              slot.reservedAt = null;
              slot.timestamp = new Date().toISOString();
              
              // Show auto-release notification with animation
              setNotification({
                type: 'warning',
                title: 'Reservation Expired',
                message: `Parking slot ${slot.id} reservation has expired and is now available.`,
                animate: true,
                duration: 5000
              });
            }
          }
        });

        // Check capacity and show warning if >90% full
        const occupiedSlots = newSlots.filter(s => s.status === 'occupied').length;
        const totalSlots = newSlots.length;
        const occupancyRate = totalSlots > 0 ? (occupiedSlots / totalSlots) * 100 : 0;
        
        if (occupancyRate > 90 && !capacityWarningShown) {
          setCapacityWarningShown(true);
          setNotification({
            type: 'capacity',
            title: '⚠️ Limited Slots Available',
            message: `Parking lot is ${Math.round(occupancyRate)}% full. Only ${totalSlots - occupiedSlots} slots remaining.`,
            animate: true,
            duration: 6000
          });
        } else if (occupancyRate <= 85 && capacityWarningShown) {
          setCapacityWarningShown(false);
        }

        // Check if parking lot is completely full
        if (occupancyRate >= 100) {
          setNotification({
            type: 'error',
            title: '🚫 Parking Lot Full',
            message: 'All parking slots are currently occupied. Please check back later.',
            animate: true,
            duration: 8000
          });
        }

        // Random car entries (3-8% chance per free slot)
        const freeSlots = newSlots.filter(slot => slot.status === 'free');
        freeSlots.forEach(slot => {
          if (Math.random() < 0.05) { // 5% chance
            slot.status = 'occupied';
            slot.vehicleNumber = `ABC-${Math.floor(Math.random() * 9999)}`;
            slot.timestamp = new Date().toISOString();
          }
        });

        // Random car exits (2-5% chance per occupied slot)
        const occupiedSlotsForExit = newSlots.filter(slot => slot.status === 'occupied');
        occupiedSlotsForExit.forEach(slot => {
          if (Math.random() < 0.03) { // 3% chance
            slot.status = 'free';
            slot.vehicleNumber = null;
            slot.timestamp = new Date().toISOString();
          }
        });

        // Check if slots became available after being full
        const newOccupancyRate = newSlots.filter(s => s.status === 'occupied').length / newSlots.length * 100;
        if (newOccupancyRate < 100 && occupancyRate >= 100) {
          setNotification({
            type: 'success',
            title: '✅ Slots Available',
            message: 'Parking slots are now available! You can reserve a slot.',
            animate: true,
            duration: 4000
          });
        }

        return newSlots;
      });
    }, 3000); // Update every 3 seconds for more dynamic simulation

    return () => clearInterval(interval);
  }, [capacityWarningShown]);

  // Manual slot management functions
  const reserveSlot = (slotId) => {
    const slot = slots.find(s => s.id === slotId);
    if (!slot || slot.status !== 'free') {
      setNotification({
        type: 'error',
        title: 'Reservation Failed',
        message: 'This slot is not available for reservation.'
      });
      return;
    }

    setSlots(prevSlots => 
      prevSlots.map(slot => 
        slot.id === slotId && slot.status === 'free' 
          ? {
              ...slot,
              status: 'reserved',
              reservedBy: `User-${Math.floor(Math.random() * 1000)}`,
              reservedAt: new Date().toISOString(),
              timestamp: new Date().toISOString()
            }
          : slot
      )
    );

    setNotification({
      type: 'success',
      title: 'Slot Reserved Successfully!',
      message: `Parking slot ${slotId} has been reserved for 15 minutes.`,
      animate: true,
      duration: 4000
    });
  };

  const cancelReservation = (slotId) => {
    const slot = slots.find(s => s.id === slotId);
    if (!slot || slot.status !== 'reserved') {
      setNotification({
        type: 'error',
        title: 'Cancellation Failed',
        message: 'This slot is not currently reserved.'
      });
      return;
    }

    setSlots(prevSlots => 
      prevSlots.map(slot => 
        slot.id === slotId && slot.status === 'reserved'
          ? {
              ...slot,
              status: 'free',
              reservedBy: null,
              reservedAt: null,
              timestamp: new Date().toISOString()
            }
          : slot
      )
    );

    setNotification({
      type: 'info',
      title: 'Reservation Cancelled',
      message: `Parking slot ${slotId} is now available.`,
      animate: true,
      duration: 3000
    });
  };

  const handleSlotClick = (slot) => {
    console.log('Slot clicked:', slot);
    // Slot interaction will be handled by the ParkingSlot component
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            slots={slots} 
            onSlotClick={handleSlotClick}
            onReserveSlot={reserveSlot}
            onCancelReservation={cancelReservation}
          />
        );
      case 'booking':
        return <Booking />;
      case 'analytics':
        return <Analytics slots={slots} />;
      case 'map':
        return <CityMap slots={slots} />;
      case 'reports':
        return <PDFExport slots={slots} stats={{
          totalSlots: slots.length,
          occupiedSlots: slots.filter(s => s.status === 'occupied').length,
          freeSlots: slots.filter(s => s.status === 'free').length,
          reservedSlots: slots.filter(s => s.status === 'reserved').length,
          occupancyRate: slots.length > 0 ? Math.round((slots.filter(s => s.status === 'occupied').length / slots.length) * 100) : 0
        }} />;
      case 'admin':
        return <Admin slots={slots} />;
      default:
        return (
          <Dashboard 
            slots={slots} 
            onSlotClick={handleSlotClick}
            onReserveSlot={reserveSlot}
            onCancelReservation={cancelReservation}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 overflow-y-auto">
            <div className="p-4 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <div></div>
                <DarkModeToggle />
              </div>
              <div id="dashboard-content">
                {renderContent()}
              </div>
            </div>
          </main>
          <Notification 
            notification={notification} 
            onClose={() => setNotification(null)} 
          />
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
