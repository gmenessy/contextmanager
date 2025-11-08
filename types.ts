
export type FormFieldType = 'text' | 'textarea' | 'select' | 'file' | 'context';

export interface FormField {
  name: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface Task {
  name: string;
  displayName: string;
  description: string;
  fields: FormField[];
  promptTemplate: string;
}

export interface FormData {
  [key: string]: string | File;
}
