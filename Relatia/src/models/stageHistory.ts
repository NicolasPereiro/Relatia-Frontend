export interface StageHistoryEntry {
    stage: 'Preparation' | 'Presentation' | 'Negotiation' | 'Sold' | 'Not Sold';
    changeDate: Date;
    user: string;
    description: string;
}
