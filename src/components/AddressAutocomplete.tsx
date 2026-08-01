import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
  required?: boolean;
  region?: string;
}

const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
  value,
  onChange,
  placeholder,
  className = '',
  required = false,
  region = 'it'
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [predictions, setPredictions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const autocompleteService = useRef<google.maps.places.AutocompleteService | null>(null);
  const placesService = useRef<google.maps.places.PlacesService | null>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 20;
    let timeoutId: NodeJS.Timeout;

    const checkGoogleMapsLoaded = () => {
      attempts++;

      if ((window as any).googleMapsFailed) {
        setHasError(true);
        setIsLoaded(false);
        return;
      }

      try {
        if (window.google && window.google.maps && window.google.maps.places) {
          setIsLoaded(true);
          setHasError(false);
          autocompleteService.current = new window.google.maps.places.AutocompleteService();

          const dummyDiv = document.createElement('div');
          placesService.current = new window.google.maps.places.PlacesService(dummyDiv);
          return;
        }
      } catch (e) {
        console.warn('Error initializing Google Maps:', e);
        setHasError(true);
        setIsLoaded(false);
        return;
      }

      if (attempts < maxAttempts) {
        timeoutId = setTimeout(checkGoogleMapsLoaded, 150);
      } else {
        console.warn('Google Maps API timeout - falling back to manual entry');
        setHasError(true);
        setIsLoaded(false);
      }
    };

    timeoutId = setTimeout(checkGoogleMapsLoaded, 100);

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    if (!newValue.trim() || !isLoaded || !autocompleteService.current) {
      setPredictions([]);
      setShowDropdown(false);
      return;
    }

    debounceTimeout.current = setTimeout(() => {
      if (!autocompleteService.current) return;

      autocompleteService.current.getPlacePredictions(
        {
          input: newValue,
          componentRestrictions: { country: region }
        },
        (results, status) => {
          if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
            setPredictions(results);
            setShowDropdown(true);
          } else {
            setPredictions([]);
            setShowDropdown(false);
          }
        }
      );
    }, 300);
  };

  const handleSelectPrediction = (prediction: google.maps.places.AutocompletePrediction) => {
    onChange(prediction.description);
    setPredictions([]);
    setShowDropdown(false);
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  return (
    <div className="relative">
      <MapPin className="absolute left-6 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 z-10 pointer-events-none" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleInputChange}
        onFocus={() => {
          if (predictions.length > 0) {
            setShowDropdown(true);
          }
        }}
        placeholder={placeholder}
        className={className}
        required={required}
        autoComplete="off"
        title={value}
      />

      {showDropdown && predictions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-y-auto"
          style={{ touchAction: 'pan-y' }}
        >
          {predictions.map((prediction) => (
            <button
              key={prediction.place_id}
              type="button"
              onClick={() => handleSelectPrediction(prediction)}
              onTouchEnd={(e) => {
                e.preventDefault();
                handleSelectPrediction(prediction);
              }}
              className="w-full px-4 py-3 text-left hover:bg-gray-100 active:bg-gray-200 transition-colors flex items-start gap-3 border-b border-gray-100 last:border-b-0 cursor-pointer touch-manipulation"
            >
              <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">
                  {prediction.structured_formatting.main_text}
                </div>
                <div className="text-xs text-gray-500">
                  {prediction.structured_formatting.secondary_text}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {hasError && (
        <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs text-blue-700">
            Address autocomplete unavailable. Please type your full address manually (e.g., "Hotel Danieli, Riva degli Schiavoni, Venice")
          </p>
        </div>
      )}
    </div>
  );
};

export default AddressAutocomplete;
