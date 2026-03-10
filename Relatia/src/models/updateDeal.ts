export interface UpdateDeal {
    changeDescription: string;
    toStage: 'Preparation' | 'Presentation' | 'Negotiation' | 'Sale' | 'NoSale';
}
