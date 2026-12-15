export function RoyaltySearch() {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
      <div className="relative flex-1">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          aria-hidden="true"
          className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-secondary"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="text"
          placeholder="Artist name or Spotify link"
          aria-label="Artist name or Spotify link"
          className="h-12 w-full rounded border border-line bg-surface pl-11 pr-4 text-[15px] placeholder:text-fg-secondary focus:border-fg/30 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="h-12 rounded bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        Find my royalties
      </button>
    </form>
  )
}
