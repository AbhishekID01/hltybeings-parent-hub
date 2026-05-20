import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "./WhatsAppButton";
import {
  SITE_NAV_START_HERE,
  SITE_NAV_RISKS,
  SITE_NAV_TOOLKIT,
  SITE_NAV_BODY_MIND,
  SITE_NAV_PLANS,
  type SiteMapItem,
} from "@/data/site-map";
import rootedMarkSvg from "@/assets/rooted-mark.svg";
import rootedMark1x from "@/assets/rooted-mark-40.png";
import rootedMark2x from "@/assets/rooted-mark-80.png";
import rootedMark3x from "@/assets/rooted-mark-120.png";
import rootedMark4x from "@/assets/rooted-mark-160.png";

function Logo() {
  return (
    <Link to="/" activeOptions={{ exact: true }} className="group flex items-center gap-3" aria-label="Rooted by Hlty Beings — home" title="Home">
      <motion.picture whileHover={{ scale: 1.05, rotate: -4 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
        <source type="image/svg+xml" srcSet={rootedMarkSvg} />
        <img
          src={rootedMark2x}
          srcSet={`${rootedMark1x} 1x, ${rootedMark2x} 2x, ${rootedMark3x} 3x, ${rootedMark4x} 4x`}
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          decoding="async"
          className="h-9 w-9 sm:h-10 sm:w-10 drop-shadow-sm"
        />
      </motion.picture>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-medium tracking-tight text-slate-900 sm:text-2xl">
          Rooted
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          by Hlty Beings
        </span>
      </span>
    </Link>
  );
}

function MenuItemLink({ item, onClick }: { item: SiteMapItem; onClick?: () => void }) {
  return (
    <Link
      to={item.to}
      onClick={onClick}
      className={
        "group flex w-full items-start gap-3.5 rounded-2xl px-4 py-3 transition-all duration-200 hover:bg-slate-50 " +
        (item.highlight ? "bg-emerald-50/50 hover:bg-emerald-50" : "")
      }
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex items-center gap-2 text-sm font-semibold text-slate-800 transition-colors group-hover:text-emerald-700">
          {item.label}
          {item.highlight && (
            <span className="rounded-full border border-emerald-200 bg-emerald-100/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm backdrop-blur-sm">
              Start here
            </span>
          )}
        </span>
        <span className="truncate text-xs leading-relaxed text-slate-500">{item.desc}</span>
      </span>
    </Link>
  );
}

function SimpleDropdown({
  label,
  items,
  width = "w-[22rem]",
  emphasizeTrigger = false,
}: {
  label: string;
  items: readonly SiteMapItem[];
  width?: string;
  emphasizeTrigger?: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={
          "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 focus:outline-none data-[state=open]:bg-slate-100/80 data-[state=open]:text-slate-900 " +
          (emphasizeTrigger
            ? "border border-emerald-100 bg-emerald-50/30 text-emerald-800 shadow-sm hover:bg-emerald-50 hover:shadow"
            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900")
        }
      >
        {emphasizeTrigger && <Sparkles className="size-3.5 text-emerald-500" />}
        {label} 
        <ChevronDown className="size-3.5 opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="start" 
        sideOffset={12}
        className={`${width} rounded-[2rem] border border-white/60 bg-white/95 p-3 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] backdrop-blur-2xl`}
      >
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="flex flex-col gap-1"
        >
          {items.map((t) => (
            <DropdownMenuItem key={t.to} asChild className="cursor-pointer rounded-2xl p-0 focus:bg-transparent">
              <MenuItemLink item={t} />
            </DropdownMenuItem>
          ))}
        </motion.div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Toolkit uses a 2-column mega-menu layout to keep 8 items scannable. */
function ToolkitMegaMenu() {
  // First 6 = "Use Today", last 2 = "Library & Downloads".
  const useToday = SITE_NAV_TOOLKIT.slice(0, 6);
  const library = SITE_NAV_TOOLKIT.slice(6);
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:text-slate-900 focus:outline-none data-[state=open]:bg-slate-100/80 data-[state=open]:text-slate-900">
        Toolkit <ChevronDown className="size-3.5 opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="start" 
        sideOffset={12}
        className="w-[42rem] rounded-[2rem] border border-white/60 bg-white/95 p-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] backdrop-blur-2xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="grid grid-cols-2 gap-6 divide-x divide-slate-100/80"
        >
          <div className="flex flex-col gap-1 pr-2">
            <p className="px-4 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Use today
            </p>
            <div className="flex flex-col gap-0.5">
              {useToday.map((t) => (
                <DropdownMenuItem key={t.to} asChild className="cursor-pointer rounded-2xl p-0 focus:bg-transparent">
                  <MenuItemLink item={t} />
                </DropdownMenuItem>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1 pl-4">
            <p className="px-4 pb-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Library & downloads
            </p>
            <div className="flex flex-col gap-0.5">
              {library.map((t) => (
                <DropdownMenuItem key={t.to} asChild className="cursor-pointer rounded-2xl p-0 focus:bg-transparent">
                  <MenuItemLink item={t} />
                </DropdownMenuItem>
              ))}
            </div>
          </div>
        </motion.div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const MOBILE_GROUPS: { label: string; items: readonly SiteMapItem[] }[] = [
  { label: "Kits", items: SITE_NAV_START_HERE },
  { label: "What Kids Face", items: SITE_NAV_RISKS },
  { label: "Toolkit", items: SITE_NAV_TOOLKIT },
  { label: "Body & Mind", items: SITE_NAV_BODY_MIND },
  { label: "Plans & Help", items: SITE_NAV_PLANS },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="flex h-16 items-center justify-between gap-3 rounded-full border border-white/60 bg-white/70 px-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/50"
      >
        <div className="pl-2">
          <Logo />
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          <SimpleDropdown label="Kits" items={SITE_NAV_START_HERE} emphasizeTrigger width="w-[24rem]" />
          <SimpleDropdown label="What Kids Face" items={SITE_NAV_RISKS} width="w-[24rem]" />
          <ToolkitMegaMenu />
          <SimpleDropdown label="Body & Mind" items={SITE_NAV_BODY_MIND} />
          <SimpleDropdown label="Plans" items={SITE_NAV_PLANS} />
          <Link
            to="/about"
            activeProps={{ className: "text-slate-900 bg-slate-100/80" }}
            inactiveProps={{ className: "text-slate-600 hover:text-slate-900 hover:bg-slate-50" }}
            className="inline-flex items-center rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200"
          >
            About
          </Link>
        </nav>

        <div className="hidden pr-1 md:block">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <WhatsAppButton size="sm" label="WhatsApp" className="rounded-full shadow-sm" />
          </motion.div>
        </div>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="rounded-full hover:bg-slate-100">
                <Menu className="size-5 text-slate-700" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto rounded-l-[2rem] border-l border-white/40 bg-[#FCFBFA]/95 px-6 backdrop-blur-2xl">
              <SheetHeader className="pt-2">
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-2">
                <Link
                  to="/"
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "bg-emerald-50 text-emerald-800 border-emerald-100/50" }}
                  inactiveProps={{ className: "text-slate-700 hover:bg-slate-50 border-transparent" }}
                  className="rounded-2xl border px-4 py-3.5 text-base font-semibold transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <span className="flex items-center gap-2">
                    🏠 Home
                  </span>
                </Link>

                {MOBILE_GROUPS.map((group) => (
                  <div key={group.label} className="mt-4">
                    <p className="px-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {group.label}
                    </p>
                    <div className="flex flex-col gap-1">
                      {group.items.map((item) => (
                        <MenuItemLink key={item.to} item={item} onClick={() => setOpen(false)} />
                      ))}
                    </div>
                  </div>
                ))}

                <div className="mt-8 mb-6 pb-6 border-b border-slate-100">
                  <WhatsAppButton className="w-full rounded-2xl py-6 text-base shadow-sm" label="WhatsApp us" />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>
    </header>
  );
}