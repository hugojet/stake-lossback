import { Helmet } from 'react-helmet-async'
import { lazy, Suspense } from 'react'
import Hero from './components/Hero'
import WhatIsLossback from './components/WhatIsLossback'
import AboutStake from './components/AboutStake'
import TheDeal from './components/TheDeal'
import Calculator from './components/Calculator'
import WhyHugo from './components/WhyHugo'
import Comparison from './components/Comparison'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

const Charts = lazy(() => import('./components/Charts'))

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Stake lossback?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Stake lossback is a rebate program where a percentage of your net losses is returned to you in crypto. Unlike a bonus, lossback has no wagering requirements — it is pure cash back on your losses.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is lossback different from a bonus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A bonus comes with wagering requirements meaning you must bet the bonus amount many times before withdrawing. Lossback is credited directly as real money with zero wagering requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who qualifies for the 20% lossback deal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Players wagering $200,000 or more per month qualify for the 20% Whale tier. Players wagering $50,000–$200,000 per month qualify for the 10% High Roller tier.',
      },
    },
  ],
}

export default function App() {
  return (
    <>
      <Helmet>
        <title>Stake Lossback — Get Up to 20% Lossback | Exclusive VIP Deal</title>
        <meta
          name="description"
          content="Get up to 20% lossback on Stake casino through Hugo's exclusive VIP program. High rollers and whales get weekly cash back on net losses — no wagering requirements. Claim your stake lossback deal now."
        />
        <meta name="keywords" content="stake lossback, stake lossback deal, stake vip lossback, stake high roller deal, stake casino lossback 20%" />
        <link rel="canonical" href="https://stake-lossback.com/" />
        {/* Open Graph */}
        <meta property="og:title" content="Stake Lossback — Up to 20% Weekly Cash Back" />
        <meta
          property="og:description"
          content="Exclusive VIP lossback deal on Stake.com. High rollers get 10–20% weekly lossback with no wagering requirements."
        />
        <meta property="og:image" content="https://stake-lossback.com/og-image.jpg" />
        <meta property="og:url" content="https://stake-lossback.com/" />
        <meta property="og:type" content="website" />
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Stake Lossback — Up to 20% Weekly Cash Back" />
        <meta name="twitter:description" content="Exclusive VIP lossback deal on Stake.com. No wagering requirements." />
        {/* Schema.org */}
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <main>
        <Hero />
        <WhatIsLossback />
        <AboutStake />
        <TheDeal />
        <Calculator />
        <WhyHugo />
        <Comparison />
        <Suspense fallback={<div className="h-96 bg-stake-dark" />}>
          <Charts />
        </Suspense>
        <FAQ />
        <Testimonials />
        <FinalCTA />
        <Footer />
      </main>
    </>
  )
}
