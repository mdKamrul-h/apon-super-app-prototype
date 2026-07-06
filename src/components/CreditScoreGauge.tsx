import { RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts'
import { formatBanglaNumber, cn } from '../utils/format'

type CreditScoreGaugeProps = {
  score: number
  max?: number
  accent?: 'green' | 'purple'
}

export function CreditScoreGauge({
  score,
  max = 900,
  accent = 'green',
}: CreditScoreGaugeProps) {
  const color = accent === 'purple' ? '#8b5cf6' : '#10b981'
  const percent = (score / max) * 100

  return (
    <div className="card-soft p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">আমার ক্রেডিট স্কোর</p>
          <p
            className={cn(
              'mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold',
              accent === 'purple'
                ? 'bg-violet-50 text-violet-700'
                : 'bg-emerald-50 text-emerald-700',
            )}
          >
            {score >= 700 ? 'ঋণের জন্য প্রস্তুত' : 'আরও উন্নতির সুযোগ'}
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-400">
          {formatBanglaNumber(300)} - {formatBanglaNumber(max)}
        </span>
      </div>

      <div className="relative mt-2 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="58%"
            innerRadius="68%"
            outerRadius="100%"
            barSize={14}
            data={[{ name: 'score', value: percent, fill: color }]}
            startAngle={210}
            endAngle={-30}
          >
            <RadialBar background dataKey="value" cornerRadius={16} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 top-8 flex flex-col items-center justify-center">
          <p className="text-5xl font-black tracking-tight text-slate-900">
            {formatBanglaNumber(score)}
          </p>
          <p className="text-sm font-semibold text-slate-500">/ {formatBanglaNumber(max)}</p>
          <p className="mt-2 text-sm font-semibold text-emerald-600">
            {score >= 750 ? 'খুব ভালো' : score >= 680 ? 'ভালো' : 'উন্নতির পথে'}
          </p>
        </div>
      </div>
    </div>
  )
}
