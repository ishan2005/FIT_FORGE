"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Dumbbell, BookOpen, TrendingUp, User } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const tabs = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/workout", label: "Workout", icon: Dumbbell },
  { href: "/exercises", label: "Exercises", icon: BookOpen },
  { href: "/progress", label: "Progress", icon: TrendingUp },
  { href: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { theme } = useTheme();

  // Hide on landing page
  if (pathname === "/") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="bg-[#0e0e14]/95 backdrop-blur-xl border-t border-white/[0.06]">
        <div className="max-w-lg mx-auto flex items-center justify-around px-2 h-16">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href || (tab.href !== "/dashboard" && pathname.startsWith(tab.href));
            const Icon = tab.icon;
            return (
              <Link key={tab.href} href={tab.href} className="flex flex-col items-center gap-0.5 py-1.5 px-3">
                <div className="relative">
                  {isActive && (
                    <span
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  )}
                  <Icon
                    className="w-5 h-5 transition-colors"
                    style={{ color: isActive ? theme.colors.accent : "rgba(255,255,255,0.35)" }}
                  />
                </div>
                <span
                  className="text-[10px] font-medium transition-colors"
                  style={{ color: isActive ? theme.colors.accent : "rgba(255,255,255,0.35)" }}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
