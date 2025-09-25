# Uber Link Share

A React application that demonstrates real-time car tracking and route visualization using Mapbox GL JS. The app simulates an Uber-like experience with animated car movement along calculated routes.

## Features

- 🗺️ Interactive map with Mapbox GL JS
- 🚗 Animated car movement along calculated routes
- 📍 Source and destination markers
- 🛣️ Route visualization with polyline rendering
- 🧭 Car bearing calculation for realistic movement
- ⚡ High-precision polyline6 geometry support

## Demo

The application shows a moving car icon that travels from a source location to a destination, following the optimal driving route calculated by Mapbox Directions API.

## Technologies Used

- **React 18.3.1** - Frontend framework
- **Mapbox GL JS** - Interactive maps
- **React Map GL** - React wrapper for Mapbox
- **Mapbox Directions API** - Route calculation
- **Polyline** - High-precision route encoding/decoding

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uber-link-share
```

2. Install dependencies:
```bash
npm install
```

3. Set up your Mapbox access token:
   - Get a free token from [Mapbox](https://www.mapbox.com/)
   - Replace the token in the source files or set it as an environment variable

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── App.js              # Main app component
├── sample.js           # MapWithMovingCar component with bearing calculation
├── Testt.js            # MapWithPolyline6 component with polyline6 support
├── index.js            # App entry point
└── ...
```

## Components

### MapWithMovingCar (`sample.js`)
- Implements car animation with bearing calculation
- Uses GeoJSON geometry for route rendering
- Features rotating car icon based on movement direction
- 1-second delay between position updates

### MapWithPolyline6 (`Testt.js`)
- Uses polyline6 encoding for high-precision routes
- Decodes polyline data for smooth animation
- Optimized for better performance with long routes

## Configuration

### Mapbox Token
Replace the Mapbox access token in the source files:
```javascript
const MAPBOX_TOKEN = 'your-mapbox-token-here';
```

### Route Coordinates
Modify source and destination coordinates in the components:
```javascript
const source = [-96.8104, 32.7858];        // Source coordinates
const destination = [-96.650400, 33.221400]; // Destination coordinates
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## API Usage

The app uses Mapbox Directions API to:
- Calculate optimal driving routes
- Get turn-by-turn directions
- Retrieve route geometry for visualization

## Customization

### Car Icon
Replace the car icon by modifying the image source in the Marker component:
```javascript
<img src="your-car-icon-url" alt='car' width={50} height={50} />
```

### Animation Speed
Adjust the animation speed by modifying the timeout delay:
```javascript
await timeout(1000) // Change delay in milliseconds
```

### Map Style
Change the map style by updating the `mapStyle` prop:
```javascript
mapStyle="mapbox://styles/mapbox/streets-v11"
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes. Make sure to comply with Mapbox's terms of service when using their APIs.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Troubleshooting

### Common Issues

1. **Map not loading**: Check your Mapbox token and ensure it's valid
2. **Route not displaying**: Verify your coordinates are valid and within supported regions
3. **Animation not working**: Check browser console for JavaScript errors

### Performance Tips

- Use polyline6 encoding for better performance with long routes
- Adjust animation frame rate based on device capabilities
- Consider implementing route caching for frequently used paths
