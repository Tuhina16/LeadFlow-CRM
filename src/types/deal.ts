
export type DealStage =
  | 'New'
  | 'Contacted'
  | 'Negotiation'
  | 'Closed Won'
  | 'Closed Lost';

export type DealHealth =
  | 'On Track'
  | 'Need Attention'
  | 'At Risk';

export interface Deal {
  id: string;
  name: string;
  company: string;
  value: number;
  closingDate: string;
  assignedTo: string;
  initials: string;
  health: DealHealth;
  stage: DealStage;
}
