import { motion } from 'framer-motion'
import SectionHead from '@components/common/SectionHead'
import { PROCESS_STEPS } from '@constants'

const ProcessSection = () => (
  <section id="process" style={{ padding:'clamp(60px,9vw,104px) 0', background:'var(--bg-base)' }}>
    <div style={{ maxWidth:'var(--maxw)', margin:'0 auto', padding:'0 clamp(16px,4vw,32px)' }}>
      <SectionHead
        title="Working together is the easy part"
        subtitle="Send me the gist, get directions back fast. No hand-holding required."
      />
      <div className="process-grid-responsive">
        {PROCESS_STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity:0, y:32 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, margin:'-40px' }}
            transition={{ duration:0.52, delay: i * 0.12, ease:[0.22,1,0.36,1] }}
            whileHover={{ y:-4, transition:{ duration:0.22 } }}
            style={{
              padding:'24px 22px', borderRadius:'14px',
              background:'rgba(255,255,255,0.03)', border:'1px solid var(--b1)',
              position:'relative', overflow:'hidden', cursor:'default',
            }}
          >
            {/* Watermark number */}
            <div style={{ position:'absolute', top:'-10px', right:'-4px', fontFamily:'"Syne",sans-serif', fontWeight:800, fontSize:'88px', color:'rgba(255,212,0,0.04)', lineHeight:1, pointerEvents:'none', userSelect:'none', letterSpacing:'-0.04em' }}>
              {step.number}
            </div>

            {/* Yellow top line */}
            <motion.div
              initial={{ scaleX:0 }}
              whileInView={{ scaleX:1 }}
              viewport={{ once:true }}
              transition={{ duration:0.6, delay: i * 0.12 + 0.2 }}
              style={{ height:'2px', background:'linear-gradient(90deg,#FFD400,rgba(255,212,0,0.3))', borderRadius:'2px', marginBottom:'20px', transformOrigin:'left' }}
            />

            <span style={{ fontFamily:'"Space Mono",monospace', fontSize:'11px', color:'#FFD400', letterSpacing:'0.12em' }}>
              {step.number}
            </span>
            <h3 style={{ fontFamily:'"Syne",sans-serif', fontWeight:800, fontSize:'clamp(17px,1.5vw,20px)', marginTop:'10px', marginBottom:'8px', letterSpacing:'-0.02em', color:'#F5F5F7' }}>
              {step.title}
            </h3>
            <p style={{ fontSize:'14.5px', color:'rgba(255,255,255,0.45)', lineHeight:1.65 }}>
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default ProcessSection
