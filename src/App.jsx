import { useState, useCallback } from 'react';
import GlobeViz from './components/GlobeViz';
import InfoPanel from './components/InfoPanel';
import { calculateAntipode } from './utils/antipode';
import { reverseGeocode } from './utils/geocoding';
import './index.css';

function App() {
  // State for coordinates
  const [origin, setOrigin] = useState(null);
  const [antipode, setAntipode] = useState(null);

  // State for location names
  const [originName, setOriginName] = useState('');
  const [antipodeName, setAntipodeName] = useState('');

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  // Whether user has clicked yet (for instructions)
  const [hasClicked, setHasClicked] = useState(false);

  // Handle location selection from globe
  const handleLocationSelect = useCallback(async (lat, lng) => {
    setHasClicked(true);
    setIsLoading(true);

    // Set origin
    const newOrigin = { lat, lng };
    setOrigin(newOrigin);

    // Calculate antipode
    const newAntipode = calculateAntipode(lat, lng);
    setAntipode(newAntipode);

    // Geocode both points in parallel
    try {
      const [originResult, antipodeResult] = await Promise.all([
        reverseGeocode(lat, lng),
        reverseGeocode(newAntipode.lat, newAntipode.lng)
      ]);

      setOriginName(originResult);
      setAntipodeName(antipodeResult);
    } catch (error) {
      console.error('Geocoding failed:', error);
      setOriginName('Unknown');
      setAntipodeName('Unknown');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="w-full h-full relative">
      {/* 3D Globe */}
      <GlobeViz
        origin={origin}
        antipode={antipode}
        onLocationSelect={handleLocationSelect}
      />

      {/* Info Panel */}
      <InfoPanel
        origin={origin}
        antipode={antipode}
        originName={originName}
        antipodeName={antipodeName}
        isLoading={isLoading}
      />

      {/* Instructions overlay */}
      <div className={`instructions ${hasClicked ? 'hidden' : ''}`}>
        🖱️ Click anywhere on the globe to find its antipode
      </div>
    </div>
  );
}

export default App;
