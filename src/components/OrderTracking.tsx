import { useEffect, useState, useRef, useMemo } from 'react';
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  useMap, 
  useMapsLibrary,
  Pin
} from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Phone, 
  MessageSquare, 
  Star, 
  Bike, 
  Navigation, 
  Clock, 
  CheckCircle2, 
  Package, 
  Truck,
  MapPin
} from 'lucide-react';
import { useLocationStore, useAdminStore, OrderStatus } from '../store';
import { cn } from '../lib/utils';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

// Mock Coordinates (Silicon Valley area for demo)
const STORE_LOCATION = { lat: 37.4221, lng: -122.0841 }; // Googleplex
const CUSTOMER_LOCATION = { lat: 37.4089, lng: -122.0644 }; // Nearby residential area

interface TrackingInfo {
  rider: {
    name: string;
    photo: string;
    rating: number;
    vehicle: string;
    vehicleNumber: string;
    phone: string;
  };
  eta: number; // minutes
  status: OrderStatus;
}

const MOCK_TRACKING: TrackingInfo = {
  rider: {
    name: 'Alex Rivera',
    photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    rating: 4.8,
    vehicle: 'Electric Scooter',
    vehicleNumber: 'EV-8829',
    phone: '+1 (555) 012-3456'
  },
  eta: 12,
  status: 'out-for-delivery'
};

const STATUS_STEPS = [
  { key: 'pending', label: 'Confirmed', icon: CheckCircle2 },
  { key: 'packed', label: 'Packed', icon: Package },
  { key: 'out-for-delivery', label: 'On the Way', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: MapPin },
];

function RiderMarker({ position }: { position: google.maps.LatLngLiteral }) {
  return (
    <AdvancedMarker position={position}>
      <div className="relative">
        {/* Pulse effect */}
        <div className="absolute -inset-4 bg-green-500/20 rounded-full animate-ping" />
        <div className="relative bg-white p-2 rounded-full shadow-2xl border-2 border-green-500 flex items-center justify-center">
          <Bike size={20} className="text-green-600" />
        </div>
      </div>
    </AdvancedMarker>
  );
}

function RoutePolyline({ origin, destination, onRouteFetched }: { 
  origin: google.maps.LatLngLiteral; 
  destination: google.maps.LatLngLiteral;
  onRouteFetched: (path: google.maps.LatLngLiteral[]) => void;
}) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const polylinesRef = useRef<google.maps.Polyline[]>([]);

  useEffect(() => {
    if (!routesLib || !map) return;

    polylinesRef.current.forEach(p => p.setMap(null));

    routesLib.Route.computeRoutes({
      origin,
      destination,
      travelMode: 'BICYCLING' as any,
      fields: ['path', 'viewport'],
    }).then(({ routes }) => {
      if (routes?.[0]) {
        const path = routes[0].path as google.maps.LatLngLiteral[];
        onRouteFetched(path);
        
        const newPolylines = routes[0].createPolylines();
        newPolylines.forEach(p => {
          p.setOptions({
            strokeColor: '#22c55e',
            strokeOpacity: 0.8,
            strokeWeight: 5,
          });
          p.setMap(map);
        });
        polylinesRef.current = newPolylines;
        
        if (routes[0].viewport) {
          map.fitBounds(routes[0].viewport, { top: 50, right: 50, bottom: 350, left: 50 });
        }
      }
    });

    return () => polylinesRef.current.forEach(p => p.setMap(null));
  }, [routesLib, map]);

  return null;
}

