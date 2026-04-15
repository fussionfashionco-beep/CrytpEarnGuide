import { Link } from 'react-router-dom'
import { SEOMeta, CTAButton, CTABlock, InlineLeadForm } from '../components'
import { LINKS, generateAffiliateLink } from '../data/links'
import { CATEGORIES } from '../data/categories'
import { posts } from '../data/posts'
import { BannerAd } from '../components/AdUnit'
import { Reveal, Particles, Card3D, AnimatedNumber, Typewriter, GoldDivider } from '../components/animations'

const G = '#C9A84C'

const NICHE_COLORS = {
  crypto:    { icon:'₿',  border:'#F7931A', bg:'#FFF8F0', text:'#92400E' },
  business:  { icon:'💼', border:'#3B82F6', bg:'#EFF6FF', text:'#1E40AF' },
  ebooks:    { icon:'📚', border:'#10B981', bg:'#ECFDF5', text:'#065F46' },
  marketing: { icon:'📣', border:'#8B5CF6', bg:'#F5F3FF', text:'#5B21B6' },
}

const earningMethods = [
  { label:'Crypto Investing', return:'High',   risk:'Med', time:'Days to start',    link:generateAffiliateLink('cryptoCourse','home','compare_crypto'), cta:'Start →' },
  { label:'Online Business',  return:'High',   risk:'Low', time:'Weeks to revenue', link:generateAffiliateLink('business','home','compare_biz'),    cta:'Start →' },
  { label:'Digital Products', return:'Med',    risk:'Low', time:'Hours to set up',  link:generateAffiliateLink('ebooks','home','compare_ebooks'),   cta:'Start →' },
  { label:'Marketing & Aff.', return:'V.High', risk:'Low', time:'Months to scale',  link:generateAffiliateLink('marketing','home','compare_mkt'),   cta:'Start →' },
]

