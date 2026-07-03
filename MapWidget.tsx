import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography, Line, Marker } from 'react-simple-maps';
import { motion, AnimatePresence } from 'motion/react';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Coordinates for key locations
const locations = {
  india: [78.9629, 20.5937],
  russia: [105.3188, 61.5240],
  iraq: [43.6793, 33.2232],
  saudi: [45.0792, 23.8859],
  uae: [53.8478, 23.4241],
  usa: [-95.7129, 37.0902],
  kuwait: [47.4818, 29.3117],
  nigeria: [8.6753, 9.0820],
  angola: [17.8739, -11.2027],
  oman: [55.9233, 21.5126],
  mexico: [-102.5528, 23.6345]
};

// April 2026 Live Updates (MMT Daily & Crores INR)
const flows = [
  { from: 'russia', to: 'india', volume: 2.06, mmt: 0.28, inr: 1601, status: 'High Risk', name: 'Russia', color: '#FF0060' },
  { from: 'iraq', to: 'india', volume: 0.95, mmt: 0.13, inr: 738, status: 'High Risk', name: 'Iraq', color: '#FF0060' },
  { from: 'saudi', to: 'india', volume: 0.65, mmt: 0.09, inr: 505, status: 'Strategic Partner', name: 'Saudi Arabia', color: '#00FBFF' },
  { from: 'uae', to: 'india', volume: 0.42, mmt: 0.06, inr: 326, status: 'Strategic Partner', name: 'UAE', color: '#00FBFF' },
  { from: 'usa', to: 'india', volume: 0.38, mmt: 0.05, inr: 295, status: 'Strategic Partner', name: 'USA', color: '#00FBFF' },
  { from: 'kuwait', to: 'india', volume: 0.25, mmt: 0.035, inr: 194, status: 'Strategic Partner', name: 'Kuwait', color: '#00FBFF' },
  { from: 'nigeria', to: 'india', volume: 0.20, mmt: 0.027, inr: 155, status: 'High Risk', name: 'Nigeria', color: '#FF0060' },
  { from: 'angola', to: 'india', volume: 0.15, mmt: 0.020, inr: 116, status: 'High Risk', name: 'Angola', color: '#FF0060' },
  { from: 'oman', to: 'india', volume: 0.12, mmt: 0.016, inr: 93, status: 'Strategic Partner', name: 'Oman', color: '#00FBFF' },
  { from: 'mexico', to: 'india', volume: 0.08, mmt: 0.011, inr: 62, status: 'Strategic Partner', name: 'Mexico', color: '#00FBFF' },
];

