import { Version3Client } from 'jira.js';
import type { Project, Task, Employee } from '../../types';

export class JiraIntegration {
  private client: Version3Client;

  constructor(host: string, email: string, apiToken: string) {
    this.client = new Version3Client({
      host,
      authentication: {
        basic: {
          email,
          apiToken,
        },
      },
    });
  }

  async syncProject(project: Project) {
    // Create or update Jira project
    const jiraProject = await this.client.projects.createProject({
      key: project.id.slice(0, 10).toUpperCase(),
      name: project.name,
      projectTypeKey: 'software',
      description: project.description,
    });

    // Sync tasks
    for (const task of project.tasks) {
      await this.syncTask(task, jiraProject.id);
    }

    return jiraProject;
  }

  async syncTask(task: Task, projectId: string) {
    // Create or update Jira issue
    const issue = await this.client.issues.createIssue({
      fields: {
        project: {
          id: projectId,
        },
        summary: task.title,
        description: task.description,
        issuetype: {
          name: 'Task',
        },
        assignee: {
          name: task.assignee.email,
        },
        priority: {
          name: task.priority.charAt(0).toUpperCase() + task.priority.slice(1),
        },
        duedate: task.dueDate,
      },
    });

    return issue;
  }

  async getEmployeeWorkload(employee: Employee) {
    // Get all issues assigned to employee
    const issues = await this.client.issueSearch.searchForIssuesUsingJql({
      jql: `assignee = '${employee.email}' AND status != Done`,
    });

    return {
      totalTasks: issues.total,
      issues: issues.issues.map((issue) => ({
        key: issue.key,
        summary: issue.fields.summary,
        priority: issue.fields.priority.name,
        dueDate: issue.fields.duedate,
      })),
    };
  }

  async updateTaskStatus(task: Task) {
    // Update issue status
    await this.client.issues.doTransition({
      issueIdOrKey: task.id,
      transition: {
        id: this.getTransitionId(task.status),
      },
    });
  }

  private getTransitionId(status: string): string {
    // Map task status to Jira transition IDs
    const statusMap: Record<string, string> = {
      todo: '11',
      'in-progress': '21',
      review: '31',
      done: '41',
    };

    return statusMap[status] || '11';
  }
}