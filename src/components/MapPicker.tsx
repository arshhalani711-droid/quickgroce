import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Search, Navigation, Check } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, useMap, useMapsLibrary, MapMouseEvent } from '@vis.gl/react-google-maps';
import { useLocationStore } from '../store';
import { cn } from '../lib/utils';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

function MapComponent({ onSelect, markerPos, setMarkerPos }: { onSelect: (address: string) => void, markerPos: { lat: number, lng: number }, setMarkerPos: (pos: { lat: number, lng: number }) => void }) {
  const map = useMap();
  const [address, setAddress] = useState('');
  const geocoder = useRef<google.maps.Geocoder | null>(null);

  useEffect(() => {
    if (!map) return;
    geocoder.current = new google.maps.Geocoder();
  }, [map]);

  const updateAddress = (pos: { lat: number, lng: number }) => {
    if (geocoder.current) {
      geocoder.current.geocode({ location: pos }, (results, status) => {
        if (status === 'OK' && results?.[0]) {
          const addr = results[0].formatted_address;
          setAddress(addr);
          onSelect(addr);
        }
      });
    }
  };

  const handleMarkerDragEnd = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setMarkerPos(pos);
      updateAddress(pos);
    }
  };

  const handleMapClick = (e: MapMouseEvent) => {
    if (e.detail.latLng) {
      const pos = e.detail.latLng;
      setMarkerPos(pos);
      updateAddress(pos);
    }
  };

  return (
    <Map
      center={markerPos}
      onCenterChanged={(e) => {
          // Sync center if needed but drift is usually fine
      }}
      defaultZoom={15}
      onClick={handleMapClick}
      mapId="bf50a91349141f"
      disableDefaultUI
      className="w-full h-full"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
    >
      <AdvancedMarker 
        position={markerPos} 
        draggable={true}
        onDragEnd={handleMarkerDragEnd}
      />
    </Map>
  );
}

