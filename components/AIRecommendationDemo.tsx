
import React, { useState } from 'react';
import { AIRecommendation } from '../types';
import { getAIRecommendations } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { GlobeAltIcon } from './icons/GlobeAltIcon';
import { ClockIcon } from './icons/ClockIcon';
import { ShieldExclamationIcon } from './icons/ShieldExclamationIcon';
import { LightBulbIcon } from './icons/LightBulbIcon';

export const AIRecommendationDemo: React.FC = () => {
  const [task, setTask] = useState('');
  const [recommendations, setRecommendations] = useState<AIRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiKeyMissing, setIsApiKeyMissing] = useState(!process.env.API_KEY);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!task.trim() || isApiKeyMissing) return;

    setIsLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const result = await getAIRecommendations(task);
      setRecommendations(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const ResultCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) => (
    <div className="flex-1 min-w-[120px] bg-slate-800/80 p-4 rounded-lg border border-slate-700">
      <div className="flex items-center space-x-3 text-slate-400">{icon}<span>{label}</span></div>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
    </div>
  );

  return (
    <section id="ai-demo" className="py-20 md:py-28 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center space-x-2 bg-sky-500/10 text-sky-400 py-1 px-4 rounded-full">
            <SparklesIcon className="h-5 w-5" />
            <span className="font-semibold">AI-Powered Recommendations</span>
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">Let Bagola Optimize For You</h2>
          <p className="mt-4 text-lg text-slate-400">
            Describe your task, and let our AI suggest the best location, refresh timing, and privacy settings for optimal performance and stealth.
          </p>
        </div>
        
        <div className="mt-12 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="e.g., 'Check flight prices from different countries'"
              className="flex-grow bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              disabled={isLoading || isApiKeyMissing}
            />
            <button
              type="submit"
              className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              disabled={isLoading || !task.trim() || isApiKeyMissing}
            >
              {isLoading ? 'Thinking...' : 'Get Suggestion'}
            </button>
          </form>
          {isApiKeyMissing && <p className="text-center text-yellow-500 mt-4">API key is not configured. The AI Demo is disabled.</p>}
        </div>

        <div className="mt-8 min-h-[180px] max-w-4xl mx-auto">
          {isLoading && (
            <div className="flex justify-center items-center pt-10">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-sky-400"></div>
            </div>
          )}
          {error && <p className="text-center text-red-500 bg-red-500/10 p-4 rounded-lg">{error}</p>}
          {recommendations && (
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 animate-fade-in">
              <div className="flex flex-wrap gap-4">
                <ResultCard icon={<GlobeAltIcon className="h-5 w-5"/>} label="Location" value={recommendations.location} />
                <ResultCard icon={<ClockIcon className="h-5 w-5"/>} label="Refresh (sec)" value={recommendations.refreshInterval} />
                <ResultCard icon={<ShieldExclamationIcon className="h-5 w-5"/>} label="Privacy Level" value={recommendations.privacyLevel} />
              </div>
              <div className="mt-4 flex items-start space-x-3 text-sky-300 bg-sky-500/10 p-4 rounded-lg">
                <LightBulbIcon className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <p><span className="font-semibold">Reasoning:</span> {recommendations.reasoning}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
