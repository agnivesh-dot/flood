# Flood Risk Monitoring System

## About Project

This project is used to check whether a location is in a flood risk area or in a safe area.

We have stored flood zone boundaries in MongoDB database using GeoJSON Polygon format.

When user searches a place or checks current location, the system checks whether that location comes inside a flood zone and shows the risk level.

---

## Technologies Used

Frontend:

- HTML
- CSS
- JavaScript
- Leaflet.js
- OpenStreetMap

Backend:

- Node.js
- Express.js

Database:

- MongoDB Atlas

---

## Features

- Shows map using Leaflet
- Displays flood zones in different colors  
  - Red = High Risk  
  - Orange = Medium Risk  
  - Green = Low Risk
- Search place by name
- Check current location
- Shows whether place is safe or danger area
- Blue rain gauge markers on map
- Stores zone data in MongoDB Atlas

---

## How Project Works

1. User searches a place or clicks current location  
2. Latitude and longitude are found  
3. Frontend sends location to backend  
4. Backend checks MongoDB database  
5. If location is inside flood zone → risk is shown  
6. Otherwise safe area is shown  

---

## Functions Used

### Frontend

### loadZones()

Gets flood zones from backend and shows them on map.

### searchLocation()

Searches place using OpenStreetMap and gets coordinates.

### checkLocation()

Gets user current location using browser GPS.

### checkRisk()

Sends coordinates to backend and gets risk result.

---

### Backend

### GET /api/zones

Sends all flood zone data to frontend.

### POST /api/check-location

Checks whether location is inside flood zone.

---

## Concepts Learned

### MongoDB Atlas

Used to store flood zone data.

### GeoJSON

Used to store polygon boundary coordinates.

### Leaflet

Used for showing interactive map.

### OpenStreetMap

Used for map tiles and searching places.

### 2dsphere Index

Used for geospatial queries in MongoDB.

### $geoIntersects

Used to check if user location comes inside polygon zone.

---

## Extra Features Added

- Search by place name
- Current location button
- Rain gauge markers
- Different risk zones with colors
- Safe area and danger area detection

---

## What I Learned

From this project I understood:

- Connecting MongoDB with Node.js
- Working with geospatial data
- Using GeoJSON polygon data
- Using Leaflet maps
- Backend API creation with Express
- Sending data from frontend to backend
- Checking location-based data in database
