import React from 'react';
import { FileText, Clock, AlertCircle } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: "AI Integration Platform",
      description: "Implementing machine learning capabilities across HR processes",
      progress: 75,
      status: "On Track",
      dueDate: "2024-04-15",
      team: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
      ]
    },
    {
      id: 2,
      name: "Employee Portal Redesign",
      description: "Modernizing the internal employee dashboard",
      progress: 45,
      status: "At Risk",
      dueDate: "2024-03-30",
      team: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <FileText size={24} className="text-gray-600" />
          <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                project.status === 'On Track' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {project.status}
              </span>
            </div>
            
            <p className="text-gray-600 text-sm mb-4">{project.description}</p>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-600">
                <Clock size={16} className="mr-2" />
                <span>Due {new Date(project.dueDate).toLocaleDateString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex -space-x-2">
                  {project.team.map((avatar, index) => (
                    <img
                      key={index}
                      className="w-8 h-8 rounded-full border-2 border-white"
                      src={avatar}
                      alt=""
                    />
                  ))}
                </div>
                <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;