"use client";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import {
  Flame,
  Trophy,
  CalendarDays,
  CheckCheck,
  Activity,
  Link2,
} from "lucide-react";
import { github, leetcode } from "./content";

// Daily activity levels transcribed from the published heatmaps (lightest = 0).
// Last day for all three snapshots is 30 December 2026, inclusive.
const panels = [
  {
    name: "LeetCode",
    user: "Adityaaaaaaaaaaaaa",
    link: leetcode,
    caption: "943 solved",
    kind: "Submissions",
    stats: [
      ["943", "Problems solved"],
      ["#44,641", "Profile rank"],
      ["93 days", "Best streak"],
      ["142", "Active days"],
    ],
    note: "415 easy · 423 medium · 105 hard",
    extra: "1,326 contest rating · 23 contests",
    days: "024344121131100010001210121000014112240003200100100000000000000000200000001000010210000101104120440100023001000300000000000301012011030001024100100431212113211412100231411400310010100100010200401000204220444044444440142424142204001102000000030400101000300000000100000010001001010020100004000001100000000000001000000000002100000230002200000000000000000000000000000000",
  },
  {
    name: "CodeChef",
    user: "a9127416",
    link: "https://www.codechef.com/users/a9127416",
    caption: "1,700 solved",
    kind: "Submissions",
    stats: [
      ["1,700", "Problems solved"],
      ["#165,869", "Global rank"],
      ["50 days", "Gold streak badge"],
      ["38", "Contests"],
    ],
    note: "Diamond problem solver · Division 4",
    extra: "885 rating · 1,291 best rating",
    days: "000100000010000000000000000000000000000000000000004100000000000020100000020000000000000000000000000001000000000000000000100000000100000000000000000000004000000000000000000000000000000000",
  },
  {
    name: "GitHub",
    user: "22MH1A42G1",
    link: github,
    caption: "155 active days",
    kind: "Contributions",
    stats: [
      ["155", "Active days"],
      ["13 days", "Best streak"],
      ["53", "Weeks shown"],
    ],
    note: "GitHub contribution history",
    extra: "Based on the public contribution calendar",
    days: "01014222111131100010012440240101011233141001100111100010000040110000100002003300011110000101111110210100001001000220100000000203113420211000022400100000111410242111311221201100200001000013000010301000103110442134244420121422121011010101011000010220100011100000000000000000000000000000100001000001100000000000100000000000101000000110001100000000000000000000000010000010",
  },
  {
    name: "HackerRank",
    user: "22MH1A42G1",
    link: "https://www.hackerrank.com/profile/22MH1A42G1",
    caption: "8 badges · 6 certificates",
  },
  {
    name: "GeeksforGeeks",
    user: "a9127e1at",
    link: "https://www.geeksforgeeks.org/user/a9127e1at/",
    caption: "View coding profile",
  },
  {
    name: "Codeforces",
    user: "Indana.Aditya",
    link: "https://codeforces.com/profile/Indana.Aditya",
    caption: "View contest profile",
  },
];
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const levels = [
  "No activity",
  "Light activity",
  "Moderate activity",
  "High activity",
  "Highest activity",
];
const end = Date.UTC(2026, 11, 30);
function Heatmap({
  days,
  kind,
  site,
}: {
  days: string;
  kind: string;
  site: string;
}) {
  const scroll = useRef<HTMLDivElement>(null),
    [tip, setTip] = useState("");
  const start = end - 86400000 * (days.length - 1),
    offset = new Date(start).getUTCDay();
  const columns = Math.ceil((offset + days.length) / 7);
  const cells = Array.from({ length: columns * 7 }, (_, i) => {
    const k = i - offset;
    if (k < 0 || k >= days.length) return null;
    const date = new Date(start + k * 86400000),
      n = +days[k];
    return {
      n,
      date,
      title:
        date.getUTCDate() +
        " " +
        months[date.getUTCMonth()] +
        " " +
        date.getUTCFullYear() +
        " · " +
        levels[n],
    };
  });
  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, [days]);
  return (
    <div className="chart">
      <div className="chart-title">
        <strong>
          {site} {kind.toLowerCase()}
        </strong>
        <span className="small">
          {days.length < 200 ? "Last six months" : "Last year"}
        </span>
      </div>
      <div
        className="heat-scroll"
        ref={scroll}
        role="region"
        tabIndex={0}
        aria-label={
          site +
          " daily " +
          kind.toLowerCase() +
          " until 30 December 2026. Darker cells show higher activity."
        }
      >
        <div
          style={
            {
              "--columns": columns as number,
              minWidth: columns * 12 + "px",
            } as CSSProperties
          }
          className="grid-wrap"
        >
          <div className="months">
            {cells.map((c, i) =>
              c &&
              c.date.getUTCDate() === 1 &&
              Math.floor(i / 7) <= columns - 2 ? (
                <span key={i} style={{ gridColumn: Math.floor(i / 7) + 1 }}>
                  {months[c.date.getUTCMonth()]}
                </span>
              ) : null,
            )}
          </div>
          <div
            className="heat"
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setTip("");
            }}
          >
            {cells.map((c, i) =>
              c ? (
                <span
                  key={i}
                  title={c.title}
                  data-l={c.n}
                  onPointerEnter={() => setTip(c.title)}
                  onClick={() => setTip(c.title)}
                />
              ) : (
                <i key={i} />
              ),
            )}
          </div>
        </div>
      </div>
      <div className="heat-meta">
        <span>{tip || "30 Dec 2026 snapshot"}</span>
        <span>
          Less
          {levels.map((l, i) => (
            <i key={l} data-l={i} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
export default function Coding() {
  const [tab, setTab] = useState(0),
    entry = panels[tab];
  const Icons =
    tab === 2
      ? [CalendarDays, Flame, Activity]
      : [CheckCheck, Trophy, Flame, CalendarDays];
  return (
    <section id="coding" className="section wrap coding">
      <div className="eyebrow">Problem solving</div>
      <div className="section-head">
        <h2>
          Coding activity<span>.</span>
        </h2>
        <div className="seg">
          {panels.slice(0, 3).map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={i === tab}
              onClick={() => setTab(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="stats" aria-live="polite">
        <div className="stats-inner">
          {entry.stats?.map(([val, label], i) => {
            const Icon = Icons[i];
            return (
              <div key={label}>
                <Icon size={22} />
                <span>
                  <strong>{val}</strong>
                  <span>{label}</span>
                </span>
              </div>
            );
          })}
        </div>
        <div className="stats-label">
          <span>{entry.note}</span>
          <span>{entry.extra}</span>
        </div>
        <Heatmap
          key={tab}
          days={entry.days!}
          kind={entry.kind!}
          site={entry.name}
        />
      </div>
      <div className="profiles">
        {panels.map((item) => (
          <a
            key={item.name}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="platform"
          >
            <span className={"brand " + item.name.toLowerCase()}>
              <img src={"/logos/" + item.name.toLowerCase() + ".svg"} alt="" />
            </span>
            <span>
              <strong>{item.name}</strong>
              <span className="small">@{item.user}</span>
              <span>{item.caption}</span>
            </span>
            <Link2 size={19} />
          </a>
        ))}
      </div>
    </section>
  );
}
