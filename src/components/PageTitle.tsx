type PageTitleProps = {
  eyebrow?: string
  title: string
  description?: string
}

export function PageTitle({ eyebrow, title, description }: PageTitleProps) {
  return (
    <div className="px-5">
      {eyebrow ? <p className="section-label">{eyebrow}</p> : null}
      <h2 className="mt-2 text-[28px] font-extrabold leading-tight text-slate-900">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      ) : null}
    </div>
  )
}
