
import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';

import {
  UsersRound,
  UserPlus,
  Search,
  Mail,
  X,
  Trash2,
  ShieldCheck,
  BriefcaseBusiness,
  Pencil,
} from 'lucide-react';

import toast from 'react-hot-toast';

import {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../../services/teamService';

import type { TeamMember } from '../../services/teamService';

const roles = [
  'Sales Executive',
  'Sales Manager',
  'Business Development',
  'Account Manager',
  'Team Lead',
  'Administrator',
];

const initialForm = {
  name: '',
  email: '',
  role: 'Sales Executive',
  status: 'Active' as 'Active' | 'Away',
};

const TeamsPage = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [form, setForm] = useState(initialForm);

  // Fetch team members
  const fetchMembers = async () => {
    try {
      setLoading(true);
      const data = await getTeamMembers();
      setMembers(data);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || 'Unable to load team members.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // Search
  const filteredMembers = useMemo(() => {
    return members.filter((member) =>
      `${member.name} ${member.email} ${member.role}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    );
  }, [members, searchQuery]);

  const activeMembers = members.filter(
    (member) => member.status === 'Active'
  ).length;

  // Open Add Modal
  const openAddModal = () => {
    setEditingMember(null);
    setForm(initialForm);
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (member: TeamMember) => {
    setEditingMember(member);

    setForm({
      name: member.name,
      email: member.email,
      role: member.role,
      status: member.status,
    });

    setShowModal(true);
  };

  // Close Modal
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingMember(null);
    setForm(initialForm);
  };

  // Add or Update Member
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (!name || !email) {
      toast.error('Please fill in all required fields.');
      return;
    }

    const duplicate = members.some(
      (member) =>
        member.email.toLowerCase() === email &&
        member.id !== editingMember?.id
    );

    if (duplicate) {
      toast.error('A team member with this email already exists.');
      return;
    }

    try {
      setSaving(true);

      if (editingMember) {
        const updatedMember = await updateTeamMember(
          editingMember.id,
          {
            name,
            email,
            role: form.role,
            status: form.status,
          }
        );

        setMembers((previous) =>
          previous.map((member) =>
            member.id === editingMember.id
              ? updatedMember
              : member
          )
        );

        toast.success('Team member updated successfully!');
      } else {
        const newMember = await createTeamMember({
          name,
          email,
          role: form.role,
        });

        setMembers((previous) => [...previous, newMember]);

        toast.success('Team member added successfully!');
      }

      setShowModal(false);
      setEditingMember(null);
      setForm(initialForm);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        'Unable to save team member.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete Member
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to remove this team member?'
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await deleteTeamMember(id);

      setMembers((previous) =>
        previous.filter((member) => member.id !== id)
      );

      toast.success('Team member removed successfully!');
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        'Unable to remove team member.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-7 p-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Team Members
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your team, assign roles and keep everyone connected.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <UserPlus size={17} />
          Add Team Member
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <UsersRound size={20} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              TEAM SIZE
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">
            {members.length}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Total team members
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck size={20} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              ACTIVE
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">
            {activeMembers}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Active team members
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <BriefcaseBusiness size={20} />
            </div>
            <span className="text-xs font-medium text-slate-400">
              ROLES
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">
            {new Set(members.map((member) => member.role)).size}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Different team roles
          </p>
        </div>
      </div>

      {/* Members Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Members
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {members.length} members in your workspace
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search members..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="divide-y divide-slate-100">

          {loading ? (
            <div className="px-5 py-14 text-center text-sm text-slate-500">
              Loading team members...
            </div>
          ) : filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between gap-4 px-5 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                    {member.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                      <Mail size={13} />
                      {member.email}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <div className="min-w-32">
                    <p className="text-sm text-slate-700">
                      {member.role}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                      member.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        member.status === 'Active'
                          ? 'bg-emerald-500'
                          : 'bg-amber-500'
                      }`}
                    />
                    {member.status}
                  </span>

                  {/* Direct Edit Button */}
                  <button
                    type="button"
                    onClick={() => openEditModal(member)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={() => handleDelete(member.id)}
                    disabled={deletingId === member.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    {deletingId === member.id ? 'Removing...' : 'Remove'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-14 text-center">
              <UsersRound size={32} className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                No members found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {members.length === 0
                  ? 'Add your first team member to get started.'
                  : 'Try another search term.'}
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {editingMember ? 'Edit Team Member' : 'Add Team Member'}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {editingMember
                    ? 'Update this member’s information.'
                    : 'Add a new member to your workspace.'}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Role
                </label>
                <select
                  value={form.role}
                  onChange={(event) =>
                    setForm({ ...form, role: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              {editingMember && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        status: event.target.value as 'Active' | 'Away',
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="Active">Active</option>
                    <option value="Away">Away</option>
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingMember
                      ? 'Save Changes'
                      : 'Add Member'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default TeamsPage;
