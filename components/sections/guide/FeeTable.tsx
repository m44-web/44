import { feeTable } from "@/lib/data/guide";

export function FeeTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card-bg">
      <table className="w-full border-collapse text-sm sm:text-base">
        <thead>
          <tr className="border-b border-border bg-sub-bg/60 text-left">
            <th scope="col" className="px-4 py-4 font-semibold text-text-primary sm:px-6">
              項目
            </th>
            <th scope="col" className="px-4 py-4 font-semibold sm:px-6">
              <span className="text-accent">個人</span>
              <span className="ml-1 text-xs text-text-secondary">C2C</span>
            </th>
            <th scope="col" className="px-4 py-4 font-semibold sm:px-6">
              <span className="text-accent-2">法人</span>
              <span className="ml-1 text-xs text-text-secondary">B2B</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {feeTable.map((row, i) => (
            <tr
              key={row.item}
              className={i % 2 === 1 ? "bg-sub-bg/30" : undefined}
            >
              <th
                scope="row"
                className="px-4 py-4 text-left font-medium text-text-primary sm:px-6"
              >
                {row.item}
              </th>
              <td className="px-4 py-4 text-text-secondary sm:px-6">{row.c2c}</td>
              <td className="px-4 py-4 text-text-secondary sm:px-6">{row.b2b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
