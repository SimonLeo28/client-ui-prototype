import { Bell, Search, Moon, User } from "lucide-react";
import { useEffect, useState } from "react";

export const TopHeader = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-card border-b border-border/50 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Search */}
      <div className="flex items-center gap-3 bg-muted rounded-lg px-3 py-2 w-72">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search batches, SKU codes..."
          className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        {/* Clock */}
        <div className="text-sm font-mono text-primary">
          {time.toLocaleTimeString()}
        </div>

        {/* Dark mode indicator */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Moon className="w-3.5 h-3.5" />
          <span>Dark</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-medium text-foreground">Admin</p>
            <p className="text-[10px] text-muted-foreground">Saatvik Solutions</p>
          </div>
        </div>
      </div>
    </header>
  );
};
