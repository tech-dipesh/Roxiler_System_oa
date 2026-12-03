import { Link } from "react-router"
import { buttonStyle } from "@/ui/controls"
export default function ErrorPage() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-4 p-6 md:p-12">
      <h1 className="font-heading text-4xl font-bold tracking-[-0.03em]">This page could not be found</h1>
      <p className="max-w-md text-muted">The link may be wrong, or something broke on our side. Go back to the start and try again.</p>
      <Link to="/" className={buttonStyle("primary")}>Back to start</Link>
    </main>
  )
}
