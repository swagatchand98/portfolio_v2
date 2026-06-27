import { profile } from "@/data/profile";
import { getContributions, toWeeks } from "@/lib/contributions";
import Section from "./Section";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const HEAT_VARS = [
  "var(--heat-0)",
  "var(--heat-1)",
  "var(--heat-2)",
  "var(--heat-3)",
  "var(--heat-4)",
];

export default async function Contributions() {
  const data = await getContributions(profile.githubUsername);
  const weeks = toWeeks(data.days);

  // Month label per column: shown only on the first week of each month.
  const monthByWeek = weeks.map((week) => {
    const firstReal = week.find(Boolean);
    return firstReal ? new Date(firstReal.date).getUTCMonth() : -1;
  });
  const labels = monthByWeek.map((month, i) => {
    if (month === -1) return "";
    if (i === 0 || month !== monthByWeek[i - 1]) return MONTHS[month];
    return "";
  });

  return (
    <Section label="Contributions">
      {weeks.length === 0 ? (
        <p className="text-sm text-faint">
          Contribution data is unavailable right now.{" "}
          <a
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            View on GitHub →
          </a>
        </p>
      ) : (
        <div>
          <div className="scrollbar-themed overflow-x-auto pb-1">
            <div className="inline-block min-w-full">
              {/* Month labels */}
              <div className="mb-1 flex gap-[3px] text-[10px] text-faint">
                {labels.map((label, i) => (
                  <span
                    key={i}
                    className="w-2.5 shrink-0 overflow-visible whitespace-nowrap"
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Heatmap grid */}
              <div className="flex gap-[3px]">
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day, di) =>
                      day ? (
                        <div
                          key={di}
                          title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                          className="size-2.5 rounded-[2px]"
                          style={{ backgroundColor: HEAT_VARS[day.level] }}
                        />
                      ) : (
                        <div key={di} className="size-2.5 rounded-[2px]" />
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Caption + legend */}
          <div className="mt-3 flex items-center justify-between text-xs text-faint">
            <span>
              <span className="text-muted">{data.total.toLocaleString()}</span>{" "}
              contributions in the last year
            </span>
            <span className="flex items-center gap-1.5">
              <span>Less</span>
              {HEAT_VARS.map((v, i) => (
                <span
                  key={i}
                  className="size-2.5 rounded-[2px]"
                  style={{ backgroundColor: v }}
                />
              ))}
              <span>More</span>
            </span>
          </div>
        </div>
      )}
    </Section>
  );
}
