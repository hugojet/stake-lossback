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

const steps = [
  {
    number: 1,
    title: 'Contact Hugo on Telegram',
    desc: 'Send a message to @hugo_lossback_bot on Telegram. Introduce yourself and briefly describe your playing volume. Hugo is responsive and typically replies within hours.',
    icon: '💬',
  },
  {
    number: 2,
    title: 'Get Verified as a High Roller',
    desc: 'Hugo will ask for basic verification of your wagering history on Stake. This can be done via screenshots of your statistics page. There are no KYC documents required — just proof that you meet the minimum volume threshold.',
    icon: '✅',
  },
  {
    number: 3,
    title: 'Receive Your Lossback Weekly',
    desc: 'Once verified, your lossback deal is activated. At the end of each week, Hugo calculates your net losses and ensures the agreed percentage is credited to your Stake account within 24 hours. You receive cash, not bonus funds.',
    icon: '💰',
  },
]

const perks = [
  { icon: '🚫', title: 'Betting Limit Removal', desc: 'Standard players face hard betting limits. VIPs with Hugo get limits raised or removed entirely on eligible games.' },
  { icon: '🎁', title: 'Exclusive Bonus Distribution', desc: 'Access to reload bonuses, loss recovery bonuses, and custom promotions not available to standard or even regular VIP players.' },
  { icon: '⚡', title: 'Priority Support', desc: 'Skip the queue entirely. Any account issue, withdrawal delay, or game dispute is handled with a direct line to the Stake VIP team.' },
  { icon: '🎉', title: 'Exclusive Events Access', desc: 'Invitations to Stake-sponsored events, tournaments, and promotional campaigns with guaranteed prize pools.' },
  { icon: '📊', title: 'Weekly Performance Review', desc: 'Hugo provides a personal weekly summary of your wager volume, loss amount, and lossback credited — full transparency, every time.' },
  { icon: '🔒', title: 'Confidential & Discreet', desc: 'Your deal structure and playing history remain strictly private. Hugo operates with full discretion for all high-roller clients.' },
]

export default function TheDeal() {
  return (
    <section id="how-it-works" className="py-24 bg-stake-darker">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">The Exclusive Deal</span>
            <h2 className="section-heading mt-2">
              Hugo's Exclusive <span className="text-gradient">Lossback Program</span>
              <br />— How It Works
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Three simple steps to activate your stake lossback deal and start recovering losses weekly.
            </p>
          </div>
        </AnimatedSection>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-20 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-stake-green to-transparent opacity-30" aria-hidden="true" />
          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.15}>
              <div className="card text-center relative group hover:border-stake-green/50 transition-colors duration-300">
                <div className="w-16 h-16 rounded-2xl bg-stake-green/10 border border-stake-green/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-stake-green/20 transition-colors">
                  <span className="text-3xl" aria-hidden="true">{step.icon}</span>
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-stake-green text-stake-dark text-sm font-black flex items-center justify-center">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                {step.number < 3 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-stake-green text-2xl z-10" aria-hidden="true">→</div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Tier table */}
        <AnimatedSection className="mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Deal Tiers — Find Your Level
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* High Roller */}
            <div className="card border-2 border-stake-border hover:border-stake-green/40 transition-colors duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-stake-green/5 rounded-full -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
              <div className="green-badge mb-4">Tier 1</div>
              <h4 className="text-2xl font-black text-white mb-2">High Roller</h4>
              <div className="text-3xl font-black text-gradient mb-1">10%</div>
              <div className="text-slate-400 text-sm mb-6">Weekly lossback</div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                  <span className="text-slate-400">Monthly Wager</span>
                  <span className="text-white font-semibold">$50,000 – $200,000</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                  <span className="text-slate-400">Example monthly loss</span>
                  <span className="text-white font-semibold">$6,000</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                  <span className="text-slate-400">Weekly lossback</span>
                  <span className="text-stake-green font-bold">~$600</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Annual lossback</span>
                  <span className="text-stake-green font-bold">~$7,200</span>
                </div>
              </div>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full mt-6 justify-center text-sm">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
                Claim My Deal
              </a>
            </div>

            {/* Whale */}
            <div className="card border-2 border-stake-green/60 relative overflow-hidden shadow-green-glow">
              <div className="absolute top-0 right-0 w-48 h-48 bg-stake-green/10 rounded-full -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
              <div className="absolute top-4 right-4">
                <span className="bg-stake-green text-stake-dark text-xs font-black px-2 py-1 rounded-full">BEST DEAL</span>
              </div>
              <div className="green-badge mb-4">Tier 2</div>
              <h4 className="text-2xl font-black text-white mb-2">Whale 🐋</h4>
              <div className="text-3xl font-black text-gradient mb-1">Up to 20%</div>
              <div className="text-slate-400 text-sm mb-6">Weekly lossback</div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                  <span className="text-slate-400">Monthly Wager</span>
                  <span className="text-white font-semibold">$200,000+</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                  <span className="text-slate-400">Example monthly loss</span>
                  <span className="text-white font-semibold">$12,000</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-stake-border/50">
                  <span className="text-slate-400">Weekly lossback</span>
                  <span className="text-stake-green font-bold">~$2,400</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Annual lossback</span>
                  <span className="text-stake-green font-bold">~$28,800</span>
                </div>
              </div>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full mt-6 justify-center text-sm animate-pulse-green">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
                </svg>
                Claim My Deal
              </a>
            </div>
          </div>
        </AnimatedSection>

        {/* VIP Perks */}
        <AnimatedSection>
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            VIP Host Perks Included With Every Deal
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="card flex gap-4 hover:border-stake-green/30 transition-colors duration-300"
              >
                <span className="text-2xl flex-shrink-0" aria-hidden="true">{perk.icon}</span>
                <div>
                  <h4 className="font-bold text-white mb-1">{perk.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{perk.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
