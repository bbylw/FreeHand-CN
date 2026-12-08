import { useId, type ReactNode } from "react";

interface ResponsiveTableProps {
  caption: string;
  headers: string[];
  rows: (string | ReactNode)[][];
  hideCaptionVisually?: boolean;
}

export function ResponsiveTable({
  caption,
  headers,
  rows,
  hideCaptionVisually = false,
}: ResponsiveTableProps) {
  const captionId = useId();

  return (
    <div tabIndex={0} role="region" aria-labelledby={captionId} className="table-wrapper">
      <table className="mwg-table">
        <caption
          id={captionId}
          className={
            hideCaptionVisually
              ? "visually-hidden"
              : "px-4 py-3 text-start text-sm font-semibold text-[var(--ink-secondary)] border-b border-[var(--border-subtle)]"
          }
        >
          {caption}
        </caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex} data-label={headers[cellIndex]}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
