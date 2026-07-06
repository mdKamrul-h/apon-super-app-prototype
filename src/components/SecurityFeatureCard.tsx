import type { SecurityFeature } from '../data/mockData'

type SecurityFeatureCardProps = {
  feature: SecurityFeature
}

export function SecurityFeatureCard({ feature }: SecurityFeatureCardProps) {
  const Icon = feature.icon

  return (
    <div className="card-soft p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Icon size={20} />
      </div>
      <p className="mt-4 text-sm font-bold text-slate-900">{feature.title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{feature.description}</p>
    </div>
  )
}
