"use client";

import { usePathname } from "next/navigation";
import {
  House,
  ChartBar,
  Users,
  Folder,
  Gear,
  type Icon,
} from "@phosphor-icons/react";
import { NavItem } from "./NavItem";

interface NavLeaf {
  href: string;
  label: string;
  icon: Icon;
}

// Demo-template sidebar: icon + label rows matching Rosedale OS spacing.
// Real demos will replace this list with client-specific tabs, but the row
// anatomy, typography, and active-state styling should stay identical.
const primaryNav: NavLeaf[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/analytics", label: "Analytics", icon: ChartBar },
  { href: "/users", label: "Users", icon: Users },
  { href: "/projects", label: "Projects", icon: Folder },
];

const footerNav: NavLeaf[] = [
  { href: "/settings", label: "Settings", icon: Gear },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void } = {}) {
  const pathname = usePathname() ?? "";
  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <div className="flex flex-col h-full bg-surface-sidebar text-foreground pt-4">
      <nav className="flex-1 overflow-y-auto px-2.5">
        <ul className="space-y-px">
          {primaryNav.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={isActive(item.href)}
              onClick={onNavigate}
            />
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-black/6 px-2.5 py-2">
        <ul className="space-y-px">
          {footerNav.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              active={isActive(item.href)}
              onClick={onNavigate}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
