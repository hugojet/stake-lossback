import { useState, useRef, useEffect } from 'react'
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

const testimonials = [
  {
    quote: `I've been playing on Stake for two years and never knew deals like this existed. Hugo set up my 10% lossback in less than a day — I was genuinely shocked. The first week I got $800 back after a rough session. That kind of recovery changes how you think about the risk.`,
    username: 'D.R.',
    location: 'Germany',
    flag: '🇩🇪',
    tier: 'High Roller',
    stars: 5,
  },
  {
    quote: `As someone who plays at relatively high volumes from the UAE, finding a deal with weekly payouts and no wagering requirements felt almost too good to be true. Hugo verified my account history quickly, and within 48 hours I had the deal active. Three months in and the lossback has been consistent every single week without fail.`,
    username: 'A.K.',
    location: 'UAE',
    flag: '🇦🇪',
    tier: 'Whale',
    stars: 5,
  },
  {
    quote: `What I appreciate most is the transparency. Hugo sends me a breakdown every Monday showing exactly what I wagered, what I lost, and what percentage was returned. No guessing, no chasing support tickets. Just clean, professional service. My effective house edge has dropped significantly since starting the deal.`,
    username: 'P.L.',
    location: 'Brazil',
    flag: '🇧🇷',
    tier: 'High Roller',
    stars: 5,
  },
  {
    quote: `I was skeptical at first — I've seen a lot of fake deal offers online. But Hugo's Telegram is responsive, his explanation of the deal mechanics was clear, and most importantly it actually works. I'm now six months in as a Whale-tier client and the lossback has become a meaningful part of my monthly income stream. Genuinely life-changing for serious players.`,
    username: 'M.S.',
    location: 'Poland',
    flag: '🇵🇱',
    tier: 'Whale',
    stars: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-stake-green' : 'text-slate-600'}`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section id="testimonials" className="py-24 bg-stake-darker">
      <div className="section-container">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="green-badge mb-4">Real Results</span>
            <h2 className="section-heading mt-2">
              What <span className="text-gradient">High Rollers</span> Say
            </h2>
            <p className="section-subheading mx-auto mt-4">
              Real feedback from real players in Hugo's lossback program.
            </p>
          </div>
        </AnimatedSection>

        {/* Featured testimonial carousel */}
        <AnimatedSection className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="card border-2 border-stake-border p-8"
              >
                {/* Quote mark */}
                <div className="text-6xl text-stake-green/20 font-serif leading-none mb-2" aria-hidden="true">"</div>
                <blockquote className="text-slate-300 text-lg leading-relaxed mb-6">
                  {testimonials[active].quote}
                </blockquote>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-stake-green/10 border border-stake-green/30 flex items-center justify-center text-2xl" aria-hidden="true">
                      {testimonials[active].flag}
                    </div>
                    <div>
                      <div className="text-white font-bold">{testimonials[active].username}</div>
                      <div className="text-slate-500 text-sm">{testimonials[active].location}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <StarRating count={testimonials[active].stars} />
                    <span className="green-badge text-xs mt-2 inline-block">{testimonials[active].tier}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation dots */}
            <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActive(i)
                    if (intervalRef.current) clearInterval(intervalRef.current)
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === active ? 'bg-stake-green w-6' : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Grid of all testimonials */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`card text-left transition-all duration-300 cursor-pointer ${
                i === active
                  ? 'border-stake-green/60 shadow-green-glow-sm'
                  : 'hover:border-stake-border/80'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl" aria-hidden="true">{t.flag}</span>
                <div>
                  <div className="text-white font-semibold text-sm">{t.username}</div>
                  <div className="text-slate-500 text-xs">{t.location}</div>
                </div>
              </div>
              <StarRating count={t.stars} />
              <p className="text-slate-400 text-xs mt-3 leading-relaxed line-clamp-3">
                {t.quote}
              </p>
              <span className="green-badge text-xs mt-3 inline-block">{t.tier}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
