import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from 'recharts'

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

const edgeData = [
  { name: 'No Deal', edge: 3.0, fill: '#4a5568' },
  { name: 'Standard Bonus', edge: 2.4, fill: '#718096' },
  { name: '10% Lossback', edge: 1.8, fill: '#48bb78' },
  { name: '20% Lossback', edge: 1.2, fill: '#00e676' },
]

// Cumulative lossback at different monthly wager levels over 12 months
function buildCumulativeData() {
  const months = Array.from({ length: 12 }, (_, i) => i + 1)
  return months.map(m => ({
    month: `Month ${m}`,
    '$50k/mo wager': Math.round(50000 * 0.03 * 0.10 * m),
    '$100k/mo wager': Math.round(100000 * 0.03 * 0.10 * m),
    '$200k/mo wager': Math.round(200000 * 0.03 * 0.20 * m),
    '$500k/mo wager': Math.round(500000 * 0.03 * 0.20 * m),
  }))
}

const lineData = buildCumulativeData()

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-stake-card border border-stake-border rounded-xl p-4 shadow-card text-sm">
        <p className="text-white font-bold mb-2">{label}</p>
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-slate-400">{entry.name}:</span>
            <span className="text-white font-semibold">
              ${entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

const BarTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-stake-card border border-stake-border rounded-xl p-4 shadow-card text-sm">
        <p className="text-white font-bold mb-1">{label}</p>
        <p className="text-stake-green font-semibold">{payload[0].value}% effective house edge</p>
      </div>
    )
  }
  return null
}

export default function Charts() {
  return (
    <section id="the-math" className="py-24 bg-stake-dark">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Data & Math</span>
            <h2 className="section-heading mt-2">
              The Math Behind Lossback —{' '}
              <span className="text-gradient">Why It Changes Everything</span>
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Visualizing the long-term financial impact of different deal structures on
              your gambling economics.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Bar chart */}
          <AnimatedSection>
            <div className="card h-full">
              <h3 className="text-xl font-bold text-white mb-2">
                Effective House Edge by Deal Type
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Lower is better. A 20% lossback on 3% edge games effectively reduces your edge to 1.2%.
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={edgeData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#243447" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `${v}%`} />
                    <Tooltip content={<BarTooltip />} />
                    <Bar dataKey="edge" radius={[6, 6, 0, 0]}>
                      {edgeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </AnimatedSection>

          {/* Line chart */}
          <AnimatedSection delay={0.15}>
            <div className="card h-full">
              <h3 className="text-xl font-bold text-white mb-2">
                Cumulative Lossback Value Over 12 Months
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Based on average 3% house edge and applicable tier (10% or 20% lossback).
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#243447" />
                    <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10 }} interval={2} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '11px' }} />
                    <Line type="monotone" dataKey="$50k/mo wager" stroke="#4a5568" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="$100k/mo wager" stroke="#48bb78" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="$200k/mo wager" stroke="#00e676" strokeWidth={2.5} dot={false} />
                    <Line type="monotone" dataKey="$500k/mo wager" stroke="#1fff6e" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Math explanation */}
        <AnimatedSection>
          <div className="card max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">
              Why Lossback Beats Bonuses Long-Term — The Mathematical Case
            </h3>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                The standard casino bonus is mathematically disadvantageous for high-volume players.
                Consider a $1,000 deposit match bonus with 40× wagering requirements: you need to
                wager $40,000 before withdrawing. With a 3% house edge, your expected loss during
                wagering is $1,200 — meaning the bonus costs you more than it's worth before you
                can even touch the funds.
              </p>
              <p>
                Lossback operates on fundamentally different mathematics. If you wager $200,000 per
                month and the house edge is 3%, your expected monthly loss is $6,000. A 20% lossback
                returns $1,200 directly — no wagering requirements, no game restrictions, no
                expiry. The lossback is essentially a reduction in the house edge from 3% to{' '}
                <strong className="text-white">2.4% effective edge</strong>.
              </p>
              <p>
                For a professional gambler using optimal strategy, this difference is transformative.
                A 2.4% effective edge versus 3% sounds small, but over $2.4 million in annual
                wagers (a modest amount for a whale-tier player), the difference is{' '}
                <strong className="text-stake-green">$14,400 in additional retained capital</strong>{' '}
                per year compared to playing without a deal. That capital compounds — it stays in
                your bankroll, available for higher-EV plays and higher volume.
              </p>
              <p>
                The charts above illustrate this graphically. A $500k/month wager player with a
                20% lossback deal on 3% edge games accumulates over{' '}
                <strong className="text-stake-green">$36,000 in lossback over 12 months</strong> —
                money that would otherwise be pure casino revenue. This is why serious, informed
                players never play high volumes without a lossback deal in place.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
