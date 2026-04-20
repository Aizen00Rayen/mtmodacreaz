export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img 
        src="/logo-mt.png" 
        alt="MT Moda Creaz Logo" 
        className={`object-contain ${className}`}
        style={{ mixBlendMode: 'screen' }}
      />
    </div>
  )
}
