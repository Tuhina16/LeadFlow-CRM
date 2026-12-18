
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import {
  CalendarDays,
  CircleDollarSign,
  MoreHorizontal,
  GripVertical,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';

import type { Deal } from '../../types/deal';

interface DealCardProps {
  deal: Deal;
  onUpdateDeal: (updatedDeal: Deal) => void;
  onDeleteDeal: (dealId: string) => void;
}

const healthStyles = {
  'On Track': 'bg-emerald-50 text-emerald-700',
  'Need Attention': 'bg-amber-50 text-amber-700',
  'At Risk': 'bg-rose-50 text-rose-700',
};

function DealCard({
  deal,
  onUpdateDeal,
  onDeleteDeal,
}: DealCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [formData, setFormData] = useState({
    name: deal.name,
    company: deal.company,
    value: String(deal.value),
    closingDate: deal.closingDate,
    assignedTo: deal.assignedTo,
  });

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleEdit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const assignedTo = formData.assignedTo.trim();

    const initials = assignedTo
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    onUpdateDeal({
      ...deal,
      name: formData.name.trim(),
      company: formData.company.trim(),
      value: Number(formData.value),
      closingDate: formData.closingDate,
      assignedTo,
      initials,
    });

    setShowEditModal(false);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${deal.name}"?`
    );

    if (confirmed) {
      onDeleteDeal(deal.id);
    }

    setShowMenu(false);
  };

  return (
    <>
      <div
        draggable
        onDragStart={(event) => {
          event.dataTransfer.setData('text/plain', deal.id);
          event.dataTransfer.effectAllowed = 'move';
        }}
        className="group relative cursor-grab rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing"
      >
        {/* Card header */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-2">
            <GripVertical
              size={16}
              className="mt-1 shrink-0 text-slate-300"
            />

            <div className="min-w-0">
              <h3 className="break-words text-sm font-semibold text-slate-800">
                {deal.name}
              </h3>

              <p className="mt-1 break-words text-xs text-slate-500">
                {deal.company}
              </p>
            </div>
          </div>

          {/* Actions menu */}
          <div className="relative shrink-0">
            <button
              onClick={() => setShowMenu(!showMenu)}
              onMouseDown={(event) => event.stopPropagation()}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              title="Deal options"
            >
              <MoreHorizontal size={18} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 z-20 w-36 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                <button
                  onClick={() => {
                    setFormData({
                      name: deal.name,
                      company: deal.company,
                      value: String(deal.value),
                      closingDate: deal.closingDate,
                      assignedTo: deal.assignedTo,
                    });

                    setShowMenu(false);
                    setShowEditModal(true);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Pencil size={15} />
                  Edit Deal
                </button>

                <button
                  onClick={handleDelete}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Delete Deal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Deal value */}
        <div className="mb-3 flex items-center gap-2">
          <CircleDollarSign size={15} className="text-slate-400" />

          <span className="text-sm font-semibold text-slate-800">
            ${deal.value.toLocaleString('en-US')}
          </span>
        </div>

        {/* Closing date */}
        <div className="mb-3 flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={14} />

          <span>
            {new Date(`${deal.closingDate}T00:00:00`).toLocaleDateString(
              'en-US',
              {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              }
            )}
          </span>
        </div>

        {/* Card footer */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-[10px] font-bold text-purple-700">
              {deal.initials}
            </div>

            <span className="text-xs text-slate-600">
              {deal.assignedTo}
            </span>
          </div>

          <span
            className={`rounded-full px-2 py-1 text-[10px] font-semibold ${healthStyles[deal.health]}`}
          >
            {deal.health}
          </span>
        </div>
      </div>

      {/* Edit Deal Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Edit Deal
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update your deal information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEdit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Deal Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Company Name
                </label>

                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Deal Value ($)
                  </label>

                  <input
                    name="value"
                    type="number"
                    min="1"
                    value={formData.value}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Closing Date
                  </label>

                  <input
                    name="closingDate"
                    type="date"
                    value={formData.closingDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Assigned To
                </label>

                <input
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default DealCard;