export default function MapWidget() {
  const [clickedFlow, setClickedFlow] = useState<string | null>(null);

  return (
    <div className="w-full h-full relative bg-[#0a0a0a]">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 140,
          center: [60, 30] // Focus on Middle East / India
        }}
        className="w-full h-full"
        onClick={() => setClickedFlow(null)}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const isIndia = geo.properties.name === 'India';
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isIndia ? '#00FBFF22' : '#121212'}
                  stroke={isIndia ? '#00FBFF' : '#ffffff22'}
                  strokeWidth={isIndia ? 1 : 0.5}
                  style={{
                    default: { outline: 'none' },
                    hover: { fill: '#ffffff11', outline: 'none' },
                    pressed: { outline: 'none' },
                  }}
                />
              );
            })
          }
        </Geographies>

        {/* Draw Flow Lines */}
        {flows.map((flow, i) => {
          const fromCoord = locations[flow.from as keyof typeof locations] as [number, number];
          const toCoord = locations[flow.to as keyof typeof locations] as [number, number];
          const isClicked = clickedFlow === flow.from;
          const isDimmed = clickedFlow !== null && !isClicked;
          
          return (
            <g key={i} onClick={(e) => { e.stopPropagation(); setClickedFlow(flow.from); }}>
              <Line
                from={fromCoord}
                to={toCoord}
                stroke={flow.color}
                strokeWidth={isClicked ? 3 : 1}
                strokeOpacity={isDimmed ? 0.1 : (isClicked ? 1 : 0.4)}
                strokeLinecap="round"
                style={{
                  transition: 'all 0.3s',
                  filter: isClicked ? `drop-shadow(0 0 5px ${flow.color})` : 'none',
                  cursor: 'pointer'
                }}
              />
              {/* Animated particle along the line */}
              {!isDimmed && (
                <circle r={isClicked ? 3 : 2} fill={flow.color} filter={`drop-shadow(0 0 3px ${flow.color})`}>
                  <animateMotion
                    dur={`${3 - (flow.volume)}s`}
                    repeatCount="indefinite"
                    path={`M ${fromCoord[0]} ${fromCoord[1]} L ${toCoord[0]} ${toCoord[1]}`}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* Markers */}
        {Object.entries(locations).map(([key, coord]) => {
          const isIndia = key === 'india';
          const isDimmed = clickedFlow !== null && clickedFlow !== key && !isIndia;
          
          return (
            <Marker key={key} coordinates={coord as [number, number]} onClick={(e) => {
              if (!isIndia) {
                e.stopPropagation();
                setClickedFlow(key);
              }
            }}>
              <circle 
                r={isIndia ? 4 : 2} 
                fill={isIndia ? '#00FBFF' : '#ffffff88'} 
                opacity={isDimmed ? 0.2 : 1}
                filter={isIndia ? `drop-shadow(0 0 5px #00FBFF)` : 'none'} 
                style={{ cursor: isIndia ? 'default' : 'pointer', transition: 'opacity 0.3s' }}
              />
            </Marker>
          );
        })}

        {/* Dimming Overlay */}
        {clickedFlow && (
          <rect x="0" y="0" width="100%" height="100%" fill="rgba(0,0,0,0.4)" onClick={() => setClickedFlow(null)} style={{ transition: 'fill 0.3s' }} />
        )}

        {/* Clicked Flow Tooltip (Rendered last to be on top) */}
        {clickedFlow && flows.filter(f => f.from === clickedFlow).map(flow => {
          const coord = locations[flow.from as keyof typeof locations] as [number, number];
          return (
            <Marker key={`tooltip-${flow.from}`} coordinates={coord}>
              <foreignObject x="-125" y="-180" width="250" height="170" style={{ overflow: 'visible', pointerEvents: 'none' }}>
                <div xmlns="http://www.w3.org/1999/xhtml" className="w-full h-full flex flex-col items-center justify-end pb-4">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1.05, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="relative bg-black/40 backdrop-blur-[20px] p-4 rounded-[20px] w-full"
                    style={{
                      border: '0.5px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: `0 0 30px ${flow.color}30`,
                    }}
                  >
                    <div className="text-xl font-bold mb-3 uppercase tracking-wider text-neon-cyan drop-shadow-[0_0_8px_rgba(0,255,255,0.8)] text-center">
                      {flow.name}
                    </div>
                    <div className="w-full flex justify-between items-center mb-2">
                      <span className="text-xs font-mono text-white/60">DAILY VOLUME</span>
                      <span className="text-sm font-mono text-white font-bold">{flow.mmt} MMT</span>
                    </div>
                    <div className="w-full flex justify-between items-center mb-3">
                      <span className="text-xs font-mono text-white/60">DAILY VALUE</span>
                      <span className="text-sm font-mono text-white font-bold">₹{flow.inr} Cr</span>
                    </div>
                    <div className="w-full flex justify-between items-center pt-3 border-t border-white/10">
                      <span className="text-xs font-mono text-white/60">STATUS</span>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white/10" style={{ color: flow.color, border: `1px solid ${flow.color}50` }}>
                        {flow.status}
                      </span>
                    </div>
                    
                    {/* Pointer Tail */}
                    <div className="absolute -bottom-[10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white/20" />
                  </motion.div>
                </div>
              </foreignObject>
            </Marker>
          );
        })}
      </ComposableMap>
      
      <div className="absolute bottom-4 left-4 pointer-events-none">
        <div className="text-xs font-mono text-prism-blue/70 bg-black/50 px-2 py-1 rounded border border-prism-blue/20 backdrop-blur-sm">
          APRIL 2026 LIVE OIL FLOWS
        </div>
      </div>
    </div>
  );
}
