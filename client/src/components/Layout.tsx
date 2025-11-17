import React from "react";

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export default function Layout({ children, showNav = true }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showNav && (
        <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <nav className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-primary">Zweitaktgemisch</h1>
            </div>
          </nav>
        </header>
      )}

      <main className="flex-1 w-full">{children}</main>

      <footer className="border-t border-border bg-muted/30 py-8 mt-12">
        <div className="container flex flex-col items-center justify-center gap-4">
          <p className="text-sm text-muted-foreground text-center">© LeoLu</p>
        </div>
      </footer>
    </div>
  );
}
