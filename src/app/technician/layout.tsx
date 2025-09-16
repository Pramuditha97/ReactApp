import Link from 'next/link';
import { Home, Menu, Wrench } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from '@/components/logo';
import NavLink from '@/components/nav-link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getUserById } from '@/lib/data';

export default function TechnicianLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = getUserById('user-1'); // Technician user

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/technician/dashboard"
            className="flex items-center gap-2 text-lg font-semibold md:text-base font-headline text-primary"
          >
            <Logo className="h-6 w-6" />
            <span className="whitespace-nowrap">FieldFlow Tech</span>
          </Link>
          <NavLink href="/technician/dashboard" className="whitespace-nowrap">
            Dashboard
          </NavLink>
          <NavLink href="/technician/jobs" className="whitespace-nowrap">
            My Jobs
          </NavLink>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium">
               <Link
                href="/technician/dashboard"
                className="flex items-center gap-2 text-lg font-semibold font-headline text-primary"
              >
                <Logo className="h-6 w-6" />
                <span>FieldFlow Tech</span>
              </Link>
              <NavLink href="/technician/dashboard">
                <Home className="h-5 w-5 mr-2" />
                Dashboard
              </NavLink>
              <NavLink href="/technician/jobs">
                 <Wrench className="h-5 w-5 mr-2" />
                My Jobs
              </NavLink>
            </nav>
          </SheetContent>
        </Sheet>
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <div className="ml-auto flex-1 sm:flex-initial">
                {/* Could add a search bar here if needed */}
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.avatarUrl} alt={user?.name} data-ai-hint="person" />
                    <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">Toggle user menu</span>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user?.name}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                 <DropdownMenuItem asChild>
                  <Link href="/">Switch Portal</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </header>
      <main className="flex min-h-[calc(100vh_-_theme(spacing.16))] flex-1 flex-col gap-4 bg-muted/40 p-4 md:gap-8 md:p-10">
        {children}
      </main>
    </div>
  );
}
