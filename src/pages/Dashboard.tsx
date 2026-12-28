
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Download,
  MoreHorizontal,
  ArrowUpRight,
  X,
} from "lucide-react";

import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import { stats, transactions, type TransactionItem } from "../data/dashboardData";
import { useSettingsStore } from "../store/settingsStore";
import { downloadCsv, formatCurrency } from "../utils/formatters";

export default function Dashboard() {
  const navigate = useNavigate();
  const { settings } = useSettingsStore();
  const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);

  function handleExportReport() {
    downloadCsv("insightflow-overview-report.csv", [
      ["Transaction ID", "Customer", "Email", "Date", "Amount", "Payment Method", "Status"],
      ...transactions.map((t) => [
        t.id,
        t.customer,
        t.email,
        t.date,
        formatCurrency(t.amount, settings.currency, 2),
        t.paymentMethod,
        t.status,
      ]),
    ]);
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Business Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your business performance and growth.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportReport}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.type}
            title={stat.title}
            value={
              stat.amount !== undefined
                ? formatCurrency(stat.amount, settings.currency)
                : stat.value ?? ""
            }
            change={stat.change}
            description={stat.description}
            type={stat.type}
          />
        ))}
      </div>

      {/* Analytics chart */}
      <RevenueChart />

      {/* Transactions */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Recent Transactions
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Track your latest customer payments.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/transactions")}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-6 py-4 font-semibold">Transaction</th>
                <th className="px-6 py-4 font-semibold">Customer</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {transaction.id}
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      {transaction.customer}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {transaction.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {transaction.date}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {formatCurrency(transaction.amount, settings.currency, 2)}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        transaction.status === "Completed"
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : transaction.status === "Pending"
                          ? "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
                          : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedTx(transaction)}
                      aria-label={`View ${transaction.id}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-800"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 dark:border-slate-800">
          <p className="text-xs text-slate-500">
            Showing {transactions.length} of 1,249 transactions
          </p>

          <button
            type="button"
            onClick={() => navigate("/transactions")}
            className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            See all transactions
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      {selectedTx && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setSelectedTx(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Transaction {selectedTx.id}
                </h3>
                <p className="text-xs text-slate-500">{selectedTx.date}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                aria-label="Close details"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Customer</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {selectedTx.customer}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Email</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {selectedTx.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Method</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {selectedTx.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {formatCurrency(selectedTx.amount, settings.currency, 2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {selectedTx.status}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedTx(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTx(null);
                  navigate("/transactions");
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                View All Transactions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
