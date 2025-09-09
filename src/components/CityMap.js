import React, { useState, useEffect, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  MapPin, AlertTriangle, CheckCircle, Clock, 
  TrendingUp, Activity, Zap, Shield, AlertCircle, Battery, Thermometer,
  Mic, MicOff, QrCode, Smartphone, Car, Zap as ChargingIcon,
  Camera, Eye, Image, Video, Wifi, Signal, Map, Navigation,
  Users, Timer, Star, DollarSign, TrendingDown, Wifi as WifiIcon
} from 'lucide-react';

// Fix for default markers in react-leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Advanced parking lot data with comprehensive status tracking
  const parkingLots = [
    {
      id: 1,
      name: 'Downtown Plaza',
      position: [40.7128, -74.0060],
      totalSlots: 50,
      occupiedSlots: 35,
      freeSlots: 15,
    hourlyRate: 2.50,
    amenities: ['EV Charging', 'Security', 'Covered'],
    distance: 0,
    // Advanced status data
    status: {
      health: 'excellent',
      maintenance: 'scheduled',
      lastInspection: '2024-01-15',
      uptime: 99.8,
      avgOccupancy: 72,
      peakHours: ['9:00-11:00', '17:00-19:00'],
      trends: {
        occupancy: 'increasing',
        revenue: 'stable',
        satisfaction: 4.7
      },
      sensors: {
        working: 48,
        total: 50,
        battery: 85
      },
      features: {
        evCharging: { available: 8, working: 7 },
        security: { cameras: 12, working: 11 },
        lighting: { status: 'optimal', brightness: 95 },
        ventilation: { status: 'good', airQuality: 88 }
      }
    }
    },
    {
      id: 2,
      name: 'Central Station',
      position: [40.7589, -73.9851],
      totalSlots: 80,
      occupiedSlots: 60,
      freeSlots: 20,
    hourlyRate: 3.00,
    amenities: ['Public Transport', 'Security', '24/7 Access'],
    distance: 0,
    status: {
      health: 'good',
      maintenance: 'current',
      lastInspection: '2024-01-10',
      uptime: 98.5,
      avgOccupancy: 75,
      peakHours: ['7:00-9:00', '18:00-20:00'],
      trends: {
        occupancy: 'stable',
        revenue: 'increasing',
        satisfaction: 4.5
      },
      sensors: {
        working: 78,
        total: 80,
        battery: 92
      },
      features: {
        evCharging: { available: 12, working: 11 },
        security: { cameras: 16, working: 15 },
        lighting: { status: 'good', brightness: 88 },
        ventilation: { status: 'excellent', airQuality: 92 }
      }
    }
    },
    {
      id: 3,
      name: 'Shopping Mall',
      position: [40.7505, -73.9934],
      totalSlots: 120,
      occupiedSlots: 95,
      freeSlots: 25,
    hourlyRate: 2.00,
    amenities: ['Shopping', 'Food Court', 'Family Friendly'],
    distance: 0,
    status: {
      health: 'warning',
      maintenance: 'overdue',
      lastInspection: '2023-12-20',
      uptime: 96.2,
      avgOccupancy: 79,
      peakHours: ['10:00-12:00', '14:00-16:00', '19:00-21:00'],
      trends: {
        occupancy: 'decreasing',
        revenue: 'decreasing',
        satisfaction: 4.2
      },
      sensors: {
        working: 110,
        total: 120,
        battery: 67
      },
      features: {
        evCharging: { available: 15, working: 12 },
        security: { cameras: 20, working: 18 },
        lighting: { status: 'fair', brightness: 75 },
        ventilation: { status: 'needs_attention', airQuality: 72 }
      }
    }
    },
    {
      id: 4,
      name: 'Business District',
      position: [40.7614, -73.9776],
      totalSlots: 40,
      occupiedSlots: 38,
      freeSlots: 2,
    hourlyRate: 4.00,
    amenities: ['Premium', 'Valet', 'Business Center'],
    distance: 0,
    status: {
      health: 'critical',
      maintenance: 'urgent',
      lastInspection: '2023-11-15',
      uptime: 94.1,
      avgOccupancy: 95,
      peakHours: ['8:00-10:00', '17:00-19:00'],
      trends: {
        occupancy: 'increasing',
        revenue: 'increasing',
        satisfaction: 4.8
      },
      sensors: {
        working: 35,
        total: 40,
        battery: 45
      },
      features: {
        evCharging: { available: 6, working: 4 },
        security: { cameras: 8, working: 6 },
        lighting: { status: 'poor', brightness: 60 },
        ventilation: { status: 'critical', airQuality: 55 }
      }
    }
    },
    {
      id: 5,
      name: 'Residential Area',
      position: [40.7282, -73.7949],
      totalSlots: 30,
      occupiedSlots: 12,
      freeSlots: 18,
    hourlyRate: 1.50,
    amenities: ['Affordable', 'Long-term', 'Residential'],
    distance: 0,
    status: {
      health: 'excellent',
      maintenance: 'scheduled',
      lastInspection: '2024-01-20',
      uptime: 99.5,
      avgOccupancy: 40,
      peakHours: ['18:00-22:00'],
      trends: {
        occupancy: 'stable',
        revenue: 'stable',
        satisfaction: 4.6
      },
      sensors: {
        working: 29,
        total: 30,
        battery: 78
      },
      features: {
        evCharging: { available: 4, working: 4 },
        security: { cameras: 6, working: 6 },
        lighting: { status: 'optimal', brightness: 90 },
        ventilation: { status: 'good', airQuality: 85 }
      }
    }
  }
];

