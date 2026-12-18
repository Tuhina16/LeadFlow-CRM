
import { useState } from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';

import type { Deal, DealStage } from '../../types/deal';
import DealCard from './DealCard';

interface PipelineColumnProps {
  title: DealStage;
  deals: Deal[];
  accent: string;
  background: string;
  onMoveDeal: (dealId: string, stage: DealStage) => void;
  onUpdateDeal: (updatedDeal: Deal) => void;
  onDeleteDeal: (dealId: string) => void;
}

function PipelineColumn({
  title,
  deals,
  accent,
  background,
  onMoveDeal,
  onUpdateDeal,
  onDeleteDeal,
}: PipelineColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const totalValue = deals.reduce(
    (total, deal) => total + deal.value,
    0
  );

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    const dealId = event.dataTransfer.getData('text/plain');

    if (dealId) {
      onMoveDeal(dealId, title);
    }

    setIsDragOver(false);
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`flex min-w-64 flex-col rounded-xl p-3 transition ${
        isDragOver
          ? 'bg-purple-100 ring-2 ring-purple-300'
          : background
      }`}
    >
      {/* Column heading */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${accent}`} />

          <h3 className="text-sm font-semibold text-slate-800">
            {title}
          </h3>

          <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500">
            {deals.length}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700"
            title="Add deal"
          >
            <Plus size={17} />
          </button>

          <button
            className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700"
            title="More options"
          >
            <MoreHorizontal size={17} />
          </button>
        </div>
      </div>

      {/* Column value */}
      <p className="mb-3 text-xs text-slate-500">
        ${totalValue.toLocaleString('en-US')} total value
      </p>

      {/* Deal cards */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        {deals.map((deal) => (
          <DealCard
            key={deal.id}
            deal={deal}
            onUpdateDeal={onUpdateDeal}
            onDeleteDeal={onDeleteDeal}
          />
        ))}

        {deals.length === 0 && (
          <div className="rounded-lg border-2 border-dashed border-slate-200 p-5 text-center text-xs text-slate-400">
            Drop deals here
          </div>
        )}
      </div>
    </div>
  );
}

export default PipelineColumn;
