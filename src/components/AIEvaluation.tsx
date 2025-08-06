import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle, XCircle, User, Briefcase, Award } from 'lucide-react';
import { HRLLM } from '../lib/ai';
import { useButtonDebug } from '../lib/debug/debugHooks';

interface Candidate {
  name: string;
  email: string;
  resume: File | null;
  linkedIn?: string;
  position: string;
}

interface EvaluationResult {
  score: number;
  skillsMatch: {
    skill: string;
    match: number;
  }[];
  recommendations: string[];
  suggestedQuestions: string[];
}

const AIEvaluation: React.FC = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [candidate, setCandidate] = useState<Candidate>({
    name: '',
    email: '',
    resume: null,
    linkedIn: '',
    position: ''
  });
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const evaluateButtonRef = useRef<HTMLButtonElement>(null);
  const debugHandler = useButtonDebug(evaluateButtonRef, 'handleEvaluate');

  const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setCandidate(prev => ({ ...prev, resume: file }));
  };

  const handleEvaluate = debugHandler(async () => {
    setIsEvaluating(true);
    try {
      const ai = new HRLLM();
      const result = await ai.analyzeResume(
        await candidate.resume?.text() || '',
        candidate.position
      );
      setEvaluationResult(result as EvaluationResult);
    } catch (error) {
      console.error('Evaluation failed:', error);
      // Add more detailed error logging
      ButtonDebugger.logEvent({
        timestamp: Date.now(),
        type: 'error',
        details: {
          error: error instanceof Error ? error.message : 'Unknown error',
          candidateState: {
            hasResume: !!candidate.resume,
            position: candidate.position,
          }
        }
      });
    }
    setIsEvaluating(false);
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <User size={24} className="text-gray-600" />
          <h1 className="text-2xl font-bold text-gray-800">AI Candidate Evaluation</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Job Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position
              </label>
              <input
                type="text"
                value={candidate.position}
                onChange={(e) => setCandidate(prev => ({ ...prev, position: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Senior Software Engineer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job Description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={4}
                placeholder="Enter detailed job description..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Key Requirements
              </label>
              <textarea
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={4}
                placeholder="Enter key requirements..."
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Candidate Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={candidate.name}
                onChange={(e) => setCandidate(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter candidate's name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={candidate.email}
                onChange={(e) => setCandidate(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter candidate's email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                LinkedIn Profile
              </label>
              <input
                type="url"
                value={candidate.linkedIn}
                onChange={(e) => setCandidate(prev => ({ ...prev, linkedIn: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter LinkedIn URL"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Resume
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="flex text-sm text-gray-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                      <span>Upload a file</span>
                      <input
                        type="file"
                        className="sr-only"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeUpload}
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PDF, DOC up to 10MB</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          ref={evaluateButtonRef}
          onClick={handleEvaluate}
          disabled={isEvaluating || !candidate.resume}
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isEvaluating ? 'Evaluating...' : 'Start AI Evaluation'}
        </button>
      </div>

      {evaluationResult && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Evaluation Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-700">Overall Score</h3>
                <Award className="text-indigo-600" size={20} />
              </div>
              <p className="text-2xl font-semibold text-gray-900">{evaluationResult.score}%</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-700">Skills Match</h3>
                <CheckCircle className="text-green-600" size={20} />
              </div>
              <div className="space-y-2">
                {evaluationResult.skillsMatch.map((skill, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{skill.skill}</span>
                    <span className="text-sm font-medium text-gray-900">{skill.match}%</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-700">Recommendations</h3>
                <Briefcase className="text-blue-600" size={20} />
              </div>
              <ul className="space-y-1">
                {evaluationResult.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-gray-600">• {rec}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-md font-medium text-gray-800">Suggested Interview Questions</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <ul className="space-y-2">
                {evaluationResult.suggestedQuestions.map((question, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-indigo-600 font-medium">{index + 1}.</span>
                    <span className="text-gray-700">{question}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIEvaluation;