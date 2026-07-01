/** Eyebrow — small uppercase label above headings */
const Eyebrow = ({ children, className = '' }) => (
  <span
    className={className}
    style={{
      display:       'inline-flex',
      alignItems:    'center',
      gap:           '8px',
      fontFamily:    '"Space Mono", monospace',
      fontSize:      '11px',
      fontWeight:    700,
      letterSpacing: '0.10em',
      textTransform: 'uppercase',
      color:         '#F5C20A',
      marginBottom:  '16px',
    }}
  >
    <span style={{
      width: '5px', height: '5px',
      borderRadius: '50%',
      background: '#F5C20A',
      boxShadow: '0 0 6px rgba(245,194,10,0.8)',
    }} />
    {children}
  </span>
)

export default Eyebrow
