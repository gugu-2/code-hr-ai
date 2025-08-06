import { WebClient } from '@slack/web-api';
import type { Employee, Candidate, Interview } from '../../types';

export class SlackIntegration {
  private client: WebClient;

  constructor(token: string) {
    this.client = new WebClient(token);
  }

  async sendWelcomeMessage(employee: Employee) {
    const channel = 'new-hires';
    const message = `
Welcome to the team, ${employee.firstName}! 🎉
We're excited to have you join us as our new ${employee.position} in the ${employee.department} department.

Here are some important channels to join:
• #general - Company-wide announcements
• #${employee.department.toLowerCase()} - Your department's channel
• #random - Fun conversations and water cooler chat

Need help? Tag @hr-team in any channel!
    `;

    await this.client.chat.postMessage({
      channel,
      text: message,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: message,
          },
        },
      ],
    });
  }

  async scheduleInterview(interview: Interview, candidate: Candidate) {
    const channel = 'hr-interviews';
    const message = `
New interview scheduled! 📅

*Candidate:* ${candidate.firstName} ${candidate.lastName}
*Position:* ${candidate.position}
*Date:* ${new Date(interview.scheduledAt).toLocaleString()}

Please review the candidate's profile and prepare for the interview.
    `;

    await this.client.chat.postMessage({
      channel,
      text: message,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: message,
          },
        },
      ],
    });
  }

  async notifyPerformanceReview(employee: Employee) {
    const message = `
Hi ${employee.firstName}! 👋

Your performance review is coming up. Please prepare by:
1. Completing your self-assessment
2. Gathering project highlights
3. Preparing questions for your manager

Need help? Reach out to the HR team!
    `;

    await this.client.chat.postMessage({
      channel: employee.id,
      text: message,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: message,
          },
        },
      ],
    });
  }
}