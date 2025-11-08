
import React, { useCallback } from 'react';
import { FormField, FormData } from '../types';

interface DynamicFormProps {
  fields: FormField[];
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  isLoading: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

const DynamicForm: React.FC<DynamicFormProps> = ({ fields, formData, setFormData, isLoading, onSubmit }) => {
  
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, [setFormData]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setFormData(prev => ({ ...prev, documentContext: text }));
      };
      reader.onerror = () => {
        console.error("Error reading file");
        setFormData(prev => ({ ...prev, documentContext: 'Error reading file.' }));
      };
      reader.readAsText(file);
    }
  }, [setFormData]);
  
  const renderField = (field: FormField) => {
    const commonClasses = "mt-2 block w-full bg-gray-900 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500";
    
    switch (field.type) {
      case 'text':
        return <input type="text" name={field.name} value={(formData[field.name] as string) || ''} onChange={handleInputChange} placeholder={field.placeholder} required={field.required} className={commonClasses} />;
      case 'textarea':
        return <textarea name={field.name} value={(formData[field.name] as string) || ''} onChange={handleInputChange} placeholder={field.placeholder} required={field.required} className={`${commonClasses} h-24`} />;
      case 'select':
        return (
          <select name={field.name} value={(formData[field.name] as string) || ''} onChange={handleInputChange} required={field.required} className={commonClasses}>
            <option value="" disabled>Select an option</option>
            {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        );
      case 'context':
        return (
          <div className="mt-2">
            <textarea name="documentContext" value={(formData.documentContext as string) || ''} onChange={handleInputChange} placeholder={field.placeholder} className={`${commonClasses} h-32`} />
            <label className="block text-sm font-medium text-gray-400 mt-3 mb-1">Or Upload a .txt file</label>
            <input type="file" accept=".txt" onChange={handleFileChange} className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-600/20 file:text-cyan-300 hover:file:bg-cyan-600/30" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-6">
      {fields.map(field => (
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-sm font-medium text-gray-300">{field.label}{field.required && <span className="text-red-400 ml-1">*</span>}</label>
          {renderField(field)}
        </div>
      ))}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </form>
  );
};

export default DynamicForm;
