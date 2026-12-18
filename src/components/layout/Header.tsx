
import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

import {
  Search,
  Share2,
  Bell,
  Sparkles,
  Plus,
  X,
} from 'lucide-react';

import type { Deal, DealStage } from '../../types/deal';

interface HeaderProps {
  onCreateDeal: (newDeal: Deal) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

function Header({
  onCreateDeal,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [showModal, setShowModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    value: '',
    closingDate: '',
    stage: 'New' as DealStage,
    assignedTo: '',
  });

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const assignedTo = formData.assignedTo.trim();

    const initials = assignedTo
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newDeal: Deal = {
      id: `D${Date.now()}`,
      name: formData.name.trim(),
      company: formData.company.trim(),
      value: Number(formData.value),
      closingDate: formData.closingDate,
      assignedTo,
      initials,
      health: 'On Track',
      stage: formData.stage,
    };

    onCreateDeal(newDeal);

    setFormData({
      name: '',
      company: '',
      value: '',
      closingDate: '',
      stage: 'New',
      assignedTo: '',
    });

    setShowModal(false);
    setMessage('Deal created successfully!');

    window.setTimeout(() => setMessage(''), 3000);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'LeadFlow CRM',
      text: 'Check out my LeadFlow CRM dashboard!',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setMessage('Dashboard link copied!');
        window.setTimeout(() => setMessage(''), 3000);
      }
    } catch {
      setMessage('Unable to share right now.');
      window.setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <>
      <header className="border-b border-slate-200 bg-white px-8 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Pipeline
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track and manage your sales opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5">
              <Search size={17} className="shrink-0 text-slate-400" />

              <input
                type="text"
                placeholder="Search deals or companies..."
                value={searchQuery}
                onChange={(event) =>
                  onSearchChange(event.target.value)
                }
                className="w-48 bg-transparent text-sm outline-none"
              />

              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="text-slate-400 hover:text-slate-700"
                  title="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Share */}
            <button
              onClick={handleShare}
              className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
              title="Share dashboard"
            >
              <Share2 size={18} />
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() =>
                  setShowNotifications(!showNotifications)
                }
                className="relative rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
                title="Notifications"
              >
                <Bell size={18} />

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 z-30 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
                  <h3 className="font-semibold text-slate-800">
                    Notifications
                  </h3>

                  <div className="mt-3 space-y-3 text-sm text-slate-600">
                    <p>New deal added to your pipeline.</p>
                    <p>2 leads need your attention.</p>
                    <p>Your weekly report is ready.</p>
                  </div>
                </div>
              )}
            </div>

            {/* AI Assistant */}
            <button
              onClick={() => setShowAI(!showAI)}
              className="flex items-center gap-2 rounded-lg border border-purple-200 bg-purple-50 px-3 py-2.5 text-sm font-medium text-purple-700 hover:bg-purple-100"
            >
              <Sparkles size={17} />
              Ask AI
            </button>

            {/* New Deal */}
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
            >
              <Plus size={17} />
              New Deal
            </button>
          </div>
        </div>

        {/* AI panel */}
        {showAI && (
          <div className="mt-4 rounded-xl border border-purple-200 bg-purple-50 p-4">
            <p className="font-semibold text-purple-800">
              LeadFlow AI Assistant
            </p>

            <p className="mt-1 text-sm text-purple-600">
              AI-powered sales insights will be available here in a future update.
            </p>
          </div>
        )}

        {/* Success message */}
        {message && (
          <div className="mt-3 rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700">
            {message}
          </div>
        )}
      </header>

      {/* New Deal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Create New Deal
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Add a new opportunity to your sales pipeline.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Deal Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Website Redesign"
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
                  placeholder="e.g. Acme Technologies"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                    placeholder="5000"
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
                  Pipeline Stage
                </label>

                <select
                  name="stage"
                  value={formData.stage}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Closed Won">Closed Won</option>
                  <option value="Closed Lost">Closed Lost</option>
                </select>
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
                  placeholder="e.g. Sarah Johnson"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Create Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
