import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import Globe from 'react-globe.gl';

// NASA Blue Marble texture URLs
const GLOBE_IMAGE = 'https://unpkg.com/three-globe@2.41.12/example/img/earth-blue-marble.jpg';
const BUMP_IMAGE = 'https://unpkg.com/three-globe@2.41.12/example/img/earth-topology.png';

export default function GlobeViz({ origin, antipode, onLocationSelect }) {
    const globeRef = useRef();
    const [isAutoRotating, setIsAutoRotating] = useState(true);

    // Configure the globe on mount
    useEffect(() => {
        const globe = globeRef.current;
        if (!globe) return;

        // Get the Three.js controls
        const controls = globe.controls();
        if (controls) {
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;
            controls.enableZoom = true;
            controls.minDistance = 150;
            controls.maxDistance = 500;
        }

        // Set initial camera position
        globe.pointOfView({ lat: 20, lng: 0, altitude: 2.5 }, 0);
    }, []);

    // Update auto-rotate based on state
    useEffect(() => {
        const globe = globeRef.current;
        if (!globe) return;

        const controls = globe.controls();
        if (controls) {
            controls.autoRotate = isAutoRotating;
        }
    }, [isAutoRotating]);

    // Handle globe click
    const handleGlobeClick = useCallback(({ lat, lng }) => {
        // Stop auto-rotation on first interaction
        setIsAutoRotating(false);

        // Call parent handler with clicked coordinates
        onLocationSelect(lat, lng);
    }, [onLocationSelect]);

    // Points data for markers
    const pointsData = useMemo(() => {
        const points = [];

        if (origin) {
            points.push({
                lat: origin.lat,
                lng: origin.lng,
                name: 'Origin',
                color: '#ef4444',
                size: 0.8
            });
        }

        if (antipode) {
            points.push({
                lat: antipode.lat,
                lng: antipode.lng,
                name: 'Antipode',
                color: '#06b6d4',
                size: 0.8
            });
        }

        return points;
    }, [origin, antipode]);

    // Arcs data for the connection
    const arcsData = useMemo(() => {
        if (!origin || !antipode) return [];

        return [{
            startLat: origin.lat,
            startLng: origin.lng,
            endLat: antipode.lat,
            endLng: antipode.lng,
            color: ['#ef4444', '#06b6d4']
        }];
    }, [origin, antipode]);

    // Rings data for pulsing effect
    const ringsData = useMemo(() => {
        const rings = [];

        if (origin) {
            rings.push({
                lat: origin.lat,
                lng: origin.lng,
                maxR: 3,
                propagationSpeed: 2,
                repeatPeriod: 1000,
                color: () => '#ef4444'
            });
        }

        if (antipode) {
            rings.push({
                lat: antipode.lat,
                lng: antipode.lng,
                maxR: 3,
                propagationSpeed: 2,
                repeatPeriod: 1000,
                color: () => '#06b6d4'
            });
        }

        return rings;
    }, [origin, antipode]);

    return (
        <Globe
            ref={globeRef}
            globeImageUrl={GLOBE_IMAGE}
            bumpImageUrl={BUMP_IMAGE}
            backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

            // Atmosphere
            atmosphereColor="#3a228a"
            atmosphereAltitude={0.25}

            // Click handler
            onGlobeClick={handleGlobeClick}

            // Points (markers)
            pointsData={pointsData}
            pointLat="lat"
            pointLng="lng"
            pointColor="color"
            pointRadius="size"
            pointAltitude={0.01}

            // Arcs (connection line)
            arcsData={arcsData}
            arcStartLat="startLat"
            arcStartLng="startLng"
            arcEndLat="endLat"
            arcEndLng="endLng"
            arcColor="color"
            arcAltitude={0.5}
            arcStroke={1}
            arcDashLength={0.5}
            arcDashGap={0.1}
            arcDashAnimateTime={2000}

            // Rings (pulsing effect)
            ringsData={ringsData}
            ringLat="lat"
            ringLng="lng"
            ringMaxRadius="maxR"
            ringPropagationSpeed="propagationSpeed"
            ringRepeatPeriod="repeatPeriod"
            ringColor="color"

            // Performance
            animateIn={true}
            waitForGlobeReady={true}
        />
    );
}
