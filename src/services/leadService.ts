
import axios from 'axios';
import type { Lead } from '../types/lead';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const formatLead = (data: any): Lead => ({
  id: data._id,
  name: data.name,
  company: data.company,
  email: data.email,
  phone: data.phone,
  source: data.source,
  status: data.status,
  assignedTo: data.assignedTo,
});

export const getLeads = async (): Promise<Lead[]> => {
  const response = await API.get('/leads');
  return response.data.data.map(formatLead);
};

export const createLead = async (
  lead: Omit<Lead, 'id'>
): Promise<Lead> => {
  const response = await API.post('/leads', lead);
  return formatLead(response.data.data);
};

export const updateLead = async (
  id: string,
  lead: Partial<Lead>
): Promise<Lead> => {
  const { id: _id, ...updatedFields } = lead;
  const response = await API.put(`/leads/${id}`, updatedFields);
  return formatLead(response.data.data);
};

export const deleteLead = async (id: string): Promise<void> => {
  await API.delete(`/leads/${id}`);
};
