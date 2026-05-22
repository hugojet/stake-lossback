import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TELEGRAM_URL = 'https://t.me/hugo_lossback_bot'

function AnimatedSection({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const advantages = [
  { icon: '🎯', title: 'Direct VIP Team Access', desc: 'Hugo has a direct line to Stake\'s VIP department, bypassing standard support entirely. Issues are resolved in hours, not days.' },
  { icon: '💼', title: 'Official Campaign Manager', desc: 'Hugo is an authorized Stake campaign manager — not an affiliate link reseller. This means real deal-making power and accountability.' },
  { icon: '⚡', title: 'Instant Onboarding', desc: 'Skip the months-long VIP progression. Hugo can activate your lossback deal within 24–48 hours of verification.' },
  { icon: '🔧', title: 'Custom Deal Structures', desc: 'Standard affiliate links offer one-size-fits-all deals. Hugo negotiates personalized structures based on your actual volume and game preferences.' },
  { icon: '📈', title: 'Limit Unlocks', desc: 'Hugo can request bet limit increases and removal for qualified high rollers — impossible to achieve through standard channels.' },
  { icon: '🤝', title: 'Long-term Relationship', desc: 'Hugo\'s goal is a sustainable, long-term partnership. Your lossback percentage is reviewed and can be improved as your volume grows.' },
]

export default function WhyHugo() {
  return (
    <section id="why-hugo" className="py-24 bg-stake-card/30">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Personal Service</span>
            <h2 className="section-heading mt-2">
              Why Work With a <span className="text-gradient">Stake Campaign Manager</span>?
            </h2>
            <p className="section-subheading mx-auto mt-4">
              The difference between a generic affiliate link and a dedicated campaign manager
              is worth thousands of dollars a month.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Profile card */}
          <AnimatedSection className="lg:col-span-1">
            <div className="card border-2 border-stake-green/40 text-center sticky top-8 shadow-green-glow-sm">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-stake-green/30 to-stake-green/10 border-2 border-stake-green/40 flex items-center justify-center mx-auto mb-4">
                <svg className="w-14 h-14 text-stake-green" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-1">Hugo</h3>
              <div className="green-badge mb-4 mx-auto w-fit">Stake Campaign Manager</div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Official Stake.com campaign manager with direct VIP team access. Specialized in
                setting up high-volume lossback deals for serious players.
              </p>
              <div className="space-y-3 text-sm text-left">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  Verified Stake campaign manager
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  100+ high rollers onboarded
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  Average response time: &lt;2 hours
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-stake-green">✅</span>
                  Multilingual support
                </div>
              </div>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full mt-6 justify-center"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
                Claim My Deal
              </a>
            </div>
          </AnimatedSection>

          {/* Advantages */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection className="prose-custom text-slate-300 leading-relaxed">
              <p className="text-lg">
                When you click a generic affiliate link to Stake.com, you receive whatever standard
                welcome bonus happens to be running that month. There is no human behind the link,
                no negotiation, no relationship, and certainly no custom lossback deal. You are
                one of millions of referred players, indistinguishable from anyone else.
              </p>
              <p>
                Hugo's role as an <strong className="text-white">official Stake campaign manager</strong>{' '}
                is fundamentally different. A campaign manager is a B2B relationship between Stake
                and a trusted partner who brings in and manages high-value players. Hugo has a
                direct relationship with Stake's VIP operations team — not the standard support
                department — which means real leverage when negotiating deal terms on your behalf.
              </p>
              <p>
                This matters enormously for high rollers. The difference between a 5% lossback
                (achievable through standard VIP progression after months of play) and a 20%
                lossback (what Hugo can unlock immediately) on a player losing $10,000 per month
                is <strong className="text-white">$1,500 per month — $18,000 per year — in
                recovered losses</strong>. The campaign manager relationship pays for itself many
                times over.
              </p>
              <p>
                Beyond lossback percentages, Hugo provides genuine concierge-level service:
                personalized communication, proactive issue resolution, and ongoing optimization
                of your deal as your volume evolves. This is not a transactional referral —
                it is a professional, long-term working relationship with someone whose income
                depends on your satisfaction and continued play.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-4">
              {advantages.map((adv, i) => (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="card hover:border-stake-green/30 transition-colors duration-300"
                >
                  <div className="flex gap-3">
                    <span className="text-2xl flex-shrink-0" aria-hidden="true">{adv.icon}</span>
                    <div>
                      <h4 className="font-bold text-white mb-1">{adv.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{adv.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
