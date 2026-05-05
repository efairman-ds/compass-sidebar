import { useState, useRef, useEffect } from 'react';
import { WORKSPACES, VISIBLE_COUNT } from './data';
import type { Workspace } from './data';

// --- Icons (inline SVG to avoid deps) ---

const IconHome = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M3 9.5L10 3l7 6.5V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M7.5 18V13h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconSearch = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="m13.5 13.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const IconChevron = ({ expanded }: { expanded?: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}>
    <path d="M5 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3.5 17c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const IconHelp = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M7.5 8a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="10" cy="14.5" r="0.75" fill="currentColor"/>
  </svg>
);

const IconDots = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="3.5" r="1.25" fill="currentColor"/>
    <circle cx="8" cy="8" r="1.25" fill="currentColor"/>
    <circle cx="8" cy="12.5" r="1.25" fill="currentColor"/>
  </svg>
);

const IconGrid = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
);

const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const IconArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconBuilding = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M5 6h1M7.5 6h1M10 6h1M5 9h1M7.5 9h1M10 9h1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

// --- Workspace dot icon ---

function WorkspaceDot({ colors, size = 18 }: { colors: [string, string, string]; size?: number }) {
  const r = size * 0.28;
  const cx1 = size * 0.35, cy1 = size * 0.38;
  const cx2 = size * 0.65, cy2 = size * 0.38;
  const cx3 = size * 0.50, cy3 = size * 0.68;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle cx={cx1} cy={cy1} r={r} fill={colors[0]} opacity={0.85}/>
      <circle cx={cx2} cy={cy2} r={r} fill={colors[1]} opacity={0.85}/>
      <circle cx={cx3} cy={cy3} r={r} fill={colors[2]} opacity={0.9}/>
    </svg>
  );
}

// --- Sparkline ---

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 72, h = 36;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// --- Sidebar workspace item ---

function SidebarWorkspaceItem({
  ws,
  active,
  onClick,
}: {
  ws: Workspace;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        padding: '0 10px',
        height: 38,
        borderRadius: 6,
        background: active
          ? 'var(--accent-subtle)'
          : hovered
          ? 'var(--accent-subtle-hover)'
          : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-primary)',
        fontWeight: active ? 600 : 400,
        fontSize: 13.5,
        textAlign: 'left',
        transition: 'background 0.12s',
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      <WorkspaceDot colors={ws.dotColors} size={18} />
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {ws.name}
      </span>
      <span style={{ color: active ? 'var(--accent)' : 'var(--text-muted)', flexShrink: 0 }}>
        <IconChevron />
      </span>
    </button>
  );
}

// --- "View all workspaces" button — the key concept ---

function ViewAllButton({
  total,
  visible,
  onClick,
}: {
  total: number;
  visible: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const hidden = total - visible;

  return (
    <div style={{ padding: '4px 6px 8px' }}>
      {/* Fade-out overlay above the button */}
      <div
        style={{
          height: 28,
          background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.95))',
          marginBottom: -4,
          pointerEvents: 'none',
        }}
      />
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          padding: '7px 10px',
          borderRadius: 6,
          background: hovered ? 'var(--accent-subtle-hover)' : 'var(--accent-subtle)',
          border: `1px solid ${hovered ? 'rgba(67,56,202,0.25)' : 'rgba(67,56,202,0.15)'}`,
          color: 'var(--accent)',
          fontSize: 13,
          fontWeight: 600,
          transition: 'all 0.15s',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <IconGrid />
        <span style={{ flex: 1 }}>View all {total} workspaces</span>
        {/* Overflow badge */}
        <span
          style={{
            background: 'var(--accent)',
            color: '#fff',
            fontSize: 11,
            fontWeight: 700,
            padding: '1px 6px',
            borderRadius: 10,
            lineHeight: '16px',
          }}
        >
          +{hidden}
        </span>
        <IconArrowRight />
      </button>
    </div>
  );
}

// --- Workspace hub card ---

