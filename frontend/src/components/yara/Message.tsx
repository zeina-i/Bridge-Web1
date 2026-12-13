interface MessageProps {
  type?: 'success' | 'error';
  children: string;
}

function Message({ type = 'success', children }: MessageProps) {
  if (!children) return null;
  const colors = {
    success: 'border-green-500/40 bg-green-900/30 text-green-200',
    error: 'border-red-500/40 bg-red-900/30 text-red-200'
  };
  return <div role={type === 'error' ? 'alert' : 'status'} className={`my-3 rounded-xl border p-3 ${colors[type]}`}>
    {children}
  </div>;
}
export default Message;
