import React from "react";

type SupportCardProps = {
  current: number;
  goal: number;
  onSupportClick?: () => void;
};

const SupportCard: React.FC<SupportCardProps> = ({ current, goal, onSupportClick }) => {
  const safeGoal = goal <= 0 ? 1 : goal;
  const pct = Math.min(100, Math.max(0, Math.round((current / safeGoal) * 100)));

  const formatMoney = (n: number) =>
    n.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  const dollarsToArtists = current * (4 / 5.5); // assuming $4 of $5.50 goes to artists

  return (
    <div className="w-full max-w-sm rounded-3xl bg-[#f4f5f7] p-5 shadow-sm">
      {/* Headline */}
      <div className="flex flex-col gap-1">
        <span className="text-2xl font-semibold text-[#101828]">
          {formatMoney(current)} of {formatMoney(goal)}
        </span>
        <span className="text-xs text-[#667085]">monthly goal for campus artists</span>
      </div>

      {/* Progress bar */}
      <div
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#e5e7eb]"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-[#145239]"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* CTA */}
      <button
        onClick={onSupportClick}
        className="mt-5 w-full rounded-3xl bg-[#145239] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#0f3f2b]"
      >
        Support now
      </button>

      <p className="mt-2 text-[11px] text-[#667085]">
        Superfan memberships power this total. So far, roughly {formatMoney(dollarsToArtists)} is
        flowing directly to "[School Name]" artists.
      </p>

      {/* Share section */}
      <div className="mt-5 text-center text-sm text-[#667085]">Share this league</div>

      <div className="mt-3 flex items-center justify-between px-2">
        {["Facebook", "Messenger", "X", "Email"].map((label) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 text-xs text-[#344054]"
          >
            <button
              aria-label={`Share on ${label}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"
            >
              <span className="text-[18px]">
                {label === "Facebook" && "f"}
                {label === "Messenger" && "💬"}
                {label === "X" && "𝕏"}
                {label === "Email" && "✉️"}
              </span>
            </button>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const BeamTag: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/80 backdrop-blur">
    {label}
  </span>
);

const StatsPill: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left shadow-sm backdrop-blur">
    <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">{label}</span>
    <span className="mt-1 text-lg font-semibold text-white">{value}</span>
  </div>
);

const FeatureCard: React.FC<{ title: string; body: string }> = ({ title, body }) => (
  <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-5 shadow-sm backdrop-blur">
    <h3 className="text-sm font-semibold tracking-wide text-white">{title}</h3>
    <p className="text-sm text-white/70">{body}</p>
  </div>
);

const FeedItem: React.FC<{ artist: string; time: string; text: string }> = ({
  artist,
  time,
  text,
}) => (
  <div className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 backdrop-blur">
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
      {artist
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 3)}
    </div>
    <div className="flex-1">
      <div className="mb-1 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-white/50">
        <span>{artist}</span>
        <span>{time}</span>
      </div>
      <p>{text}</p>
    </div>
  </div>
);

const mockArtists = [
  {
    name: "Maya Alvarez",
    genre: "Alt R&B",
    stage: "Developing",
    status: "Top 10 • Season 2",
  },
  {
    name: "Jalen Park",
    genre: "Indie Pop",
    stage: "Aspiring",
    status: "On the Board",
  },
  {
    name: "Nova Kai",
    genre: "Electronic",
    stage: "Emerging",
    status: "Top 5 • Campus",
  },
  {
    name: "Skylar Rhodes",
    genre: "Alt Rock",
    stage: "Aspiring",
    status: "New this Season",
  },
];

const mockFeed = [
  {
    artist: "Maya Alvarez",
    time: "2h ago",
    text: "Maya just broke into the Top 10 on the Beam Charts for Season 2.",
  },
  {
    artist: "Nova Kai",
    time: "Yesterday",
    text: 'New single "Dorm Room Skyline" just entered the Campus League.',
  },
  {
    artist: "Campus Team [School]",
    time: "2 days ago",
    text: "[School] climbed to #3 in the national Beam Campus League.",
  },
  {
    artist: "Jalen Park",
    time: "3 days ago",
    text: "Superfans unlocked a live listening session for Jalen's next release.",
  },
];

const BeamCampusEditionPage: React.FC = () => {
  const schoolName = "[School Name]"; // TODO: pull from route / props

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050816] via-[#050816] to-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        {/* HERO */}
        <header className="grid gap-10 md:grid-cols-[1.7fr,1.3fr] md:items-center">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <BeamTag label="Beam Campus Edition" />
              <BeamTag label="Music League" />
            </div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {schoolName} Music League
            </h1>
            <p className="mt-4 max-w-xl text-sm text-white/70 sm:text-base">
              The official emerging-music league for {schoolName}. Student-artists compete in Beam
              Chart Seasons. Superfans decide who breaks through.
            </p>

            {/* Stats Row */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <StatsPill label="Campus Artists" value="24 this season" />
              <StatsPill label="Superfans" value="1,042 backing the team" />
              <StatsPill label="League Rank" value="#3 in Beam Campus" />
            </div>
          </div>

          {/* Hero side card */}
          <div className="relative mt-6 md:mt-0">
            <SupportCard
              current={3455}
              goal={4100}
              onSupportClick={() => {
                // TODO: hook up checkout / modal
                console.log("Support clicked");
              }}
            />
          </div>
        </header>

        {/* ARTIST ROSTER */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                Meet the {schoolName} Campus Artists
              </h2>
              <p className="mt-1 text-sm text-white/65">
                Curated student-artists competing this season. Genres, scenes, and dorm-room
                classics in one place.
              </p>
            </div>
            <button className="text-sm font-semibold text-white/80 underline-offset-4 hover:underline">
              View full campus roster
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {mockArtists.map((artist) => (
              <article
                key={artist.name}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm backdrop-blur"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-400/70 via-sky-400/70 to-emerald-300/70 text-xs font-semibold text-black shadow-md">
                    {artist.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 3)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{artist.name}</div>
                    <div className="text-xs text-white/60">{artist.genre}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] text-white/70">
                  <span className="rounded-full bg-white/5 px-2.5 py-1">{artist.stage}</span>
                  <span className="rounded-full bg-white/0 px-2.5 py-1 text-white/60">
                    {artist.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="grid gap-8 md:grid-cols-[1.3fr,1.5fr] md:items-start">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              How Beam Campus Works
            </h2>
            <p className="text-sm text-white/70">
              Turn {schoolName} into a music league. Student-artists join the Campus Team, superfans
              back them, and Beam Chart Seasons decide who breaks through.
            </p>

            <ol className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex gap-3">
                <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white text-[11px] font-semibold text-black">
                  1
                </div>
                <div>
                  <div className="font-semibold text-white">Artists join the league</div>
                  <p className="text-sm text-white/70">
                    Student-artists verify with their .edu email, link their music, and join the{" "}
                    {schoolName} Campus Team on The Beam.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white text-[11px] font-semibold text-black">
                  2
                </div>
                <div>
                  <div className="font-semibold text-white">Fans become Superfans</div>
                  <p className="text-sm text-white/70">
                    Classmates, alumni, and local supporters become Superfans for $5.50 per year.
                    $4.00 goes directly to the artists they back.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white text-[11px] font-semibold text-black">
                  3
                </div>
                <div>
                  <div className="font-semibold text-white">
                    Charts, Challenges & campus glory
                  </div>
                  <p className="text-sm text-white/70">
                    Every season, artists climb the Beam Charts and compete in brand-sponsored
                    Challenges. Superfan support and performance data decide who rises to the top
                    and which campuses dominate the league.
                  </p>
                </div>
              </li>
            </ol>

            <p className="mt-3 text-[11px] text-white/50">
              The Beam Campus Edition for {schoolName} is operated by The Beam and participating
              student-artists. It is not formally affiliated with {schoolName}.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Why become a Superfan?
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <FeatureCard
                title="Shape who breaks through"
                body="Your backing helps decide which campus artists climb the Beam Charts, win Challenges, and land brand deals."
              />
              <FeatureCard
                title="See what the industry can’t"
                body="Superfans get access to performance signals you won’t find on the big charts — momentum, engagement, and Beam Season rankings."
              />
              <FeatureCard
                title="Rep your campus nationally"
                body="Every membership and every vote counts toward your school’s position in the national Beam Campus League."
              />
              <FeatureCard
                title="Support from anywhere"
                body="On campus, across the country, or watching from overseas — you can still push your campus up the league table."
              />
            </div>
          </div>
        </section>

        {/* SEASON FEED */}
        <section className="grid gap-8 md:grid-cols-[1.5fr,1.3fr] md:items-start">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                Latest from the {schoolName} Music League
              </h2>
              <p className="mt-1 text-sm text-white/70">
                Real-time signals from the charts, challenges, and campus artists you’re backing.
              </p>
            </div>

            <div className="space-y-3">
              {mockFeed.map((item) => (
                <FeedItem
                  key={item.text}
                  artist={item.artist}
                  time={item.time}
                  text={item.text}
                />
              ))}
            </div>

            <div className="mt-2 rounded-2xl border border-dashed border-white/20 bg-white/0 px-4 py-3 text-xs text-white/65">
              Join as a Superfan to unlock full season stats, early drops, and fan-only votes for{" "}
              {schoolName} artists.
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Powered by The Beam
            </h3>
            <div className="space-y-3">
              <FeatureCard
                title="Simple"
                body="It takes under a minute to back campus artists and join the league as a Superfan."
              />
              <FeatureCard
                title="Impactful"
                body="Most of your membership goes directly to artists and their teams. You’re not tipping an algorithm — you’re backing real students."
              />
              <FeatureCard
                title="Proven"
                body="The Beam is an invite-only music platform built for emerging artists, superfans, and brands. Chart Seasons, Challenges, and Campus Editions turn support into real opportunities."
              />
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/5 pt-6 text-[11px] text-white/55">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>&copy; {new Date().getFullYear()} The Beam. All rights reserved.</div>
            <div className="flex flex-wrap gap-4">
              <button className="hover:text-white">About The Beam</button>
              <button className="hover:text-white">Beam Charts</button>
              <button className="hover:text-white">Beam Campus</button>
              <button className="hover:text-white">Brand Partnerships</button>
              <button className="hover:text-white">FAQ</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default BeamCampusEditionPage;
