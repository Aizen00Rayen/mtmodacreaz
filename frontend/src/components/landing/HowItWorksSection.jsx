import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import useLanguageStore from '@/store/useLanguageStore'

export default function HowItWorksSection() {
  const { ref, className } = useScrollAnimation()
  const { t } = useLanguageStore()

  const steps = [
    {
      number: '01',
      title: t('how.step1.title'),
      desc: t('how.step1.desc'),
    },
    {
      number: '02',
      title: t('how.step2.title'),
      desc: t('how.step2.desc'),
    },
    {
      number: '03',
      title: t('how.step3.title'),
      desc: t('how.step3.desc'),
    },
    {
      number: '04',
      title: t('how.step4.title'),
      desc: t('how.step4.desc'),
    },
  ]

  return (
    <section className="py-24 bg-obsidian" ref={ref}>
      <div className={`max-w-7xl mx-auto px-6 ${className}`}>
        <div className="text-center mb-16">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-gold/70 mb-3">{t('how.eyebrow')}</p>
          <h2 className="font-display text-4xl md:text-5xl text-ivory">{t('how.title')}</h2>
          <div className="gold-line w-24 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map(({ number, title, desc }, i) => (
            <div key={number} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-gold/30 to-transparent z-0" />
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center mb-4 bg-gold/5">
                  <span className="font-display text-gold text-lg">{number}</span>
                </div>
                <h3 className="font-display text-xl text-ivory mb-2">{title}</h3>
                <p className="font-ui text-sm text-ivory/50 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
