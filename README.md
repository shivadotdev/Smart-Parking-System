# Smart Parking System

A React.js + TailwindCSS web application that simulates an IoT-based smart parking system without hardware.

## Features

- **Dashboard**: Real-time parking slot monitoring with color-coded status
- **Booking**: User-friendly parking reservation system
- **Analytics**: Comprehensive parking usage analytics and insights
- **Admin Panel**: System configuration and user management
- **Responsive Design**: Modern UI with TailwindCSS

## Parking Slot Status

- 🟢 **Green**: Free slots available for parking
- 🔴 **Red**: Occupied slots with car icons
- 🟡 **Yellow**: Reserved slots with white dots

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.js          # Navigation sidebar
│   ├── Dashboard.js        # Main dashboard with stats
│   ├── ParkingGrid.js      # 6x6 parking slot grid
│   ├── ParkingSlot.js      # Individual slot component
│   ├── Booking.js          # Reservation form
│   ├── Analytics.js        # Usage analytics
│   └── Admin.js            # Admin panel
├── App.js                  # Main application component
├── index.js               # Application entry point
└── index.css              # TailwindCSS imports
```

## Technologies Used

- **React.js**: Frontend framework
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **JavaScript ES6+**: Modern JavaScript features

## Features Overview

### Dashboard
- Real-time parking slot grid (6x6)
- Live statistics (total, occupied, free, reserved slots)
- Color-coded slot visualization
- Auto-updating data simulation

### Booking System
- User registration form
- Date and time selection
- Duration options
- Pricing information
- Vehicle details capture

### Analytics
- Hourly occupancy patterns
- Weekly usage trends
- Peak hours identification
- Revenue tracking
- System insights

### Admin Panel
- System settings configuration
- Pricing management
- User management
- System status monitoring
- Security settings

## Customization

The parking grid size can be modified in `src/components/ParkingGrid.js` by changing the `GRID_SIZE` constant.

## License

This project is for demonstration purposes.
