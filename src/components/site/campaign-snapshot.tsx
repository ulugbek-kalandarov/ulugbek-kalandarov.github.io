import { CountUp } from "@/components/site/interactions";

type SnapshotContent = {
  label: string;
  badge: string;
  kpis: readonly string[];
  table: {
    campaign: string;
    spend: string;
    linkClicks: string;
    costPerClick: string;
    impressions: string;
    total: string;
  };
  footnote: string;
};

const KPI_VALUES = ["43,211", "863", "~2.0%", "~$2.39"];
const CAMPAIGN_ROWS = [
  { name: "UAC Startup Sprint #1", spend: "$59.83", clicks: "496", costPerClick: "$0.12", impressions: "26,251" },
  { name: "UAC Startup Sprint #2", spend: "$43.54", clicks: "367", costPerClick: "$0.12", impressions: "16,960" },
];
const TOTAL_ROW = { name: "UAC Startup Sprint", spend: "$103.37", clicks: "863", costPerClick: "$0.12", impressions: "43,211" };

export function CampaignSnapshot({ content }: { content: SnapshotContent }) {
  const headers = [content.table.campaign, content.table.spend, content.table.linkClicks, content.table.costPerClick, content.table.impressions];

  return (
    <article aria-label={content.label} className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-[var(--azure-shadow)] sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
        <h3 className="font-sans text-sm font-medium">{content.label}</h3>
        <span className="shrink-0 whitespace-nowrap rounded-[6px] border border-primary/30 bg-accent px-2.5 py-1 text-xs font-medium text-link">
          {content.badge}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
        {content.kpis.map((label, index) => (
          <div key={label}>
            <dd className="font-sans text-2xl font-semibold tabular-nums text-link sm:text-3xl">
              <CountUp value={KPI_VALUES[index] ?? ""} />
            </dd>
            <dt className="mt-1 text-xs leading-relaxed text-muted-foreground">{label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-7 overflow-x-auto">
        <table className="w-full min-w-[580px] border-collapse text-xs tabular-nums">
          <thead>
            <tr className="text-muted-foreground">
              {headers.map((header, index) => (
                <th key={header} scope="col" className={`whitespace-nowrap px-3 pb-2 font-medium first:pl-0 last:pr-0 ${index === 0 ? "text-left" : "text-right"}`}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CAMPAIGN_ROWS.map((row) => (
              <tr key={row.name}>
                <th scope="row" className="whitespace-nowrap py-2.5 pr-3 text-left font-normal">{row.name}</th>
                <td className="px-3 py-2.5 text-right">{row.spend}</td>
                <td className="px-3 py-2.5 text-right">{row.clicks}</td>
                <td className="px-3 py-2.5 text-right">{row.costPerClick}</td>
                <td className="py-2.5 pl-3 text-right">{row.impressions}</td>
              </tr>
            ))}
            <tr className="border-t border-border font-semibold">
              <th scope="row" className="whitespace-nowrap py-2.5 pr-3 text-left">{content.table.total}</th>
              <td className="px-3 py-2.5 text-right">{TOTAL_ROW.spend}</td>
              <td className="px-3 py-2.5 text-right">{TOTAL_ROW.clicks}</td>
              <td className="px-3 py-2.5 text-right">{TOTAL_ROW.costPerClick}</td>
              <td className="py-2.5 pl-3 text-right">{TOTAL_ROW.impressions}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <div className="flex h-1.5 overflow-hidden rounded-full" aria-hidden="true">
          <span className="w-[58%] bg-primary" />
          <span className="w-[42%] bg-link/50" />
        </div>
        <div className="mt-2 flex justify-between gap-4 text-xs tabular-nums text-muted-foreground">
          <span>#1 · 58%</span>
          <span>#2 · 42%</span>
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{content.footnote}</p>
    </article>
  );
}