function WorkspaceCard({
  ws,
  active,
  onClick,
}: {
  ws: Workspace;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const trendColor = ws.trend[ws.trend.length - 1] >= ws.trend[0] ? '#16A34A' : '#DC2626';

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-card)',
        border: active ? '1.5px solid var(--accent)' : `1.5px solid ${hovered ? 'var(--border)' : 'transparent'}`,
        borderRadius: 10,
        padding: '14px 16px',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
        boxShadow: hovered || active ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
        transition: 'all 0.15s',
        gap: 10,
      }}
    >
      {/* Card header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <WorkspaceDot colors={ws.dotColors} size={22} />
        <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {ws.name}
        </span>
      </div>

      {/* Meta */}
      <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-muted)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="1" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M3 4h6M3 6.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
          {ws.publications} publications
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.2"/><path d="M1.5 11c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
          {ws.createdBy}
        </span>
      </div>

      {/* Score + sparkline */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          background: 'var(--bg-main)',
          borderRadius: 6,
          padding: '8px 10px',
        }}
      >
        <div>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>
            Performance score
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
            {ws.score.toLocaleString()}
          </div>
        </div>
        <Sparkline data={ws.trend} color={trendColor} />
      </div>
    </button>
  );
}

// --- Main app ---

type View = 'home' | 'hub';

export default function App() {
  const [view, setView] = useState<View>('hub');
  const [activeId, setActiveId] = useState<number>(1);
  const hubRef = useRef<HTMLDivElement>(null);

  const visibleWorkspaces = WORKSPACES.slice(0, VISIBLE_COUNT);

  function goToHub() {
    setView('hub');
    // Scroll hub into view after render
    setTimeout(() => hubRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  }

  // Keep body overflow locked
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-main)' }}>

      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 'var(--sidebar-width)',
          minWidth: 'var(--sidebar-width)',
          background: 'var(--bg-sidebar)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Logo */}
        <div style={{ padding: '16px 14px 12px', borderBottom: '1px solid var(--border-light)', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="7" fill="url(#logoGrad)"/>
              <path d="M8 14a6 6 0 1 1 12 0 6 6 0 0 1-12 0Z" stroke="white" strokeWidth="1.8" fill="none"/>
              <circle cx="14" cy="14" r="2.5" fill="white"/>
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28">
                  <stop offset="0%" stopColor="#6366F1"/>
                  <stop offset="50%" stopColor="#8B5CF6"/>
                  <stop offset="100%" stopColor="#EC4899"/>
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>Compass</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.2 }}>by Dimensions</div>
            </div>
          </div>
        </div>

        {/* Primary nav */}
        <div style={{ padding: '8px 8px 4px', flexShrink: 0 }}>
          <NavItem icon={<IconHome />} label="Home" active={view === 'home'} onClick={() => setView('home')} />
          <NavItem icon={<IconSearch />} label="Search" active={false} onClick={() => {}} />
        </div>

        {/* Workspaces section */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', minHeight: 0 }}>
          <div style={{ padding: '10px 14px 6px', flexShrink: 0 }}>
            <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Workspaces
            </span>
          </div>

          {/* Visible workspace list */}
          <div style={{ padding: '0 8px', flexShrink: 0 }}>
            {visibleWorkspaces.map((ws) => (
              <SidebarWorkspaceItem
                key={ws.id}
                ws={ws}
                active={activeId === ws.id}
                onClick={() => { setActiveId(ws.id); setView('hub'); }}
              />
            ))}
          </div>

          {/* ─── View all workspaces button ─── */}
          <ViewAllButton
            total={WORKSPACES.length}
            visible={VISIBLE_COUNT}
            onClick={goToHub}
          />
        </div>

        {/* Bottom nav */}
        <div style={{ borderTop: '1px solid var(--border-light)', padding: '6px 8px', flexShrink: 0 }}>
          <BottomNavItem icon={<IconUser />} label="Account" />
          <BottomNavItem icon={<IconHelp />} label="Help" />
        </div>

        {/* DS watermark */}
        <div style={{ padding: '8px 14px 12px', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" opacity={0.4}>
            <rect width="14" height="14" rx="3" fill="#64748B"/>
            <text x="2.5" y="10.5" fontSize="8" fontWeight="800" fill="white">DS</text>
          </svg>
          <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500 }}>Digital Science</span>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main
        ref={hubRef}
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '28px 32px',
        }}
      >
        {view === 'home' ? (
          <HomeView onStart={goToHub} />
        ) : (
          <HubView
            workspaces={WORKSPACES}
            activeId={activeId}
            onWorkspaceClick={(id) => setActiveId(id)}
          />
        )}
      </main>
    </div>
  );
}

