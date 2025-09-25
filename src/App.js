import * as React from 'react';
import Map, { NavigationControl } from 'react-map-gl';
import Test from "./sample"
import Testt from "./Testt"
const accessToken = 'pk.eyJ1IjoiZGV2bGlucm9jaGEiLCJhIjoiY2t2bG82eTk4NXFrcDJvcXBsemZzdnJoYSJ9.aq3RAvhuRww7R_7q-giWpA';

export default function App() {
  return (
    <Test></Test>
    // <Map
    //   mapboxAccessToken={accessToken}
    //   initialViewState={{
    //     longitude: -122.4,
    //     latitude: 37.8,
    //     zoom: 14,
    //     // width: window.innerWidth,
    //     // height: window.innerHeight
    //   }}
    //   style={{ width: 3000, height: 1600 }}
    //   mapStyle="mapbox://styles/mapbox/streets-v12"
    // >
    //   <NavigationControl />

    // </Map>
  );
}
// const source = [96.8104, 32.7858]; // New York
// const destination = [-96.650400, 33.221400]; // Brooklyn