import type { ReactNode } from 'react'
import Button from './Button'

function PageLayout({ title, backTo, backText, children }: {
  title: string
  backTo?: string
  backText?: string
  children: ReactNode
}) {
  return (
    <main aria-label={title} className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-3 sm:p-4">
      {backTo && <Button to={backTo} text={backText} icon="arrow-right" className="self-start bg-[#292839]! text-[#e3e0f7]!" />}
      {children}
    </main>
  )
}

export default PageLayout
