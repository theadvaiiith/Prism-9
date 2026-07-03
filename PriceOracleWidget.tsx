import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
  { day: '-30', price: 78.5 },
  { day: '-25', price: 79.2 },
  { day: '-20', price: 77.8 },
  { day: '-15', price: 80.1 },
  { day: '-10', price: 82.4 },
  { day: '-5', price: 81.0 },
  { day: '0', price: 83.5, predicted: 83.5 },
  { day: '+5', predicted: 84.2, lower: 82.0, upper: 86.4 },
  { day: '+10', predicted: 85.8, lower: 81.5, upper: 89.1 },
  { day: '+15', predicted: 87.1, lower: 80.0, upper: 92.5 },
  { day: '+20', predicted: 86.5, lower: 78.0, upper: 94.0 },
  { day: '+25', predicted: 88.0, lower: 77.5, upper: 96.5 },
  { day: '+30', predicted: 89.5, lower: 76.0, upper: 99.0 },
];

export default function PriceOracleWidget() {
  return (
    <div className="w-full h-full min-h-[200px] flex flex-col">
      <div className="flex justify-between items-end mb-2">
        <div>
          <div className="text-3xl font-bold text-white">
            $83.50 <span className="text-sm text-neon-green font-mono">▲ +1.2%</span>
          </div>
          <div className="text-[10px] text-white/50 font-mono">BRENT CRUDE (USD/BBL)</div>
        </div>
      </div>
      
      <div className="flex-1 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FFFF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00FFFF" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#39FF14" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="#ffffff33" fontSize={10} tickMargin={10} />
            <YAxis stroke="#ffffff33" fontSize={10} domain={['dataMin - 5', 'dataMax + 5']} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#121212', borderColor: '#00FFFF', borderRadius: '8px' }}
              itemStyle={{ color: '#00FFFF' }}
              labelStyle={{ color: '#fff' }}
            />
            
            {/* Confidence Interval */}
            <Area type="monotone" dataKey="upper" stroke="none" fill="#39FF14" fillOpacity={0.05} />
            <Area type="monotone" dataKey="lower" stroke="none" fill="#121212" fillOpacity={1} />

            {/* Historical Data */}
            <Area type="monotone" dataKey="price" stroke="#00FFFF" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
            
            {/* Predicted Data */}
            <Area type="monotone" dataKey="predicted" stroke="#39FF14" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" />
            
            <ReferenceLine x="0" stroke="#FF0033" strokeDasharray="3 3" label={{ position: 'top', value: 'TODAY', fill: '#FF0033', fontSize: 10 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
