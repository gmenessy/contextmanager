
import { Task } from '../types';

export const TASKS: Task[] = [
  {
    name: 'speech-generator',
    displayName: 'Speech Generator',
    description: 'Create a compelling speech for any occasion. Provide details to tailor the tone and content.',
    fields: [
      { name: 'speechType', label: 'Type of Speech', type: 'select', options: ['Keynote', 'Wedding', 'Tribute', 'Business Pitch', 'Graduation'], required: true },
      { name: 'audience', label: 'Audience', type: 'text', placeholder: 'e.g., Entrepreneurs, family and friends, company executives', required: true },
      { name: 'keywords', label: 'Key Points/Keywords', type: 'textarea', placeholder: 'List the most important topics, names, or ideas to include.', required: true },
      { name: 'tone', label: 'Desired Tone', type: 'select', options: ['Inspirational', 'Humorous', 'Formal', 'Sentimental', 'Persuasive'], required: true },
      { name: 'context', label: 'Additional Document Context (Optional)', type: 'context', placeholder: 'Paste any relevant text here or upload a file below to provide more context.'}
    ],
    promptTemplate: `
      You are a professional speechwriter. Your task is to generate a high-quality {{speechType}} speech.

      **Audience:** {{audience}}
      **Desired Tone:** {{tone}}
      
      **Key Points to Include:**
      {{keywords}}

      **Additional Context (if provided):**
      {{documentContext}}

      Please write a complete and engaging speech based on these requirements. The speech should be well-structured with an introduction, body, and conclusion.
    `,
  },
  {
    name: 'email-composer',
    displayName: 'Professional Email Composer',
    description: 'Draft professional emails for various business scenarios.',
    fields: [
      { name: 'emailType', label: 'Type of Email', type: 'select', options: ['Follow-up', 'Inquiry', 'Request', 'Thank You', 'Apology'], required: true },
      { name: 'recipient', label: 'Recipient Profile', type: 'text', placeholder: 'e.g., Potential Client, Hiring Manager, Team Member', required: true },
      { name: 'objective', label: 'Main Objective', type: 'textarea', placeholder: 'Clearly state what you want to achieve with this email.', required: true },
      { name: 'tone', label: 'Desired Tone', type: 'select', options: ['Formal', 'Casual', 'Assertive', 'Friendly', 'Concise'], required: true },
      { name: 'context', label: 'Additional Document Context (Optional)', type: 'context', placeholder: 'Paste any relevant text here or upload a file below to provide more context.'}
    ],
    promptTemplate: `
      You are an expert business communicator. Your task is to compose a professional {{emailType}} email.

      **Recipient Profile:** {{recipient}}
      **Main Objective of the Email:** {{objective}}
      **Desired Tone:** {{tone}}

      **Additional Context (if provided):**
      {{documentContext}}

      Please draft a clear, concise, and effective email based on these specifications. Include a suitable subject line.
    `,
  },
];
