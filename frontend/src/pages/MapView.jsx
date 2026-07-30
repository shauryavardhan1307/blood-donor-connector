import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Filter, Users } from 'lucide-react';

// A simple component to re-center the map if needed
const MapUpdater = ({ center }) => {
  const map = useMap();
  map.setView(center);
  return null;
};

const MapView = () => {
  const [filterBg, setFilterBg] = useState('');
  
  // Dummy data for visual presentation since actual locations require geocoding
  const [markers, setMarkers] = useState([
    { id: 1, name: 'Rahul Sharma', bg: 'O+', lat: 28.6139, lng: 77.2090, city: 'Delhi', status: 'available' },
    { id: 2, name: 'Priya Patel', bg: 'A-', lat: 19.0760, lng: 72.8777, city: 'Mumbai', status: 'available' },
    { id: 3, name: 'Amit Singh', bg: 'B+', lat: 12.9716, lng: 77.5946, city: 'Bangalore', status: 'unavailable' },
    { id: 4, name: 'Sneha Gupta', bg: 'AB+', lat: 22.5726, lng: 88.3639, city: 'Kolkata', status: 'available' },
  ]);

  const filteredMarkers = filterBg ? markers.filter(m => m.bg === filterBg) : markers;

  // Default center: India
  const center = [20.5937, 78.9629];

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row relative z-0">
      
      {/* Sidebar Controls */}
      <div className="w-full md:w-80 bg-slate-900 border-r border-slate-800 p-6 flex flex-col z-10 shadow-2xl relative">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Users className="w-6 h-6 mr-2 text-red-500" />
          Donor Map
        </h2>
        
        <div className="glass p-4 rounded-xl mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center">
            <Filter className="w-4 h-4 mr-1" /> Filter by Blood Group
          </label>
          <select
            value={filterBg}
            onChange={(e) => setFilterBg(e.target.value)}
            className="w-full px-3 py-2 border border-slate-700 rounded-lg bg-slate-800 text-white focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">All Blood Groups</option>
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 space-y-3">
          {filteredMarkers.map(m => (
            <div key={m.id} className="p-3 rounded-xl border border-slate-700 bg-slate-800/50 hover:border-slate-600 cursor-pointer transition-colors">
              <div className="flex justify-between items-start">
                <span className="font-bold text-white">{m.name}</span>
                <span className="text-red-400 font-bold bg-red-500/10 px-2 py-0.5 rounded">{m.bg}</span>
              </div>
              <p className="text-sm text-slate-400 mt-1">{m.city}</p>
              <div className="flex items-center mt-2">
                <span className={`w-2 h-2 rounded-full mr-2 ${m.status === 'available' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                <span className="text-xs text-slate-500 capitalize">{m.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative z-0 h-full">
        <MapContainer center={center} zoom={5} className="w-full h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            className="map-tiles"
          />
          {/* Apply a dark filter via CSS to the map tiles for dark mode integration */}
          <style>{`
            .leaflet-layer,
            .leaflet-control-zoom-in,
            .leaflet-control-zoom-out,
            .leaflet-control-attribution {
              filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
            }
          `}</style>

          {filteredMarkers.map(marker => (
            <Marker key={marker.id} position={[marker.lat, marker.lng]}>
              <Popup className="custom-popup">
                <div className="p-1">
                  <h3 className="font-bold text-slate-900 text-lg">{marker.name}</h3>
                  <p className="text-red-600 font-bold text-xl my-1">{marker.bg}</p>
                  <p className="text-slate-600">{marker.city}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapView;
