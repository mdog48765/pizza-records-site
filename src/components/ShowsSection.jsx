import { useEffect, useState } from "react";
import shows from "../shows.json";

const showDateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeZone: "UTC",
});

const venueDateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const ticketButtonClass =
  "inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold";

function getVenueDate() {
  const parts = venueDateFormat.formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  return `${year}-${month}-${day}`;
}

/** @param {string} flyer */
function getFlyerUrl(flyer) {
  const path = flyer.trim();
  if (/^https?:\/\//i.test(path)) return path;

  const publicPath = path.includes("/")
    ? path.replace(/^\/?(?:public\/)?/, "")
    : `shows/${path}`;
  return `${import.meta.env.BASE_URL}${publicPath}`;
}

/** @param {{ show: (typeof shows)[number] & { ticketUrl?: string | null }, showTickets?: boolean }} props */
function ShowCard({ show, showTickets = false }) {
  const ticketUrl = show.ticketUrl?.trim();

  return (
    <article className="grid gap-8 md:grid-cols-2 md:items-start">
      <img
        src={getFlyerUrl(show.flyer)}
        alt={`${show.title} event flyer`}
        className="w-full max-w-xs rounded-2xl border border-red-900 shadow-lg"
        loading="lazy"
      />

      <div className="space-y-4">
        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
          {show.title}
        </h3>

        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm text-slate-300">
          <dt className="font-semibold text-slate-50">Date</dt>
          <dd>
            <time dateTime={show.date}>{showDateFormat.format(new Date(show.date))}</time>
          </dd>
          <dt className="font-semibold text-slate-50">Time</dt>
          <dd>{show.time}</dd>
          <dt className="font-semibold text-slate-50">Cost</dt>
          <dd>{show.cost}</dd>
          <dt className="font-semibold text-slate-50">Ages</dt>
          <dd>{show.ageRequirement}</dd>
        </dl>

        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
          {show.details}
        </p>

        {showTickets && (ticketUrl ? (
          <a
            href={ticketUrl}
            target="_blank"
            rel="noreferrer"
            className={`${ticketButtonClass} border-yellow-400 bg-black/90 text-yellow-300 hover:bg-yellow-400 hover:text-black transition-colors`}
          >
            Buy Tickets
          </a>
        ) : (
          <button
            type="button"
            disabled
            className={`${ticketButtonClass} cursor-not-allowed border-slate-700 bg-slate-900 text-slate-400`}
          >
            Tickets at the Door Only
          </button>
        ))}
      </div>
    </article>
  );
}

export function ShowsSection() {
  const [today, setToday] = useState(getVenueDate);

  useEffect(() => {
    const refreshDate = () => setToday(getVenueDate());
    const timer = window.setInterval(refreshDate, 60_000);
    window.addEventListener("focus", refreshDate);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  const upcomingShows = shows.filter((show) => show.date >= today);
  const previousShows = shows
    .filter((show) => show.date < today)
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 md:px-6 md:py-16">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Live Shows at Pizza Records
        </h2>
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          Pizza Records hosts live shows in the shop, featuring local and touring
          bands. You can check out the flyers for these events below!
        </p>
      </div>

      {upcomingShows.length > 0 ? (
        <div className="space-y-10">
          {upcomingShows.map((show) => <ShowCard key={show.id} show={show} showTickets />)}
        </div>
      ) : (
        <p className="text-sm text-slate-300 sm:text-base">No shows are scheduled right now.</p>
      )}

      {previousShows.length > 0 && (
        <section aria-labelledby="previous-shows" className="space-y-6 border-t border-red-900/60 pt-8">
          <h2 id="previous-shows" className="text-2xl font-semibold tracking-tight md:text-3xl">
            Previous Shows
          </h2>

          <div className="space-y-10">
            {previousShows.map((show) => <ShowCard key={show.id} show={show} />)}
          </div>
        </section>
      )}
    </div>
  );
}
