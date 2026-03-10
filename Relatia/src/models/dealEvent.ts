export interface DealEvent {
    id: string;
    dealId: string;
    userName: string;
    fromStage: 'Preparation' | 'Presentation' | 'Negotiation' | 'Sale' | 'NoSale';
    toStage: 'Preparation' | 'Presentation' | 'Negotiation' | 'Sale' | 'NoSale';
    changeDescription: string;
    timestamp: Date; 
}
