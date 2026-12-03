import type { ReactNode } from "react"
export function AuthLayout({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh md:grid-cols-5">
      <section className="flex flex-col gap-4 p-6 md:col-span-3 md:justify-end md:p-12">
        <h1 className="font-heading text-4xl leading-[1.1] font-bold tracking-[-0.03em] md:text-[3.5rem]">{title}</h1>
        <p className="max-w-md text-muted">{text}</p>
      </section>
      <section className="flex items-center p-6 md:col-span-2 md:border-l md:border-line md:p-12">
        <div className="w-full border border-muted p-5 shadow-hard">{children}</div>
      </section>
    </main>
  )
}
