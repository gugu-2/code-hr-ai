import React from 'react';
import { BarChart3, Users, Calendar, FileText } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend }) => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
      <div className="text-gray-400">{icon}</div>
    </div>
    <div className="flex items-end justify-between">
      <p className="text-2xl font-semibold text-gray-800">{value}</p>
      {trend && (
        <span className={`text-sm ${trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
          {trend}
        </span>
      )}
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Employees"
          value="156"
          icon={<Users size={20} />}
          trend="+12%"
        />
        <StatCard
          title="Open Positions"
          value="23"
          icon={<Calendar size={20} />}
          trend="+5%"
        />
        <StatCard
          title="Active Projects"
          value="48"
          icon={<FileText size={20} />}
          trend="-3%"
        />
        <StatCard
          title="Performance Score"
          value="4.2"
          icon={<BarChart3 size={20} />}
          trend="+8%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {[
              { text: "New employee onboarding: Sarah Johnson", time: "2 hours ago" },
              { text: "Performance review completed: Dev Team", time: "5 hours ago" },
              { text: "Project milestone achieved: AI Integration", time: "1 day ago" },
              { text: "Training session scheduled: Leadership 101", time: "2 days ago" }
            ].map((activity, index) => (
              <div key={index} className="flex justify-between items-center border-b pb-2">
                <p className="text-gray-600">{activity.text}</p>
                <span className="text-sm text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h2>
          <div className="space-y-4">
            {[
              { title: "Team Building Workshop", date: "March 15", type: "Workshop" },
              { title: "Quarterly Review Meeting", date: "March 20", type: "Meeting" },
              { title: "New Hire Orientation", date: "March 22", type: "Onboarding" },
              { title: "Project Kickoff", date: "March 25", type: "Project" }
            ].map((event, index) => (
              <div key={index} className="flex items-center space-x-4 border-b pb-2">
                <div className="bg-indigo-100 p-2 rounded">
                  <Calendar size={20} className="text-indigo-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{event.title}</p>
                  <p className="text-sm text-gray-500">{event.date} • {event.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;