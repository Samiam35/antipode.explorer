/**
 * Calculate the antipodal point (exact opposite location on Earth)
 * @param {number} lat - Latitude of origin (-90 to 90)
 * @param {number} lng - Longitude of origin (-180 to 180)
 * @returns {{ lat: number, lng: number }} Antipodal coordinates
 */
export function calculateAntipode(lat, lng) {
    // Antipode latitude is simply the negative
    const antipodeLat = -lat;

    // Antipode longitude is 180 degrees offset
    let antipodeLng = lng + 180;

    // Normalize to [-180, 180] range
    if (antipodeLng > 180) {
        antipodeLng -= 360;
    } else if (antipodeLng < -180) {
        antipodeLng += 360;
    }

    return {
        lat: antipodeLat,
        lng: antipodeLng
    };
}

/**
 * Format coordinates for display
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {string} Formatted coordinate string
 */
export function formatCoordinates(lat, lng) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'W';

    return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}
