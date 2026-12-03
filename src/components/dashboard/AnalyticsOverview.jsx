import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  ChartNoAxesCombined,
  Target,
} from "lucide-react";

export default function AnalyticsOverview({
  analytics,
}) {
  const statusData = [
    {
      name: "Completed",
      value: analytics.completedRoadmaps,
      color: "#34d399",
    },
    {
      name: "In progress",
      value: analytics.ongoingRoadmaps,
      color: "#a78bfa",
    },
    {
      name: "Not started",
      value: analytics.notStartedRoadmaps,
      color: "#3f3f46",
    },
  ];

  const progressData =
    analytics.roadmapDetails.slice(0, 6).map(
      (roadmap, index) => ({
        name: `Path ${index + 1}`,
        title: roadmap.roadmapJSON?.title,
        progress: roadmap.progress.percentage,
      })
    );

  const tooltipStyle = {
    backgroundColor: "#18181b",
    border: "1px solid #3f3f46",
    borderRadius: "10px",
    color: "#fafafa",
    fontSize: "12px",
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">

      {/* Roadmap distribution */}

      <section className="min-w-0 rounded-2xl border border-zinc-800 bg-[#111113] p-6">

        <div className="flex items-center gap-2">
          <Target
            size={19}
            className="text-violet-400"
          />

          <h2 className="font-semibold">
            Roadmap distribution
          </h2>
        </div>

        <p className="mt-2 text-xs text-zinc-500">
          Status of your saved learning paths
        </p>

        {analytics.totalRoadmaps > 0 ? (
          <div className="relative h-[240px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={72}
                  outerRadius={96}
                  paddingAngle={3}
                  stroke="none"
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: "#fafafa" }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-semibold">
                {analytics.totalRoadmaps}
              </span>

              <span className="mt-1 text-xs text-zinc-500">
                Total roadmaps
              </span>
            </div>

          </div>
        ) : (
          <div className="flex h-[240px] items-center justify-center text-sm text-zinc-500">
            No saved roadmaps yet.
          </div>
        )}

        <div className="space-y-4">
          {statusData.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">

                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span className="text-sm text-zinc-400">
                  {item.name}
                </span>

              </div>

              <span className="font-medium">
                {item.value}
              </span>
            </div>
          ))}
        </div>

      </section>

      {/* Progress comparison */}

      <section className="min-w-0 rounded-2xl border border-zinc-800 bg-[#111113] p-6">

        <div className="flex items-center gap-2">
          <ChartNoAxesCombined
            size={19}
            className="text-violet-400"
          />

          <h2 className="font-semibold">
            Learning performance
          </h2>
        </div>

        <p className="mt-2 text-xs text-zinc-500">
          Completion across your six newest roadmaps
        </p>

        {progressData.length > 0 ? (
          <div className="mt-8 h-[290px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={progressData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="#27272a"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  tick={{
                    fill: "#a1a1aa",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  tickFormatter={(value) => `${value}%`}
                  tick={{
                    fill: "#71717a",
                    fontSize: 11,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: "#27272a" }}
                  formatter={(value) => [
                    `${value}%`,
                    "Completion",
                  ]}
                  labelFormatter={(label, payload) =>
                    payload?.[0]?.payload?.title || label
                  }
                />

                <Bar
                  dataKey="progress"
                  fill="#a78bfa"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>

          </div>
        ) : (
          <div className="flex h-[290px] items-center justify-center text-sm text-zinc-500">
            Generate and save a roadmap to view analytics.
          </div>
        )}

      </section>

    </div>
  );
}