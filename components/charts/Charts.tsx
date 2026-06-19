'use client'
import {
  BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart as ReLineChart, Line, AreaChart as ReAreaChart, Area,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const COLORS = ['#fbbf24','#3b82f6','#22c55e','#a855f7','#ef4444','#6366f1','#f97316']

interface ChartData { [key: string]: string | number }

export function BarChart({ data, xKey, bars, height=240 }: { data: ChartData[], xKey: string, bars: { key:string, color?:string, label?:string }[], height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ReBarChart data={data} barSize={28}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey={xKey} tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background:'#1e293b', border:'1px solid #334155', borderRadius:8, fontSize:12 }} />
        {bars.map((b, i) => <Bar key={b.key} dataKey={b.key} fill={b.color ?? COLORS[i % COLORS.length]} name={b.label ?? b.key} radius={[4,4,0,0]} />)}
      </ReBarChart>
    </ResponsiveContainer>
  )
}

export function LineChart({ data, xKey, lines, height=240 }: { data: ChartData[], xKey: string, lines: { key:string, color?:string, label?:string }[], height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ReLineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey={xKey} tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background:'#1e293b', border:'1px solid #334155', borderRadius:8, fontSize:12 }} />
        {lines.map((l, i) => <Line key={l.key} dataKey={l.key} stroke={l.color ?? COLORS[i % COLORS.length]} name={l.label ?? l.key} strokeWidth={2} dot={{ r:3 }} />)}
      </ReLineChart>
    </ResponsiveContainer>
  )
}

export function AreaChart({ data, xKey, areas, height=240 }: { data: ChartData[], xKey: string, areas: { key:string, color?:string, label?:string }[], height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ReAreaChart data={data}>
        <defs>
          {areas.map((a, i) => (
            <linearGradient key={a.key} id={`grad_${a.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={a.color ?? COLORS[i]} stopOpacity={0.15} />
              <stop offset="95%" stopColor={a.color ?? COLORS[i]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey={xKey} tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background:'#1e293b', border:'1px solid #334155', borderRadius:8, fontSize:12 }} />
        {areas.map((a, i) => (
          <Area key={a.key} dataKey={a.key} stroke={a.color ?? COLORS[i]} fill={`url(#grad_${a.key})`} name={a.label ?? a.key} strokeWidth={2} />
        ))}
      </ReAreaChart>
    </ResponsiveContainer>
  )
}

export function DonutChart({ data, nameKey, valueKey, height=220 }: { data: ChartData[], nameKey: string, valueKey: string, height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={data} dataKey={valueKey} nameKey={nameKey} cx="50%" cy="45%" innerRadius="55%" outerRadius="80%" paddingAngle={3}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Legend wrapperStyle={{ fontSize:11, paddingTop:8 }} />
        <Tooltip contentStyle={{ background:'#1e293b', border:'1px solid #334155', borderRadius:8, fontSize:12 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