export default function Home() {
  const featured = posts.slice(0, 3)

  return (
    <>
      <SEOMeta
        title="Start Making Money Online — Crypto, Business & Digital Products"
        description="Your complete guide to earning online in 2025. Crypto learning, online business, e-books, and digital marketing — beginner-friendly guides and honest platform reviews."
        slug=""
        keywords="make money online 2025, crypto for beginners, online business ideas, affiliate marketing guide, digital products income"
      />

      {/* ══════════════════════════════════════════
          HERO — 3D Animated Background
      ══════════════════════════════════════════ */}
      <section className="hero-bg" style={{ padding: '100px 24px 110px', textAlign: 'center', position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        {/* Floating particles */}
        <Particles count={12} />

        {/* Orbit rings decoration */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none', zIndex: 0 }}>
          {[280, 480, 680].map((size, i) => (
            <div key={i} style={{
              position: 'absolute', top: '50%', left: '50%',
              width: size, height: size,
              transform: 'translate(-50%,-50%)',
              borderRadius: '50%',
              border: '1px solid rgba(201,168,76,0.08)',
              animation: `orbit ${20 + i * 10}s linear ${i % 2 === 0 ? 'normal' : 'reverse'} infinite`,
            }} />
          ))}
        </div>

        <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          {/* Floating badge */}
          <div className="float-badge" style={{ display: 'inline-block', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.35)', color: '#F0D080', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', padding: '7px 20px', borderRadius: 100, marginBottom: 28, backdropFilter: 'blur(10px)' }}>
            ✦ Free guides · Honest reviews · Multiple income streams
          </div>

          {/* Main headline */}
          <h1 style={{ fontFamily: 'Bricolage Grotesque, Space Grotesk, sans-serif', fontSize: 'clamp(32px, 6.5vw, 68px)', fontWeight: 800, color: '#fff', lineHeight: 1.05, marginBottom: 24, letterSpacing: '-0.03em' }}>
            Start Making Money<br />
            <span className="gradient-text">With Crypto & Digital</span><br />
            <span style={{ color: '#fff' }}>Products Today</span>
          </h1>

          {/* Typewriter subtitle */}
          <p style={{ fontSize: 'clamp(15px,2vw,19px)', color: '#9CA3AF', lineHeight: 1.7, marginBottom: 40, maxWidth: 640, margin: '0 auto 40px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Learn how to earn with{' '}
            <strong style={{ color: G }}>
              <Typewriter words={['Cryptocurrency', 'Online Business', 'Digital Products', 'Affiliate Marketing']} speed={70} pause={2200} />
            </strong>
            {' '}— beginner-friendly guides and proven systems.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <a href={generateAffiliateLink('cryptoCourse','home','hero_primary')} target="_blank" rel="noopener"
              className="btn-glow"
              style={{ background: G, color: '#0A0A0F', padding: '16px 32px', borderRadius: 10, fontWeight: 800, textDecoration: 'none', fontSize: 16, fontFamily: 'Plus Jakarta Sans, sans-serif', display: 'inline-block' }}>
              🚀 Get Crypto Course — $47
            </a>
            <Link to="/blog"
              style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(10px)', color: '#D1D5DB', padding: '16px 32px', borderRadius: 10, fontWeight: 500, textDecoration: 'none', fontSize: 16, border: '1px solid rgba(255,255,255,0.12)', fontFamily: 'Plus Jakarta Sans, sans-serif', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              📖 Read Free Guides
            </Link>
          </div>
          <p style={{ fontSize: 12, color: '#4B5563', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>30-day money-back guarantee · Instant access · 12,000+ students</p>

          {/* Animated Stats */}
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 64, flexWrap: 'wrap' }}>
            {[['4','Income Categories'],['25+','Free Blog Posts'],['12000','Students Guided'],['0','To Read & Learn']].map(([n,l], i) => (
              <div key={l} style={{ textAlign: 'center' }} className={`reveal stagger-${i+1}`}>
                <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 30, fontWeight: 800, color: G }}>
                  {n.includes('+') ? (
                    <><AnimatedNumber target={parseInt(n)} duration={1800} />{n.includes('K') ? 'K' : '+'}</>
                  ) : n === '0' ? '$0' : n === '4' ? '4' : (
                    <AnimatedNumber target={parseInt(n)} suffix="+" duration={2000} />
                  )}
                </div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 100, background: 'linear-gradient(to bottom, transparent, rgba(248,247,243,1))', pointerEvents: 'none' }} />
      </section>

      {/* Header Ad */}
      <div style={{ background: '#F8F7F3', padding: '12px 24px' }}>
        <BannerAd position="top" />
      </div>

      <GoldDivider />

      {/* ══════════════════════════════════════════
          4 CATEGORY CARDS — 3D Hover
      ══════════════════════════════════════════ */}
      <section style={{ background: '#F8F7F3', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Income Categories</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(26px,4vw,42px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Choose your earning path</h2>
              <p style={{ fontSize: 15, color: '#6B7280', marginTop: 10, maxWidth: 500, margin: '10px auto 0', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Four proven income streams. Pick the one that fits your lifestyle and goals.</p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 22 }}>
            {CATEGORIES.map((cat, idx) => {
              const nc = NICHE_COLORS[cat.slug] || { border: G, bg: '#FEF9ED', text: '#8B6A1A' }
              return (
                <Reveal key={cat.slug} className={`reveal stagger-${idx + 1}`}>
                  <Card3D>
                    <div style={{ background: '#fff', border: `1.5px solid ${nc.border}25`, borderRadius: 18, padding: 30, position: 'relative', overflow: 'hidden', height: '100%' }}>
                      {/* Decorative corner */}
                      <div style={{ position: 'absolute', top: 0, right: 0, width: 90, height: 90, background: `${nc.border}0F`, borderRadius: '0 0 0 90px' }} />
                      {/* Category color bar */}
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${nc.border}, ${nc.border}44)`, borderRadius: '18px 18px 0 0' }} />

                      <div style={{ fontSize: 42, marginBottom: 14, display: 'block' }}>{cat.icon}</div>
                      <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 20, fontWeight: 800, marginBottom: 8, color: '#0A0A0F', letterSpacing: '-0.01em' }}>{cat.label}</h3>
                      <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65, marginBottom: 18, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{cat.description?.substring(0, 100)}…</p>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/category/${cat.slug}`}
                          style={{ flex: 1, textAlign: 'center', background: nc.bg, color: nc.text, padding: '10px 12px', borderRadius: 9, textDecoration: 'none', fontWeight: 700, fontSize: 13, border: `1px solid ${nc.border}35`, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                          Free Guides
                        </Link>
                        <a href={cat.affiliateLink} target="_blank" rel="noopener"
                          style={{ flex: 1, textAlign: 'center', background: '#0A0A0F', color: G, padding: '10px 12px', borderRadius: 9, textDecoration: 'none', fontWeight: 700, fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                          Get Product →
                        </a>
                      </div>
                    </div>
                  </Card3D>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* ══════════════════════════════════════════
          COMPARISON TABLE — Premium Dark
      ══════════════════════════════════════════ */}
      <section className="dark-premium-bg" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Compare Methods</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(24px,4vw,38px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>Which earning method fits you?</h2>
            </div>
          </Reveal>

          <Reveal className="reveal-scale">
            <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,168,76,0.15)', borderRadius: 20, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
                  <thead>
                    <tr style={{ background: 'rgba(201,168,76,0.08)' }}>
                      <th style={{ textAlign: 'left', padding: '14px 18px', color: G, fontSize: 12, fontFamily: 'Space Grotesk, sans-serif', letterSpacing: 1, textTransform: 'uppercase', fontWeight: 600 }}>Method</th>
                      {['Return','Risk','Time to Start','Action'].map(h => (
                        <th key={h} style={{ padding: '14px 18px', color: '#9CA3AF', fontSize: 12, fontFamily: 'Space Grotesk, sans-serif', letterSpacing: 1, textTransform: 'uppercase', fontWeight: 600, textAlign: 'center' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {earningMethods.map((m, i) => (
                      <tr key={m.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                        <td style={{ padding: '13px 18px', fontSize: 14, color: '#fff', fontWeight: 600, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{m.label}</td>
                        <td style={{ padding: '13px 18px', fontSize: 13, color: m.return === 'V.High' ? '#10B981' : '#F0D080', textAlign: 'center', fontWeight: 700 }}>{m.return}</td>
                        <td style={{ padding: '13px 18px', fontSize: 13, color: m.risk === 'Low' ? '#10B981' : '#F59E0B', textAlign: 'center' }}>{m.risk}</td>
                        <td style={{ padding: '13px 18px', fontSize: 13, color: '#9CA3AF', textAlign: 'center', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{m.time}</td>
                        <td style={{ padding: '13px 18px', textAlign: 'center' }}>
                          <a href={m.link} target="_blank" rel="noopener" className="btn-glow"
                            style={{ background: G, color: '#0A0A0F', padding: '7px 16px', borderRadius: 7, textDecoration: 'none', fontWeight: 800, fontSize: 12, fontFamily: 'Plus Jakarta Sans, sans-serif', display: 'inline-block' }}>
                            {m.cta}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FEATURED BLOG POSTS — Scroll Reveal Cards
      ══════════════════════════════════════════ */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Free Guides</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(24px,4vw,38px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Start learning today — for free</h2>
              <p style={{ fontSize: 15, color: '#6B7280', marginTop: 10, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Beginner-friendly. Plain English. No jargon.</p>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 22 }}>
            {featured.map((post, idx) => (
              <Reveal key={post.slug} className={`reveal stagger-${idx + 1}`}>
                <Card3D>
                  <Link to={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none', background: '#F8F7F3', border: '1px solid #E5E7EB', borderRadius: 16, padding: 26, height: '100%' }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
                      <span style={{ background: '#0A0A0F', color: G, fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'Space Grotesk, sans-serif' }}>{post.category || 'Guide'}</span>
                      {post.readTime && <span style={{ fontSize: 11, color: '#9CA3AF', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{post.readTime} read</span>}
                    </div>
                    <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 17, fontWeight: 700, color: '#0A0A0F', marginBottom: 8, lineHeight: 1.35, letterSpacing: '-0.01em' }}>{post.title}</h3>
                    <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65, marginBottom: 14, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{post.excerpt}</p>
                    <span style={{ fontSize: 13, color: G, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Read free guide <span style={{ transition: 'transform 0.2s' }}>→</span></span>
                  </Link>
                </Card3D>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/blog" className="btn-glow" style={{ display: 'inline-block', background: '#0A0A0F', color: G, padding: '13px 32px', borderRadius: 10, textDecoration: 'none', fontSize: 15, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif', border: `1px solid ${G}33` }}>
              View All Free Guides →
            </Link>
          </Reveal>
        </div>
      </section>

      <GoldDivider />

      {/* ══════════════════════════════════════════
          TRUST / TESTIMONIALS — Glass Cards
      ══════════════════════════════════════════ */}
      <section className="dark-premium-bg" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Why Trust Us</p>
              <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(24px,4vw,38px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>Real students. Real results.</h2>
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20, marginBottom: 52 }}>
            {[
              { text: '"I went from zero crypto knowledge to making my first $200 in staking rewards within 3 weeks. CryptoEdge guides made it so simple."', name: 'Ahmed K.', loc: 'Lahore', stars: 5 },
              { text: '"I tried 5 YouTube channels and was still confused. One blog post here explained Binance P2P better than anything I had ever seen."', name: 'Fatima R.', loc: 'Dubai', stars: 5 },
              { text: '"The affiliate marketing guide helped me set up my first passive income stream in a weekend. Already made $340 in commissions this month."', name: 'James O.', loc: 'London', stars: 5 },
            ].map((r, i) => (
              <Reveal key={i} className={`reveal stagger-${i + 1}`}>
                <Card3D dark>
                  <div className="glass" style={{ borderRadius: 16, padding: 24, height: '100%' }}>
                    <div style={{ color: G, fontSize: 15, marginBottom: 10, letterSpacing: 2 }}>{'★'.repeat(r.stars)}</div>
                    <p style={{ fontSize: 14, color: '#D1D5DB', lineHeight: 1.75, marginBottom: 14, fontStyle: 'italic', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>"{r.text}"</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: G, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: '#0A0A0F', fontFamily: 'Bricolage Grotesque, sans-serif' }}>{r.name[0]}</div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{r.name}</p>
                        <p style={{ fontSize: 11, color: '#6B7280', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{r.loc}</p>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </Reveal>
            ))}
          </div>

          {/* Trust badges */}
          <Reveal>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              {['✅ Independent Reviews', '🔒 No Paid Placements', '📖 Beginner-First', '🌍 12,000+ Students', '⭐ 4.9/5 Rated'].map(b => (
                <span key={b} className="glass-gold" style={{ fontSize: 13, color: '#F0D080', padding: '8px 18px', borderRadius: 100, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}>{b}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LEAD FORM INLINE
      ══════════════════════════════════════════ */}
      <section style={{ padding: '64px 24px', background: '#F8F7F3' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <Reveal>
            <InlineLeadForm />
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          BOTTOM CTA — Glowing Gold
      ══════════════════════════════════════════ */}
      <section style={{ position: 'relative', background: '#0A0A0F', padding: '80px 24px', textAlign: 'center', overflow: 'hidden' }}>
        {/* Glow background */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
          <Reveal>
            <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: G, marginBottom: 14, fontFamily: 'Space Grotesk, sans-serif' }}>✦ Start Today</p>
            <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: 'clamp(26px,5vw,46px)', fontWeight: 800, color: '#fff', marginBottom: 14, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Ready to start your<br /><span className="gradient-text">earning journey?</span>
            </h2>
            <p style={{ fontSize: 16, color: '#9CA3AF', marginBottom: 36, fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1.7 }}>
              Join 12,000+ students who are already learning and earning with our recommended systems.
            </p>
            <a href={generateAffiliateLink('cryptoCourse','home','bottom_cta')} target="_blank" rel="noopener"
              className="btn-glow"
              style={{ display: 'inline-block', background: G, color: '#0A0A0F', padding: '18px 42px', borderRadius: 12, textDecoration: 'none', fontWeight: 800, fontSize: 17, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 14 }}>
              🚀 Get The Crypto Course — $47
            </a>
            <p style={{ fontSize: 12, color: '#4B5563', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>30-day money-back guarantee · Instant access · No subscription ever</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
