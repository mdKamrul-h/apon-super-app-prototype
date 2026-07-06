import { Line, LineChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { BusinessMetric } from '../data/mockData'
import { formatTaka } from '../utils/format'

type BusinessStatsCardProps = {
  title?: string
  metrics: BusinessMetric[]
  trend: Array<{ name: string; sales: number; expenses: number }>
}

export function BusinessStatsCard({
  title = 'ব্যবসার সারসংক্ষেপ',
  metrics,
  trend,
}: BusinessStatsCardProps) {
  return (
    <div className="card-soft mx-5 p-4">
      <p className="text-base font-bold text-slate-900">{title}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl bg-slate-50 p-3">
            <p className="text-[11px] font-semibold text-slate-500">{metric.label}</p>
            <p className="mt-2 text-sm font-extrabold text-slate-900">
              {formatTaka(metric.value)}
            </p>
            <div className="mt-2 h-1.5 rounded-full bg-slate-200">
              <div
                className="h-1.5 rounded-full"
                style={{
                  width: `${Math.min(100, metric.value / 300)}%`,
                  backgroundColor: metric.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 h-44 rounded-[22px] bg-slate-50 p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend}>
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#0f766e"
              strokeWidth={3}
              dot={{ r: 0 }}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#8b5cf6"
              strokeWidth={2.5}
              dot={{ r: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
