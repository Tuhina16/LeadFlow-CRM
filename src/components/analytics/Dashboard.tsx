
import {
  BriefcaseBusiness,
  DollarSign,
  Trophy,
  Target,
} from 'lucide-react';

import type { Deal, DealStage } from '../../types/deal';

import StatCard from './StatCard';
import RevenueChart from './RevenueChart';
import DealDistribution from './DealDistribution';
import SalesPerformance from './SalesPerformance';

interface DashboardProps {
  deals: Deal[];
}

const stages: DealStage[] = [
  'New',
  'Contacted',
  'Negotiation',
  'Closed Won',
  'Closed Lost',
];

function Dashboard({ deals }: DashboardProps) {
  // Calculate total number of deals.
  const totalDeals = deals.length;

  // Calculate open pipeline value.
  const openDeals = deals.filter(
    (deal) =>
      deal.stage !== 'Closed Won' &&
      deal.stage !== 'Closed Lost'
  );

  const pipelineValue = openDeals.reduce(
    (total, deal) => total + deal.value,
    0
  );

  // Calculate closed-won revenue.
  const wonDeals = deals.filter(
    (deal) => deal.stage === 'Closed Won'
  );

  const wonRevenue = wonDeals.reduce(
    (total, deal) => total + deal.value,
    0
  );

  // Calculate win rate from completed deals.
  const lostDeals = deals.filter(
    (deal) => deal.stage === 'Closed Lost'
  );

  const decidedDeals = wonDeals.length + lostDeals.length;

  const winRate =
    decidedDeals > 0
      ? (wonDeals.length / decidedDeals) * 100
      : 0;

  // Prepare deal distribution data.
  const distributionData = stages.map((stage) => ({
    stage,
    count: deals.filter((deal) => deal.stage === stage).length,
  }));

  // Prepare monthly revenue data from closed-won deals.
  const monthlyRevenue = new Map<string, number>();

  wonDeals.forEach((deal) => {
    const date = new Date(deal.closingDate);

    if (Number.isNaN(date.getTime())) return;

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    monthlyRevenue.set(
      monthKey,
      (monthlyRevenue.get(monthKey) || 0) + deal.value
    );
  });

  const revenueData = Array.from(monthlyRevenue.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, revenue]) => {
      const [year, month] = monthKey.split('-').map(Number);

      return {
        month: new Date(year, month - 1).toLocaleDateString(
          'en-US',
          { month: 'short', year: '2-digit' }
        ),
        revenue,
      };
    });

  // Prepare sales representative performance data.
  const salesMap = new Map<string, number>();

  wonDeals.forEach((deal) => {
    const representative = deal.assignedTo;

    salesMap.set(
      representative,
      (salesMap.get(representative) || 0) + deal.value
    );
  });

  const salesData = Array.from(salesMap.entries())
    .map(([name, revenue]) => ({
      name,
      revenue,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  const formatCurrency = (value: number) =>
    `$${value.toLocaleString('en-US')}`;

  return (
    <div className="h-full overflow-y-auto bg-slate-100 p-6 md:p-8">
      {/* Dashboard heading */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">
          Sales Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Track your sales performance and business growth.
        </p>
      </div>

      {/* Statistics cards */}
      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Deals"
          value={totalDeals.toString()}
          change={`${wonDeals.length} won`}
          description="Successfully closed"
          icon={BriefcaseBusiness}
          iconColor="text-blue-600"
          iconBackground="bg-blue-50"
        />

        <StatCard
          title="Pipeline Value"
          value={formatCurrency(pipelineValue)}
          change={`${openDeals.length} open`}
          description="Active opportunities"
          icon={DollarSign}
          iconColor="text-purple-600"
          iconBackground="bg-purple-50"
        />

        <StatCard
          title="Won Revenue"
          value={formatCurrency(wonRevenue)}
          change={`${wonDeals.length} deals`}
          description="Closed successfully"
          icon={Trophy}
          iconColor="text-emerald-600"
          iconBackground="bg-emerald-50"
        />

        <StatCard
          title="Win Rate"
          value={`${winRate.toFixed(1)}%`}
          change={`${decidedDeals} decided`}
          description="Won or lost deals"
          icon={Target}
          iconColor="text-amber-600"
          iconBackground="bg-amber-50"
        />
      </div>

      {/* Revenue and distribution charts */}
      <div className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RevenueChart data={revenueData} />

        <DealDistribution data={distributionData} />
      </div>

      {/* Sales performance */}
      <div className="grid grid-cols-1">
        <SalesPerformance data={salesData} />
      </div>

      {/* Empty data message */}
      {deals.length === 0 && (
        <p className="mt-6 text-center text-sm text-slate-500">
          No deal data available yet. Create your first deal to see
          your analytics.
        </p>
      )}
    </div>
  );
}

export default Dashboard;
