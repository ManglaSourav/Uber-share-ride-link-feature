import React, { useState, useEffect, useRef } from 'react';
import Map, { Marker, Source, Layer } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl';
import MapboxDirections from '@mapbox/mapbox-sdk/services/directions';
import polyline from '@mapbox/polyline'; // Polyline decoder

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZGV2bGlucm9jaGEiLCJhIjoiY2t2bG82eTk4NXFrcDJvcXBsemZzdnJoYSJ9.aq3RAvhuRww7R_7q-giWpA'
const directionsClient = MapboxDirections({ accessToken: MAPBOX_TOKEN });

const MapWithPolyline6 = () => {
    const [viewState, setViewState] = useState({
        latitude: 33.221400,
        longitude: -96.650400, // New York
        zoom: 12,
    });

    const [route, setRoute] = useState(null);
    const [carPosition, setCarPosition] = useState(null);

    const animationRef = useRef(null); // To keep track of the animation

    // Coordinates for the source and destination
    const source = [-96.8104, 32.7858]; // New York
    const destination = [-96.650400, 33.221400]; // Brooklyn

    useEffect(() => {
        const fetchRoute = async () => {
            const response = await directionsClient
                .getDirections({
                    profile: 'driving',
                    geometries: 'polyline6', // Request polyline6 geometry for high precision
                    waypoints: [
                        { coordinates: source },
                        { coordinates: destination },
                    ],
                })
                .send();

            // Decode the polyline6 geometry
            const polylineData = response.body.routes[0].geometry;
            const decodedPolyline = polyline.decode(polylineData, 6); // Decode polyline6 (precision 6)

            // Convert the decoded polyline to GeoJSON format for Mapbox
            const geojsonRoute = {
                type: 'Feature',
                geometry: {
                    type: 'LineString',
                    coordinates: decodedPolyline.map(([lat, lng]) => [lng, lat]), // Convert to [longitude, latitude]
                },
            };

            setRoute(geojsonRoute);
            setCarPosition(geojsonRoute.geometry.coordinates[0]); // Start the car at the first point
        };

        fetchRoute();
    }, []);

    useEffect(() => {
        if (route) {
            const coordinates = route.geometry.coordinates;
            let index = 0;

            const animateCar = () => {
                if (index < coordinates.length - 1) {
                    const [longitude, latitude] = coordinates[index];
                    setCarPosition([longitude, latitude]);
                    index++;

                    // Move the car at 30 frames per second (or adjust for your desired speed)
                    animationRef.current = requestAnimationFrame(animateCar);
                }
            };

            // Start the animation
            animationRef.current = requestAnimationFrame(animateCar);

            // Clean up the animation on component unmount
            return () => {
                if (animationRef.current) {
                    cancelAnimationFrame(animationRef.current);
                }
            };
        }
    }, [route]);

    return (
        <div style={{ height: '100vh' }}>
            <Map
                {...viewState}
                mapboxAccessToken={MAPBOX_TOKEN}
                style={{ width: '100%', height: '100%' }}
                mapStyle="mapbox://styles/mapbox/streets-v11"
                onMove={(evt) => setViewState(evt.viewState)}
            >
                {/* Markers for Source and Destination */}
                <Marker longitude={source[0]} latitude={source[1]} color="blue" />
                <Marker longitude={destination[0]} latitude={destination[1]} color="red" />

                {/* Plot the route as a polyline6 */}
                {route && (
                    <Source id="route" type="geojson" data={route}>
                        <Layer
                            id="routeLayer"
                            type="line"
                            source="route"
                            layout={{ "line-join": "round", "line-cap": "round" }}
                            paint={{ "line-color": "#3887be", "line-width": 5 }}
                        />
                    </Source>
                )}

                {/* Show moving car as a marker */}
                {carPosition && (
                    <Marker longitude={carPosition[0]} latitude={carPosition[1]}>
                        {/* You can replace this with a car icon or custom marker */}
                        <div style={{ backgroundColor: 'yellow', borderRadius: '50%', width: '20px', height: '20px' }} />
                    </Marker>
                )}
            </Map>
        </div>
    );
};

export default MapWithPolyline6;
