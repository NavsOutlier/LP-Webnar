
export interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export interface GroundingMetadata {
  groundingChunks?: Array<{
    web?: {
      uri: string;
      title: string;
    };
  }>;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface CurriculumItem {
  title: string;
  description: string;
  icon: string;
}
