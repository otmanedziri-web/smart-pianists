import React, { useEffect, useState } from 'react';

const stats = [
  { title: '4.8/5', text: 'Satisfaction from active learners' },
  { title: '12 weeks', text: 'Average time to noticeable progress' },
  { title: '1:1 feedback', text: 'Coaches review your practice weekly' },
];

const why = [
  {
    title: 'Guided weekly plans',
    text: 'Receive a precise plan every week: warmups, technique, repertoire, and recording prompts.',
  },
  {
    title: 'Feedback that matters',
    text: 'Upload your takes; a coach replies with annotated comments and short video corrections.',
  },
  {
    title: 'Repertoire-first approach',
    text: 'Pick the music you love. We adapt the technical path so you learn faster and stay motivated.',
  },
  {
    title: 'Smart practice tools',
    text: 'Tempo ladders, play-along tracks, tone goals, and checkpoints to lock in each passage.',
  },
];

const weekly = [
  { title: '1:1 coach feedback', text: 'Video notes on your recordings with concrete corrections and next steps.' },
  { title: 'Guided practice tracks', text: 'Play-alongs at multiple tempos with cue beeps for entrances and pedal changes.' },
  { title: 'Technique focus', text: 'Short daily drills attached to the phrases you are learning, not random exercises.' },
  { title: 'Progress scorecard', text: 'Simple checklists to keep you honest: tone, timing, fluency, expression, memory.' },
];

const timeline = [
  { span: 'Weeks 1-2', title: 'Foundation reset', text: 'Posture, hand shape, tone production, and rhythm drills with guided metronome routines.' },
  { span: 'Weeks 3-5', title: 'Technique with music', text: 'Scales and arpeggios linked to the pieces you chose; phrasing, voicing, and pedal control.' },
  { span: 'Weeks 6-8', title: 'Interpretation', text: 'Dynamics mapping, articulation, timing choices, and expressive breathing for your repertoire.' },
  { span: 'Weeks 9-12', title: 'Performance ready', text: 'Mock performances with coach notes, memory strategies, and a recording you can share.' },
];

const plans = [
  { tag: 'Starter', price: '$129 / month', text: 'Weekly plan, two coach feedback videos per month, guided practice tracks.' },
  { tag: 'Premium', price: '$199 / month', text: 'Weekly plan, weekly coach feedback, live 30-minute check-in each month.', featured: true },
];

const faqs = [
  { q: 'Is this for beginners or intermediate players?', a: 'Both. We tailor the plan and repertoire to your current level and goals.' },
  { q: 'Do I need an acoustic piano?', a: 'No. Any keyboard with weighted keys works. We give pedal alternatives if needed.' },
  { q: 'How do I share recordings?', a: 'Upload from your phone. We send time-stamped feedback videos within 48 hours.' },
  { q: 'Can I pause or cancel?', a: 'Yes. Plans are month-to-month. Pause anytime, and we will hold your roadmap.' },
];

