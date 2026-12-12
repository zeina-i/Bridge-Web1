import type { ReactNode } from 'react'
import Button from './Button'
import Footer from './Footer'
import Navbar from './Navbar'

function PageLayout({ title, backTo, backText, children }: {
  title: string
  backTo?: string
  backText?: string
  children: ReactNode
}) {
  return (
    <div dir="rtl" lang="ar" className="flex min-h-screen flex-col bg-[#121221] text-[#e3e0f7]">
      <Navbar pageName={title} />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-3 sm:p-4">
        {backTo && <Button to={backTo} text={backText} icon="arrow-right" className="self-start bg-[#292839]! text-[#e3e0f7]!" />}
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default PageLayout
