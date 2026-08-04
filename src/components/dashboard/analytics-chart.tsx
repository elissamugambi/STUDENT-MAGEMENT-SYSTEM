'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

const data = [
  { month: 'Jan', students: 180 },
  { month: 'Feb', students: 195 },
  { month: 'Mar', students: 210 },
  { month: 'Apr', students: 224 },
  { month: 'May', students: 238 },
  { month: 'Jun', students: 245 },
];

export function AnalyticsChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="studentsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
          <Tooltip
            cursor={{ stroke: '#cbd5e1', strokeDasharray: '3 3' }}
            contentStyle={{ borderRadius: '0.75rem', borderColor: '#e2e8f0' }}
          />
          <Area type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={3} fill="url(#studentsFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
