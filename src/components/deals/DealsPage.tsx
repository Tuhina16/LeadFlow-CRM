
import { useMemo, useState } from 'react';
import {
  BriefcaseBusiness,
  TrendingUp,
  Trophy,
  XCircle,
  Search,
  CalendarDays,
  Eye,
  Pencil,
  Trash2,
  X,
  ArrowUpRight,
  SlidersHorizontal,
  Building2,
  UserRound,
} from 'lucide-react';

import type { Deal, DealStage, DealHealth } from '../../types/deal';

interface DealsPageProps {
  deals: Deal[];
  onUpdateDeal: (
    id: string,
    updatedFields: Partial<Deal>
  ) => Promise<void>;
  onDeleteDeal: (id: string) => Promise<void>;
}

const stages: DealStage[] = [
  'New',
  'Contacted',
  'Negotiation',
  'Closed Won',
  'Closed Lost',
];

const healthOptions: DealHealth[] = [
  'On Track',
  'Need Attention',
  'At Risk',
];

const currency = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const stageStyles: Record<DealStage, string> = {
  New: 'bg-slate-100 text-slate-700',
  Contacted: 'bg-sky-50 text-sky-700',
  Negotiation: 'bg-violet-50 text-violet-700',
  'Closed Won': 'bg-emerald-50 text-emerald-700',
  'Closed Lost': 'bg-rose-50 text-rose-700',
};

const healthStyles: Record<DealHealth, string> = {
  'On Track': 'bg-emerald-50 text-emerald-700',
  'Need Attention': 'bg-amber-50 text-amber-700',
  'At Risk': 'bg-rose-50 text-rose-700',
};

const inputStyle =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100';

const DealsPage = ({
  deals,
  onUpdateDeal,
  onDeleteDeal,
}: DealsPageProps) => {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');

  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [modal, setModal] = useState<'view' | 'edit' | 'delete' | null>(null);

  const [formData, setFormData] = useState<Omit<Deal, 'id'>>({
    name: '',
    company: '',
    value: 0,
    closingDate: '',
    assignedTo: '',
    initials: '',
    health: 'On Track',
    stage: 'New',
  });

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const term = search.toLowerCase();

      const matchesSearch =
        deal.name.toLowerCase().includes(term) ||
        deal.company.toLowerCase().includes(term) ||
        deal.assignedTo.toLowerCase().includes(term);

      const matchesStage =
        stageFilter === 'All' || deal.stage === stageFilter;

      return matchesSearch && matchesStage;
    });
  }, [deals, search, stageFilter]);

  const activeDeals = deals.filter(
    (deal) =>
      deal.stage !== 'Closed Won' &&
      deal.stage !== 'Closed Lost'
  );

  const pipelineValue = activeDeals.reduce(
    (total, deal) => total + deal.value,
    0
  );

  const wonDeals = deals.filter(
    (deal) => deal.stage === 'Closed Won'
  );

  const lostDeals = deals.filter(
    (deal) => deal.stage === 'Closed Lost'
  );

  const openEditModal = (deal: Deal) => {
    setSelectedDeal(deal);

    setFormData({
      name: deal.name,
      company: deal.company,
      value: deal.value,
      closingDate: deal.closingDate?.slice(0, 10) || '',
      assignedTo: deal.assignedTo,
      initials: deal.initials,
      health: deal.health,
      stage: deal.stage,
    });

    setModal('edit');
  };

  const closeModal = () => {
    if (saving || deleting) return;
    setModal(null);
    setSelectedDeal(null);
  };

  const handleSave = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!selectedDeal) return;

    setSaving(true);

    try {
      await onUpdateDeal(selectedDeal.id, formData);
      setModal(null);
      setSelectedDeal(null);
    } catch (error) {
      console.error('Unable to save deal:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedDeal) return;

    setDeleting(true);

    try {
      await onDeleteDeal(selectedDeal.id);
      setModal(null);
      setSelectedDeal(null);
    } catch (error) {
      console.error('Unable to delete deal:', error);
    } finally {
      setDeleting(false);
    }
  };

  const updateField = <K extends keyof Omit<Deal, 'id'>>(
    field: K,
    value: Omit<Deal, 'id'>[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-7 px-6 py-6 text-slate-800">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Sales Management
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Deals
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of your opportunities and monitor your sales performance.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {activeDeals.length} active opportunities
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Deals"
          value={deals.length.toString()}
          icon={<BriefcaseBusiness size={19} />}
          iconBg="bg-slate-100 text-slate-600"
          subtitle="All opportunities"
        />

        <SummaryCard
          title="Pipeline Value"
          value={currency(pipelineValue)}
          icon={<TrendingUp size={19} />}
          iconBg="bg-blue-50 text-blue-600"
          subtitle="Active deal value"
        />

        <SummaryCard
          title="Won Deals"
          value={wonDeals.length.toString()}
          icon={<Trophy size={19} />}
          iconBg="bg-emerald-50 text-emerald-600"
          subtitle="Successfully closed"
        />

        <SummaryCard
          title="Lost Deals"
          value={lostDeals.length.toString()}
          icon={<XCircle size={19} />}
          iconBg="bg-rose-50 text-rose-600"
          subtitle="Closed opportunities"
        />
      </div>

      {/* Deals Section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              All Deals
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View, search and manage your sales opportunities.
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
            Showing {filteredDeals.length} of {deals.length} deals
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-100 bg-white p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by deal, company or owner..."
              className={`${inputStyle} pl-10`}
            />
          </div>

          <div className="relative sm:w-52">
            <SlidersHorizontal
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={stageFilter}
              onChange={(event) => setStageFilter(event.target.value)}
              className={`${inputStyle} appearance-none pl-10`}
            >
              <option value="All">All Stages</option>
              {stages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Deals Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-4 font-semibold">Deal</th>
                <th className="px-4 py-4 font-semibold">Company</th>
                <th className="px-4 py-4 font-semibold">Value</th>
                <th className="px-4 py-4 font-semibold">Stage</th>
                <th className="px-4 py-4 font-semibold">Health</th>
                <th className="px-4 py-4 font-semibold">Closing Date</th>
                <th className="px-4 py-4 font-semibold">Owner</th>
                <th className="px-4 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredDeals.map((deal) => (
                <tr
                  key={deal.id}
                  className="transition-colors hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-800">
                      {deal.name}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      Deal opportunity
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Building2 size={15} className="text-slate-400" />
                      {deal.company}
                    </div>
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-800">
                    {currency(deal.value)}
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      label={deal.stage}
                      className={stageStyles[deal.stage]}
                    />
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge
                      label={deal.health}
                      className={healthStyles[deal.health]}
                    />
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-slate-500">
                    {deal.closingDate
                      ? new Date(deal.closingDate).toLocaleDateString('en-IN')
                      : '—'}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                        {deal.initials}
                      </div>
                      <span className="text-slate-600">
                        {deal.assignedTo}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-1 whitespace-nowrap">
                      <ActionButton
                        title="View deal"
                        onClick={() => {
                          setSelectedDeal(deal);
                          setModal('view');
                        }}
                      >
                        <Eye size={16} />
                      </ActionButton>

                      <ActionButton
                        title="Edit deal"
                        onClick={() => openEditModal(deal)}
                      >
                        <Pencil size={16} />
                      </ActionButton>

                      <ActionButton
                        title="Delete deal"
                        onClick={() => {
                          setSelectedDeal(deal);
                          setModal('delete');
                        }}
                      >
                        <Trash2 size={16} />
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDeals.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                      <BriefcaseBusiness size={22} />
                    </div>
                    <p className="mt-3 font-semibold text-slate-700">
                      No deals found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try another search or change the stage filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modals */}
      {modal && selectedDeal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[3px]"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {modal === 'view'
                    ? 'Deal Details'
                    : modal === 'edit'
                      ? 'Edit Deal'
                      : 'Delete Deal'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {modal === 'view'
                    ? 'Review the details of this opportunity.'
                    : modal === 'edit'
                      ? 'Make changes to this deal.'
                      : 'This action cannot be undone.'}
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving || deleting}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            {/* View Deal */}
            {modal === 'view' && (
              <div className="space-y-4">
                <div className="mb-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Deal Value
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">
                    {currency(selectedDeal.value)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge
                      label={selectedDeal.stage}
                      className={stageStyles[selectedDeal.stage]}
                    />
                    <StatusBadge
                      label={selectedDeal.health}
                      className={healthStyles[selectedDeal.health]}
                    />
                  </div>
                </div>

                <DetailRow label="Deal Name" value={selectedDeal.name} />
                <DetailRow label="Company" value={selectedDeal.company} />
                <DetailRow
                  label="Closing Date"
                  value={
                    selectedDeal.closingDate
                      ? new Date(selectedDeal.closingDate).toLocaleDateString('en-IN')
                      : '—'
                  }
                />
                <DetailRow label="Assigned To" value={selectedDeal.assignedTo} />

                <button
                  onClick={closeModal}
                  className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  Close
                </button>
              </div>
            )}

            {/* Edit Deal */}
            {modal === 'edit' && (
              <form onSubmit={handleSave} className="space-y-4">
                <FormField label="Deal Name">
                  <input
                    required
                    value={formData.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Company">
                  <input
                    required
                    value={formData.company}
                    onChange={(event) => updateField('company', event.target.value)}
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Deal Value (₹)">
                  <input
                    required
                    type="number"
                    min="0"
                    value={formData.value}
                    onChange={(event) => updateField('value', Number(event.target.value))}
                    className={inputStyle}
                  />
                </FormField>

                <FormField label="Closing Date">
                  <div className="relative">
                    <CalendarDays
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      required
                      type="date"
                      value={formData.closingDate}
                      onChange={(event) => updateField('closingDate', event.target.value)}
                      className={`${inputStyle} pl-10`}
                    />
                  </div>
                </FormField>

                <FormField label="Assigned To">
                  <div className="relative">
                    <UserRound
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      required
                      value={formData.assignedTo}
                      onChange={(event) => {
                        const name = event.target.value;
                        updateField('assignedTo', name);
                        updateField(
                          'initials',
                          name
                            .trim()
                            .split(/\s+/)
                            .map((part) => part[0] || '')
                            .join('')
                            .slice(0, 2)
                            .toUpperCase()
                        );
                      }}
                      className={`${inputStyle} pl-10`}
                    />
                  </div>
                </FormField>

                <FormField label="Stage">
                  <select
                    value={formData.stage}
                    onChange={(event) =>
                      updateField('stage', event.target.value as DealStage)
                    }
                    className={inputStyle}
                  >
                    {stages.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Deal Health">
                  <select
                    value={formData.health}
                    onChange={(event) =>
                      updateField('health', event.target.value as DealHealth)
                    }
                    className={inputStyle}
                  >
                    {healthOptions.map((health) => (
                      <option key={health} value={health}>
                        {health}
                      </option>
                    ))}
                  </select>
                </FormField>

                <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={saving}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            )}

            {/* Delete Confirmation */}
            {modal === 'delete' && (
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Trash2 size={21} />
                </div>

                <p className="text-sm leading-6 text-slate-600">
                  Are you sure you want to delete{' '}
                  <span className="font-semibold text-slate-900">
                    {selectedDeal.name}
                  </span>
                  ? This action cannot be undone.
                </p>

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    onClick={closeModal}
                    disabled={deleting}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-rose-700 disabled:opacity-50"
                  >
                    {deleting ? 'Deleting...' : 'Delete Deal'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* Summary Card */
const SummaryCard = ({
  title,
  value,
  icon,
  iconBg,
  subtitle,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  iconBg: string;
  subtitle: string;
}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
        {icon}
      </div>
    </div>

    <div className="mt-4 flex items-end justify-between gap-2">
      <p className="text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      <ArrowUpRight size={17} className="mb-1 text-slate-300" />
    </div>

    <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
  </div>
);

/* Status Badge */
const StatusBadge = ({
  label,
  className,
}: {
  label: string;
  className: string;
}) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>
    {label}
  </span>
);

/* Action Button */
const ActionButton = ({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    title={title}
    onClick={onClick}
    className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800"
  >
    {children}
  </button>
);

/* Form Field */
const FormField = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-slate-600">
      {label}
    </label>
    {children}
  </div>
);

/* Deal Detail Row */
const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
    <span className="text-sm text-slate-500">{label}</span>
    <span className="text-right text-sm font-medium text-slate-800">
      {value}
    </span>
  </div>
);

export default DealsPage;