const CityMap = ({ slots }) => {
  const [mapError, setMapError] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [trafficData, setTrafficData] = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [predictiveData, setPredictiveData] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [aiPredictions, setAiPredictions] = useState({});
  const [dynamicPricing, setDynamicPricing] = useState({});
  const [userPreferences, setUserPreferences] = useState({
    carSize: 'medium',
    stayDuration: '2-4 hours',
    preferences: ['near_exit', 'covered', 'ev_charging'],
    budget: 50
  });
  
  // UX Enhancement States
  const [isListening, setIsListening] = useState(false);
  const [voiceCommand, setVoiceCommand] = useState('');
  const [licensePlates, setLicensePlates] = useState({});
  const [qrCodes, setQrCodes] = useState({});
  const [evChargingStatus, setEvChargingStatus] = useState({});
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  // Advanced Parking Status Features
  const [liveCameras, setLiveCameras] = useState({});
  const [parkingImages, setParkingImages] = useState({});
  const [detailedStatus, setDetailedStatus] = useState({});
  const [selectedLotForDetails, setSelectedLotForDetails] = useState(null);
  const [showLotDetails, setShowLotDetails] = useState(false);

  // Handle map loading errors
  useEffect(() => {
    const timer = setTimeout(() => {
      setMapError(true);
    }, 10000); // Show fallback after 10 seconds if map doesn't load

    return () => clearTimeout(timer);
  }, []);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  // Initialize UX Enhancement Data
  useEffect(() => {
    // Generate random license plates for occupied slots
    const newLicensePlates = {};
    const newQrCodes = {};
    const newEvChargingStatus = {};

    parkingLots.forEach(lot => {
      // Generate license plates for occupied slots
      for (let i = 0; i < lot.occupiedSlots; i++) {
        const slotId = `${lot.id}-${i}`;
        newLicensePlates[slotId] = generateRandomLicensePlate();
      }

      // Generate QR codes for each lot
      newQrCodes[lot.id] = generateQRCode(lot.id);

      // Initialize EV charging status
      if (lot.amenities.includes('EV Charging')) {
        newEvChargingStatus[lot.id] = {
          totalChargingSlots: lot.status.features.evCharging.available,
          occupiedChargingSlots: lot.status.features.evCharging.available - lot.status.features.evCharging.working,
          chargingProgress: Array.from({ length: lot.status.features.evCharging.available }, () => ({
            slotId: Math.random().toString(36).substr(2, 9),
            isCharging: Math.random() > 0.5,
            progress: Math.floor(Math.random() * 100),
            estimatedTime: Math.floor(Math.random() * 120) + 30, // 30-150 minutes
            powerLevel: Math.floor(Math.random() * 50) + 50 // 50-100 kW
          }))
        };
      }
    });

    setLicensePlates(newLicensePlates);
    setQrCodes(newQrCodes);
    setEvChargingStatus(newEvChargingStatus);
    
    // Initialize advanced parking status features
    const cameras = {};
    const images = {};
    const statusDetails = {};
    
    parkingLots.forEach(lot => {
      cameras[lot.id] = {
        isOnline: Math.random() > 0.1,
        lastUpdate: new Date().toLocaleTimeString(),
        quality: Math.random() > 0.2 ? 'HD' : 'SD',
        viewAngle: Math.random() > 0.5 ? 'Wide' : 'Narrow'
      };
      
      images[lot.id] = {
        thumbnail: `https://picsum.photos/300/200?random=${lot.id}`,
        fullImage: `https://picsum.photos/800/600?random=${lot.id}`,
        lastCaptured: new Date(Date.now() - Math.random() * 300000).toLocaleTimeString(),
        vehicleCount: Math.floor(Math.random() * lot.totalSlots)
      };
      
      statusDetails[lot.id] = {
        occupancyRate: Math.floor((lot.occupiedSlots / lot.totalSlots) * 100),
        averageStayTime: Math.floor(Math.random() * 180) + 30,
        peakHours: ['08:00-10:00', '14:00-16:00', '18:00-20:00'],
        maintenanceStatus: Math.random() > 0.8 ? 'Scheduled' : 'Normal',
        securityLevel: Math.random() > 0.3 ? 'High' : 'Standard',
        amenities: ['CCTV', 'Lighting', 'Security', 'EV Charging'].filter(() => Math.random() > 0.3),
        lastInspection: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()
      };
    });
    
    setLiveCameras(cameras);
    setParkingImages(images);
    setDetailedStatus(statusDetails);
  }, []);

  // Voice Command Functions
  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceCommand('');
      };

      recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase();
        setVoiceCommand(command);
        processVoiceCommand(command);
      };

      recognition.onerror = (event) => {
        console.log('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Speech recognition not supported in this browser');
    }
  };

  const processVoiceCommand = (command) => {
    if (command.includes('book') || command.includes('reserve')) {
      const durationMatch = command.match(/(\d+)\s*(hour|hours|hr)/);
      const duration = durationMatch ? parseInt(durationMatch[1]) : 2;
      
      // Find best available slot
      const bestSlot = recommendations.find(rec => rec.freeSlots > 0);
      if (bestSlot) {
        setSelectedSlot(bestSlot);
        setShowBookingModal(true);
        alert(`Booking slot at ${bestSlot.name} for ${duration} hours`);
      } else {
        alert('No available slots found');
      }
    } else if (command.includes('find') || command.includes('search')) {
      alert('Searching for available parking...');
    } else if (command.includes('help')) {
      alert('Voice commands: "Book a slot for 2 hours", "Find parking", "Help"');
    }
  };

  // Utility Functions
  const generateRandomLicensePlate = () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    let plate = '';
    
    // Generate format like "ABC-1234"
    for (let i = 0; i < 3; i++) {
      plate += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    plate += '-';
    for (let i = 0; i < 4; i++) {
      plate += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    
    return plate;
  };

  const generateQRCode = (lotId) => {
    // Simulate QR code generation
    return `QR-${lotId}-${Date.now()}`;
  };

  // AI-Powered Advanced Analytics and Dynamic Pricing
  useEffect(() => {
    const updateAdvancedData = () => {
      const newTrafficData = {};
      const newPredictiveData = {};
      const newAlerts = [];
      const newAiPredictions = {};
      const newDynamicPricing = {};

      parkingLots.forEach(lot => {
        // Simulate traffic levels (0-100)
        const trafficLevel = Math.floor(Math.random() * 100);
        const currentHour = new Date().getHours();
        const currentDay = new Date().getDay();
        
        // Advanced traffic simulation
        newTrafficData[lot.id] = {
          level: trafficLevel,
          status: trafficLevel > 70 ? 'high' : trafficLevel > 40 ? 'medium' : 'low',
          lastUpdated: new Date().toLocaleTimeString(),
          predictedPeak: currentHour >= 8 && currentHour <= 10,
          congestionFactor: Math.random() * 0.5 + 0.5
        };

        // AI Occupancy Prediction for next 30 minutes
        const occupancyRate = (lot.occupiedSlots / lot.totalSlots) * 100;
        const baseOccupancy = occupancyRate;
        
        // AI prediction algorithm considering multiple factors
        const timeFactor = currentHour >= 8 && currentHour <= 18 ? 1.2 : 0.8;
        const dayFactor = currentDay >= 1 && currentDay <= 5 ? 1.3 : 0.9; // Weekday vs Weekend
        const weatherFactor = 1.0; // Could be integrated with weather API
        const eventFactor = Math.random() * 0.3 + 0.85; // Random events
        
        const aiPredictedOccupancy = Math.min(100, 
          baseOccupancy + (Math.random() - 0.5) * 15 * timeFactor * dayFactor * weatherFactor * eventFactor
        );
        
        const predictedWaitTime = aiPredictedOccupancy > 85 ? Math.floor(Math.random() * 20) + 5 : 
                                 aiPredictedOccupancy > 70 ? Math.floor(Math.random() * 10) + 2 : 0;
        
        newAiPredictions[lot.id] = {
          predictedOccupancy30min: Math.round(aiPredictedOccupancy),
          predictedOccupancy60min: Math.round(aiPredictedOccupancy + (Math.random() - 0.5) * 10),
          confidence: Math.floor(Math.random() * 20) + 80, // 80-100% confidence
          factors: {
            timeOfDay: timeFactor,
            dayOfWeek: dayFactor,
            weather: weatherFactor,
            events: eventFactor
          },
          recommendedArrivalTime: aiPredictedOccupancy > 80 ? 
            `${Math.floor(Math.random() * 2) + 1} hours later` : 'Now is optimal',
          aiInsight: aiPredictedOccupancy > 90 ? 'High demand expected - book now' :
                    aiPredictedOccupancy > 70 ? 'Moderate demand - arrive early' :
                    'Low demand - flexible timing'
        };

        // Dynamic Pricing Simulation (Surge Pricing)
        const basePrice = lot.hourlyRate;
        const occupancyMultiplier = Math.max(1, occupancyRate / 50); // 1x to 2x based on occupancy
        const timeMultiplier = currentHour >= 8 && currentHour <= 18 ? 1.2 : 0.9;
        const demandMultiplier = trafficLevel > 70 ? 1.5 : trafficLevel > 40 ? 1.2 : 1.0;
        
        const dynamicPrice = Math.round((basePrice * occupancyMultiplier * timeMultiplier * demandMultiplier) * 100) / 100;
        const priceChange = ((dynamicPrice - basePrice) / basePrice) * 100;
        
        newDynamicPricing[lot.id] = {
          currentPrice: dynamicPrice,
          basePrice: basePrice,
          priceChange: Math.round(priceChange),
          surgeLevel: priceChange > 50 ? 'high' : priceChange > 20 ? 'medium' : 'low',
          nextPriceUpdate: new Date(Date.now() + 15 * 60000).toLocaleTimeString(),
          pricingFactors: {
            occupancy: Math.round(occupancyMultiplier * 100) / 100,
            timeOfDay: Math.round(timeMultiplier * 100) / 100,
            demand: Math.round(demandMultiplier * 100) / 100
          }
        };

        // Enhanced Predictive analytics
        newPredictiveData[lot.id] = {
          predictedOccupancy: Math.round(aiPredictedOccupancy),
          predictedWaitTime,
          nextAvailableSlot: predictedWaitTime > 0 ? new Date(Date.now() + predictedWaitTime * 60000).toLocaleTimeString() : 'Immediate',
          demandForecast: occupancyRate > 70 ? 'high' : occupancyRate > 40 ? 'medium' : 'low',
          recommendedArrivalTime: aiPredictedOccupancy > 80 ? 'Avoid peak hours' : 'Good time to arrive'
        };

        // Generate alerts based on status
        if (lot.status.health === 'critical') {
          newAlerts.push({
            id: `health-${lot.id}`,
            type: 'critical',
            message: `${lot.name} requires urgent maintenance`,
            lotId: lot.id,
            timestamp: new Date().toLocaleTimeString()
          });
        }
        
        if (lot.status.sensors.battery < 50) {
          newAlerts.push({
            id: `battery-${lot.id}`,
            type: 'warning',
            message: `${lot.name} sensors need battery replacement`,
            lotId: lot.id,
            timestamp: new Date().toLocaleTimeString()
          });
        }

        if (occupancyRate > 95) {
          newAlerts.push({
            id: `capacity-${lot.id}`,
            type: 'info',
            message: `${lot.name} is nearly full`,
            lotId: lot.id,
            timestamp: new Date().toLocaleTimeString()
          });
        }

        // Dynamic pricing alerts
        if (priceChange > 50) {
          newAlerts.push({
            id: `pricing-${lot.id}`,
            type: 'warning',
            message: `${lot.name} has surge pricing (+${Math.round(priceChange)}%)`,
            lotId: lot.id,
            timestamp: new Date().toLocaleTimeString()
          });
        }
      });

      setTrafficData(newTrafficData);
      setPredictiveData(newPredictiveData);
      setAlerts(newAlerts.slice(0, 5)); // Keep only latest 5 alerts
      setAiPredictions(newAiPredictions);
      setDynamicPricing(newDynamicPricing);
    };

    updateAdvancedData();
    const interval = setInterval(updateAdvancedData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const handleMapReady = () => {
    setMapError(false);
  };

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = useCallback((lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }, []);

  // Advanced marker color based on multiple factors
  const getMarkerColor = useCallback((lot) => {
    const occupancyRate = (lot.occupiedSlots / lot.totalSlots) * 100;
    const traffic = trafficData[lot.id];
    const health = lot.status.health;
    
    // Critical health takes priority
    if (health === 'critical') return 'red';
    
    // High traffic or full occupancy
    if ((traffic && traffic.status === 'high') || occupancyRate >= 95) return 'red';
    
    // Warning health or busy conditions
    if (health === 'warning' || occupancyRate >= 80) return 'orange';
    
    // Good conditions
    return 'green';
  }, [trafficData]);

  // Find nearest available parking
  const findNearestAvailable = useCallback((userPos) => {
    if (!userPos) return [];
    
    const lotsWithDistance = parkingLots.map(lot => ({
      ...lot,
      distance: calculateDistance(userPos[0], userPos[1], lot.position[0], lot.position[1])
    }));

    return lotsWithDistance
      .filter(lot => lot.freeSlots > 0)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
  }, [calculateDistance]);

  // AI-Powered Slot Recommendation System
  const generateAiRecommendations = useCallback((userPos) => {
    if (!userPos) return [];
    
    const recommendations = [];
    const lotsWithDistance = parkingLots.map(lot => ({
      ...lot,
      distance: calculateDistance(userPos[0], userPos[1], lot.position[0], lot.position[1])
    }));

    // AI scoring algorithm for each parking lot
    const scoredLots = lotsWithDistance.map(lot => {
      const traffic = trafficData[lot.id];
      const aiPrediction = aiPredictions[lot.id];
      const pricing = dynamicPricing[lot.id];
      
      let score = 0;
      let reasons = [];

      // Distance scoring (closer is better)
      const distanceScore = Math.max(0, 100 - (lot.distance * 10));
      score += distanceScore * 0.25;
      if (lot.distance < 1) reasons.push('Very close');

      // Availability scoring
      const availabilityScore = (lot.freeSlots / lot.totalSlots) * 100;
      score += availabilityScore * 0.2;
      if (availabilityScore > 50) reasons.push('High availability');

      // AI prediction scoring
      if (aiPrediction) {
        const predictionScore = 100 - aiPrediction.predictedOccupancy30min;
        score += predictionScore * 0.2;
        if (aiPrediction.predictedOccupancy30min < 70) reasons.push('AI predicts low demand');
      }

      // Pricing scoring (lower is better)
      if (pricing) {
        const priceScore = Math.max(0, 100 - (pricing.priceChange * 2));
        score += priceScore * 0.15;
        if (pricing.priceChange < 20) reasons.push('Good pricing');
      }

      // User preference matching
      const preferenceScore = lot.amenities.reduce((acc, amenity) => {
        if (userPreferences.preferences.includes(amenity.toLowerCase().replace(' ', '_'))) {
          return acc + 20;
        }
        return acc;
      }, 0);
      score += preferenceScore * 0.1;
      if (preferenceScore > 0) reasons.push('Matches preferences');

      // Traffic scoring
      if (traffic) {
        const trafficScore = traffic.status === 'low' ? 100 : traffic.status === 'medium' ? 60 : 20;
        score += trafficScore * 0.1;
        if (traffic.status === 'low') reasons.push('Low traffic');
      }

      return {
        ...lot,
        aiScore: Math.round(score),
        aiReasons: reasons,
        aiRecommendation: score > 80 ? 'Excellent' : score > 60 ? 'Good' : score > 40 ? 'Fair' : 'Poor'
      };
    });

    // Sort by AI score and return top recommendations
    return scoredLots
      .filter(lot => lot.freeSlots > 0)
      .sort((a, b) => b.aiScore - a.aiScore)
      .slice(0, 3);
  }, [calculateDistance, trafficData, aiPredictions, dynamicPricing, userPreferences]);

  // Generate traffic-aware recommendations
  const generateRecommendations = useCallback((userPos) => {
    if (!userPos) return [];
    
    const recommendations = [];
    const lotsWithDistance = parkingLots.map(lot => ({
      ...lot,
      distance: calculateDistance(userPos[0], userPos[1], lot.position[0], lot.position[1])
    }));

    // Find lots with high traffic but available slots
    const highTrafficLots = lotsWithDistance.filter(lot => {
      const traffic = trafficData[lot.id];
      return traffic && traffic.status === 'high' && lot.freeSlots > 0;
    });

    // Find alternative lots with low traffic
    const lowTrafficLots = lotsWithDistance.filter(lot => {
      const traffic = trafficData[lot.id];
      return traffic && traffic.status === 'low' && lot.freeSlots > 0;
    });

    // Add recommendations
    if (highTrafficLots.length > 0) {
      recommendations.push({
        type: 'warning',
        message: `High traffic detected near ${highTrafficLots[0].name}. Consider alternatives.`,
        lots: lowTrafficLots.slice(0, 2)
      });
    }

    return recommendations;
  }, [calculateDistance, trafficData]);

  // Update AI recommendations when user location changes
  useEffect(() => {
    if (userLocation) {
      const aiRecommendations = generateAiRecommendations(userLocation);
      const trafficRecommendations = generateRecommendations(userLocation);
      setRecommendations([...aiRecommendations, ...trafficRecommendations]);
    }
  }, [userLocation, trafficData, aiPredictions, dynamicPricing, findNearestAvailable, generateRecommendations, generateAiRecommendations]);

  // Create custom colored icons
  const createCustomIcon = (color) => {
    const svgIcon = `
      <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5 0C5.6 0 0 5.6 0 12.5c0 12.5 12.5 28.5 12.5 28.5s12.5-16 12.5-28.5C25 5.6 19.4 0 12.5 0z" fill="${color}" stroke="#fff" stroke-width="2"/>
        <circle cx="12.5" cy="12.5" r="6" fill="#fff"/>
      </svg>
    `;
    
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(svgIcon)}`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
  });
  };

  const greenIcon = createCustomIcon('#10B981');
  const orangeIcon = createCustomIcon('#F59E0B');
  const redIcon = createCustomIcon('#EF4444');


  if (mapError) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
          City Parking Map
        </h3>
        
        <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mb-4">
          <p className="text-yellow-800 dark:text-yellow-200">
            Map loading failed. Here's a list of parking lots in the city:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {parkingLots.map((lot) => (
            <div key={lot.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 dark:text-white">{lot.name}</h4>
              <div className="mt-2 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Total Slots:</span>
                  <span className="font-medium text-gray-800 dark:text-white">{lot.totalSlots}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Available:</span>
                  <span className="font-medium text-green-600">{lot.freeSlots}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Occupied:</span>
                  <span className="font-medium text-red-600">{lot.occupiedSlots}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Rate:</span>
                  <span className="font-medium text-gray-800 dark:text-white">${lot.hourlyRate}/hr</span>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Occupancy: {Math.round((lot.occupiedSlots / lot.totalSlots) * 100)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
          Smart City Parking Map 🌍
      </h3>
        <div className="flex items-center space-x-4">
          {/* Voice Command Button */}
          <button
            onClick={startVoiceRecognition}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            <span>{isListening ? 'Listening...' : 'Voice Command'}</span>
          </button>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
            <Clock className="w-4 h-4" />
            <span>Live Traffic Updates</span>
          </div>
        </div>
      </div>

      {/* Voice Command Status */}
      {voiceCommand && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
          <div className="flex items-center space-x-2">
            <Mic className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Voice Command: "{voiceCommand}"
            </span>
          </div>
        </div>
      )}
      
      {/* AI-Powered Dashboard */}
      <div className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* AI Recommendations Panel */}
        {recommendations.length > 0 && (
          <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
              <h4 className="font-semibold text-blue-800 dark:text-blue-200">AI Recommendations</h4>
            </div>
            <div className="space-y-2">
              {recommendations.slice(0, 2).map((rec, index) => (
                <div key={index} className="p-2 bg-white dark:bg-gray-700 rounded border">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium">{rec.name}</span>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      rec.aiRecommendation === 'Excellent' ? 'bg-green-100 text-green-800' :
                      rec.aiRecommendation === 'Good' ? 'bg-blue-100 text-blue-800' :
                      rec.aiRecommendation === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {rec.aiScore}/100
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-600 dark:text-gray-300">
                    <span>{rec.distance?.toFixed(1)} km</span>
                    <span className="text-green-600">{rec.freeSlots} available</span>
                    {dynamicPricing[rec.id] && (
                      <span className={`font-medium ${
                        dynamicPricing[rec.id].priceChange > 20 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        ${dynamicPricing[rec.id].currentPrice}/hr
                      </span>
                    )}
                  </div>
                  {rec.aiReasons && rec.aiReasons.length > 0 && (
                    <div className="mt-1 text-xs text-gray-500">
                      {rec.aiReasons.slice(0, 2).join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Predictions Panel */}
        <div className="p-4 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-200 dark:border-green-700 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-green-800 dark:text-green-200">AI Predictions</h4>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>30min Forecast:</span>
              <span className="font-medium">
                {Object.keys(aiPredictions).length > 0 ? 
                  Math.round(Object.values(aiPredictions).reduce((acc, pred) => acc + pred.predictedOccupancy30min, 0) / Object.keys(aiPredictions).length) + '%' : 
                  'Calculating...'
                }
              </span>
            </div>
            <div className="flex justify-between">
              <span>Avg Confidence:</span>
              <span className="font-medium">
                {Object.keys(aiPredictions).length > 0 ? 
                  Math.round(Object.values(aiPredictions).reduce((acc, pred) => acc + pred.confidence, 0) / Object.keys(aiPredictions).length) + '%' : 
                  'Calculating...'
                }
              </span>
            </div>
            <div className="flex justify-between">
              <span>Peak Hours:</span>
              <span className="font-medium">8-10 AM</span>
            </div>
          </div>
        </div>

        {/* Dynamic Pricing Panel */}
        <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-700 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-5 h-5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">$</span>
            </div>
            <h4 className="font-semibold text-orange-800 dark:text-orange-200">Dynamic Pricing</h4>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Avg Price Change:</span>
              <span className="font-medium">
                {Object.keys(dynamicPricing).length > 0 ? 
                  Math.round(Object.values(dynamicPricing).reduce((acc, pricing) => acc + pricing.priceChange, 0) / Object.keys(dynamicPricing).length) + '%' : 
                  'Calculating...'
                }
              </span>
            </div>
            <div className="flex justify-between">
              <span>Surge Lots:</span>
              <span className="font-medium text-red-600">
                {Object.values(dynamicPricing).filter(p => p.surgeLevel === 'high').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Next Update:</span>
              <span className="font-medium">15 min</span>
            </div>
          </div>
        </div>

        {/* System Health Panel */}
        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-green-800 dark:text-green-200">System Health</h4>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Active Lots:</span>
              <span className="font-medium text-green-600">{parkingLots.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Avg Uptime:</span>
              <span className="font-medium">
                {Math.round(parkingLots.reduce((acc, lot) => acc + lot.status.uptime, 0) / parkingLots.length)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span>Working Sensors:</span>
              <span className="font-medium">
                {parkingLots.reduce((acc, lot) => acc + lot.status.sensors.working, 0)}/
                {parkingLots.reduce((acc, lot) => acc + lot.status.sensors.total, 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Live Alerts Panel */}
        {alerts.length > 0 && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-red-800 dark:text-red-200">Live Alerts</h4>
            </div>
            <div className="space-y-2">
              {alerts.slice(0, 2).map((alert) => (
                <div key={alert.id} className={`p-2 rounded text-xs ${
                  alert.type === 'critical' ? 'bg-red-100 text-red-800' :
                  alert.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  <div className="font-medium">{alert.message}</div>
                  <div className="text-xs opacity-75">{alert.timestamp}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Traffic Status Legend */}
      <div className="mb-4 flex flex-wrap gap-4">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Busy</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded-full"></div>
          <span className="text-sm text-gray-600 dark:text-gray-300">Full/High Traffic</span>
        </div>
        {userLocation && (
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-300">Location Detected</span>
          </div>
        )}
      </div>

      <div className="h-96 w-full rounded-lg overflow-hidden">
        <MapContainer
          center={[40.7589, -73.9851]}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {parkingLots.map((lot) => {
            const traffic = trafficData[lot.id];
            const markerColor = getMarkerColor(lot);
            const icon = markerColor === 'red' ? redIcon : markerColor === 'orange' ? orangeIcon : greenIcon;
            
            return (
            <Marker
              key={lot.id}
              position={lot.position}
                icon={icon}
            >
              <Popup>
                  <div className="p-3 min-w-[300px]">
                    {/* Header with Status */}
                    <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-800">{lot.name}</h4>
                      <div className="flex space-x-1">
                        {traffic && (
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            traffic.status === 'high' ? 'bg-red-100 text-red-800' :
                            traffic.status === 'medium' ? 'bg-orange-100 text-orange-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {traffic.status} traffic
                          </div>
                        )}
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          lot.status.health === 'excellent' ? 'bg-green-100 text-green-800' :
                          lot.status.health === 'good' ? 'bg-blue-100 text-blue-800' :
                          lot.status.health === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {lot.status.health}
                        </div>
                      </div>
                    </div>
                    
                    {/* Parking Lot Image with Live Camera Status */}
                    <div className="relative mb-3">
                      <img 
                        src={parkingImages[lot.id]?.thumbnail || `https://picsum.photos/300/200?random=${lot.id}`}
                        alt={`${lot.name} parking lot`}
                        className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => {
                          setSelectedLotForDetails(lot);
                          setShowLotDetails(true);
                        }}
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=${lot.name.replace(/\s+/g, '+')}`;
                        }}
                      />
                      <div className="absolute top-2 right-2 flex space-x-1">
                        {liveCameras[lot.id]?.isOnline && (
                          <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center">
                            <Camera className="h-3 w-3 mr-1" />
                            LIVE
                          </div>
                        )}
                        <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs">
                          {parkingImages[lot.id]?.vehicleCount || 0} vehicles
                        </div>
                      </div>
                      <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full text-xs">
                        <Clock className="h-3 w-3 inline mr-1" />
                        {parkingImages[lot.id]?.lastCaptured || 'Just now'}
                      </div>
                    </div>
                    
                    {/* Advanced Status Indicators */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="flex items-center space-x-2 text-xs">
                        <div className={`w-2 h-2 rounded-full ${
                          liveCameras[lot.id]?.isOnline ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                        <span className="text-gray-600">Camera: {liveCameras[lot.id]?.quality || 'HD'}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs">
                        <Shield className="h-3 w-3 text-gray-600" />
                        <span className="text-gray-600">Security: {detailedStatus[lot.id]?.securityLevel || 'Standard'}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs">
                        <Activity className="h-3 w-3 text-gray-600" />
                        <span className="text-gray-600">Avg Stay: {detailedStatus[lot.id]?.averageStayTime || 0}min</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs">
                        <CheckCircle className="h-3 w-3 text-gray-600" />
                        <span className="text-gray-600">Status: {detailedStatus[lot.id]?.maintenanceStatus || 'Normal'}</span>
                      </div>
                    </div>
                    
                    {/* Basic Info */}
                    <div className="space-y-2 text-sm mb-3">
                      <div className="flex justify-between">
                        <span>Available Slots:</span>
                        <span className="font-medium text-green-600">{lot.freeSlots}/{lot.totalSlots}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hourly Rate:</span>
                        <span className="font-medium">${lot.hourlyRate}/hr</span>
                      </div>
                      {userLocation && (
                        <div className="flex justify-between">
                          <span>Distance:</span>
                          <span className="font-medium">
                            {calculateDistance(userLocation[0], userLocation[1], lot.position[0], lot.position[1]).toFixed(1)} km
                          </span>
                        </div>
                      )}
                    <div className="flex justify-between">
                        <span>Occupancy:</span>
                        <span className="font-medium">
                          {Math.round((lot.occupiedSlots / lot.totalSlots) * 100)}%
                        </span>
                      </div>
                    </div>

                    {/* AI Predictions */}
                    {aiPredictions[lot.id] && (
                      <div className="mb-3 p-2 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded">
                        <div className="flex items-center space-x-1 mb-1">
                          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">AI</span>
                          </div>
                          <span className="text-xs font-medium text-blue-800">AI Predictions</span>
                        </div>
                        <div className="text-xs space-y-1">
                          <div className="flex justify-between">
                            <span>30min Forecast:</span>
                            <span className="font-medium">{aiPredictions[lot.id].predictedOccupancy30min}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>60min Forecast:</span>
                            <span className="font-medium">{aiPredictions[lot.id].predictedOccupancy60min}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Confidence:</span>
                            <span className="font-medium">{aiPredictions[lot.id].confidence}%</span>
                          </div>
                          <div className="text-xs text-blue-700 font-medium">
                            {aiPredictions[lot.id].aiInsight}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Dynamic Pricing */}
                    {dynamicPricing[lot.id] && (
                      <div className="mb-3 p-2 bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded">
                        <div className="flex items-center space-x-1 mb-1">
                          <div className="w-3 h-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">$</span>
                          </div>
                          <span className="text-xs font-medium text-orange-800">Dynamic Pricing</span>
                        </div>
                        <div className="text-xs space-y-1">
                          <div className="flex justify-between">
                            <span>Current Price:</span>
                            <span className="font-medium">${dynamicPricing[lot.id].currentPrice}/hr</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Base Price:</span>
                            <span className="font-medium">${dynamicPricing[lot.id].basePrice}/hr</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Price Change:</span>
                            <span className={`font-medium ${
                              dynamicPricing[lot.id].priceChange > 0 ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {dynamicPricing[lot.id].priceChange > 0 ? '+' : ''}{dynamicPricing[lot.id].priceChange}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Surge Level:</span>
                            <span className={`font-medium ${
                              dynamicPricing[lot.id].surgeLevel === 'high' ? 'text-red-600' :
                              dynamicPricing[lot.id].surgeLevel === 'medium' ? 'text-orange-600' : 'text-green-600'
                            }`}>
                              {dynamicPricing[lot.id].surgeLevel}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* System Status */}
                    <div className="mb-3 p-2 bg-gray-50 border border-gray-200 rounded">
                      <div className="flex items-center space-x-1 mb-1">
                        <Activity className="w-3 h-3 text-gray-600" />
                        <span className="text-xs font-medium text-gray-800">System Status</span>
                      </div>
                      <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                          <span>Uptime:</span>
                          <span className="font-medium">{lot.status.uptime}%</span>
                    </div>
                    <div className="flex justify-between">
                          <span>Sensors:</span>
                          <span className="font-medium">{lot.status.sensors.working}/{lot.status.sensors.total}</span>
                    </div>
                    <div className="flex justify-between">
                          <span>Battery:</span>
                          <span className={`font-medium ${
                            lot.status.sensors.battery > 70 ? 'text-green-600' :
                            lot.status.sensors.battery > 40 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {lot.status.sensors.battery}%
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Amenities */}
                    <div className="mb-3">
                      <div className="text-xs text-gray-600 mb-1">Amenities:</div>
                      <div className="flex flex-wrap gap-1">
                        {lot.amenities.map((amenity, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* License Plate Recognition */}
                    {Object.keys(licensePlates).filter(key => key.startsWith(`${lot.id}-`)).length > 0 && (
                      <div className="mb-3 p-2 bg-gray-50 border border-gray-200 rounded">
                        <div className="flex items-center space-x-1 mb-1">
                          <Car className="w-3 h-3 text-gray-600" />
                          <span className="text-xs font-medium text-gray-800">Occupied Vehicles</span>
                        </div>
                        <div className="space-y-1">
                          {Object.keys(licensePlates)
                            .filter(key => key.startsWith(`${lot.id}-`))
                            .slice(0, 3)
                            .map((key, index) => (
                              <div key={key} className="flex justify-between text-xs">
                                <span>Slot {index + 1}:</span>
                                <span className="font-mono font-medium bg-gray-200 px-1 rounded">
                                  {licensePlates[key]}
                                </span>
                              </div>
                            ))}
                          {Object.keys(licensePlates).filter(key => key.startsWith(`${lot.id}-`)).length > 3 && (
                      <div className="text-xs text-gray-500">
                              +{Object.keys(licensePlates).filter(key => key.startsWith(`${lot.id}-`)).length - 3} more vehicles
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* QR Code & NFC Access */}
                    <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded">
                      <div className="flex items-center space-x-1 mb-1">
                        <QrCode className="w-3 h-3 text-green-600" />
                        <span className="text-xs font-medium text-green-800">Digital Access</span>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span>QR Code:</span>
                          <span className="font-mono text-green-700">{qrCodes[lot.id]}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Smartphone className="w-3 h-3 text-green-600" />
                          <span className="text-green-700">NFC: Tap to enter</span>
                        </div>
                      </div>
                    </div>

                    {/* EV Charging Status */}
                    {evChargingStatus[lot.id] && (
                      <div className="mb-3 p-2 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded">
                        <div className="flex items-center space-x-1 mb-2">
                          <ChargingIcon className="w-3 h-3 text-green-600" />
                          <span className="text-xs font-medium text-green-800">EV Charging Status</span>
                        </div>
                        <div className="space-y-2">
                          {evChargingStatus[lot.id].chargingProgress.slice(0, 2).map((charger, index) => (
                            <div key={charger.slotId} className="text-xs">
                              <div className="flex justify-between mb-1">
                                <span>Charger {index + 1}:</span>
                                <span className={`font-medium ${
                                  charger.isCharging ? 'text-green-600' : 'text-gray-500'
                                }`}>
                                  {charger.isCharging ? 'Charging' : 'Available'}
                                </span>
                              </div>
                              {charger.isCharging && (
                                <>
                                  <div className="w-full bg-gray-200 rounded-full h-1.5 mb-1">
                                    <div 
                                      className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
                                      style={{ width: `${charger.progress}%` }}
                                    ></div>
                                  </div>
                                  <div className="flex justify-between text-xs text-gray-600">
                                    <span>{charger.progress}% charged</span>
                                    <span>{charger.estimatedTime} min left</span>
                                  </div>
                                  <div className="text-xs text-blue-600">
                                    {charger.powerLevel} kW
                                  </div>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Features Status */}
                    <div className="mb-3">
                      <div className="text-xs text-gray-600 mb-1">Features:</div>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div className="flex items-center space-x-1">
                          <Zap className="w-3 h-3 text-green-600" />
                          <span>EV: {lot.status.features.evCharging.working}/{lot.status.features.evCharging.available}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Shield className="w-3 h-3 text-blue-600" />
                          <span>Cameras: {lot.status.features.security.working}/{lot.status.features.security.cameras}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Battery className="w-3 h-3 text-yellow-600" />
                          <span>Lighting: {lot.status.features.lighting.brightness}%</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Thermometer className="w-3 h-3 text-purple-600" />
                          <span>Air: {lot.status.features.ventilation.airQuality}%</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Alerts */}
                    {lot.status.health === 'critical' && (
                      <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded">
                        <div className="flex items-center space-x-1 text-red-800 text-xs">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Critical maintenance required</span>
                        </div>
                      </div>
                    )}
                    
                    {traffic && traffic.status === 'high' && (
                      <div className="mb-3 p-2 bg-orange-50 border border-orange-200 rounded">
                        <div className="flex items-center space-x-1 text-orange-800 text-xs">
                          <AlertTriangle className="w-3 h-3" />
                          <span>High traffic - consider alternatives</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="pt-2 border-t text-xs text-gray-500">
                      Last updated: {traffic?.lastUpdated || 'Just now'}
                  </div>
                </div>
              </Popup>
            </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Advanced Parking Lot Details Modal */}
      {showLotDetails && selectedLotForDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                {selectedLotForDetails.name} - Detailed Status
              </h3>
              <button
                onClick={() => setShowLotDetails(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Images and Live Feed */}
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={parkingImages[selectedLotForDetails.id]?.fullImage || `https://picsum.photos/800/600?random=${selectedLotForDetails.id}`}
                    alt={`${selectedLotForDetails.name} full view`}
                    className="w-full h-64 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/800x600/4F46E5/FFFFFF?text=${selectedLotForDetails.name.replace(/\s+/g, '+')}`;
                    }}
                  />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    {liveCameras[selectedLotForDetails.id]?.isOnline && (
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
                        <Camera className="h-4 w-4 mr-1" />
                        LIVE FEED
                      </div>
                    )}
                    <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {liveCameras[selectedLotForDetails.id]?.viewAngle || 'Wide'} VIEW
                    </div>
                  </div>
                </div>
                
                {/* Camera Status */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <Camera className="h-5 w-5 mr-2" />
                    Camera System Status
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        liveCameras[selectedLotForDetails.id]?.isOnline ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {liveCameras[selectedLotForDetails.id]?.isOnline ? 'Online' : 'Offline'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Quality:</span>
                      <span className="font-medium">{liveCameras[selectedLotForDetails.id]?.quality || 'HD'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Last Update:</span>
                      <span className="font-medium">{liveCameras[selectedLotForDetails.id]?.lastUpdate || 'Just now'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">View Angle:</span>
                      <span className="font-medium">{liveCameras[selectedLotForDetails.id]?.viewAngle || 'Wide'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Column - Detailed Information */}
              <div className="space-y-4">
                {/* Occupancy Chart */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Occupancy Analytics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Current Occupancy:</span>
                      <span className="font-medium">{detailedStatus[selectedLotForDetails.id]?.occupancyRate || 0}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{width: `${detailedStatus[selectedLotForDetails.id]?.occupancyRate || 0}%`}}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Average Stay Time:</span>
                      <span className="font-medium">{detailedStatus[selectedLotForDetails.id]?.averageStayTime || 0} minutes</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Vehicles Detected:</span>
                      <span className="font-medium">{parkingImages[selectedLotForDetails.id]?.vehicleCount || 0}</span>
                    </div>
                  </div>
                </div>
                
                {/* Peak Hours */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Peak Hours
                  </h4>
                  <div className="space-y-2">
                    {detailedStatus[selectedLotForDetails.id]?.peakHours?.map((hour, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-300">{hour}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          index === 0 ? 'bg-red-100 text-red-800' :
                          index === 1 ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {index === 0 ? 'Peak' : index === 1 ? 'High' : 'Busy'}
                        </span>
                      </div>
                    )) || ['08:00-10:00', '14:00-16:00', '18:00-20:00'].map((hour, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-300">{hour}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          index === 0 ? 'bg-red-100 text-red-800' :
                          index === 1 ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {index === 0 ? 'Peak' : index === 1 ? 'High' : 'Busy'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Amenities and Security */}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    Amenities & Security
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Security Level:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        detailedStatus[selectedLotForDetails.id]?.securityLevel === 'High' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {detailedStatus[selectedLotForDetails.id]?.securityLevel || 'Standard'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Maintenance:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        detailedStatus[selectedLotForDetails.id]?.maintenanceStatus === 'Scheduled' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {detailedStatus[selectedLotForDetails.id]?.maintenanceStatus || 'Normal'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Last Inspection:</span>
                      <span className="font-medium">{detailedStatus[selectedLotForDetails.id]?.lastInspection || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-300 text-sm">Available Amenities:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {(detailedStatus[selectedLotForDetails.id]?.amenities || ['CCTV', 'Lighting', 'Security']).map((amenity, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowLotDetails(false)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Booking Modal */}
      {showBookingModal && selectedSlot && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                Book Parking Slot
              </h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-medium text-blue-800 dark:text-blue-200">{selectedSlot.name}</h4>
                <div className="text-sm text-blue-600 dark:text-blue-300 mt-1">
                  {selectedSlot.freeSlots} slots available • ${dynamicPricing[selectedSlot.id]?.currentPrice || selectedSlot.hourlyRate}/hr
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Duration
                  </label>
                  <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option value="1">1 hour</option>
                    <option value="2">2 hours</option>
                    <option value="4">4 hours</option>
                    <option value="8">8 hours</option>
                    <option value="24">24 hours</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Vehicle Type
                  </label>
                  <select className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option value="car">Car</option>
                    <option value="suv">SUV</option>
                    <option value="truck">Truck</option>
                    <option value="motorcycle">Motorcycle</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="ev-charging" className="rounded" />
                  <label htmlFor="ev-charging" className="text-sm text-gray-700 dark:text-gray-300">
                    Need EV charging
                  </label>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert('Booking confirmed! QR code generated for entry.');
                    setShowBookingModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CityMap;
