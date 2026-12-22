"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { usePathname } from "next/navigation";
import Avatar from "@/components/ui/Avatar";
import Menu, { MenuItem } from "@/components/ui/Menu";
import Button from "@/components/ui/Button";


export default function Header() {
  const { user, signOutUser } = useAuth();
  const pathname = usePathname();
  const isAuthRoute = pathname === "/login" || pathname === "/signup";
  return (
    <header className="w-full p-4 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto flex items-center justify-between rounded-xl border border-black/10 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-white/10 dark:to-white/10 backdrop-blur-md shadow-sm">
        <Link href="/dashboard" className="text-base font-semibold px-4 py-2 text-[var(--accent)] hover:opacity-90 transition-colors">PlateShare</Link>
        <div className="px-4 py-2 flex items-center gap-2">
          {user && !isAuthRoute && (
            <Link href="/listings/new">
              <Button size="md" className="gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
                </svg>
                Sell your dish
              </Button>
            </Link>
          )}
          {!user && (
            <>
              <Link href="/signup"><Button size="md">Sign up</Button></Link>
              <Link href="/login"><Button variant="secondary" size="md">Log in</Button></Link>
            </>
          )}
          {user && (
            <Menu
              trigger={<Avatar src={user.photoURL || undefined} name={user.displayName || user.email || "User"} size={32} className="cursor-pointer" />}
            >
              <MenuItem onClick={() => (window.location.href = "/profile")}>My Profile</MenuItem>
              <MenuItem onClick={() => (window.location.href = "/dashboard?mine=1")}>My Listings</MenuItem>
              <MenuItem onClick={() => (window.location.href = "/settings")}>Settings</MenuItem>
              <div className="my-1 h-px bg-black/10 dark:bg-white/10" />
              <MenuItem onClick={signOutUser}>Sign Out</MenuItem>
            </Menu>
          )}
        </div>
      </div>
    </header>
  );
}


