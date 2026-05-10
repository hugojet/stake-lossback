import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const comparisonRows = [
  { feature: 'Cash Value', lossback: '✅ 100% real cash', bonus: '⚠️ Locked by wagering', rakeback: '✅ Real cash', vip: '⚠️ Varies' },
  { feature: 'Wagering Requirements', lossback: '✅ None', bonus: '❌ 30–50× typical', rakeback: '✅ None', vip: '⚠️ Sometimes' },
  { feature: 'Based on', lossback: 'Net losses', bonus: 'Deposit amount', rakeback: 'Volume wagered', vip: 'Tier level' },
  { feature: 'Payout Frequency', lossback: '📅 Weekly', bonus: 'Once on claim', rakeback: '📅 Daily/Weekly', vip: 'Monthly' },
  { feature: 'Available to', lossback: 'High rollers', bonus: 'All players', rakeback: 'All players', vip: 'Select VIPs' },
  { feature: 'Max Value', lossback: '🏆 Up to 20%', bonus: 'Fixed %', rakeback: '~1–5%', vip: '5–10%' },
]

export default function WhatIsLossback() {
  return (
    <section id="what-is-lossback" className="py-24 bg-stake-dark">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Education</span>
            <h2 className="section-heading mt-2">
              What Is a <span className="text-gradient">Lossback Deal</span> on Stake?
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Understanding lossback, rakeback, and why this deal beats every standard casino offer.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text content */}
          <AnimatedSection>
            <div className="prose-custom space-y-6 text-slate-300 leading-relaxed">
              <p className="text-lg">
                A <strong className="text-white">stake lossback</strong> deal is a cash rebate program
                where a fixed percentage of your total net losses over a defined period — typically weekly
                — is returned to your account in cryptocurrency. It is one of the most valuable deals
                available to serious, high-volume players on Stake.com, and it is not offered publicly to
                regular players.
              </p>
              <p>
                To understand why this matters, you need to grasp the difference between the three main
                player reward structures in crypto gambling:
              </p>
              <div className="space-y-4">
                <div className="card border-l-4 border-l-stake-green">
                  <h3 className="font-bold text-white text-lg mb-2">Lossback</h3>
                  <p>
                    Lossback returns a percentage of your <em>net losses</em> — meaning only the money
                    you actually lost, after subtracting any winnings. If you wagered $500,000 last week
                    and ended down $30,000, a 20% lossback returns $6,000 to your wallet. No strings
                    attached. No minimum odds. No wagering. It is pure money back in your pocket, week
                    after week.
                  </p>
                </div>
                <div className="card">
                  <h3 className="font-bold text-white text-lg mb-2">Rakeback</h3>
                  <p>
                    Rakeback is calculated as a percentage of the rake or house edge taken from every
                    bet, regardless of whether you win or lose. While rakeback rewards volume, it is
                    typically much smaller in value — usually 1–5% of the house edge — and does not
                    compensate you when you have a losing session. It is better than nothing, but
                    significantly inferior to lossback for losing players.
                  </p>
                </div>
                <div className="card">
                  <h3 className="font-bold text-white text-lg mb-2">Standard Casino Bonus</h3>
                  <p>
                    Standard bonuses are deposit matches or free spins that come with wagering
                    requirements — meaning you must bet the bonus amount 30–50 times before you can
                    withdraw. This sounds generous on paper but in practice, the house edge means most
                    players lose the bonus entirely before clearing the wagering. They are primarily a
                    marketing tool, not genuine player value.
                  </p>
                </div>
                <div className="card">
                  <h3 className="font-bold text-white text-lg mb-2">Stake VIP Program (Standard)</h3>
                  <p>
                    Stake's standard VIP program rewards consistent players with weekly and monthly
                    bonuses, level-up rewards, and occasional rakeback. However, accessing meaningful
                    lossback rates through the standard VIP path requires months of documented wagering
                    history, and the percentages offered are far below what is achievable through a
                    direct campaign manager relationship. Most players in the standard VIP program
                    receive 5–10% lossback at most, and only after sustained engagement.
                  </p>
                </div>
              </div>
              <p>
                The <strong className="text-white">exclusive stake lossback deal</strong> offered
                through Hugo bypasses the standard progression entirely. As a Stake campaign manager,
                Hugo can negotiate directly with the VIP team to unlock higher lossback tiers for
                qualified players from day one — no months of grinding required. For a player wagering
                $200,000+ per month, the difference between a 5% and 20% lossback rate can mean tens
                of thousands of dollars per month in recoverable losses.
              </p>
              <p>
                This is why the <strong className="text-white">stake casino lossback 20%</strong> deal
                is considered the gold standard among crypto casino VIPs. It fundamentally changes the
                economics of high-stakes gambling — reducing your effective house edge to levels that
                many professional gamblers and advantage players find acceptable for long-term
                bankroll sustainability.
              </p>
            </div>
          </AnimatedSection>

          {/* SVG money flow diagram */}
          <AnimatedSection>
            <div className="sticky top-8 space-y-8">
              <div className="card p-8">
                <h3 className="text-xl font-bold text-white mb-6 text-center">How Lossback Flows</h3>
                <svg viewBox="0 0 400 320" className="w-full max-w-sm mx-auto" aria-label="Money flow diagram showing how lossback works">
                  {/* Player */}
                  <rect x="140" y="10" width="120" height="50" rx="12" fill="#1a2634" stroke="#00e676" strokeWidth="2"/>
                  <text x="200" y="30" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">YOU (PLAYER)</text>
                  <text x="200" y="48" textAnchor="middle" fill="#94a3b8" fontSize="10">$200k wager / month</text>

                  {/* Arrow down */}
                  <line x1="200" y1="60" x2="200" y2="100" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4"/>
                  <polygon points="194,96 200,108 206,96" fill="#94a3b8"/>
                  <text x="215" y="85" fill="#94a3b8" fontSize="10">Losses: $12,000</text>

                  {/* Stake Casino */}
                  <rect x="130" y="108" width="140" height="50" rx="12" fill="#1a2634" stroke="#243447" strokeWidth="2"/>
                  <text x="200" y="128" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">STAKE.COM</text>
                  <text x="200" y="148" textAnchor="middle" fill="#94a3b8" fontSize="10">House edge: ~3%</text>

                  {/* Arrow to Hugo */}
                  <line x1="130" y1="133" x2="80" y2="133" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4"/>
                  <polygon points="84,127 72,133 84,139" fill="#94a3b8"/>

                  {/* Hugo */}
                  <rect x="10" y="108" width="70" height="50" rx="12" fill="#1a2634" stroke="#00e676" strokeWidth="1.5"/>
                  <text x="45" y="128" textAnchor="middle" fill="#00e676" fontSize="9" fontWeight="bold">HUGO</text>
                  <text x="45" y="145" textAnchor="middle" fill="#94a3b8" fontSize="8">Campaign</text>
                  <text x="45" y="155" textAnchor="middle" fill="#94a3b8" fontSize="8">Manager</text>

                  {/* Hugo arrow up to lossback */}
                  <line x1="45" y1="108" x2="45" y2="58" stroke="#00e676" strokeWidth="2" strokeDasharray="4"/>
                  <text x="55" y="85" fill="#00e676" fontSize="9">Lossback</text>
                  <text x="55" y="98" fill="#00e676" fontSize="9">negotiated</text>

                  {/* Arrow down from Stake */}
                  <line x1="200" y1="158" x2="200" y2="198" stroke="#00e676" strokeWidth="2" strokeDasharray="4"/>
                  <polygon points="194,194 200,206 206,194" fill="#00e676"/>
                  <text x="215" y="182" fill="#00e676" fontSize="10">20% back</text>

                  {/* Lossback box */}
                  <rect x="120" y="206" width="160" height="60" rx="12" fill="#00e676" fillOpacity="0.15" stroke="#00e676" strokeWidth="2"/>
                  <text x="200" y="228" textAnchor="middle" fill="#00e676" fontSize="14" fontWeight="bold">$2,400 LOSSBACK</text>
                  <text x="200" y="248" textAnchor="middle" fill="#94a3b8" fontSize="10">Paid weekly in crypto</text>
                  <text x="200" y="260" textAnchor="middle" fill="#94a3b8" fontSize="9">No wagering requirements</text>

                  {/* Curved arrow back to player */}
                  <path d="M 200 266 Q 320 266 320 133 Q 320 10 260 10" stroke="#00e676" strokeWidth="1.5" fill="none" strokeDasharray="5,3"/>
                  <polygon points="254,4 266,10 254,16" fill="#00e676"/>
                  <text x="330" y="140" fill="#00e676" fontSize="9">Back to</text>
                  <text x="330" y="152" fill="#00e676" fontSize="9">your wallet</text>
                </svg>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '0×', label: 'Wagering requirements' },
                  { value: '20%', label: 'Max lossback rate' },
                  { value: 'Weekly', label: 'Payout schedule' },
                  { value: 'Crypto', label: 'Payment method' },
                ].map((stat) => (
                  <div key={stat.label} className="card text-center">
                    <div className="text-2xl font-black text-gradient">{stat.value}</div>
                    <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Comparison table */}
        <AnimatedSection className="mt-20">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Lossback vs. Other Casino Deals — Full Comparison
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-stake-border">
            <table className="w-full text-sm" role="table" aria-label="Comparison of casino deal types">
              <thead>
                <tr className="border-b border-stake-border bg-stake-card">
                  <th className="text-left py-4 px-6 text-slate-400 font-medium" scope="col">Feature</th>
                  <th className="text-center py-4 px-4 text-stake-green font-bold" scope="col">Lossback ✓</th>
                  <th className="text-center py-4 px-4 text-slate-400 font-medium" scope="col">Bonus</th>
                  <th className="text-center py-4 px-4 text-slate-400 font-medium" scope="col">Rakeback</th>
                  <th className="text-center py-4 px-4 text-slate-400 font-medium" scope="col">VIP Program</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-stake-border/50 ${i % 2 === 0 ? 'bg-stake-darker/30' : ''}`}>
                    <td className="py-3 px-6 text-slate-300 font-medium">{row.feature}</td>
                    <td className="py-3 px-4 text-center text-stake-green font-semibold">{row.lossback}</td>
                    <td className="py-3 px-4 text-center text-slate-400">{row.bonus}</td>
                    <td className="py-3 px-4 text-center text-slate-400">{row.rakeback}</td>
                    <td className="py-3 px-4 text-center text-slate-400">{row.vip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
