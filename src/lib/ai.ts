import { LLMChain } from 'langchain/chains';
import { ChatOpenAI } from 'langchain/chat_models/openai';
import { PromptTemplate } from 'langchain/prompts';
import type { Candidate, Employee, Feedback } from '../types';

export class HRLLM {
  private llm: ChatOpenAI;
  private resumeAnalysisChain: LLMChain;
  private feedbackAnalysisChain: LLMChain;
  private performanceAnalysisChain: LLMChain;

  constructor() {
    this.llm = new ChatOpenAI({
      modelName: 'gpt-4',
      temperature: 0.7,
    });

    this.initializeChains();
  }

  private initializeChains() {
    // Resume analysis chain
    const resumeTemplate = `
    Analyze the following resume for the {position} position:
    {resumeText}

    Provide an analysis with the following:
    1. Key skills and their relevance
    2. Experience match percentage
    3. Recommended interview questions
    4. Potential red flags
    5. Overall recommendation (1-5)
    `;

    this.resumeAnalysisChain = new LLMChain({
      llm: this.llm,
      prompt: PromptTemplate.fromTemplate(resumeTemplate),
    });

    // Feedback analysis chain
    const feedbackTemplate = `
    Analyze the following employee feedback:
    {feedbackText}

    Provide:
    1. Sentiment analysis
    2. Key themes
    3. Action items
    4. Priority level
    `;

    this.feedbackAnalysisChain = new LLMChain({
      llm: this.llm,
      prompt: PromptTemplate.fromTemplate(feedbackTemplate),
    });

    // Performance analysis chain
    const performanceTemplate = `
    Analyze the following employee performance data:
    {performanceData}

    Provide:
    1. Performance trends
    2. Areas of improvement
    3. Recommended training
    4. Career progression suggestions
    `;

    this.performanceAnalysisChain = new LLMChain({
      llm: this.llm,
      prompt: PromptTemplate.fromTemplate(performanceTemplate),
    });
  }

  async analyzeResume(resumeText: string, position: string) {
    return this.resumeAnalysisChain.call({
      resumeText,
      position,
    });
  }

  async analyzeFeedback(feedback: Feedback) {
    return this.feedbackAnalysisChain.call({
      feedbackText: feedback.content,
    });
  }

  async analyzePerformance(employee: Employee) {
    return this.performanceAnalysisChain.call({
      performanceData: JSON.stringify(employee.performance),
    });
  }

  async generateInterviewQuestions(candidate: Candidate) {
    const prompt = `
    Generate relevant interview questions for a {position} candidate with the following skills:
    {skills}

    Include:
    1. Technical questions
    2. Behavioral questions
    3. Problem-solving scenarios
    4. Culture fit assessment
    `;

    const chain = new LLMChain({
      llm: this.llm,
      prompt: PromptTemplate.fromTemplate(prompt),
    });

    return chain.call({
      position: candidate.position,
      skills: candidate.skills.join(', '),
    });
  }
}