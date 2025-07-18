import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers - moved outside component
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const IndiaMap = () => {
  const [selectedState, setSelectedState] = useState(null);
  const [stateData, setStateData] = useState(null);
  const [loading, setLoading] = useState(true);

  // State-wise crop data
  const statesCropData = {
    'Andhra Pradesh': {
      name: 'Andhra Pradesh',
      climate: 'Tropical',
      rainfall: '900-1200mm',
      bestCrops: {
        kharif: [
          { crop: 'Rice', yield: '5.5-6.0 tons/ha', season: 'June-November' },
          { crop: 'Cotton', yield: '2.5-3.0 tons/ha', season: 'June-December' },
          { crop: 'Groundnut', yield: '2.8-3.2 tons/ha', season: 'June-October' }
        ],
        rabi: [
          { crop: 'Wheat', yield: '4.0-4.5 tons/ha', season: 'November-April' },
          { crop: 'Chickpea', yield: '2.0-2.5 tons/ha', season: 'October-March' }
        ],
        zaid: [
          { crop: 'Watermelon', yield: '25-30 tons/ha', season: 'March-June' }
        ]
      },
      soilTypes: ['Black soil', 'Red soil', 'Alluvial soil']
    },
    'Karnataka': {
      name: 'Karnataka',
      climate: 'Tropical/Subtropical',
      rainfall: '600-3000mm',
      bestCrops: {
        kharif: [
          { crop: 'Rice', yield: '4.5-5.5 tons/ha', season: 'June-November' },
          { crop: 'Cotton', yield: '2.0-2.5 tons/ha', season: 'June-December' },
          { crop: 'Ragi', yield: '3.0-3.5 tons/ha', season: 'June-October' }
        ],
        rabi: [
          { crop: 'Wheat', yield: '3.5-4.0 tons/ha', season: 'November-April' },
          { crop: 'Chickpea', yield: '1.8-2.2 tons/ha', season: 'October-March' }
        ],
        zaid: [
          { crop: 'Maize', yield: '6.0-7.0 tons/ha', season: 'March-June' }
        ]
      },
      soilTypes: ['Red soil', 'Black soil', 'Laterite soil']
    },
    'Tamil Nadu': {
      name: 'Tamil Nadu',
      climate: 'Tropical',
      rainfall: '800-1200mm',
      bestCrops: {
        kharif: [
          { crop: 'Rice', yield: '6.0-6.5 tons/ha', season: 'June-November' },
          { crop: 'Cotton', yield: '2.5-3.0 tons/ha', season: 'June-December' }
        ],
        rabi: [
          { crop: 'Rice', yield: '5.5-6.0 tons/ha', season: 'November-April' },
          { crop: 'Wheat', yield: '4.0-4.5 tons/ha', season: 'November-April' }
        ],
        zaid: [
          { crop: 'Watermelon', yield: '30-35 tons/ha', season: 'March-June' }
        ]
      },
      soilTypes: ['Alluvial soil', 'Red soil', 'Black soil']
    },
    'Maharashtra': {
      name: 'Maharashtra',
      climate: 'Tropical/Subtropical',
      rainfall: '400-3000mm',
      bestCrops: {
        kharif: [
          { crop: 'Cotton', yield: '2.0-2.5 tons/ha', season: 'June-December' },
          { crop: 'Rice', yield: '4.0-5.0 tons/ha', season: 'June-November' },
          { crop: 'Soybean', yield: '2.5-3.0 tons/ha', season: 'June-October' }
        ],
        rabi: [
          { crop: 'Wheat', yield: '4.5-5.0 tons/ha', season: 'November-April' },
          { crop: 'Chickpea', yield: '2.2-2.8 tons/ha', season: 'October-March' }
        ],
        zaid: [
          { crop: 'Watermelon', yield: '25-30 tons/ha', season: 'March-June' }
        ]
      },
      soilTypes: ['Black soil', 'Red soil', 'Alluvial soil']
    }
  };

  // Simplified GeoJSON data for Indian states
  const indiaStatesGeoJSON = {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": { "name": "Andhra Pradesh" },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[[77.0, 12.0], [85.0, 12.0], [85.0, 19.0], [77.0, 19.0], [77.0, 12.0]]]
        }
      },
      {
        "type": "Feature",
        "properties": { "name": "Karnataka" },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[[74.0, 11.0], [78.0, 11.0], [78.0, 18.0], [74.0, 18.0], [74.0, 11.0]]]
        }
      },
      {
        "type": "Feature",
        "properties": { "name": "Tamil Nadu" },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[[76.0, 8.0], [80.0, 8.0], [80.0, 13.0], [76.0, 13.0], [76.0, 8.0]]]
        }
      },
      {
        "type": "Feature",
        "properties": { "name": "Maharashtra" },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[[72.0, 16.0], [81.0, 16.0], [81.0, 22.0], [72.0, 22.0], [72.0, 16.0]]]
        }
      }
    ]
  };

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const getStateStyle = (feature) => {
    const isSelected = selectedState === feature.properties.name;
    return {
      fillColor: isSelected ? '#3498db' : '#27ae60',
      weight: 2,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: isSelected ? 0.9 : 0.7
    };
  };

  const onEachFeature = (feature, layer) => {
    layer.on({
      click: () => {
        const stateName = feature.properties.name;
        setSelectedState(stateName);
        setStateData(statesCropData[stateName]);
      },
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: '#666',
          dashArray: '',
          fillOpacity: 0.9
        });
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle(getStateStyle(feature));
      }
    });
  };

  const CropCard = ({ crop, yield: yieldValue, season, seasonType }) => {
    const getSeasonColor = (season) => {
      switch (season) {
        case 'kharif': return 'bg-green-100 text-green-800';
        case 'rabi': return 'bg-blue-100 text-blue-800';
        case 'zaid': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    return (
      <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-green-500">
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-semibold text-lg text-gray-800">{crop}</h4>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeasonColor(seasonType)}`}>
            {seasonType.charAt(0).toUpperCase() + seasonType.slice(1)}
          </span>
        </div>
        <div className="text-sm text-gray-600 mb-1">
          <span className="font-medium">Yield:</span> {yieldValue}
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-medium">Season:</span> {season}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">🗺️ Interactive India Crop Map</h2>
        <p className="text-gray-600">Click on any state to discover the best crops and their yields for different seasons</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map Section */}
        <div className="bg-white rounded-lg shadow-lg p-4">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Select a State</h3>
          <div className="h-96 rounded-lg overflow-hidden">
            <MapContainer
              center={[20.5937, 78.9629]}
              zoom={5}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={true}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <GeoJSON
                data={indiaStatesGeoJSON}
                style={getStateStyle}
                onEachFeature={onEachFeature}
              />
            </MapContainer>
          </div>
        </div>

        {/* State Information Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {selectedState && stateData ? (
            <div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{stateData.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <span className="font-medium text-blue-800">Climate:</span>
                    <span className="ml-2 text-blue-600">{stateData.climate}</span>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <span className="font-medium text-green-800">Rainfall:</span>
                    <span className="ml-2 text-green-600">{stateData.rainfall}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 overflow-y-auto max-h-96">
                {/* Seasons */}
                {Object.entries(stateData.bestCrops).map(([season, crops]) => (
                  <div key={season}>
                    <h4 className="text-lg font-semibold mb-3 capitalize">
                      🌾 {season} Season
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      {crops.map((crop, index) => (
                        <CropCard
                          key={index}
                          crop={crop.crop}
                          yield={crop.yield}
                          season={crop.season}
                          seasonType={season}
                        />
                      ))}
                    </div>
                  </div>
                ))}

                {/* Soil Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">🌱 Soil Types</h4>
                  <div className="flex flex-wrap gap-2">
                    {stateData.soilTypes.map((soil, index) => (
                      <span key={index} className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-700">
                        {soil}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Select a State</h3>
              <p className="text-gray-600">Click on any state in the map to view detailed crop information</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IndiaMap;
