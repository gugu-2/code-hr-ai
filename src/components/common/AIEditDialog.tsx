import React, { useState } from 'react';
import { ChatOpenAI } from 'langchain/chat_models/openai';
import { PromptTemplate } from 'langchain/prompts';
import { LLMChain } from 'langchain/chains';

interface AIEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  entityType: 'employee' | 'project' | 'task' | 'feedback' | 'candidate';
  currentData: any;
}

export const AIEditDialog: React.FC<AIEditDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  entityType,
  currentData,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [editedData, setEditedData] = useState(currentData);

  const llm = new ChatOpenAI({
    modelName: 'gpt-4',
    temperature: 0.7,
  });

  const generatePrompt = () => {
    const templates = {
      employee: `
        Analyze and suggest improvements for employee data:
        {data}
        
        Consider:
        1. Career development opportunities
        2. Skill gaps and training needs
        3. Performance optimization
        4. Team fit and dynamics
      `,
      project: `
        Review and enhance project details:
        {data}
        
        Consider:
        1. Resource allocation
        2. Timeline optimization
        3. Risk mitigation
        4. Success metrics
      `,
      task: `
        Analyze and improve task definition:
        {data}
        
        Consider:
        1. Clarity of requirements
        2. Dependencies
        3. Priority alignment
        4. Resource requirements
      `,
      feedback: `
        Enhance feedback content:
        {data}
        
        Consider:
        1. Constructiveness
        2. Actionability
        3. Clarity
        4. Tone and impact
      `,
      candidate: `
        Review and optimize candidate profile:
        {data}
        
        Consider:
        1. Skill match
        2. Experience relevance
        3. Growth potential
        4. Cultural fit
      `,
    };

    return templates[entityType];
  };

  const getAISuggestions = async () => {
    setIsProcessing(true);
    try {
      const chain = new LLMChain({
        llm,
        prompt: PromptTemplate.fromTemplate(generatePrompt()),
      });

      const result = await chain.call({
        data: JSON.stringify(currentData, null, 2),
      });

      setAiSuggestions(result.text);
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
    }
    setIsProcessing(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Edit {entityType.charAt(0).toUpperCase() + entityType.slice(1)}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            {/* AI Suggestions Section */}
            <div className="mb-4">
              <button
                onClick={getAISuggestions}
                disabled={isProcessing}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                {isProcessing ? 'Getting AI Suggestions...' : 'Get AI Suggestions'}
              </button>
              
              {aiSuggestions && (
                <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
                  <h3 className="font-semibold mb-2">AI Suggestions</h3>
                  <div className="text-sm text-gray-700 whitespace-pre-wrap">
                    {aiSuggestions}
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Form Fields */}
            <div className="space-y-4">
              {Object.entries(editedData).map(([key, value]) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700">
                    {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  </label>
                  {typeof value === 'string' ? (
                    <input
                      type="text"
                      value={value as string}
                      onChange={(e) =>
                        setEditedData({ ...editedData, [key]: e.target.value })
                      }
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  ) : typeof value === 'number' ? (
                    <input
                      type="number"
                      value={value as number}
                      onChange={(e) =>
                        setEditedData({ ...editedData, [key]: Number(e.target.value) })
                      }
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  ) : Array.isArray(value) ? (
                    <div className="mt-1 space-y-2">
                      {value.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => {
                              const newArray = [...value];
                              newArray[index] = e.target.value;
                              setEditedData({ ...editedData, [key]: newArray });
                            }}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                          />
                          <button
                            onClick={() => {
                              const newArray = value.filter((_, i) => i !== index);
                              setEditedData({ ...editedData, [key]: newArray });
                            }}
                            className="text-red-500 hover:text-red-700"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => {
                          const newArray = [...value, ''];
                          setEditedData({ ...editedData, [key]: newArray });
                        }}
                        className="text-indigo-600 hover:text-indigo-700 text-sm"
                      >
                        + Add Item
                      </button>
                    </div>
                  ) : (
                    <div className="mt-1 text-sm text-gray-500">
                      Complex value type - editing not supported
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-2 mt-6">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => onSave(editedData)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};