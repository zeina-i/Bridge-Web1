function Icon({ name, size = 18, className = '' }: { name: string; size?: number; className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}images/${name}.svg`} alt="" width={size} height={size} className={`shrink-0 ${className}`} />
}

export default Icon
