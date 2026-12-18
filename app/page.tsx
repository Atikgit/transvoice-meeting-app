import Link from 'next/link'
import { BRAND } from '@/lib/brand'

export const metadata = { title: 'TransVoice Meet — Home' }

/**
 * Minimal landing / redirect page.  Renders real HTML with <a> links for
 * crawlers (fixes the Ahrefs "page has no outgoing links" error), then
 * uses a client-side meta-refresh to send real users to /dashboard.
 */
export default function Home() {
  return (
    <>
      {/* Client-side redirect for real visitors (immediate) */}
      <meta httpEquiv="refresh" content="0;url=/dashboard" />

      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0b0e16] px-4 text-center">
        <h1 className="text-2xl font-bold text-white">{BRAND.name}</h1>
        <p className="mt-3 text-slate-400">{BRAND.description}</p>
        <nav className="mt-6 flex gap-4 text-sm">
          <Link
            href="/login"
            className="rounded-lg bg-cyan-600 px-5 py-2.5 font-medium text-white hover:bg-cyan-500 transition-colors"
          >
            Sign in
          </Link>
          <a
            href="https://transvoice.ai"
            className="rounded-lg border border-white/10 px-5 py-2.5 font-medium text-slate-300 hover:border-white/20 transition-colors"
          >
            Learn more
          </a>
        </nav>
      </main>
    </>
  )
}
