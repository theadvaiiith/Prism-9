import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { AlertTriangle } from 'lucide-react';

const data = [
  { subject: 'Middle East', A: 85, fullMark: 100 },
  { subject: 'Eastern Europe', A: 90, fullMark: 100 },
  { subject: 'South China Sea', A: 60, fullMark: 100 },
  { subject: 'OPEC+ Policy', A: 75, fullMark: 100 },
  { subject: 'US Sanctions', A: 65, fullMark: 100 },
  { subject: 'Maritime Routes', A: 80, fullMark: 100 },
];

const headlines = [
  { text: "Strait of Hormuz transit disrupted by naval exercises", sentiment: "red" },
  { text: "OPEC+ signals unexpected production cuts for Q3", sentiment: "red" },
  { text: "Diplomatic backchannels open in Eastern Europe", sentiment: "green" },
];

export default function RadarWidget() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-neon-red animate-pulse" />
          <span className="text-sm font-mono text-white/70">GLOBAL TENSION</span>
        </div>
        <div className="text-4xl font-bold neon-text-red">
          82
        </div>
      </div>

      <div className="flex-1 min-h-[150px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#ffffff22" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#ffffff88', fontSize: 9 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar name="Tension" dataKey="A" stroke="#BC13FE" strokeWidth={2} fill="#BC13FE" fillOpacity={0.3} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-2">
        <div className="text-[10px] font-mono text-neon-purple mb-1">LIVE GDELT SCRAPE</div>
        {headlines.map((h, i) => (
          <div key={i} className="text-xs bg-black/40 p-2 rounded border border-white/5 flex items-start gap-2">
            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${h.sentiment === 'red' ? 'bg-neon-red shadow-[0_0_5px_#FF0033]' : 'bg-neon-green shadow-[0_0_5px_#39FF14]'}`} />
            <span className="text-white/80 line-clamp-2">{h.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
