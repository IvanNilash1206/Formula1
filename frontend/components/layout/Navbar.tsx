"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-800 px-6 py-4">
      <NavigationMenu>
        <NavigationMenuList className="flex gap-6">
          <NavigationMenuItem>
            <Link href="/">Home</Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/car">Car</Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/race">Race</Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/qualifying">Qualifying</Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  );
}
