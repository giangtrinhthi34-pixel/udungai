import type { Feature } from "@/data/types";

function TableBlock({ feature }: { feature: Extract<Feature, { kind: "table" }> }) {
  return (
    <>
      {/* Phones read each row as a small article; wider screens get the table. */}
      <div className="hidden overflow-x-auto md:block print:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-foreground/60">
              {feature.columns.map((column) => (
                <th key={column} scope="col" className="py-3 pr-4 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {feature.rows.map((row) => (
              <tr key={row.join("|")} className="border-b align-top">
                {row.map((cell, i) => (
                  <td key={feature.columns[i]} className={`py-3 pr-4 ${i === 0 ? "font-serif text-base" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="border-t border-foreground/60 md:hidden print:hidden">
        {feature.rows.map((row) => (
          <li key={row.join("|")} className="border-b py-4">
            <p className="font-serif text-lg">{row[0]}</p>
            <dl className="mt-2 space-y-1 text-sm">
              {row.slice(1).map((cell, i) => (
                <div key={feature.columns[i + 1]} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3">
                  <dt className="text-muted-foreground">{feature.columns[i + 1]}</dt>
                  <dd>{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

function Body({ feature }: { feature: Feature }) {
  switch (feature.kind) {
    case "table":
      return <TableBlock feature={feature} />;
    case "steps":
      return (
        <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2">
          {feature.steps.map((step) => (
            <li key={step.label} className="break-inside-avoid border-t py-4">
              <span className="font-serif text-2xl text-primary italic">{step.label}</span>
              <p className="mt-1 text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      );
    case "pairs":
      return (
        <ol className="border-t border-foreground/60">
          {feature.pairs.map((pair) => (
            <li key={pair.left} className="grid break-inside-avoid gap-4 border-b py-6 md:grid-cols-2 md:gap-10 print:grid-cols-2">
              <div>
                <p className="eyebrow text-muted-foreground">{feature.leftLabel}</p>
                <p className="mt-2 font-serif text-xl leading-snug">{pair.left}</p>
              </div>
              <div className="border-l border-primary pl-5">
                <p className="eyebrow text-primary">{feature.rightLabel}</p>
                <p className="mt-2 text-sm">{pair.right}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "tree":
      return (
        <div className="break-inside-avoid bg-secondary p-6 md:p-10">
          <p className="font-serif text-2xl break-all">{feature.root}</p>
          <ul className="mt-4 ml-2 border-l border-foreground/40">
            {feature.branches.map((branch) => (
              <li key={branch.name} className="flex flex-wrap items-baseline gap-x-4 py-2 before:h-px before:w-4 before:self-center before:bg-foreground/40">
                <span className="font-medium">{branch.name}</span>
                <span className="text-sm text-muted-foreground">{branch.hint}</span>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

export function FeatureBlock({ feature }: { feature: Feature }) {
  return (
    <div>
      <h3 className="mb-4 text-2xl">{feature.title}</h3>
      <Body feature={feature} />
      {"note" in feature && feature.note ? (
        <p className="mt-3 text-xs text-muted-foreground">{feature.note}</p>
      ) : null}
    </div>
  );
}