const AnchorLink = ({ href, children, className }) => (
  <a className={className} href={href}>
    {children}
  </a>
);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header>
        <nav className="nav">
          <div className="brand">
            <div className="brand-mark">SP</div>
            <span>Smart Pianists</span>
          </div>
          <button className="burger" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div className={`menu ${menuOpen ? 'open' : ''}`} id="menu">
            <AnchorLink href="#why">Why us</AnchorLink>
            <AnchorLink href="#curriculum">Curriculum</AnchorLink>
            <AnchorLink href="#pricing">Pricing</AnchorLink>
            <AnchorLink href="#faq">FAQ</AnchorLink>
            <AnchorLink className="cta" href="#cta">
              Start free assessment
            </AnchorLink>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero fade-in" id="hero">
          <h1>Turn your piano goals into a confident, consistent practice.</h1>
          <p>
            Smart Pianists delivers a clear path, weekly feedback, and guided practice sessions so you finally sound like the
            pianist you want to be.
          </p>
          <div className="hero-actions">
            <AnchorLink className="cta" href="#cta">
              Start free assessment
            </AnchorLink>
            <AnchorLink className="cta secondary" href="#curriculum">
              Preview the curriculum
            </AnchorLink>
          </div>
          <div className="hero-badges">
            <span className="pill">Personalized weekly plan</span>
            <span className="pill">Live feedback on your play</span>
            <span className="pill">Repertoire you choose</span>
          </div>
          <div className="stats">
            {stats.map(item => (
              <div className="stat" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="why" className="fade-in">
          <div className="section-heading">
            <div>
              <h2>Why Smart Pianists</h2>
              <p>A structured method, human feedback, and tools that keep you consistent.</p>
            </div>
            <AnchorLink className="cta secondary" href="#cta">
              Book a discovery call
            </AnchorLink>
          </div>
          <div className="grid">
            {why.map(item => (
              <div className="card" key={item.title}>
                <div className="dot"></div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="curriculum" className="fade-in">
          <div className="section-heading">
            <div>
              <h2>Curriculum preview</h2>
              <p>A 12-week pathway tailored to your level and style.</p>
            </div>
            <div className="actions-inline">
              <AnchorLink className="cta secondary" href="#cta">
                Get matched with a coach
              </AnchorLink>
            </div>
          </div>
          <div className="timeline">
            {timeline.map(item => (
              <div className="step" key={item.title}>
                <span>{item.span}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="cta-panel" id="cta">
            <div>
              <h3 className="panel-title">Get your free assessment</h3>
              <p className="panel-sub">Tell us about your goals. We reply with a personalized 12-week roadmap within 24 hours.</p>
            </div>
            <div className="actions-inline">
              <AnchorLink className="cta" href="mailto:contact@smartpianistes.com">
                Email us your goals
              </AnchorLink>
              <AnchorLink className="cta secondary" href="tel:+18005551234">
                Talk to a coach
              </AnchorLink>
            </div>
          </div>
        </section>

        <section className="fade-in">
          <div className="section-heading">
            <div>
              <h2>What you get every week</h2>
              <p>Everything bundled so you know exactly what to practice—and how.</p>
            </div>
          </div>
          <div className="grid">
            {weekly.map(item => (
              <div className="card" key={item.title}>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="fade-in" id="pricing">
          <div className="section-heading">
            <div>
              <h2>Pricing</h2>
              <p>Keep it simple. Two options depending on how much feedback you want.</p>
            </div>
          </div>
          <div className="price">
            {plans.map(plan => (
              <div
                className="plan"
                key={plan.tag}
                style={plan.featured ? { borderColor: 'rgba(244,92,132,0.5)', boxShadow: '0 20px 60px rgba(244, 92, 132, 0.3)' } : {}}
              >
                <span className="tag">{plan.tag}</span>
                <h3>{plan.price}</h3>
                <p>{plan.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="fade-in" id="faq">
          <div className="section-heading">
            <div>
              <h2>FAQ</h2>
              <p>Quick answers before you start.</p>
            </div>
          </div>
          <div className="faq">
            {faqs.map(item => (
              <div className="faq-item" key={item.q}>
                <strong>{item.q}</strong>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="fade-in" id="contact">
          <div className="section-heading">
            <div>
              <h2>Contact form</h2>
              <p>Send us your goals; we reply with a tailored plan.</p>
            </div>
          </div>
          <form
            className="card form"
            action="https://formspree.io/f/your-form-id"
            method="POST"
          >
            <div className="form-grid">
              <label>
                Name
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label>
              Goals
              <textarea name="goals" placeholder="Pieces you want to play, current level, time available" required></textarea>
            </label>
            <label>
              Preferred plan
              <select name="plan">
                <option value="Starter">Starter</option>
                <option value="Premium">Premium</option>
              </select>
            </label>
            <button className="cta" type="submit">Send</button>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-brand">Smart Pianists</div>
        <div>contact@smartpianistes.com · +1 (800) 555-1234</div>
        <div className="footer-sub">Made for learners who want to sound like themselves—faster.</div>
      </footer>
    </>
  );
}

export default App;
