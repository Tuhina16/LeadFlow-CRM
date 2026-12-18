
import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import toast from 'react-hot-toast';

import type {
  Deal,
  DealHealth,
  DealStage,
} from '../../types/deal';

import {
  updateDeal,
  deleteDeal,
} from '../../services/dealService';

import PipelineToolbar from './PipelineToolbar';
import PipelineColumn from './PipelineColumn';

interface PipelineBoardProps {
  deals: Deal[];
  setDeals: Dispatch<SetStateAction<Deal[]>>;
  searchQuery: string;
}

const stages: {
  title: DealStage;
  accent: string;
  background: string;
}[] = [
  {
    title: 'New',
    accent: 'bg-blue-500',
    background: 'bg-blue-50/50',
  },
  {
    title: 'Contacted',
    accent: 'bg-purple-500',
    background: 'bg-purple-50/50',
  },
  {
    title: 'Negotiation',
    accent: 'bg-amber-500',
    background: 'bg-amber-50/50',
  },
  {
    title: 'Closed Won',
    accent: 'bg-emerald-500',
    background: 'bg-emerald-50/50',
  },
  {
    title: 'Closed Lost',
    accent: 'bg-rose-500',
    background: 'bg-rose-50/50',
  },
];

function PipelineBoard({
  deals,
  setDeals,
  searchQuery,
}: PipelineBoardProps) {
  const [activeFilter, setActiveFilter] = useState<DealHealth | 'All'>('All');
  const [saving, setSaving] = useState(false);

  // Move a deal and save its new stage in MongoDB.
  const handleMoveDeal = async (
    dealId: string,
    newStage: DealStage
  ) => {
    try {
      setSaving(true);

      const savedDeal = await updateDeal(dealId, {
        stage: newStage,
      });

      setDeals((previousDeals) =>
        previousDeals.map((deal) =>
          deal.id === dealId ? savedDeal : deal
        )
      );

      toast.success('Deal moved successfully!');
    } catch (error) {
      console.error('Failed to move deal:', error);
      toast.error('Unable to move deal. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Edit a deal and save the changes in MongoDB.
  const handleUpdateDeal = async (updatedDeal: Deal) => {
    try {
      setSaving(true);

      const savedDeal = await updateDeal(
        updatedDeal.id,
        updatedDeal
      );

      setDeals((previousDeals) =>
        previousDeals.map((deal) =>
          deal.id === savedDeal.id ? savedDeal : deal
        )
      );

      toast.success('Deal updated successfully!');
    } catch (error) {
      console.error('Failed to update deal:', error);
      toast.error('Unable to update deal. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Delete a deal from MongoDB and the frontend.
  const handleDeleteDeal = async (dealId: string) => {
    try {
      setSaving(true);

      await deleteDeal(dealId);

      setDeals((previousDeals) =>
        previousDeals.filter((deal) => deal.id !== dealId)
      );

      toast.success('Deal deleted successfully!');
    } catch (error) {
      console.error('Failed to delete deal:', error);
      toast.error('Unable to delete deal. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Apply health filter and search together.
  const filteredDeals = deals.filter((deal) => {
    const matchesHealth =
      activeFilter === 'All' || deal.health === activeFilter;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      deal.name.toLowerCase().includes(query) ||
      deal.company.toLowerCase().includes(query);

    return matchesHealth && matchesSearch;
  });

  // Calculate total pipeline value.
  const totalValue = deals.reduce(
    (total, deal) => total + deal.value,
    0
  );

  // Calculate value of closed-won deals.
  const wonValue = deals
    .filter((deal) => deal.stage === 'Closed Won')
    .reduce((total, deal) => total + deal.value, 0);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <PipelineToolbar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* Saving indicator */}
      {saving && (
        <div className="flex items-center gap-2 px-8 pb-3 text-sm text-purple-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-purple-500" />
          Saving changes...
        </div>
      )}

      {/* Pipeline summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-8 pb-3">
        <p className="text-sm text-slate-500">
          Showing{' '}
          <span className="font-semibold text-slate-700">
            {filteredDeals.length}
          </span>{' '}
          of {deals.length} deals
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <p className="text-sm text-slate-500">
            Pipeline Value:{' '}
            <span className="font-semibold text-slate-800">
              ${totalValue.toLocaleString('en-US')}
            </span>
          </p>

          <p className="text-sm text-slate-500">
            Closed Won:{' '}
            <span className="font-semibold text-emerald-600">
              ${wonValue.toLocaleString('en-US')}
            </span>
          </p>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="grid min-h-0 flex-1 grid-cols-5 gap-4 overflow-x-auto px-8 pb-6">
        {stages.map((stage) => {
          const stageDeals = filteredDeals.filter(
            (deal) => deal.stage === stage.title
          );

          return (
            <PipelineColumn
              key={stage.title}
              title={stage.title}
              deals={stageDeals}
              accent={stage.accent}
              background={stage.background}
              onMoveDeal={handleMoveDeal}
              onUpdateDeal={handleUpdateDeal}
              onDeleteDeal={handleDeleteDeal}
            />
          );
        })}
      </div>

      {filteredDeals.length === 0 && (
        <div className="px-8 pb-6 text-center text-sm text-slate-500">
          No deals found. Try another search or change your filter.
        </div>
      )}
    </div>
  );
}

export default PipelineBoard;
