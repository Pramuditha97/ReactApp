'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const data = [
  { name: 'Mon', total: Math.floor(Math.random() * 20) + 5 },
  { name: 'Tue', total: Math.floor(Math.random() * 20) + 5 },
  { name: 'Wed', total: Math.floor(Math.random() * 20) + 5 },
  { name: 'Thu', total: Math.floor(Math.random() * 20) + 5 },
  { name: 'Fri', total: Math.floor(Math.random() * 20) + 5 },
  { name: 'Sat', total: Math.floor(Math.random() * 20) + 5 },
  { name: 'Sun', total: Math.floor(Math.random() * 20) + 5 },
];

export default function OverviewChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
          cursor={{ fill: 'hsl(var(--background))' }}
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))',
            borderRadius: 'var(--radius)',
          }}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
