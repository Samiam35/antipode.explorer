const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/reverse';

/**
 * Reverse geocode coordinates to get location name
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Promise<string>} Location name or "Open Ocean"
 */
export async function reverseGeocode(lat, lng) {
    try {
        const url = `${NOMINATIM_BASE_URL}?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`;

        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
                // Nominatim requires a User-Agent
                'User-Agent': 'AntipodeExplorer/1.0'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        // Check if we got an error (ocean, etc.)
        if (data.error) {
            return 'Open Ocean';
        }

        // Build location name from address components
        const address = data.address || {};

        // Try to get the most specific location name
        const city = address.city ||
            address.town ||
            address.village ||
            address.municipality ||
            address.county ||
            address.state;

        const country = address.country;

        // Handle water bodies
        if (address.water || address.ocean || address.sea) {
            return address.water || address.ocean || address.sea || 'Open Ocean';
        }

        if (city && country) {
            return `${city}, ${country}`;
        } else if (country) {
            return country;
        } else if (data.display_name) {
            // Fallback to display name, but truncate if too long
            const parts = data.display_name.split(',');
            return parts.slice(0, 2).join(',').trim();
        }

        return 'Unknown Location';
    } catch (error) {
        console.warn('Geocoding error:', error);
        return 'Open Ocean';
    }
}
