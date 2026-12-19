
import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import PipelineBoard from './components/pipeline/PipelineBoard';
import Dashboard from './components/analytics/Dashboard';
import LeadsPage from './components/leads/LeadsPage';
import DealsPage from './components/deals/DealsPage';
import InboxPage from './components/inbox/InboxPage';
import TeamsPage from './components/teams/TeamsPage';

import type { Deal } from './types/deal';
import type { Lead } from './types/lead';

import {
  getDeals,
  createDeal,
  updateDeal,
  deleteDeal,
} from './services/dealService';

import {
  getLeads,
  createLead,
  updateLead,
  deleteLead,
} from './services/leadService';

type Page =
  | 'Dashboard'
  | 'Pipeline'
  | 'Leads'
  | 'Deals'
  | 'Inbox'
  | 'Teams';

function App() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [activePage, setActivePage] = useState<Page>('Pipeline');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  // Fetch deals and leads.
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        const [fetchedDeals, fetchedLeads] = await Promise.all([
          getDeals(),
          getLeads(),
        ]);

        setDeals(fetchedDeals);
        setLeads(fetchedLeads);
      } catch (error) {
        console.error('Failed to fetch application data:', error);

        setError(
          'Unable to connect to the server. Please check your backend connection.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [retryCount]);

  // Create deal.
  const handleCreateDeal = async (newDeal: Deal) => {
    try {
      const { id, ...dealData } = newDeal;
      const savedDeal = await createDeal(dealData);

      setDeals((previousDeals) => [
        savedDeal,
        ...previousDeals,
      ]);

      setError('');
      toast.success('Deal created successfully!');
    } catch (error) {
      console.error('Failed to create deal:', error);
      toast.error('Unable to create deal. Please try again.');
    }
  };

  // Update deal.
  const handleUpdateDeal = async (
    id: string,
    updatedFields: Partial<Deal>
  ) => {
    try {
      const savedDeal = await updateDeal(id, updatedFields);

      setDeals((previousDeals) =>
        previousDeals.map((deal) =>
          deal.id === id ? savedDeal : deal
        )
      );

      toast.success('Deal updated successfully!');
    } catch (error) {
      console.error('Failed to update deal:', error);
      toast.error('Unable to update deal. Please try again.');
      throw error;
    }
  };

  // Delete deal.
  const handleDeleteDeal = async (id: string) => {
    try {
      await deleteDeal(id);

      setDeals((previousDeals) =>
        previousDeals.filter((deal) => deal.id !== id)
      );

      toast.success('Deal deleted successfully!');
    } catch (error) {
      console.error('Failed to delete deal:', error);
      toast.error('Unable to delete deal. Please try again.');
      throw error;
    }
  };

  // Create lead.
  const handleCreateLead = async (newLead: Omit<Lead, 'id'>) => {
    try {
      const savedLead = await createLead(newLead);

      setLeads((previousLeads) => [
        savedLead,
        ...previousLeads,
      ]);

      toast.success('Lead created successfully!');
    } catch (error) {
      console.error('Failed to create lead:', error);
      toast.error('Unable to create lead. Please try again.');
      throw error;
    }
  };

  // Update lead.
  const handleUpdateLead = async (
    id: string,
    updatedFields: Partial<Lead>
  ) => {
    try {
      const savedLead = await updateLead(id, updatedFields);

      setLeads((previousLeads) =>
        previousLeads.map((lead) =>
          lead.id === id ? savedLead : lead
        )
      );

      toast.success('Lead updated successfully!');
    } catch (error) {
      console.error('Failed to update lead:', error);
      toast.error('Unable to update lead. Please try again.');
      throw error;
    }
  };

  // Delete lead.
  const handleDeleteLead = async (id: string) => {
    try {
      await deleteLead(id);

      setLeads((previousLeads) =>
        previousLeads.filter((lead) => lead.id !== id)
      );

      toast.success('Lead deleted successfully!');
    } catch (error) {
      console.error('Failed to delete lead:', error);
      toast.error('Unable to delete lead. Please try again.');
      throw error;
    }
  };

  // Retry server connection.
  const handleRetry = () => {
    setRetryCount((previousCount) => previousCount + 1);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1e293b',
            color: '#ffffff',
            borderRadius: '12px',
            padding: '14px 18px',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#ffffff',
            },
          },
        }}
      />

      <Sidebar
        activeItem={activePage}
        onNavigate={setActivePage}
      />

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header
          activePage={activePage}
          onCreateDeal={handleCreateDeal}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <section className="min-h-0 flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex h-full flex-col items-center justify-center gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
              <p className="text-sm text-slate-500">
                Loading your data...
              </p>
            </div>
          ) : error ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl">
                !
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Something went wrong
                </h2>
                <p className="mt-2 max-w-md text-sm text-slate-500">
                  {error}
                </p>
              </div>

              <button
                onClick={handleRetry}
                className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
              >
                Try Again
              </button>
            </div>
          ) : activePage === 'Dashboard' ? (
            <Dashboard deals={deals} />
          ) : activePage === 'Leads' ? (
            <div className="p-6">
              <LeadsPage
                leads={leads}
                onCreateLead={handleCreateLead}
                onUpdateLead={handleUpdateLead}
                onDeleteLead={handleDeleteLead}
              />
            </div>
          ) : activePage === 'Deals' ? (
            <div className="p-6">
              <DealsPage
                deals={deals}
                onUpdateDeal={handleUpdateDeal}
                onDeleteDeal={handleDeleteDeal}
              />
            </div>
          ) : activePage === 'Inbox' ? (
            <div className="h-full min-h-0 p-6">
              <InboxPage />
            </div>
          ) : activePage === 'Teams' ? (
            <TeamsPage />
          ) : (
            <PipelineBoard
              deals={deals}
              setDeals={setDeals}
              searchQuery={searchQuery}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
