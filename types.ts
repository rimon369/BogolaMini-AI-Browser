
export interface AIRecommendation {
  location: string;
  refreshInterval: number;
  privacyLevel: 'Standard' | 'High' | 'Maximum';
  reasoning: string;
}
