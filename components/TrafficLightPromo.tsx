const PRIMARY_LINK = {
  label: "🚦 AI툴 유튜브 신호등",
  href: "https://nadoo-traffic-ai.vercel.app",
};

const SECONDARY_LINK = {
  label: "IT리뷰 신호등",
  href: "https://nadoo-traffic-it.vercel.app",
};

const TOPIC_CHIPS = [
  { label: "부동산", href: "https://nadoo-traffic-realestate.vercel.app" },
  { label: "코인", href: "https://nadoo-traffic-coin.vercel.app" },
];

const linkClass =
  "transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

/** 자사 유튜브 신호등 교차 안내. 광고가 아니므로 스폰서 표기를 붙이지 않습니다. */
export function TrafficLightPromo({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="나두 유튜브 신호등" className={`mb-6 text-left${className ? ` ${className}` : ""}`}>
      <div className="rounded-lg border border-gray-800 bg-gray-950 px-4 py-3">
        <p className="text-[11px] leading-5 text-gray-500">
          유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <a
            href={PRIMARY_LINK.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm text-gray-200 ${linkClass}`}
          >
            {PRIMARY_LINK.label}
          </a>
          <a
            href={SECONDARY_LINK.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-xs text-gray-400 ${linkClass}`}
          >
            {SECONDARY_LINK.label}
          </a>
          <span aria-hidden="true" className="hidden text-gray-700 sm:inline">
            ·
          </span>
          {TOPIC_CHIPS.map((chip) => (
            <a
              key={chip.href}
              href={chip.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full border border-gray-800 px-2 py-0.5 text-[11px] text-gray-500 hover:border-gray-600 ${linkClass}`}
            >
              {chip.label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
