

function Button({text,type = 'button', className = ''}: { text: string , type ?: 'button' | 'submit' | 'reset' , className ?: string }) {
  return (
    <button type={type} 
    className={`rounded-lg bg-[#d7baff] px-4 py-2 text-sm font-semibold text-[#411478] transition-opacity hover:opacity-90 ${className}`}>
      {text}
    </button>
  )
}

export default Button
