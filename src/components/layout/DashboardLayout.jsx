/**
 * Main layout wrapper for dashboard pages.
 */
function DashboardLayout({ title = 'Crypto Dashboard', children }) {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_35%)]" />

      <header className="relative sticky top-0 z-30 border-b border-slate-800/80 bg-slate-900/75 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-3 py-3.5 sm:px-6 sm:py-5">
          <h1 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-2xl">{title}</h1>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}

export default DashboardLayout;
