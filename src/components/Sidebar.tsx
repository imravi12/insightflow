
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  Zap,
  FileText,
  X,
  Check,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Transactions", path: "/transactions", icon: ShoppingCart },
  { name: "Products", path: "/products", icon: Package },
  { name: "Reports", path: "/reports", icon: FileText },
];

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [activeModal, setActiveModal] = useState<"help" | "plans" | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<"Pro" | "Enterprise">("Pro");

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 md:sticky md:top-0 md:z-auto md:h-screen md:translate-x-0 md:overflow-y-auto ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Zap size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                InsightFlow
              </h1>
              <p className="text-xs text-slate-500">Business Analytics</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="flex-1 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-6 space-y-2 border-t border-slate-200 pt-5 dark:border-slate-800">
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none"
                  : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              }`
            }
          >
            <Settings size={19} />
            Settings
          </NavLink>

          <button
            type="button"
            onClick={() => {
              onClose();
              setActiveModal("help");
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <HelpCircle size={19} />
            Help & Support
          </button>

          <div className="mt-5 rounded-xl bg-indigo-50 p-4 dark:bg-slate-800">
            <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              Upgrade your plan
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Unlock more analytics features.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                setActiveModal("plans");
              }}
              className="mt-3 inline-flex min-h-9 items-center text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Explore plans →
            </button>
          </div>
        </div>
      </aside>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {activeModal === "help" ? "Help & Support" : "InsightFlow Plans"}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            {activeModal === "help" ? (
              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <p>
                  Need assistance with workspace metrics, CSV exports, or
                  billing configuration?
                </p>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Support Desk
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Email: support@insightflow.io · Mon–Fri, 9:00 AM – 6:00 PM
                  </p>
                </div>
                <p className="text-xs text-slate-400">
                  Tip: Change your default display currency anytime in Settings.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {(["Pro", "Enterprise"] as const).map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => setSelectedPlan(plan)}
                    className={`flex w-full items-start justify-between rounded-xl border p-4 text-left transition ${
                      selectedPlan === plan
                        ? "border-indigo-600 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-500/10"
                        : "border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {plan} Plan — {plan === "Pro" ? "$29/mo" : "$99/mo"}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {plan === "Pro"
                          ? "Unlimited CSV exports, cohort analytics, and 5 team seats."
                          : "Dedicated warehouse sync, SLA support, and unlimited seats."}
                      </p>
                    </div>
                    {selectedPlan === plan && (
                      <Check
                        size={18}
                        className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                      />
                    )}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="mt-2 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Continue with {selectedPlan}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
