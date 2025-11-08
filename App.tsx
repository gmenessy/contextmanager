
import React, { useState, useCallback } from 'react';
import { Task, FormField, FormData } from './types';
import { TASKS } from './config/tasks';
import { generateContent } from './services/geminiService';
import Header from './components/Header';
import TaskSelector from './components/TaskSelector';
import DynamicForm from './components/DynamicForm';
import ResponseDisplay from './components/ResponseDisplay';
import Loader from './components/Loader';
import Welcome from './components/Welcome';

const App: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [formData, setFormData] = useState<FormData>({});
  const [response, setResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleTaskSelect = useCallback((taskName: string) => {
    const task = TASKS.find(t => t.name === taskName) || null;
    setSelectedTask(task);
    setFormData({});
    setResponse('');
    setError('');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask) return;

    setIsLoading(true);
    setResponse('');
    setError('');

    try {
      let prompt = selectedTask.promptTemplate;
      // Replace placeholders
      for (const key in formData) {
        prompt = prompt.replace(new RegExp(`{{${key}}}`, 'g'), formData[key] as string);
      }
      
      // Replace any unused placeholders with empty strings
      prompt = prompt.replace(/{{.*?}}/g, '');

      const result = await generateContent(prompt);
      setResponse(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <Header />
        <main className="mt-8">
          <TaskSelector tasks={TASKS} onSelect={handleTaskSelect} selectedTaskName={selectedTask?.name || ''} />
          
          {selectedTask ? (
            <div className="mt-6 bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-cyan-400">{selectedTask.displayName}</h2>
              <p className="text-gray-400 mt-1">{selectedTask.description}</p>
              <DynamicForm
                fields={selectedTask.fields}
                formData={formData}
                setFormData={setFormData}
                isLoading={isLoading}
                onSubmit={handleSubmit}
              />
            </div>
          ) : (
            <Welcome />
          )}

          {isLoading && <Loader />}
          {error && <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg">{error}</div>}
          {response && <ResponseDisplay response={response} />}
        </main>
      </div>
    </div>
  );
};

export default App;
