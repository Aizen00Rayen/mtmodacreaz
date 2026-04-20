import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Scissors, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDemoLogin } from '@/hooks/useAuth'
import Logo from '@/components/ui/Logo'
import clsx from 'clsx'
import useLanguageStore from '@/store/useLanguageStore'

const ROLES = [
  {
    key: 'client',
    labelKey: 'auth.login.role.client',
    descKey: 'auth.login.role.clientDesc',
    icon: User,
    color: 'hover:border-gold/60',
    badge: 'client@demo.mt',
  },
  {
    key: 'tailor',
    labelKey: 'auth.login.role.tailor',
    descKey: 'auth.login.role.tailorDesc',
    icon: Scissors,
    color: 'hover:border-gold/60',
    badge: 'tailor@demo.mt',
  },
  {
    key: 'admin',
    labelKey: 'auth.login.role.admin',
    descKey: 'auth.login.role.adminDesc',
    icon: Shield,
    color: 'hover:border-gold/60',
    badge: 'admin@demo.mt',
  },
]

export default function LoginPage() {
  const demoLogin = useDemoLogin()
  const [loading, setLoading] = useState(null)
  const { t } = useLanguageStore()

  const handleDemo = (role) => {
    setLoading(role)
    setTimeout(() => {
      demoLogin(role)
      setLoading(null)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Logo className="h-28" />
        </div>

        <div className="glass-card p-8 rounded-sm">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl text-ivory mb-2">{t('auth.login.demoTitle')}</h2>
            <p className="font-ui text-xs text-ivory/40 tracking-wide">
              {t('auth.login.demoDesc')}
            </p>
          </div>

          <div className="space-y-3">
            {ROLES.map(({ key, labelKey, descKey, icon: Icon, color, badge }) => (
              <button
                key={key}
                onClick={() => handleDemo(key)}
                disabled={loading !== null}
                className={clsx(
                  'w-full text-left p-4 rounded-sm border border-slate-dark transition-all duration-200 group',
                  color,
                  loading === key ? 'border-gold bg-gold/5' : 'hover:bg-white/[0.02]'
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={clsx(
                    'w-10 h-10 rounded-sm border flex items-center justify-center flex-shrink-0 transition-colors',
                    loading === key ? 'border-gold bg-gold/10' : 'border-slate-dark group-hover:border-gold/40'
                  )}>
                    {loading === key ? (
                      <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Icon size={16} className="text-gold/60 group-hover:text-gold transition-colors" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-ui text-sm font-semibold text-ivory tracking-wide">{t(labelKey)}</span>
                      <span className="font-ui text-[10px] text-ivory/30 tracking-wider">{badge}</span>
                    </div>
                    <p className="font-ui text-xs text-ivory/40 leading-relaxed">{t(descKey)}</p>
                  </div>
                  <span className="text-gold/30 group-hover:text-gold/70 transition-colors text-lg flex-shrink-0">→</span>
                </div>
              </button>
            ))}
          </div>

          <div className="gold-line my-6" />

          <p className="text-center font-ui text-xs text-ivory/30 leading-relaxed">
            {t('auth.login.warning')}{' '}
            <Link to="/register" className="text-gold/60 hover:text-gold transition-colors">
              {t('auth.login.createReal')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
