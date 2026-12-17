import {
  LayoutDashboard, Siren, Database, Network, Monitor, Mail,
  ShieldAlert, FolderClosed, FileBarChart, UserCircle, X,
} from "lucide-react"
import { useEffect } from "react"
import { useIncidentEngine } from "../state/IncidentEngine"

const NAV = [
  { id: "overview", label: "SOC Dashboard", icon: LayoutDashboard },
  { id: "incidents", label: "Incidents", icon: Siren, badge: 2 },
  { id: "siem", label: "SIEM", icon: Database },
  { id: "network", label: "Network Monitor", icon: Network },
  { id: "endpoints", label: "Endpoints", icon: Monitor },
  { id: "email", label: "Email Analysis", icon: Mail },
  { id: "intel", label: "Threat Intelligence", icon: ShieldAlert },
  { id: "files", label: "Case Files", icon: FolderClosed },
  { id: "reports", label: "Reports", icon: FileBarChart },
]

function SidebarContent({ onNavigate, onClose }) {
  const { state, dispatch } = useIncidentEngine()

  const go = (action) => {
    dispatch(action)
    if (onNavigate) onNavigate()
  }

  return (
    <>
      <div className="flex items-center gap-2 px-2 pb-6">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-signal/15">
          <ShieldAlert size={15} className="text-signal" />
        </div>
        <div className="flex-1">
          <p className="font-mono text-[13px] font-semibold tracking-[0.15em] text-ink">CASE:404</p>
          <p className="text-[9px] tracking-wide text-ink-faint">Cybersecurity Ops Simulator</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-ink-dim transition hover:bg-panel/60 hover:text-ink"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
        {NAV.map((item) => {
          const Icon = item.icon
          const active = state.activePanel === item.id
          return (
            <button
              key={item.id}
              onClick={() => go({ type: "SET_PANEL", panel: item.id })}
              className={`flex items-center gap-2.5 rounded-md px-2.5 py-2.5 text-left text-[13px] transition md:py-2 ${
                active ? "bg-panel-raised text-ink" : "text-ink-dim hover:bg-panel/60 hover:text-ink"
              }`}
            >
              <Icon size={15} className={active ? "text-signal" : ""} />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="rounded bg-critical/20 px-1.5 py-0.5 text-[10px] font-semibold text-critical">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}

        <button
          onClick={() => go({ type: "GO_TO", view: "profile" })}
          className="mt-1 flex items-center gap-2.5 rounded-md px-2.5 py-2.5 text-left text-[13px] text-ink-dim transition hover:bg-panel/60 hover:text-ink md:py-2"
        >
          <UserCircle size={15} />
          <span className="flex-1">My Profile</span>
        </button>
      </nav>

      <div className="mt-6 border-t border-line-soft pt-4 px-2">
        <p className="font-mono text-sm font-semibold tracking-[0.1em] text-ink">A.F.I.A.</p>
        <p className="mt-1 text-[11px] leading-snug text-ink-dim">Advanced Financial Intelligence &amp; Analytics</p>
        <p className="mt-2 text-[10px] text-ink-faint">Secure today. Stronger tomorrow.</p>
      </div>
    </>
  )
}

export default function Sidebar({ mobileOpen = false, onClose }) {
  // Lock page scroll and allow Escape to close while the mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => { if (e.key === "Escape" && onClose) onClose() }
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [mobileOpen, onClose])

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-line bg-abyss px-3 py-4 md:flex">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 max-w-[80vw] flex-col border-r border-line bg-abyss px-3 py-4 shadow-2xl transition-transform duration-200 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <SidebarContent onNavigate={onClose} onClose={onClose} />
      </aside>
    </>
  )
}
