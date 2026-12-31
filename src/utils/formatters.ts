import type { CurrencyCode } from "../store/settingsStore";

const localeByCurrency: Record<CurrencyCode, string> = {
  USD: "en-US",
  INR: "en-IN",
  EUR: "en-IE",
  GBP: "en-GB",
};

const symbolByCurrency: Record<CurrencyCode, string> = {
  USD: "$",
  INR: "₹",
  EUR: "€",
  GBP: "£",
};

export function getCurrencySymbol(currency: CurrencyCode): string {
  return symbolByCurrency[currency] || "$";
}

export function formatCurrency(
  amount: number,
  currency: CurrencyCode = "USD",
  maximumFractionDigits = 0
): string {
  return new Intl.NumberFormat(localeByCurrency[currency] || "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits,
    minimumFractionDigits: maximumFractionDigits > 0 ? maximumFractionDigits : 0,
  }).format(amount);
}

export function formatCompactCurrency(
  value: number,
  currency: CurrencyCode = "USD"
): string {
  const symbol = getCurrencySymbol(currency);
  return `${symbol}${Math.round(value / 1000)}k`;
}

export function buildCsvContent(rows: (string | number)[][]): string {
  return rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");
}

export function downloadCsv(
  filename: string,
  rows: (string | number)[][]
): void {
  const csv = buildCsvContent(rows);

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