// --- Nav item ---

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        width: '100%', padding: '0 10px', height: 38, borderRadius: 6,
        background: active ? 'var(--accent-subtle)' : hovered ? 'var(--accent-subtle-hover)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-primary)',
        fontWeight: active ? 600 : 500, fontSize: 13.5,
        transition: 'background 0.12s', cursor: 'pointer',
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function BottomNavItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '0 10px', height: 38, borderRadius: 6,
        background: hovered ? 'var(--accent-subtle-hover)' : 'transparent',
        color: 'var(--text-primary)', fontSize: 13.5, fontWeight: 500,
        transition: 'background 0.12s', cursor: 'pointer',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {icon}
        <span>{label}</span>
      </div>
      <span style={{ color: 'var(--text-muted)' }}><IconDots /></span>
    </div>
  );
}

// --- Home view (empty state) ---

function HomeView({ onStart }: { onStart: () => void }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>Workspaces</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '5px 12px', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
          <IconBuilding />
          AstraZeneca
        </div>
      </div>
      <div style={{
        background: 'linear-gradient(135deg, #E8E9F4 0%, #EEF0FA 100%)',
        border: '1px solid var(--border)',
        borderRadius: 12, padding: '40px 32px', textAlign: 'center',
        marginBottom: 32, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: 80, width: 100, height: 100, borderRadius: '50%', background: 'rgba(99,102,241,0.08)' }}/>
        <div style={{ position: 'absolute', top: 20, right: 30, width: 60, height: 60, borderRadius: '50%', background: 'rgba(99,102,241,0.06)' }}/>
        <div style={{ position: 'absolute', bottom: -10, right: 160, width: 70, height: 70, borderRadius: '50%', background: 'rgba(99,102,241,0.05)' }}/>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
          Start tracking your research performance
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>
          Create a workspace to start adding publications for comparison and benchmarking.
        </p>
        <button
          onClick={onStart}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--accent)', color: 'white',
            padding: '11px 22px', borderRadius: 8, fontSize: 14, fontWeight: 600,
            cursor: 'pointer', border: 'none',
          }}
        >
          <IconPlus /> Start a workspace
        </button>
      </div>
    </div>
  );
}

// --- Hub view ---

function HubView({
  workspaces,
  activeId,
  onWorkspaceClick,
}: {
  workspaces: Workspace[];
  activeId: number;
  onWorkspaceClick: (id: number) => void;
}) {
  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)' }}>Workspaces</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '5px 12px', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
          <IconBuilding />
          AstraZeneca
        </div>
      </div>

      {/* Section heading */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
          Workspaces in your organisation
          <span style={{ marginLeft: 8, fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>
            {workspaces.length} total
          </span>
        </h2>
        <button
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'var(--accent)', color: 'white',
            padding: '7px 14px', borderRadius: 7, fontSize: 13, fontWeight: 600,
            cursor: 'pointer', border: 'none',
          }}
        >
          <IconPlus /> New workspace
        </button>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 14,
      }}>
        {workspaces.map((ws) => (
          <WorkspaceCard
            key={ws.id}
            ws={ws}
            active={activeId === ws.id}
            onClick={() => onWorkspaceClick(ws.id)}
          />
        ))}
      </div>
    </div>
  );
}
