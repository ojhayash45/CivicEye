import { useIssues } from '../context/IssueContext';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Clock, Map as MapIcon, MoreVertical, ExternalLink } from 'lucide-react';
import MapView from '../components/MapView';
import { IssueStatus } from '../types';

export default function Dashboard() {
  const { issues, updateIssueStatus } = useIssues();

  const stats = [
    { label: 'Total Issues', value: issues.length, icon: MapIcon, color: 'bg-blue-500' },
    { label: 'Open Issues', value: issues.filter(i => i.status !== 'Resolved').length, icon: Clock, color: 'bg-orange-500' },
    { label: 'Critical Issues', value: issues.filter(i => i.severity >= 8).length, icon: AlertCircle, color: 'bg-red-500' },
    { label: 'Resolved', value: issues.filter(i => i.status === 'Resolved').length, icon: CheckCircle2, color: 'bg-green-500' },
  ];

  const getStatusColor = (status: IssueStatus) => {
    switch (status) {
      case 'Reported': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Assigned': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      case 'In Progress': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'Resolved': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    }
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 8) return 'text-red-600';
    if (severity >= 6) return 'text-orange-600';
    return 'text-green-600';
  };

  const exportToCSV = () => {
    const headers = ['Ticket ID', 'Type', 'Ward', 'Severity', 'Department', 'Status', 'Latitude', 'Longitude', 'Created At'];
    const rows = issues.map(issue => [
      issue.id,
      issue.type,
      issue.ward,
      issue.severity,
      issue.department,
      issue.status,
      issue.latitude,
      issue.longitude,
      issue.createdAt
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `civic_eye_data_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Municipal Command Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time monitoring and management of civic issues.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={exportToCSV}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-all dark:text-white"
          >
            Export Data
          </button>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-all"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className={`${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Map Section */}
        <div className="lg:col-span-2 h-[500px]">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm h-full flex flex-col">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-blue-600" />
              Issue Hotspots
            </h2>
            <div className="flex-1">
              <MapView issues={issues} />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="h-[500px]">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm h-full flex flex-col">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Activity</h2>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {issues.slice(0, 10).map((issue) => (
                <div key={issue.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-blue-600">{issue.id}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${getStatusColor(issue.status)}`}>
                      {issue.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{issue.type}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{issue.ward}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Issue Management Table */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Issue Management Panel</h2>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Search tickets..." 
              className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold">
                <th className="px-6 py-4">Ticket ID</th>
                <th className="px-6 py-4">Issue Type</th>
                <th className="px-6 py-4">Ward</th>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {issues.map((issue) => (
                <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-bold text-blue-600">{issue.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{issue.type}</div>
                    <div className="text-[10px] text-slate-400">{new Date(issue.createdAt).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{issue.ward}</td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-bold ${getSeverityColor(issue.severity)}`}>
                      {issue.severity}/10
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{issue.department}</td>
                  <td className="px-6 py-4">
                    <select
                      value={issue.status}
                      onChange={(e) => updateIssueStatus(issue.id, e.target.value as IssueStatus)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full outline-none border-none cursor-pointer ${getStatusColor(issue.status)}`}
                    >
                      <option value="Reported">Reported</option>
                      <option value="Assigned">Assigned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
