"use client";

export function PrintButton({ zh }: { zh: boolean }) {
  return <button type="button" onClick={() => window.print()}>{zh ? "导出 PDF" : "Export PDF"}</button>;
}
