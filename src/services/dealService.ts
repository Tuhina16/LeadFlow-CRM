
import axios from 'axios';
import type { Deal } from '../types/deal';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Convert MongoDB data into the frontend Deal format
const formatDeal = (data: any): Deal => ({
  id: data._id,
  name: data.name,
  company: data.company,
  value: data.value,
  closingDate: data.closingDate,
  assignedTo: data.assignedTo,
  initials: data.initials,
  health: data.health,
  stage: data.stage,
});

// Fetch all deals
export const getDeals = async (): Promise<Deal[]> => {
  const response = await API.get('/deals');
  return response.data.data.map(formatDeal);
};

// Create a new deal
export const createDeal = async (
  deal: Omit<Deal, 'id'>
): Promise<Deal> => {
  const response = await API.post('/deals', deal);
  return formatDeal(response.data.data);
};

// Update an existing deal
export const updateDeal = async (
  id: string,
  deal: Partial<Deal>
): Promise<Deal> => {
  const { id: _id, ...updatedFields } = deal;

  const response = await API.put(`/deals/${id}`, updatedFields);

  return formatDeal(response.data.data);
};

// Delete a deal
export const deleteDeal = async (id: string): Promise<void> => {
  await API.delete(`/deals/${id}`);
};
