/**
 * Navbar — pure black premium + active section tracking
 *
 * Active section detected via scroll-position comparison.
 * Nav links get a yellow dot + brighter color when their section is in view.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation }          from 'react-router-dom'
import { motion, AnimatePresence }    from 'framer-motion'
import { NAV_LINKS }                  from '@constants'

const SECTION_IDS = ['work', 'process', 'about']

const Navbar = () => {
  const [scrolled,       setScrolled]       = useState(false)
  const [menuOpen,       setMenuOpen]       = useState(false)
  const [activeSection,  setActiveSection]  = useState('')
  const location  = useLocation()
  const savedY    = useRef(0)

  /* ── Scroll state + active section ─────────────────────────────── */
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 12)

      // Mark the section whose top is at or above the fold (+80px offset for nav)
      const y = window.scrollY + 90
      let current = ''
      SECTION_IDS.forEach(id => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  /* iOS scroll lock when mobile menu is open */
  useEffect(() => {
    if (menuOpen) {
      savedY.current = window.scrollY
      Object.assign(document.body.style, { position:'fixed', top:`-${savedY.current}px`, left:'0', right:'0', width:'100%', overflow:'hidden' })
    } else {
      const y = savedY.current
      Object.assign(document.body.style, { position:'', top:'', left:'', right:'', width:'', overflow:'' })
      if (y) window.scrollTo({ top: y, behavior: 'instant' })
    }
    return () => Object.assign(document.body.style, { position:'', top:'', left:'', right:'', width:'', overflow:'' })
  }, [menuOpen])

  return (
    <header style={{
      position:'fixed', top:0, left:0, right:0, zIndex:200, height:'68px',
      background: scrolled ? 'rgba(0,0,0,0.94)' : '#000',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'border-color .3s, background .3s',
    }}>
      <div style={{
        height:'100%', display:'flex', alignItems:'center', justifyContent:'space-between',
        maxWidth:'var(--maxw)', margin:'0 auto', padding:'0 clamp(16px,4vw,28px)',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display:'flex', alignItems:'center', flexShrink:0 }}>
          <img src="/assets/logo.png" alt="Stupidesigner" style={{ height:'38px', width:'auto', display:'block' }} />
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" style={{ display:'none', alignItems:'center', gap:'36px' }}>
          {NAV_LINKS.map(link => {
            const isHash      = link.href.includes('#')
            const sectionId   = link.href.replace('/#', '')
            const isActive    = isHash ? activeSection === sectionId : location.pathname.startsWith(link.href)
            const Tag         = isHash ? 'a' : Link
            const linkProps   = isHash ? { href: link.href } : { to: link.href }
            return (
              <Tag
                key={link.label}
                {...linkProps}
                style={{
                  position:'relative', display:'flex', alignItems:'center', gap:'6px',
                  fontSize:'15px', fontWeight: isActive ? 600 : 500,
                  fontFamily:'"Inter",sans-serif', letterSpacing:'-0.01em',
                  color: isActive ? '#F5F5F7' : 'rgba(255,255,255,0.55)',
                  textDecoration:'none', paddingBottom:'3px',
                  transition:'color .2s ease',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
              >
                {/* Active yellow dot */}
                {isActive && (
                  <motion.span
                    layoutId="nav-dot"
                    style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#FFD400', flexShrink:0, boxShadow:'0 0 8px rgba(255,212,0,0.7)' }}
                    transition={{ type:'spring', stiffness:400, damping:30 }}
                  />
                )}
                {link.label}
                {/* Hover underline */}
                <span style={{
                  position:'absolute', bottom:0, left:0, right:0, height:'1px',
                  background:'linear-gradient(90deg,#FFD400,rgba(255,212,0,.3))',
                  transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin:'left',
                  transition:'transform .22s ease',
                  borderRadius:'1px',
                }} />
              </Tag>
            )
          })}

          <motion.a
            href="/#contact"
            whileHover={{ scale:1.03, boxShadow:'0 6px 24px rgba(255,212,0,0.4)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              display:'inline-flex', alignItems:'center', gap:'6px',
              fontFamily:'"Inter",sans-serif', fontWeight:700, fontSize:'14px',
              letterSpacing:'-0.01em', color:'#000', background:'#FFD400',
              padding:'9px 20px', borderRadius:'999px', textDecoration:'none',
              transition:'background .18s',
            }}
            onMouseEnter={e => e.currentTarget.style.background='#FFE566'}
            onMouseLeave={e => e.currentTarget.style.background='#FFD400'}
          >
            Start a project <span style={{ fontSize:'12px' }}>↗</span>
          </motion.a>
        </nav>

        {/* Burger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="nav-burger-btn"
          style={{ display:'flex', flexDirection:'column', gap:'5px', alignItems:'center', justifyContent:'center', background:'transparent', border:'none', cursor:'pointer', padding:'8px', borderRadius:'8px', WebkitTapHighlightColor:'transparent' }}
        >
          {[0,1,2].map(i => (
            <motion.span key={i}
              animate={i===0?(menuOpen?{rotate:45,y:7}:{rotate:0,y:0}):i===1?(menuOpen?{opacity:0,x:-6}:{opacity:1,x:0}):(menuOpen?{rotate:-45,y:-7}:{rotate:0,y:0})}
              transition={{ duration:.2 }}
              style={{ display:'block', width:'20px', height:'1.5px', background:'#fff', borderRadius:'2px' }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav key="mob"
            initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
            transition={{ duration:.18, ease:'easeOut' }}
            style={{ position:'absolute', top:'68px', left:0, right:0, background:'#000', borderBottom:'1px solid rgba(255,255,255,0.07)', padding:'8px 0 20px' }}
          >
            {NAV_LINKS.map((link, i) => {
              const isHash     = link.href.includes('#')
              const sectionId  = link.href.replace('/#', '')
              const isActive  = isHash ? activeSection === sectionId : location.pathname.startsWith(link.href)
              const MTag       = isHash ? motion.a : motion(Link)
              const mLinkProps = isHash ? { href: link.href } : { to: link.href }
              return (
                <MTag key={link.label} {...mLinkProps}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
                  transition={{ duration:.15, delay:i*.04 }}
                  style={{
                    display:'flex', alignItems:'center', gap:'8px',
                    padding:'14px clamp(16px,4vw,28px)',
                    fontSize:'16px', fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#FFD400' : 'rgba(255,255,255,0.65)',
                    borderBottom:'1px solid rgba(255,255,255,0.05)',
                    textDecoration:'none', transition:'color .15s',
                  }}
                >
                  {isActive && <span style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#FFD400', flexShrink:0 }} />}
                  {link.label}
                </MTag>
              )
            })}
            <div style={{ padding:'16px clamp(16px,4vw,28px) 0' }}>
              <a href="/#contact" onClick={() => setMenuOpen(false)}
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'6px', fontFamily:'"Inter",sans-serif', fontWeight:700, fontSize:'15px', color:'#000', background:'#FFD400', padding:'13px 24px', borderRadius:'999px', textDecoration:'none' }}
              >
                Start a project ↗
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
