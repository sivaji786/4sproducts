export interface TermsSection {
  id: string;
  title: string;
  icon: string;
  content: string[];
  subsections?: {
    title: string;
    items: string[];
  }[];
  highlighted?: boolean;
  colorScheme?: string;
}

export interface TermsAndConditions {
  lastUpdated: string;
  introduction: string;
  sections: TermsSection[];
  acceptanceStatement: string;
  closingNote: string;
}
