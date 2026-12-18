/**
 * Minimal SSR footer with real <a> tags so crawlers (Ahrefs, Google)
 * always find outgoing links, even on pages whose main content is
 * client-rendered.  Keeps the dark-theme aesthetic of the app.
 */
export function SeoFooter() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0b0e16] py-4 text-center text-xs text-slate-500">
      <nav className="flex items-center justify-center gap-4">
        <a
          href="https://transvoice.ai"
          className="hover:text-slate-300 transition-colors"
        >
          TransVoice AI
        </a>
        <span className="text-white/10">|</span>
        <a
          href="/login"
          className="hover:text-slate-300 transition-colors"
        >
          Sign in
        </a>
        <span className="text-white/10">|</span>
        <a
          href="https://transvoice.ai/meeting-translator.html"
          className="hover:text-slate-300 transition-colors"
        >
          Meeting Translator
        </a>
      </nav>
      <p className="mt-2 text-slate-600">&copy; {new Date().getFullYear()} TransVoice AI</p>
    </footer>
  )
}