export default function MapPicker({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { setAddress, address } = useLocationStore();
  const [tempAddress, setTempAddress] = useState(address);
  const [markerPos, setMarkerPos] = useState({ lat: 28.6139, lng: 77.2090 }); // Default to Delhi
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const autocompleteService = useRef<google.maps.places.AutocompleteService | null>(null);
  const placesService = useRef<google.maps.places.PlacesService | null>(null);

  const handleConfirm = () => {
    setAddress(tempAddress);
    onClose();
  };

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setMarkerPos(pos);
          setIsLocating(false);
          // Reverse geocode to get address
          const geocoder = new google.maps.Geocoder();
          geocoder.geocode({ location: pos }, (results, status) => {
            if (status === 'OK' && results?.[0]) {
              setTempAddress(results[0].formatted_address);
            }
          });
        },
        () => {
          setIsLocating(false);
          alert('Could not detect your location. Please check your browser permissions.');
        }
      );
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length > 2 && window.google) {
      if (!autocompleteService.current) {
        autocompleteService.current = new google.maps.places.AutocompleteService();
      }
      autocompleteService.current.getPlacePredictions(
        { input: value },
        (predictions, status) => {
          if (status === 'OK' && predictions) {
            setSuggestions(predictions);
            setShowSuggestions(true);
          }
        }
      );
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (prediction: google.maps.places.AutocompletePrediction) => {
    setSearchQuery(prediction.description);
    setShowSuggestions(false);
    
    // Get details to get LatLng
    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ placeId: prediction.place_id }, (results, status) => {
      if (status === 'OK' && results?.[0]) {
        const pos = {
          lat: results[0].geometry.location.lat(),
          lng: results[0].geometry.location.lng()
        };
        setMarkerPos(pos);
        setTempAddress(results[0].formatted_address);
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 top-12 md:top-24 max-w-3xl mx-auto bg-black rounded-t-[40px] border-t border-white/10 z-[90] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/50 backdrop-blur-xl absolute top-0 left-0 right-0 z-10">
               <h3 className="text-xl font-black text-white uppercase tracking-tight">Delivery Location</h3>
               <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-white/40 transition-colors"><X size={20} /></button>
            </div>

            <div className="flex-1 relative pt-20">
              {!hasValidKey ? (
                <div className="h-full flex items-center justify-center p-8 text-center text-white bg-[#0A0A0A]">
                  <div className="max-w-md">
                    <div className="w-20 h-20 bg-green-500/10 rounded-[32px] flex items-center justify-center text-green-400 mx-auto mb-6">
                      <MapPin size={40} />
                    </div>
                    <h4 className="text-2xl font-black mb-4 uppercase tracking-tight">Google Maps API Key Required</h4>
                    <p className="text-white/40 mb-8 leading-relaxed">
                      To enable the interactive map and address autocomplete, please configure your Google Maps API Key in the settings.
                    </p>
                    <div className="space-y-3">
                      <button 
                        onClick={() => { setTempAddress('Downtown Square, Metropolis'); handleConfirm(); }} 
                        className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all uppercase text-xs tracking-widest"
                      >
                        Continue with mock location
                      </button>
                      <a 
                        href="https://console.cloud.google.com/google/maps-apis/start" 
                        target="_blank" 
                        rel="noopener"
                        className="block w-full py-4 text-green-400 font-bold text-xs uppercase tracking-widest hover:underline"
                      >
                        Get an API Key
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <APIProvider apiKey={API_KEY}>
                  <MapComponent onSelect={setTempAddress} markerPos={markerPos} setMarkerPos={setMarkerPos} />
                  
                  {/* Search Overlay */}
                  <div className="absolute top-24 left-6 right-6 z-20">
                    <div className="relative group">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-green-400 transition-colors" size={18} />
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={handleSearchChange}
                        placeholder="Search for your building, street or area..."
                        className="w-full bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-400/50 transition-all shadow-2xl"
                      />
                      
                      {/* Search Suggestions */}
                      <AnimatePresence>
                        {showSuggestions && suggestions.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute top-full left-0 right-0 mt-3 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-[32px] p-3 shadow-2xl overflow-hidden"
                          >
                            <div className="max-h-60 overflow-y-auto custom-scrollbar">
                              {suggestions.map((s) => (
                                <button
                                  key={s.place_id}
                                  onClick={() => handleSuggestionClick(s)}
                                  className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all text-left group/item"
                                >
                                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/30 group-hover/item:text-green-400 transition-colors">
                                    <MapPin size={18} />
                                  </div>
                                  <div>
                                    <p className="text-white font-bold text-sm group-hover/item:text-green-400 transition-colors line-clamp-1">{s.structured_formatting.main_text}</p>
                                    <p className="text-white/30 text-[10px] uppercase font-black tracking-widest line-clamp-1">{s.structured_formatting.secondary_text}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Locate Me Floating Button */}
                  <button 
                    onClick={handleLocateMe}
                    disabled={isLocating}
                    className="absolute bottom-8 right-6 w-14 h-14 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-white/10 transition-all active:scale-95 shadow-2xl group"
                    title="Use my current location"
                  >
                    <Navigation size={24} className={cn("group-hover:text-green-400 transition-colors", isLocating && "animate-pulse")} />
                  </button>
                </APIProvider>
              )}
            </div>

            {/* Bottom Panel */}
            <div className="p-8 bg-[#050505] border-t border-white/10 relative z-10">
              <div className="flex items-start gap-4 mb-8">
                 <div className="w-14 h-14 bg-green-500/10 rounded-[20px] flex items-center justify-center text-green-400 shrink-0 border border-green-500/10">
                    <MapPin size={28} />
                 </div>
                 <div className="flex-1">
                    <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-1.5">Delivering to</div>
                    <div className="text-white font-black text-lg leading-tight line-clamp-2 uppercase tracking-tight italic">
                      {tempAddress === 'Select Location' ? 'Choose precise location...' : tempAddress}
                    </div>
                 </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={onClose}
                  className="flex-1 h-16 bg-white/5 hover:bg-white/10 text-white/60 rounded-2xl font-black text-sm uppercase tracking-widest transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirm}
                  className="flex-[2] h-16 bg-green-500 hover:bg-green-400 text-black rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-green-500/20 active:scale-95 transition-all group"
                >
                  Confirm Location 
                  <Check size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
