
import {
  LayoutDashboard,
  GitBranch,
  Users,
  BriefcaseBusiness,
  MessageSquare,
  ChartNoAxesCombined,
  Settings,
  CircleHelp,
  ChevronDown,
  Plus,
  UsersRound,
  Target,
  Building2,
  Zap,
} from 'lucide-react';

type Page = 'Dashboard' | 'Pipeline' | 'Leads';

interface SidebarProps {
  activeItem: Page;
  onNavigate: (page: Page) => void;
}

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Pipeline', icon: GitBranch },
  { name: 'Leads', icon: Users },
  { name: 'Deals', icon: BriefcaseBusiness },
  { name: 'Inbox', icon: MessageSquare, badge: 6 },
  { name: 'Reports & Analytics', icon: ChartNoAxesCombined },
];

const Sidebar = ({
  activeItem,
  onNavigate,
}: SidebarProps) => {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5">

      {/* Logo Section */}
      <div className="mb-8 flex shrink-0 items-center gap-3 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
          <Zap size={21} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            LeadFlow
          </h1>

          <p className="text-xs text-slate-500">
            Sales CRM Platform
          </p>
        </div>
      </div>

      {/* Team Selector */}
      <button
        className="mb-6 flex w-full shrink-0 items-center justify-between rounded-lg bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
      >
        <span className="flex items-center gap-2">
          <UsersRound size={17} />
          Sales Team
        </span>

        <ChevronDown size={16} />
      </button>

      {/* Main Navigation */}
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto">

        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;

          return (
            <button
              key={item.name}
              onClick={() => {
                if (
                  item.name === 'Dashboard' ||
                  item.name === 'Pipeline' ||
                  item.name === 'Leads'
                ) {
                  onNavigate(item.name);
                }
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-blue-50 font-semibold text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Icon size={18} className="shrink-0" />

                <span className="truncate">
                  {item.name}
                </span>
              </span>

              {item.badge !== undefined && (
                <span className="shrink-0 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Favorites Section */}
        <div className="mt-6 border-t border-slate-200 pt-5">

          <div className="mb-3 flex items-center justify-between px-3">
            <span className="text-xs font-medium text-slate-500">
              FAVORITES
            </span>

            <button
              aria-label="Add favorite"
              className="text-slate-400 transition-colors hover:text-slate-700"
            >
              <Plus size={16} />
            </button>
          </div>

          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50">
            <Target size={17} className="shrink-0" />
            Q1 Targets
          </button>

          <button className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50">
            <span className="flex min-w-0 items-center gap-3">
              <Building2 size={17} className="shrink-0" />
              <span className="truncate">Enterprise Leads</span>
            </span>

            <span className="shrink-0 rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
              2
            </span>
          </button>

          <button className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50">
            <span className="flex items-center gap-3">
              <UsersRound size={17} />
              Teams
            </span>

            <Plus size={16} />
          </button>

        </div>
      </nav>

      {/* Bottom Section */}
      <div className="mt-4 shrink-0 border-t border-slate-200 pt-4">

        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <Settings size={18} />
          Settings
        </button>

        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <CircleHelp size={18} />
          Help Center
        </button>

      </div>
    </aside>
  );
};

export default Sidebar;
