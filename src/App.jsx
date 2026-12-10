import { useEffect, useState } from 'react'
import './App.css'

const zodiac = ['♈︎', '♉︎', '♊︎', '♋︎', '♌︎', '♍︎', '♎︎', '♏︎', '♐︎', '♑︎', '♒︎', '♓︎']

const services = [
  {
    symbol: '☼',
    title: 'Birth chart & planetary periods',
    copy: 'A considered reading of your Kundli, key life themes, dashas and important periods.',
  },
  {
    symbol: '✦',
    title: 'Prashna Kundli',
    copy: 'A focused traditional reading for a specific question when birth details are unavailable.',
  },
  {
    symbol: '◷',
    title: 'Muhurta',
    copy: 'Traditional Panchanga factors considered when choosing a time for an important beginning.',
  },
  {
    symbol: '◇',
    title: 'Marriage & compatibility',
    copy: 'Kundli matching and a broader horoscope-based view of compatibility and timing.',
  },
  {
    symbol: '⌁',
    title: 'Career & business',
    copy: 'Explore professional direction, transitions and important career or business decisions.',
  },
  {
    symbol: '☾',
    title: 'Personal life guidance',
    copy: 'A personalised perspective on relationships, family matters and significant life phases.',
  },
  {
    symbol: '✧',
    title: 'Annual horoscope',
    copy: 'Review the broad astrological themes and notable periods of the year ahead.',
  },
  {
    symbol: '◈',
    title: 'Gemstone & traditional guidance',
    copy: 'Horoscope-based discussion of traditional gemstones and customary astrological practices.',
  },
]

const steps = [
  ['01', 'Share your details', 'Birth details and the question you would like to explore.'],
  ['02', 'Horoscope review', 'Relevant chart factors and traditional principles are considered.'],
  ['03', 'Personal discussion', 'Astrological observations are explained in clear, practical language.'],
  ['04', 'Take perspective', 'Use the consultation as one perspective when considering next steps.'],
]

const faqs = [
  {
    question: 'What details should I share for a consultation?',
    answer: 'Share your birth date, time and place where available, along with the area of life or specific question you would like to discuss.',
  },
  {
    question: 'Can I consult without accurate birth details?',
    answer: 'Yes. For a focused question, Prashna Kundli is a traditional branch of astrology that considers the moment associated with the question.',
  },
  {
    question: 'What can a consultation cover?',
    answer: 'Depending on your requirements, a consultation may cover Kundli and dasha analysis, Muhurta, marriage compatibility, career, business, annual themes or traditional gemstone guidance.',
  },
  {
    question: 'Are astrological observations a substitute for professional advice?',
    answer: 'No. Astrology offers a traditional perspective and should not replace qualified medical, legal or financial advice.',
  },
]

function ZodiacWheel() {
  return (
    <div className="zodiac-wheel" aria-hidden="true">
      <div className="wheel-ring wheel-ring-outer" />
      <div className="wheel-ring wheel-ring-inner" />
      <div className="wheel-cross wheel-cross-horizontal" />
      <div className="wheel-cross wheel-cross-vertical" />
      {zodiac.map((sign, index) => (
        <span key={sign} className="zodiac-sign" style={{ '--sign-index': index }}>
          {sign}
        </span>
      ))}
    </div>
  )
}

