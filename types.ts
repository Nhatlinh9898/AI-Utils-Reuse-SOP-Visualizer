
export interface WorkflowStep {
  id: string;
  phase: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  details: string[];
}

export type ExportFormat = 'json' | 'yaml' | 'markdown' | 'flowchart';
