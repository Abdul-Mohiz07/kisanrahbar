// Simple logo component. Replace /logo.jpeg with official logo later.
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#home" className={`flex items-center gap-3 ${className}`}>
      <img
        src="/logo.jpeg"
        alt="KisanRahbar logo"
        className="h-10 w-10 rounded-full object-cover ring-2 ring-white/40"
      />
      <div className="leading-tight">
        <div className="font-display text-lg font-bold text-white">KisanRahbar</div>
        <div className="font-urdu text-xs text-gold">کسان رہبر</div>
      </div>
    </a>
  )
}