function Seal() {
  return <span className="brand-seal" aria-hidden="true">ॐ</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  const closeMenu = () => setMenuOpen(false)
  const submitForm = (event) => {
    event.preventDefault()
    setFormMessage('This form is not connected yet. Your details have not been sent or stored.')
  }

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    document.documentElement.classList.add('has-reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-reveal')
    }
  }, [])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Sachin Bhardwaj home" onClick={closeMenu}>
          <Seal />
          <span className="brand-copy">
            <strong>SACHIN BHARDWAJ</strong>
            <small>VEDIC ASTROLOGER · JYOTISH CONSULTANT</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#process" onClick={closeMenu}>How it works</a>
          <a href="#booking" onClick={closeMenu}>Consultation</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a className="header-cta" href="#booking">Book a consultation <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow"><span /> VEDIC ASTROLOGY · JYOTISH SHASTRA</p>
              <h1>Understand your chart.<br /><em>Find your perspective.</em></h1>
              <p className="hero-intro">
                Traditional Vedic astrology for personal questions, important timing and the
                decisions that shape modern life.
              </p>

              <div className="hero-astrologer">
                <span className="small-rule" />
                <div>
                  <span className="eyebrow">PERSONALISED GUIDANCE WITH</span>
                  <h2>Pandit Sachin Bhardwaj</h2>
                  <p>Practising astrology since 1995</p>
                </div>
              </div>

              <div className="hero-actions">
                <a className="button button-gold" href="#booking">Book your consultation <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="#services">Explore services <span aria-hidden="true">↓</span></a>
              </div>

              <div className="hero-stats" aria-label="Experience and approach">
                <div><strong>30+</strong><span>years of experience</span></div>
                <div><strong>Since 1995</strong><span>studying and practising Jyotish</span></div>
                <div><strong>Personal</strong><span>horoscope-led consultations</span></div>
              </div>
            </div>

            <figure className="portrait-panel" data-reveal>
              <ZodiacWheel />
              <div className="portrait-frame">
                <img
                  src="/image.jpeg"
                  alt="Sachin Bhardwaj in his astrology consultation office"
                  fetchPriority="high"
                />
              </div>
              <span className="portrait-index" aria-hidden="true">01 / JYOTISH</span>
            </figure>

          </div>
          <div className="hero-bottomline">
            <span>Traditional knowledge, explained simply</span>
            <span className="bottomline-mark">✦</span>
            <span>Clarity and perspective for your journey</span>
          </div>
        </section>

        <section className="about-section section-wrap" id="about" data-reveal>
          <div className="about-overline">
            <span className="section-number">01</span>
            <span className="eyebrow">ABOUT THE ASTROLOGER</span>
          </div>
          <div className="about-content">
            <h2>Three decades of studying the patterns of <em>Jyotish.</em></h2>
            <div className="about-copy">
              <p>
                Sachin Bhardwaj began his journey with astrology in 1995, with a lasting interest
                in how planetary positions, dashas, houses, nakshatras and yogas relate to
                important phases of life.
              </p>
              <p>
                His consultations centre on a careful study of the individual horoscope and a
                clear explanation of the observations. The aim is to offer a traditional
                astrological perspective—not a generic prediction.
              </p>
              <a className="text-link" href="#services">Explore the consultation areas <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="about-ribbon">
            <span>JANAM KUNDLI</span><i>✦</i><span>PRASHNA KUNDLI</span><i>✦</i><span>MUHURTA</span><i>✦</i><span>LIFE GUIDANCE</span>
          </div>
        </section>

        <section className="services-section" id="services" data-reveal>
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TRADITIONAL JYOTISH · PERSONAL CONTEXT</span>
                <h2>Guidance for the questions<br /><em>that matter to you.</em></h2>
              </div>
              <p>Each consultation is shaped around your horoscope and the particular area of life you wish to discuss.</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-item" key={service.title} style={{ '--item-index': index }}>
                  <span className="service-number">0{index + 1}</span>
                  <span className="service-symbol" aria-hidden="true">{service.symbol}</span>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <a href="#booking" aria-label={`Ask about ${service.title}`}>Discuss this area <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
            <p className="services-note">
              Astrology is one perspective for reflection and planning. It is not a substitute
              for qualified medical, legal or financial advice.
            </p>
          </div>
        </section>

        <section className="process-section section-wrap" id="process" data-reveal>
          <div className="section-heading process-heading">
            <div>
              <span className="eyebrow">A THOUGHTFUL, PERSONAL APPROACH</span>
              <h2>From your question<br /><em>to a clearer perspective.</em></h2>
            </div>
            <p>Complex astrological concepts are discussed in simple language, with your circumstances in view.</p>
          </div>
          <div className="process-grid">
            {steps.map(([number, title, copy]) => (
              <article className="process-step" key={number}>
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="consultation-section" id="testimonials" data-reveal>
          <div className="consultation-inner section-wrap">
            <div className="consultation-mark" aria-hidden="true">ॐ</div>
            <div>
              <span className="eyebrow">YOUR QUESTIONS · YOUR HOROSCOPE · YOUR JOURNEY</span>
              <h2>“When is the right time?<br /><em>What does my horoscope indicate?</em>”</h2>
              <p>
                Bring a specific question or request a broader horoscope analysis. The
                consultation is personalised to your birth details and the circumstances you
                want to consider.
              </p>
            </div>
            <a className="button button-gold" href="#booking">Start a conversation <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="booking-section section-wrap" id="booking" data-reveal>
          <div className="booking-intro">
            <span className="eyebrow">BEGIN WITH A QUESTION</span>
            <h2>Request a <em>consultation.</em></h2>
            <p>Share only the details you are comfortable providing, along with the area you would like to explore.</p>
            <p className="form-disclaimer">Astrological guidance is a traditional perspective, not a substitute for qualified medical, legal or financial advice.</p>
          </div>
          <div className="booking-panel">
            <form onSubmit={submitForm}>
              <label>
                Full name
                <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
              </label>
              <label>
                WhatsApp number
                <input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" />
              </label>
              <label>
                Email address
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <div className="form-row">
                <label>
                  Date of birth
                  <input name="birthDate" type="date" />
                </label>
                <label>
                  Time of birth
                  <input name="birthTime" type="time" />
                </label>
              </div>
              <label>
                Place of birth
                <input name="birthPlace" type="text" placeholder="City or town" />
              </label>
              <label>
                Consultation area
                <select name="service" defaultValue="">
                  <option value="" disabled>Select an area</option>
                  <option>Birth chart / Kundli and dasha analysis</option>
                  <option>Prashna Kundli</option>
                  <option>Muhurta</option>
                  <option>Marriage compatibility</option>
                  <option>Career and business</option>
                  <option>Annual horoscope</option>
                  <option>Gemstone and traditional remedies</option>
                  <option>Other personal guidance</option>
                </select>
              </label>
              <label className="question-field">
                Your question <span className="optional">(optional)</span>
                <textarea name="question" rows="3" placeholder="What would you like to understand?" />
              </label>
              <button className="button button-gold booking-submit" type="submit">
                Request a consultation <span aria-hidden="true">↗</span>
              </button>
              <p className="booking-note" role="status" aria-live="polite">
                {formMessage || 'This request form is not connected; submitting it will not send or store your details.'}
              </p>
            </form>
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq" data-reveal>
          <div className="faq-intro">
            <span className="eyebrow">A FEW USEFUL DETAILS</span>
            <h2>Questions before<br /><em>your consultation?</em></h2>
            <p>Share only the information relevant to the reading you are seeking.</p>
          </div>
          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <Seal />
            <span className="brand-copy">
              <strong>SACHIN BHARDWAJ</strong>
              <small>VEDIC ASTROLOGER · JYOTISH CONSULTANT</small>
            </span>
          </a>
          <p>Traditional Jyotish, considered with care and explained for modern life.</p>
          <a className="footer-booking" href="#booking">Book a personal consultation <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sachin Bhardwaj</span>
          <span>Traditional Jyotish · Personalised horoscope analysis</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
