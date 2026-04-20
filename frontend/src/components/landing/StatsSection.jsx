import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import useLanguageStore from '@/store/useLanguageStore'

export default function StatsSection() {
  const { ref, className } = useScrollAnimation()
  const { t } = useLanguageStore()

  const stats = [
    { value: '500+', label: t('stats.stat1.label'), desc: t('stats.stat1.desc') },
    { value: '10K+', label: t('stats.stat2.label'), desc: t('stats.stat2.desc') },
    { value: '48', label: t('stats.stat3.label'), desc: t('stats.stat3.desc') },
    { value: '4.8★', label: t('stats.stat4.label'), desc: t('stats.stat4.desc') },
  ]

  return (
    <section className="py-20 bg-charcoal border-y border-gold/10" ref={ref}>
      <div className={`max-w-7xl mx-auto px-6 ${className}`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label, desc }) => (
            <div key={label} className="text-center">
              <p className="font-display text-4xl md:text-5xl text-gold-gradient mb-2">{value}</p>
              <p className="font-ui text-sm text-ivory tracking-wide mb-1">{label}</p>
              <p className="font-ui text-xs text-ivory/40">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
