export interface App {
  id: string;
  name: string;
  description?: string;
  webhookUrl: string;
  inputSchema: InputField[];
  isDemo: boolean;
  createdAt: string;
  lastRun?: string;
  originalWorkflow?: any;
  isCommunity?: boolean;
  author?: string;
  downloads?: number;
  rating?: number;
}

export interface InputField {
  name: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox';
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  defaultValue?: string;
}

export interface WorkflowExecution {
  status: 'loading' | 'success' | 'error';
  data?: any;
  error?: string;
}
