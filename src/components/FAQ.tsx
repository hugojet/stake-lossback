import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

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

const faqs = [
  {
    q: 'What is Stake lossback?',
    a: `Stake lossback is a cash rebate program where a percentage of your net losses over a defined period — typically one week — is returned directly to your Stake account in cryptocurrency. Unlike a bonus or promotional credit, lossback is real money with zero wagering requirements. If you lost $5,000 in a week and your lossback rate is 20%, you receive $1,000 back, no strings attached. The stake lossback deal through Hugo is one of the most generous structures available, offering up to 20% for qualifying whale-tier players.`,
  },
  {
    q: 'How is lossback different from a standard casino bonus?',
    a: `Standard casino bonuses come with wagering requirements — usually 30 to 50 times the bonus amount — meaning you must bet the bonus many times before you can withdraw any associated winnings. The mathematical reality is that most players lose the bonus entirely before clearing the wagering. Lossback, by contrast, carries no wagering requirements whatsoever. It is credited as real, withdrawable funds based solely on your actual net losses. For high-volume players, lossback delivers far superior long-term value than any promotional bonus structure.`,
  },
  {
    q: 'Who qualifies for the 20% lossback deal?',
    a: `The 20% lossback rate is available to Whale-tier players who wager $200,000 or more per month on Stake.com. Players wagering between $50,000 and $200,000 per month qualify for the High Roller tier at 10% lossback. To activate either deal, you need to contact Hugo via Telegram at @lossbackstake, provide basic proof of your wagering history (screenshots of your Stake stats page are sufficient), and Hugo will configure the deal with the Stake VIP team within 24–48 hours. There is no lengthy application process or waiting period.`,
  },
  {
    q: 'Is this offer available worldwide?',
    a: `Hugo's stake lossback deal is available to players in most jurisdictions where Stake.com operates. Stake.com itself is accessible in the vast majority of countries worldwide, with the exception of a small number of restricted territories including the United States, Australia, the United Kingdom, and a few others where local gambling laws prohibit the service. If you can access and play on Stake.com legally in your country, you are eligible to apply for the lossback deal. Hugo works with players from across Europe, the Middle East, Asia, Latin America, and beyond.`,
  },
  {
    q: 'How do I receive my lossback payment?',
    a: `Lossback is credited directly to your Stake.com account balance in the cryptocurrency of your choice — Bitcoin, Ethereum, USDT, and other supported coins. Payments are processed weekly, typically within 24 hours of the weekly period closing. Hugo provides a transparent weekly summary showing your total wager volume, net loss calculation, and the exact lossback amount credited. Once in your Stake balance, funds can be withdrawn immediately to any compatible crypto wallet with no restrictions or additional wagering requirements.`,
  },
  {
    q: 'Is Hugo an official Stake representative?',
    a: `Hugo is an authorized Stake.com campaign manager — a verified partner role within Stake's business structure. Campaign managers are not the same as standard affiliates; they have a direct B2B relationship with Stake's VIP operations team and are authorized to onboard and manage high-value players with custom deal structures. This is why Hugo can offer lossback rates and onboarding speeds that are simply not accessible through standard affiliate links or public VIP progression. Hugo's status can be verified by messaging his Telegram handle @lossbackstake.`,
  },
  {
    q: 'What games count toward my wager for lossback calculation?',
    a: `The lossback calculation is based on your total net losses across all eligible games on Stake.com. This includes all of Stake's proprietary originals (Dice, Crash, Limbo, Plinko, Blackjack, Baccarat, Video Poker, Keno, Wheel, and more), as well as the full library of third-party slot and live dealer games. Sports betting wagers may be included depending on your deal structure — Hugo will clarify this when setting up your specific agreement. The net loss is calculated as total wagered minus total returned, ensuring the lossback only applies to genuine losses.`,
  },
  {
    q: 'How often is lossback paid out?',
    a: `Lossback under Hugo's deal is paid weekly, typically on a Monday covering the previous Monday-to-Sunday period. This weekly cadence means you receive consistent cash flow back into your bankroll, helping maintain your playing capital and reducing the psychological impact of losing sessions. Some arrangements can be structured on a bi-weekly or monthly basis if preferred — this is discussed and agreed upon during the onboarding process. The key point is that payments are regular, predictable, and automatic once the deal is in place.`,
  },
  {
    q: 'Are there wagering requirements on the lossback I receive?',
    a: `No. This is one of the most important distinctions of a lossback deal versus a standard casino bonus. The cash you receive as lossback is credited as real, withdrawable balance with absolutely zero wagering requirements. You can withdraw it immediately, use it to continue playing, or hold it in your account — entirely at your discretion. There are no game restrictions, no minimum odds, no time limits on using the funds. This is genuine money back, not promotional credit with artificial conditions designed to prevent withdrawal.`,
  },
  {
    q: 'What cryptocurrencies can I use on Stake for deposits and withdrawals?',
    a: `Stake.com supports a comprehensive range of cryptocurrencies for both deposits and withdrawals. Supported coins include Bitcoin (BTC), Ethereum (ETH), Tether (USDT), Litecoin (LTC), Ripple (XRP), Dogecoin (DOGE), Tron (TRX), Solana (SOL), and several others. Lossback payments can be credited in any of these currencies. Withdrawals are processed rapidly — typically within 10 minutes for most coins — with no withdrawal limits for VIP players under Hugo's deal structure. There are no fiat currency conversion steps, keeping the transaction experience clean and private.`,
  },
]

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="border border-stake-border rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left bg-stake-card hover:bg-stake-card/80 transition-colors duration-200"
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="font-semibold text-white pr-4">{faq.q}</span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-lg border border-stake-border flex items-center justify-center text-stake-green transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={`faq-answer-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="region"
          >
            <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-stake-border/50 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-stake-card/20">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">FAQ</span>
            <h2 className="section-heading mt-2">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Everything you need to know about the stake lossback deal, eligibility, and payments.
            </p>
          </div>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
