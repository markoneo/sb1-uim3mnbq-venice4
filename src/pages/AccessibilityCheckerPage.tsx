import React, { useEffect, useRef, useState, useCallback } from 'react';
import { MapPin, Navigation, Car, Ship, Footprints, AlertTriangle, CheckCircle2, XCircle, Clock, Route } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
  VENICE_RESTRICTED_ZONE,
  MURANO_ZONE,
  BURANO_ZONE,
  LIDO_ZONE,
  GIUDECCA_ZONE,
  PIAZZALE_ROMA,
  PIAZZALE_ROMA_PARKING,
  TRONCHETTO,
  VENICE_MARCO_POLO_AIRPORT,
} from '../data/veniceRestrictedZone';

interface HotelResult {
  name: string;
  address: string;
  lat: number;
  lng: number;
  zone: 'red' | 'green' | 'orange';
  distanceToPiazzaleRoma: number;
  walkingTime: number;
}

const AccessibilityCheckerPage: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const hotelMarkerRef = useRef<google.maps.Marker | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const polygonsRef = useRef<google.maps.Polygon[]>([]);
  const landmarkMarkersRef = useRef<google.maps.Marker[]>([]);

  const [result, setResult] = useState<HotelResult | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const initializeMap = useCallback(() => {
    if (!mapRef.current || !window.google) return;

    const map = new google.maps.Map(mapRef.current, {
      center: { lat: 45.4408, lng: 12.3155 },
      zoom: 13,
      styles: mapStyles,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      zoomControl: true,
      gestureHandling: 'greedy',
    });

    mapInstanceRef.current = map;

    // Draw restricted zones
    const mainPolygon = new google.maps.Polygon({
      paths: VENICE_RESTRICTED_ZONE,
      strokeColor: '#DC2626',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#DC2626',
      fillOpacity: 0.12,
      map,
    });
    polygonsRef.current.push(mainPolygon);

    const islandZones = [MURANO_ZONE, BURANO_ZONE, LIDO_ZONE, GIUDECCA_ZONE];
    islandZones.forEach((zone) => {
      const polygon = new google.maps.Polygon({
        paths: zone,
        strokeColor: '#DC2626',
        strokeOpacity: 0.6,
        strokeWeight: 1.5,
        fillColor: '#DC2626',
        fillOpacity: 0.08,
        map,
      });
      polygonsRef.current.push(polygon);
    });

    // Add landmark markers
    addLandmarkMarker(map, PIAZZALE_ROMA, 'Piazzale Roma', '#10B981');
    addLandmarkMarker(map, TRONCHETTO, 'Tronchetto', '#10B981');
    addLandmarkMarker(map, VENICE_MARCO_POLO_AIRPORT, 'Marco Polo Airport', '#0EA5E9');

    setIsMapReady(true);
  }, []);

  const addLandmarkMarker = (
    map: google.maps.Map,
    position: { lat: number; lng: number },
    title: string,
    color: string
  ) => {
    const marker = new google.maps.Marker({
      position,
      map,
      title,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: color,
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 2,
      },
      label: {
        text: title.charAt(0),
        color: '#ffffff',
        fontSize: '11px',
        fontWeight: 'bold',
      },
    });

    const infoWindow = new google.maps.InfoWindow({
      content: `<div style="font-family: sans-serif; padding: 4px 8px;"><strong>${title}</strong></div>`,
    });

    marker.addListener('click', () => {
      infoWindow.open(map, marker);
    });

    landmarkMarkersRef.current.push(marker);
  };

  const initializeAutocomplete = useCallback(() => {
    if (!inputRef.current || !window.google) return;

    const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
      types: ['establishment', 'geocode'],
      componentRestrictions: { country: 'it' },
      fields: ['name', 'formatted_address', 'geometry'],
    });

    autocomplete.setBounds(
      new google.maps.LatLngBounds(
        { lat: 45.38, lng: 12.25 },
        { lat: 45.52, lng: 12.45 }
      )
    );

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      if (!place.geometry?.location) return;

      setIsSearching(true);
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const name = place.name || 'Selected Location';
      const address = place.formatted_address || '';

      handleHotelSelection(lat, lng, name, address);
    });

    autocompleteRef.current = autocomplete;
  }, []);

  const handleHotelSelection = (lat: number, lng: number, name: string, address: string) => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing hotel marker
    if (hotelMarkerRef.current) {
      hotelMarkerRef.current.setMap(null);
    }

    const position = new google.maps.LatLng(lat, lng);

    // Determine zone
    const zone = determineZone(position);

    // Calculate distance to Piazzale Roma
    const piazzaleRomaLatLng = new google.maps.LatLng(PIAZZALE_ROMA.lat, PIAZZALE_ROMA.lng);
    const distance = google.maps.geometry.spherical.computeDistanceBetween(position, piazzaleRomaLatLng);
    const walkingTime = Math.ceil((distance / 1000) * 14); // ~14 min per km walking

    // Place hotel marker
    const marker = new google.maps.Marker({
      position: { lat, lng },
      map,
      title: name,
      icon: {
        path: google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
        scale: 7,
        fillColor: zone === 'red' ? '#DC2626' : zone === 'green' ? '#10B981' : '#F59E0B',
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 2,
      },
      animation: google.maps.Animation.DROP,
    });

    hotelMarkerRef.current = marker;

    // Fit bounds to show both hotel and Piazzale Roma
    const bounds = new google.maps.LatLngBounds();
    bounds.extend({ lat, lng });
    bounds.extend(PIAZZALE_ROMA);
    map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });

    setResult({
      name,
      address,
      lat,
      lng,
      zone,
      distanceToPiazzaleRoma: Math.round(distance),
      walkingTime,
    });

    setIsSearching(false);
  };

  const determineZone = (position: google.maps.LatLng): 'red' | 'green' | 'orange' => {
    // Check main Venice historic center
    const mainZonePath = VENICE_RESTRICTED_ZONE.map(
      (p) => new google.maps.LatLng(p.lat, p.lng)
    );
    if (google.maps.geometry.poly.containsLocation(position, new google.maps.Polygon({ paths: mainZonePath }))) {
      return 'red';
    }

    // Check islands
    const islandZones = [MURANO_ZONE, BURANO_ZONE, LIDO_ZONE, GIUDECCA_ZONE];
    for (const zone of islandZones) {
      const zonePath = zone.map((p) => new google.maps.LatLng(p.lat, p.lng));
      if (google.maps.geometry.poly.containsLocation(position, new google.maps.Polygon({ paths: zonePath }))) {
        return 'red';
      }
    }

    // Check if near border (orange zone - within 200m of restricted area)
    const distToCenter = google.maps.geometry.spherical.computeDistanceBetween(
      position,
      new google.maps.LatLng(45.4375, 12.3194) // Piazzale Roma
    );

    // If very close to restricted zone boundary, mark as orange
    if (distToCenter < 400) {
      return 'orange';
    }

    return 'green';
  };

  const piazzaleRomaZoneRef = useRef<google.maps.Polygon | null>(null);

  const handleShowPiazzaleRoma = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.panTo(PIAZZALE_ROMA);
    mapInstanceRef.current.setZoom(17);

    // Show blue parking zone if not already visible
    if (!piazzaleRomaZoneRef.current) {
      const parkingZone = new google.maps.Polygon({
        paths: PIAZZALE_ROMA_PARKING,
        strokeColor: '#2563EB',
        strokeOpacity: 0.9,
        strokeWeight: 2,
        fillColor: '#3B82F6',
        fillOpacity: 0.25,
        map: mapInstanceRef.current,
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `<div style="font-family: sans-serif; padding: 6px 10px;">
          <strong style="color: #1e40af;">Piazzale Roma - Meeting Point</strong>
          <p style="margin: 4px 0 0; font-size: 12px; color: #475569;">Recommended pickup & drop-off area for Venice transfers</p>
        </div>`,
        position: PIAZZALE_ROMA,
      });

      parkingZone.addListener('click', () => {
        infoWindow.open(mapInstanceRef.current!);
      });

      infoWindow.open(mapInstanceRef.current);
      piazzaleRomaZoneRef.current = parkingZone;
    } else {
      piazzaleRomaZoneRef.current.setMap(mapInstanceRef.current);
    }
  };

  const handleGetDirections = () => {
    if (!result) return;
    const url = `https://www.google.com/maps/dir/${result.lat},${result.lng}/${PIAZZALE_ROMA.lat},${PIAZZALE_ROMA.lng}/@${result.lat},${result.lng},15z/data=!4m2!4m1!3e2`;
    window.open(url, '_blank');
  };

  useEffect(() => {
    const checkGoogle = () => {
      if (window.google && window.google.maps) {
        initializeMap();
        initializeAutocomplete();
      } else {
        setTimeout(checkGoogle, 200);
      }
    };
    checkGoogle();
  }, [initializeMap, initializeAutocomplete]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-8 md:pt-32 md:pb-12 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100 mb-6">
              <Car className="w-4 h-4 text-teal-600" />
              <span className="text-sm font-medium text-teal-700">Venice Hotel Accessibility Tool</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
              Can a Car Reach Your<br />Venice Hotel?
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Instantly check if your hotel is accessible by private transfer vehicle.
              Search by hotel name or address to find out.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mb-8">
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-500" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search your Venice hotel name or address..."
              className="w-full pl-12 pr-4 py-4 text-base md:text-lg rounded-2xl border-2 border-slate-200 focus:border-teal-400 focus:ring-4 focus:ring-teal-50 outline-none transition-all shadow-sm hover:shadow-md bg-white"
            />
          </div>
          {isSearching && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="w-5 h-5 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg border border-slate-200 relative">
            <div ref={mapRef} className="w-full h-[400px] md:h-[550px]" />
            {!isMapReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-teal-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">Loading map...</p>
                </div>
              </div>
            )}
            {/* Map Legend */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-slate-100">
              <div className="flex flex-col gap-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
                  <span className="text-slate-700">No Vehicle Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-slate-700">Vehicle Accessible</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-slate-700">Confirmation Required</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-1">
            {!result ? (
              <EmptyState />
            ) : result.zone === 'red' ? (
              <RedZoneResult result={result} onShowPiazzaleRoma={handleShowPiazzaleRoma} onGetDirections={handleGetDirections} />
            ) : result.zone === 'green' ? (
              <GreenZoneResult result={result} onShowPiazzaleRoma={handleShowPiazzaleRoma} />
            ) : (
              <OrangeZoneResult result={result} onShowPiazzaleRoma={handleShowPiazzaleRoma} onGetDirections={handleGetDirections} />
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const EmptyState: React.FC = () => (
  <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 h-full flex flex-col items-center justify-center text-center">
    <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mb-4">
      <MapPin className="w-8 h-8 text-teal-500" />
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">Search for Your Hotel</h3>
    <p className="text-sm text-slate-500 leading-relaxed">
      Type your Venice hotel name or address above to instantly check vehicle accessibility.
    </p>
    <div className="mt-6 space-y-3 w-full">
      <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-white border border-slate-100">
        <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
          <XCircle className="w-4 h-4 text-red-500" />
        </div>
        <p className="text-xs text-slate-600">Hotels in historic Venice center - no car access</p>
      </div>
      <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-white border border-slate-100">
        <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-4 h-4 text-green-500" />
        </div>
        <p className="text-xs text-slate-600">Mainland hotels - normally accessible by car</p>
      </div>
      <div className="flex items-center gap-3 text-left p-3 rounded-xl bg-white border border-slate-100">
        <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
        </div>
        <p className="text-xs text-slate-600">Borderline locations - manual confirmation needed</p>
      </div>
    </div>
  </div>
);

interface ResultProps {
  result: HotelResult;
  onShowPiazzaleRoma: () => void;
  onGetDirections?: () => void;
}

const RedZoneResult: React.FC<ResultProps> = ({ result, onShowPiazzaleRoma, onGetDirections }) => (
  <div className="bg-white rounded-2xl border-2 border-red-100 shadow-lg overflow-hidden">
    {/* Header */}
    <div className="bg-gradient-to-r from-red-500 to-red-600 px-5 py-4">
      <div className="flex items-center gap-3">
        <XCircle className="w-6 h-6 text-white" />
        <h3 className="text-lg font-bold text-white">Not Accessible by Car</h3>
      </div>
    </div>

    <div className="p-5 space-y-4">
      {/* Hotel Info */}
      <div className="space-y-1">
        <h4 className="font-semibold text-slate-900 text-sm">{result.name}</h4>
        <p className="text-xs text-slate-500">{result.address}</p>
        <p className="text-xs text-slate-400">{result.lat.toFixed(6)}, {result.lng.toFixed(6)}</p>
      </div>

      {/* Explanation */}
      <div className="bg-red-50 rounded-xl p-4">
        <p className="text-sm text-red-800 leading-relaxed">
          This hotel is located inside Venice Historic City or on a non-road-accessible island.
          Cars and private transfer vehicles cannot reach this location.
        </p>
      </div>

      {/* Recommended Pickup */}
      <div className="bg-teal-50 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-4 h-4 text-teal-600" />
          <span className="text-sm font-semibold text-teal-800">Recommended Pickup Point</span>
        </div>
        <p className="text-base font-bold text-teal-900 mb-3">Piazzale Roma</p>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-lg p-2.5 text-center">
            <Route className="w-4 h-4 text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Distance</p>
            <p className="text-sm font-bold text-slate-900">{(result.distanceToPiazzaleRoma / 1000).toFixed(1)} km</p>
          </div>
          <div className="bg-white rounded-lg p-2.5 text-center">
            <Clock className="w-4 h-4 text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Walking</p>
            <p className="text-sm font-bold text-slate-900">{result.walkingTime} min</p>
          </div>
        </div>
      </div>

      {/* Ways to Reach */}
      <div>
        <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Ways to Reach Piazzale Roma</p>
        <div className="space-y-2">
          <TransportOption icon={<Footprints className="w-4 h-4" />} label="Walking" />
          <TransportOption icon={<Ship className="w-4 h-4" />} label="Private Water Taxi" />
          <TransportOption icon={<Navigation className="w-4 h-4" />} label="Public Vaporetto" />
          <TransportOption icon={<MapPin className="w-4 h-4" />} label="Hotel-arranged transport" />
        </div>
      </div>

      {/* Notice */}
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
        <p className="text-xs text-amber-800 leading-relaxed">
          Water taxi, vaporetto tickets and transportation between the hotel and Piazzale Roma are not included in the Venice2Trieste transfer price unless specifically confirmed.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onShowPiazzaleRoma}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <MapPin className="w-4 h-4" />
          Show Piazzale Roma
        </button>
        <button
          onClick={onGetDirections}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Get Directions
        </button>
      </div>
    </div>
  </div>
);

const GreenZoneResult: React.FC<ResultProps> = ({ result, onShowPiazzaleRoma }) => (
  <div className="bg-white rounded-2xl border-2 border-green-100 shadow-lg overflow-hidden">
    {/* Header */}
    <div className="bg-gradient-to-r from-green-500 to-green-600 px-5 py-4">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 text-white" />
        <h3 className="text-lg font-bold text-white">Direct Vehicle Pickup Available</h3>
      </div>
    </div>

    <div className="p-5 space-y-4">
      {/* Hotel Info */}
      <div className="space-y-1">
        <h4 className="font-semibold text-slate-900 text-sm">{result.name}</h4>
        <p className="text-xs text-slate-500">{result.address}</p>
        <p className="text-xs text-slate-400">{result.lat.toFixed(6)}, {result.lng.toFixed(6)}</p>
      </div>

      {/* Explanation */}
      <div className="bg-green-50 rounded-xl p-4">
        <p className="text-sm text-green-800 leading-relaxed">
          This location is normally accessible by car.
          The exact meeting point may still depend on parking regulations and local traffic restrictions.
        </p>
      </div>

      {/* Distance Info */}
      <div className="bg-slate-50 rounded-xl p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-lg p-2.5 text-center">
            <Route className="w-4 h-4 text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500">To Piazzale Roma</p>
            <p className="text-sm font-bold text-slate-900">{(result.distanceToPiazzaleRoma / 1000).toFixed(1)} km</p>
          </div>
          <div className="bg-white rounded-lg p-2.5 text-center">
            <Car className="w-4 h-4 text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Accessibility</p>
            <p className="text-sm font-bold text-green-600">Confirmed</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <button
        onClick={onShowPiazzaleRoma}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold rounded-xl transition-colors"
      >
        <MapPin className="w-4 h-4" />
        Show Piazzale Roma
      </button>
    </div>
  </div>
);

const OrangeZoneResult: React.FC<ResultProps> = ({ result, onShowPiazzaleRoma, onGetDirections }) => (
  <div className="bg-white rounded-2xl border-2 border-amber-100 shadow-lg overflow-hidden">
    {/* Header */}
    <div className="bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-4">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-6 h-6 text-white" />
        <h3 className="text-lg font-bold text-white">Manual Confirmation Required</h3>
      </div>
    </div>

    <div className="p-5 space-y-4">
      {/* Hotel Info */}
      <div className="space-y-1">
        <h4 className="font-semibold text-slate-900 text-sm">{result.name}</h4>
        <p className="text-xs text-slate-500">{result.address}</p>
        <p className="text-xs text-slate-400">{result.lat.toFixed(6)}, {result.lng.toFixed(6)}</p>
      </div>

      {/* Explanation */}
      <div className="bg-amber-50 rounded-xl p-4">
        <p className="text-sm text-amber-800 leading-relaxed">
          This location requires manual confirmation before pickup. It may have restricted roads, private access, limited parking, or unusual transport arrangements.
        </p>
      </div>

      {/* Distance Info */}
      <div className="bg-slate-50 rounded-xl p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-lg p-2.5 text-center">
            <Route className="w-4 h-4 text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500">To Piazzale Roma</p>
            <p className="text-sm font-bold text-slate-900">{(result.distanceToPiazzaleRoma / 1000).toFixed(1)} km</p>
          </div>
          <div className="bg-white rounded-lg p-2.5 text-center">
            <Clock className="w-4 h-4 text-slate-600 mx-auto mb-1" />
            <p className="text-xs text-slate-500">Walking</p>
            <p className="text-sm font-bold text-slate-900">{result.walkingTime} min</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onShowPiazzaleRoma}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <MapPin className="w-4 h-4" />
          Show Piazzale Roma
        </button>
        <button
          onClick={onGetDirections}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Get Directions
        </button>
      </div>
    </div>
  </div>
);

const TransportOption: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
    <div className="text-teal-600">{icon}</div>
    <span className="text-sm text-slate-700">{label}</span>
  </div>
);

const mapStyles: google.maps.MapTypeStyle[] = [
  { elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'on' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#f5f5f5' }] },
  { featureType: 'administrative.land_parcel', elementType: 'labels.text.fill', stylers: [{ color: '#bdbdbd' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
  { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dadada' }] },
  { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
  { featureType: 'road.local', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
  { featureType: 'transit.line', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
  { featureType: 'transit.station', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9d6e5' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
];

export default AccessibilityCheckerPage;