
import { useEffect, useRef, useState } from "react";
import { Bell, Sun, Moon, Menu, CheckCheck } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useThemeStore } from "../store/themeStore";
import { useSettingsStore } from "../store/settingsStore";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/analytics": "Analytics",
  "/customers": "Customer Management",
  "/transactions": "Transactions",
  "/products": "Product Management",
  "/reports": "Reports",
  "/settings": "Settings",
};

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

const initialNotifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Weekly revenue report is ready for review",
    time: "12m ago",
    read: false,
  },
  {
    id: "n2",
    title: "3 new enterprise orders synced from storefront",
    time: "1h ago",
    read: false,
  },
  {
    id: "n3",
    title: "Inventory alert: Wireless Mouse stock below 15",
    time: "3h ago",
    read: true,
  },
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { darkMode, toggleTheme } = useThemeStore();
  const { settings } = useSettingsStore();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setNotifOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const title = pageTitles[location.pathname] || "InsightFlow";
  const unreadCount = notifications.filter((n) => !n.read).length;
  const initials = getInitials(settings.fullName);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8 dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome back! Here's what's happening today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  Notifications ({unreadCount} unread)
                </span>
                <button
                  type="button"
                  onClick={markAllRead}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <CheckCheck size={14} />
                  Mark all read
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setNotifications((prev) =>
                        prev.map((n) =>
                          n.id === item.id ? { ...n, read: true } : n
                        )
                      )
                    }
                    className={`w-full rounded-xl p-2.5 text-left transition ${
                      item.read
                        ? "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        : "bg-indigo-50/70 dark:bg-indigo-500/10"
                    }`}
                  >
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-100">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {item.time}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-l border-slate-200 pl-3 dark:border-slate-700 sm:pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
            {initials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              {settings.fullName || "Ravi Kumar"}
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
