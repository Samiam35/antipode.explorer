import { formatCoordinates } from '../utils/antipode';

export default function InfoPanel({ origin, antipode, originName, antipodeName, isLoading }) {
    // Don't render if no points selected
    if (!origin) {
        return null;
    }

    return (
        <div className="glass-panel animate-fade-in fixed top-6 left-6 p-6 w-80 z-10">
            <h2 className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">🌍</span>
                Antipode Explorer
            </h2>

            {/* Origin Section */}
            <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                    <span className="badge-origin">Origin</span>
                </div>
                <div className="space-y-1">
                    <p className="coord-value">
                        {formatCoordinates(origin.lat, origin.lng)}
                    </p>
                    <p className={`location-name ${isLoading ? 'location-loading' : ''}`}>
                        {isLoading ? 'Locating...' : originName}
                    </p>
                </div>
            </div>

            {/* Divider with arrow */}
            <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-white/10"></div>
                <span className="text-white/40 text-xl">↕</span>
                <div className="flex-1 h-px bg-white/10"></div>
            </div>

            {/* Antipode Section */}
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="badge-antipode">Antipode</span>
                </div>
                <div className="space-y-1">
                    <p className="coord-value">
                        {antipode ? formatCoordinates(antipode.lat, antipode.lng) : '—'}
                    </p>
                    <p className={`location-name ${isLoading ? 'location-loading' : ''}`}>
                        {isLoading ? 'Locating...' : antipodeName}
                    </p>
                </div>
            </div>

            {/* Distance info */}
            <div className="mt-5 pt-4 border-t border-white/10">
                <p className="text-white/50 text-sm text-center">
                    📏 Distance through Earth: <span className="text-white font-medium">12,742 km</span>
                </p>
            </div>
        </div>
    );
}
