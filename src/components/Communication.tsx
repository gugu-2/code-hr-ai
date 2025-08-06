import React from 'react';
import { MessageSquare, Mail, Bell, Phone, Calendar } from 'lucide-react';

const Communication: React.FC = () => {
  const messages = [
    {
      id: 1,
      from: "Sarah Wilson",
      subject: "Team Meeting Follow-up",
      preview: "Here are the action items from today's meeting...",
      time: "10:30 AM",
      unread: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      id: 2,
      from: "Michael Chen",
      subject: "Project Update: AI Integration",
      preview: "The latest sprint has been completed and...",
      time: "Yesterday",
      unread: false,
      avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  ];

  const notifications = [
    {
      id: 1,
      title: "Performance Review Due",
      description: "Complete performance review for Development team",
      time: "2 hours ago",
      type: "review"
    },
    {
      id: 2,
      title: "New Leave Request",
      description: "Alex Thompson requested time off",
      time: "5 hours ago",
      type: "leave"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <MessageSquare size={24} className="text-gray-600" />
          <h1 className="text-2xl font-bold text-gray-800">Communication Hub</h1>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Mail size={20} />
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Phone size={20} />
          </button>
          <button className="p-2 text-gray-600 hover:text-gray-900">
            <Bell size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-800">Recent Messages</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-6 hover:bg-gray-50 cursor-pointer ${
                    message.unread ? 'bg-indigo-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src={message.avatar}
                      alt=""
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium ${
                          message.unread ? 'text-gray-900' : 'text-gray-600'
                        }`}>
                          {message.from}
                        </p>
                        <p className="text-sm text-gray-500">{message.time}</p>
                      </div>
                      <p className={`text-sm ${
                        message.unread ? 'font-semibold text-gray-900' : 'text-gray-600'
                      }`}>
                        {message.subject}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {message.preview}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-800">Notifications</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {notifications.map((notification) => (
                <div key={notification.id} className="p-6 hover:bg-gray-50">
                  <div className="flex space-x-3">
                    <div className={`flex-shrink-0 ${
                      notification.type === 'review' ? 'text-yellow-500' : 'text-blue-500'
                    }`}>
                      {notification.type === 'review' ? (
                        <Bell size={20} />
                      ) : (
                        <Calendar size={20} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {notification.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        {notification.description}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
                Schedule Team Meeting
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
                Send Announcement
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
                Create Survey
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;