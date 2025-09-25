import React, { useState, useEffect, useRef } from 'react';
import Map, { Marker, Source, Layer } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import mapboxgl from 'mapbox-gl';
import MapboxDirections from '@mapbox/mapbox-sdk/services/directions';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZGV2bGlucm9jaGEiLCJhIjoiY2t2bG82eTk4NXFrcDJvcXBsemZzdnJoYSJ9.aq3RAvhuRww7R_7q-giWpA'
const directionsClient = MapboxDirections({ accessToken: MAPBOX_TOKEN });

const MapWithMovingCar = () => {
    const [viewState, setViewState] = useState({
        latitude: 33.221400,
        longitude: -96.650400, // New York
        zoom: 10,
    });

    const [route, setRoute] = useState(null);
    const [carPosition, setCarPosition] = useState(null);
    const [carBearing, setCarBearing] = useState(0); // To store the car's direction

    const animationRef = useRef(null); // To keep track of the animation

    // Coordinates for the source and destination
    const source = [-96.8104, 32.7858]; // New York
    const destination = [-96.650400, 33.221400]; // Brooklyn

    useEffect(() => {
        const fetchRoute = async () => {
            const response = await directionsClient
                .getDirections({
                    profile: 'driving',
                    geometries: 'geojson',
                    waypoints: [
                        { coordinates: source },
                        { coordinates: destination },
                    ],
                })
                .send();

            const geojson = response.body.routes[0].geometry;
            console.log(response.body, "sdflknekfnek");

            geojson.coordinates.push(destination)
            setRoute(geojson);
            // console.log("geoooo", geojson);
            setCarPosition(geojson.coordinates[0]); // Start the car at the source
        };

        fetchRoute();
    }, []);

    function timeout(delay) {
        return new Promise(res => setTimeout(res, delay));
    }
    // Function to calculate bearing manually between two points
    const calculateBearing = (start, end) => {
        const startLat = (start[1] * Math.PI) / 180;
        const startLng = (start[0] * Math.PI) / 180;
        const endLat = (end[1] * Math.PI) / 180;
        const endLng = (end[0] * Math.PI) / 180;

        const dLng = endLng - startLng;

        const y = Math.sin(dLng) * Math.cos(endLat);
        const x =
            Math.cos(startLat) * Math.sin(endLat) -
            Math.sin(startLat) * Math.cos(endLat) * Math.cos(dLng);

        const bearing = (Math.atan2(y, x) * 180) / Math.PI;
        return (bearing + 360) % 360; // Normalize to 0-360 degrees
    };



    useEffect(() => {
        if (route) {
            const coordinates = route.coordinates;
            let index = 0;

            // const animateCar = async () => {
            //     if (index < coordinates.length - 1) {
            //         // Move the car by updating its position along the route
            //         setCarPosition(coordinates[index]);
            //         index++;
            //         await timeout(1000) // set delay according to total time by calculating total-coordinates/time
            //         // Animate at 30 frames per second (33ms interval)
            //         animationRef.current = requestAnimationFrame(animateCar);
            //     }
            // };
            const animateCar = async () => {
                if (index < coordinates.length - 1) {
                    const [currentLng, currentLat] = coordinates[index];
                    const [nextLng, nextLat] = coordinates[index + 1];

                    // Calculate the bearing (direction) between the current and next point
                    const bearing = calculateBearing([currentLng, currentLat], [nextLng, nextLat]);

                    // Update the car position and direction
                    setCarPosition([currentLng, currentLat]);
                    setCarBearing(bearing);

                    index++;
                    await timeout(1000) // set delay according to total time by calculating total-coordinates/time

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

                {/* If route is available, show it */}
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
                    <Marker longitude={carPosition[0]}
                        latitude={carPosition[1]}
                        style={{
                            // transform: `rotate(${carBearing}deg)`, // Rotate car according to the bearing
                            // transition: 'transform 0.1s', // Smooth rotation
                        }}
                    >
                        {/* You can replace this with a car icon or custom marker */}
                        {/* <div style={{ backgroundColor: 'yellow', borderRadius: '50%', width: '20px', height: '20px' }} /> */}

                        <img src="https://i.ibb.co/cyvcpfF/uberx.png" alt='new' width={50} height={50}
                            style={{ transform: `rotate(${carBearing - 90}deg)` }}
                        />
                    </Marker>
                )}
            </Map>
        </div>
    );
};

export default MapWithMovingCar;
