import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const TELEGRAM_URL = 'https://t.me/hugo_lossback_bot'

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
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

const rows = [
  {
    feature: 'Lossback %',
    hugo: { value: 'Up to 20%', highlight: true },
    standard: { value: '0%', highlight: false },
    direct: { value: '5–10% (rare)', highlight: false },
  },
  {
    feature: 'Personal VIP Host',
    hugo: { value: '✓ Dedicated', highlight: true },
    standard: { value: '✗ None', highlight: false },
    direct: { value: '✗ None', highlight: false },
  },
  {
    feature: 'Bet Limit Removal',
    hugo: { value: '✓ Full removal', highlight: true },
    standard: { value: '✗ Not possible', highlight: false },
    direct: { value: '⚠ Partial only', highlight: false },
  },
  {
    feature: 'Custom Bonuses',
    hugo: { value: '✓ Yes', highlight: true },
    standard: { value: '✗ No', highlight: false },
    direct: { value: '✗ No', highlight: false },
  },
  {
    feature: 'Onboarding Speed',
    hugo: { value: '⚡ 24–48 hours', highlight: true },
    standard: { value: '🕐 Weeks', highlight: false },
    direct: { value: '🕑 Months', highlight: false },
  },
  {
    feature: 'Wagering Requirements',
    hugo: { value: '✓ Zero', highlight: true },
    standard: { value: '✗ 30–50×', highlight: false },
    direct: { value: '⚠ Sometimes', highlight: false },
  },
  {
    feature: 'Weekly Payout',
    hugo: { value: '✓ Guaranteed', highlight: true },
    standard: { value: '✗ No', highlight: false },
    direct: { value: '⚠ Irregular', highlight: false },
  },
  {
    feature: 'Priority Support',
    hugo: { value: '✓ Direct line', highlight: true },
    standard: { value: '✗ Standard queue', highlight: false },
    direct: { value: '⚠ Slow', highlight: false },
  },
  {
    feature: 'Exclusive Events',
    hugo: { value: '✓ Invited', highlight: true },
    standard: { value: '✗ No', highlight: false },
    direct: { value: '✗ No', highlight: false },
  },
]

export default function Comparison() {
  return (
    <section id="comparison" className="py-24 bg-stake-darker">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Side by Side</span>
            <h2 className="section-heading mt-2">
              Hugo's Deal vs <span className="text-gradient">Going Direct</span>
            </h2>
            <p className="section-subheading mx-auto mt-4">
              See exactly what you miss out on by signing up through a standard link or Stake's
              public VIP program.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="overflow-x-auto rounded-2xl border border-stake-border shadow-card">
            <table className="w-full" role="table" aria-label="Deal comparison table">
              <thead>
                <tr className="border-b border-stake-border">
                  <th className="text-left py-5 px-6 text-slate-400 font-medium bg-stake-card/50 w-1/4" scope="col">
                    Feature
                  </th>
                  <th className="py-5 px-4 text-center bg-stake-green/10 border-x border-stake-green/20" scope="col">
                    <div className="text-stake-green font-black text-lg">Hugo's Deal</div>
                    <div className="text-xs text-slate-400 font-normal mt-1">via @hugo_lossback_bot</div>
                  </th>
                  <th className="py-5 px-4 text-center bg-stake-card/30" scope="col">
                    <div className="text-slate-300 font-bold">Stake Standard</div>
                    <div className="text-xs text-slate-500 font-normal mt-1">Public registration</div>
                  </th>
                  <th className="py-5 px-4 text-center bg-stake-card/30 rounded-tr-2xl" scope="col">
                    <div className="text-slate-300 font-bold">Stake VIP (Direct)</div>
                    <div className="text-xs text-slate-500 font-normal mt-1">Standard VIP program</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    viewport={{ once: true }}
                    className={`border-b border-stake-border/40 ${i % 2 === 0 ? 'bg-stake-darker/20' : ''}`}
                  >
                    <td className="py-4 px-6 text-slate-300 font-medium">{row.feature}</td>
                    <td className={`py-4 px-4 text-center font-semibold border-x border-stake-green/10 ${
                      row.hugo.highlight ? 'text-stake-green bg-stake-green/5' : 'text-white'
                    }`}>
                      {row.hugo.value}
                    </td>
                    <td className="py-4 px-4 text-center text-slate-500">{row.standard.value}</td>
                    <td className="py-4 px-4 text-center text-slate-500">{row.direct.value}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        {/* CTA below table */}
        <AnimatedSection className="mt-12 text-center">
          <p className="text-slate-400 mb-6 max-w-xl mx-auto">
            The numbers don't lie. Hugo's deal provides dramatically better value than any
            other path to Stake VIP status. Don't leave money on the table.
          </p>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-lg"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
            </svg>
            Claim My Deal
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
