import type { StageHistoryEntry } from "./stageHistory";

export interface Deal {
    id: string;
    clientName: string;
    previousStages: StageHistoryEntry[];
    description: string;
    stage: 'Preparation' | 'Presentation' | 'Negotiation' | 'Sale' | 'NoSale';
    estimatedValue: number;
    estimatedDueDate: Date;
    teamName: string;
    files: FileAttachment[];
    attachments: File[];
}

interface FileAttachment {
    fileName: string;
    fileContent: number[];
}
