type UserStatsProps = {
  stats: {
    total: number;
    admins: number;
    recruiters: number;
    seekers: number;
  };
};

// The four overview cards above the users table.
export function UserStats({ stats }: UserStatsProps) {
  const items = [
    { label: "Total Users", value: stats.total, dot: "#ededef" },
    { label: "Admins", value: stats.admins, dot: "#a78bfa" },
    { label: "Recruiters", value: stats.recruiters, dot: "#60a5fa" },
    { label: "Job Seekers", value: stats.seekers, dot: "#22c55e" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-white/[0.07] bg-[#141418] px-5 py-4"
        >
          <p className="flex items-center gap-2 text-[13px] text-[#a0a0ab]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full"
              style={{ backgroundColor: item.dot }}
            />
            {item.label}
          </p>
          <p className="mt-2 text-[26px] leading-none font-semibold text-[#ededef]">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