export default function OrderTracking() {
  const { activeOrderId, setActiveOrderId } = useLocationStore();
  const orders = useAdminStore(state => state.orders);
  const activeOrder = useMemo(() => 
    orders.find(o => o.id === activeOrderId), [orders, activeOrderId]
  );

  const [riderPos, setRiderPos] = useState<google.maps.LatLngLiteral>(STORE_LOCATION);
  const [routePath, setRoutePath] = useState<google.maps.LatLngLiteral[]>([]);
  const [progress, setProgress] = useState(0);

  // Simulation: Move rider along the path
  useEffect(() => {
    if (routePath.length === 0) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 0.005; // Adjust for speed
        if (next >= 1) {
          clearInterval(interval);
          return 1;
        }
        
        // Find position on path
        const index = Math.floor(next * (routePath.length - 1));
        setRiderPos(routePath[index]);
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [routePath]);

  if (!activeOrderId) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-white flex flex-col md:flex-row"
      >
        {/* Map Header (Mobile only) */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-100 h-16 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <Navigation className="text-green-600" size={20} />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-sm leading-none mb-1">Track Delivery</h3>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Order {activeOrderId}</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveOrderId(null)}
            className="w-10 h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center transition-colors"
          >
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        {/* Map Area */}
        <div className="flex-1 relative">
          <APIProvider apiKey={API_KEY} version="weekly">
            <Map
              defaultCenter={STORE_LOCATION}
              defaultZoom={15}
              mapId="DELIVERY_TRACKING_MAP"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
              disableDefaultUI={true}
              zoomControl={true}
              styles={[
                {
                  featureType: "all",
                  elementType: "labels.text.fill",
                  stylers: [{ color: "#616161" }]
                },
                {
                  featureType: "water",
                  elementType: "geometry",
                  stylers: [{ color: "#e9e9e9" }]
                },
                {
                  featureType: "landscape",
                  elementType: "geometry",
                  stylers: [{ color: "#f5f5f5" }]
                }
              ]}
            >
              {/* Store Marker */}
              <AdvancedMarker position={STORE_LOCATION}>
                <div className="bg-slate-900 p-2.5 rounded-2xl shadow-xl">
                  <Package size={20} className="text-white" />
                </div>
              </AdvancedMarker>

              {/* Customer Marker */}
              <AdvancedMarker position={CUSTOMER_LOCATION}>
                <div className="bg-green-600 p-2.5 rounded-2xl shadow-xl">
                  <MapPin size={20} className="text-white" />
                </div>
              </AdvancedMarker>

              {/* Rider Marker */}
              <RiderMarker position={riderPos} />

              {/* Route */}
              <RoutePolyline 
                origin={STORE_LOCATION} 
                destination={CUSTOMER_LOCATION}
                onRouteFetched={setRoutePath}
              />
            </Map>
          </APIProvider>

          {/* Desktop Close Button */}
          <button 
            onClick={() => setActiveOrderId(null)}
            className="hidden md:flex absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white items-center justify-center hover:bg-white transition-all z-20 group"
          >
            <X size={24} className="text-slate-400 group-hover:text-slate-900" />
          </button>
        </div>

        {/* Sidebar / Info Panel */}
        <div className="w-full md:w-[400px] lg:w-[450px] bg-white md:border-l border-slate-100 flex flex-col shrink-0">
          <div className="hidden md:block p-8">
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-1">Live Tracking</h2>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em]">Order ID: {activeOrderId}</p>
          </div>

          <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-8 space-y-6">
            {/* ETA Card */}
            <div className="bg-green-50 rounded-[2rem] p-6 flex items-center justify-between border border-green-100 shadow-sm shadow-green-100/50">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-200/50">
                  <Clock className="text-green-600" size={28} />
                </div>
                <div>
                  <p className="text-green-600/60 font-black text-[10px] uppercase tracking-widest mb-1">Arriving In</p>
                  <h3 className="text-3xl font-black text-green-900 leading-none">
                    {Math.max(1, Math.round(MOCK_TRACKING.eta * (1 - progress)))} <span className="text-lg">mins</span>
                  </h3>
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-2 bg-green-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-green-500/20">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  Live
                </div>
              </div>
            </div>

            {/* Status Steps */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest">Order Status</h4>
                <span className="text-green-600 text-xs font-bold">In Progress</span>
              </div>
              <div className="relative">
                {/* Connector Line */}
                <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-slate-100" />
                
                <div className="space-y-6 relative z-10">
                  {STATUS_STEPS.map((step, idx) => {
                    const isActive = true; // For demo, all steps are visible
                    const isCompleted = idx < 2 || (idx === 2 && progress > 0);
                    const isCurrent = (idx === 2 && progress > 0 && progress < 1);

                    return (
                      <div key={step.key} className="flex items-center gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                          isCompleted ? "bg-green-500 text-white shadow-lg shadow-green-200" :
                          isCurrent ? "bg-white border-2 border-green-500 text-green-600 animate-pulse" :
                          "bg-slate-50 text-slate-300 border border-slate-100"
                        )}>
                          <step.icon size={20} />
                        </div>
                        <div>
                          <p className={cn(
                            "font-black text-sm tracking-tight",
                            isCompleted || isCurrent ? "text-slate-900" : "text-slate-300"
                          )}>
                            {step.label}
                          </p>
                          {isCurrent && (
                            <p className="text-green-600 text-[10px] font-bold uppercase tracking-widest mt-0.5">Rider is nearby</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Rider Card */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-6 shadow-xl shadow-slate-200/50">
               <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-4">
                   <div className="relative">
                     <img 
                       src={MOCK_TRACKING.rider.photo} 
                       alt={MOCK_TRACKING.rider.name}
                       className="w-16 h-16 rounded-[1.5rem] object-cover"
                     />
                     <div className="absolute -bottom-2 -right-2 bg-yellow-400 border-4 border-white rounded-xl px-2 py-1 flex items-center gap-1 shadow-md">
                       <Star size={10} className="fill-white text-white" />
                       <span className="text-[10px] font-black text-white">{MOCK_TRACKING.rider.rating}</span>
                     </div>
                   </div>
                   <div>
                     <h4 className="font-black text-slate-900 text-lg leading-tight mb-0.5">{MOCK_TRACKING.rider.name}</h4>
                     <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{MOCK_TRACKING.rider.vehicle}</p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest mb-1">Plate No.</p>
                   <p className="font-black text-slate-900 text-sm tracking-widest uppercase">{MOCK_TRACKING.rider.vehicleNumber}</p>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-3">
                 <button className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white rounded-2xl py-4 transition-all shadow-lg shadow-green-200 font-black text-xs uppercase tracking-widest">
                   <Phone size={16} />
                   Call
                 </button>
                 <button className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl py-4 transition-all shadow-lg shadow-slate-200 font-black text-xs uppercase tracking-widest">
                   <MessageSquare size={16} />
                   Chat
                 </button>
               </div>
            </div>
          </div>

          {/* Footer Card */}
          <div className="p-4 md:p-8 border-t border-slate-50">
             <div className="flex items-center gap-4 text-slate-400">
               <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                 <MapPin size={20} />
               </div>
               <div>
                 <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5">Delivery Address</p>
                 <p className="text-xs font-bold text-slate-600 line-clamp-1">{activeOrder?.address}</p>
               </div>
             </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
