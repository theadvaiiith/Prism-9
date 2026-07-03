import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Visakhapatnam', fill: 85, capacity: 1.33 },
  { name: 'Mangaluru', fill: 42, capacity: 1.5 },
  { name: 'Padur', fill: 28, capacity: 2.5 },
];

export default function SPRStatusWidget() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-4">
        <div className="flex justify-between items-end">
          <div className="text-2xl font-bold text-white">
            43.5% <span className="text-sm font-normal text-white/50">TOTAL FILL</span>
          </div>
          <div className="text-xs font-mono text-neon-cyan">5.33 MMT CAP</div>
        </div>
        <div className="w-full h-1 bg-white/10 mt-2 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-neon-red via-neon-cyan to-neon-green w-[43.5%]" />
        </div>
      </div>

      <div className="flex-1 min-h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} layout="vertical">
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis dataKey="name" type="category" stroke="#ffffff88" fontSize={10} width={80} tickLine={false} axisLine={false} />
            <Tooltip 
              cursor={{ fill: '#ffffff11' }}
              contentStyle={{ backgroundColor: '#121212', borderColor: '#39FF14', borderRadius: '8px' }}
              itemStyle={{ color: '#39FF14' }}
              labelStyle={{ color: '#fff' }}
              formatter={(value: number) => [`${value}%`, 'Fill Level']}
            />
            <Bar dataKey="fill" radius={[0, 4, 4, 0]} barSize={16}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill < 30 ? '#FF0033' : entry.fill < 60 ? '#00FFFF' : '#39FF14'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
