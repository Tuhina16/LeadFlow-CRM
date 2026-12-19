
import axios from 'axios';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Away';
  initials: string;
}

interface TeamMemberPayload {
  name: string;
  email: string;
  role: string;
  status?: 'Active' | 'Away';
}

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Convert MongoDB data into frontend format
const formatTeamMember = (data: any): TeamMember => ({
  id: data._id,
  name: data.name,
  email: data.email,
  role: data.role,
  status: data.status,
  initials: data.initials,
});

// Fetch all team members
export const getTeamMembers = async (): Promise<TeamMember[]> => {
  const response = await API.get('/teams');
  return response.data.data.map(formatTeamMember);
};

// Add a team member
export const createTeamMember = async (
  member: TeamMemberPayload
): Promise<TeamMember> => {
  const name = member.name.trim();

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const response = await API.post('/teams', {
    ...member,
    name,
    email: member.email.trim().toLowerCase(),
    initials,
  });

  return formatTeamMember(response.data.data);
};

// Update a team member
export const updateTeamMember = async (
  id: string,
  member: TeamMemberPayload
): Promise<TeamMember> => {
  const name = member.name.trim();

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const response = await API.put(`/teams/${id}`, {
    ...member,
    name,
    email: member.email.trim().toLowerCase(),
    initials,
  });

  return formatTeamMember(response.data.data);
};

// Delete a team member
export const deleteTeamMember = async (id: string): Promise<void> => {
  await API.delete(`/teams/${id}`);
};
