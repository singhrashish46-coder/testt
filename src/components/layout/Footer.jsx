import { Link } from 'react-router-dom'
import { NAV_LINKS, BRAND } from '@constants'

const Footer = () => (
  <footer style={{ borderTop:'1px solid rgba(255,255,255,0.07)', padding:'clamp(36px,5vw,52px) 0 clamp(40px,5vw,56px)', background:'#000' }}>
    <div style={{ maxWidth:'var(--maxw)', margin:'0 auto', padding:'0 clamp(16px,4vw,32px)' }}>
      <div className="footer-top" style={{ display:'flex', justifyContent:'space-between', alignItems:'start', gap:'32px', flexWrap:'wrap', marginBottom:'clamp(32px,4vw,48px)' }}>
        <div>
          <Link to="/" className="brand-wordmark font-display font-extrabold" style={{ fontSize:'22px', letterSpacing:'-0.02em', textDecoration:'none' }}>
            <span className="brand-s">S</span><span style={{ color:'#fff' }}>tupidesigner</span>
          </Link>
          <p style={{ fontFamily:'"Space Mono",monospace', fontSize:'12px', color:'rgba(255,255,255,0.35)', marginTop:'8px' }}>{BRAND.tagline}</p>
        </div>
        <nav className="footer-nav" style={{ display:'flex', gap:'8px 28px', flexWrap:'wrap', alignItems:'center' }}>
          {[...NAV_LINKS, {label:'Contact', href:'/#contact'}].map(link => (
            <a key={link.label} href={link.href} style={{ fontSize:'14px', fontWeight:500, color:'rgba(255,255,255,0.42)', transition:'color 0.18s' }}
              onMouseEnter={e=>e.currentTarget.style.color='#FFD400'}
              onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.42)'}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:'24px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
        <p style={{ fontFamily:'"Space Mono",monospace', fontSize:'11px', color:'rgba(255,255,255,0.25)' }}>
          © {BRAND.year} {BRAND.name} · {BRAND.location}
        </p>
        <p style={{ fontFamily:'"Space Mono",monospace', fontSize:'11px', color:'rgba(255,255,255,0.2)' }}>
          Stupid name. Smart design.
        </p>
      </div>
    </div>
  </footer>
)

export default Footer
