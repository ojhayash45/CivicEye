import { useIssues } from '../context/IssueContext';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  PointElement,
  LineElement,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { BarChart3, PieChart, TrendingUp, Clock } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  PointElement,
  LineElement
);

export default function Analytics() {
  const { issues } = useIssues();

  // Category Distribution
  const categories = ['Garbage Overflow', 'Pothole', 'Broken Streetlight', 'Water Leakage', 'Illegal Dumping'];
  const categoryData = categories.map(cat => issues.filter(i => i.type === cat).length);

  const pieData = {
    labels: categories,
    datasets: [
      {
        data: categoryData,
        backgroundColor: [
          '#3B82F6', // Blue
          '#EF4444', // Red
          '#F59E0B', // Amber
          '#10B981', // Emerald
          '#8B5CF6', // Violet
        ],
        borderWidth: 0,
      },
    ],
  };

  // Severity Distribution
  const severityGroups = ['Low (1-3)', 'Medium (4-7)', 'High (8-10)'];
  const severityData = [
    issues.filter(i => i.severity <= 3).length,
    issues.filter(i => i.severity > 3 && i.severity <= 7).length,
    issues.filter(i => i.severity > 7).length,
  ];

  const barData = {
    labels: severityGroups,
    datasets: [
      {
        label: 'Issues',
        data: severityData,
        backgroundColor: [
          '#10B981',
          '#F59E0B',
          '#EF4444',
        ],
        borderRadius: 8,
      },
    ],
  };

  // Ward Distribution
  const wards = Array.from(new Set(issues.map(i => i.ward))).sort();
  const wardData = wards.map(ward => issues.filter(i => i.ward === ward).length);

  const wardChartData = {
    labels: wards,
    datasets: [
      {
        label: 'Issues per Ward',
        data: wardData,
        backgroundColor: '#8B5CF6',
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Municipal Analytics</h1>
        <p className="text-slate-600 dark:text-slate-400">Data-driven insights for city infrastructure management.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Category Distribution */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Issue Category Distribution</h2>
          </div>
          <div className="aspect-square max-w-[300px] mx-auto">
            <Pie data={pieData} options={{ maintainAspectRatio: true, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>

        {/* Severity Analysis */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Issues by Severity</h2>
          </div>
          <div className="aspect-video">
            <Bar 
              data={barData} 
              options={{ 
                maintainAspectRatio: false, 
                plugins: { legend: { display: false } },
                scales: {
                  y: { beginAtZero: true, grid: { display: false } },
                  x: { grid: { display: false } }
                }
              }} 
            />
          </div>
        </div>
      </div>

      {/* Ward Distribution */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm mb-8">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-purple-600" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Ward-wise Issue Heatmap</h2>
        </div>
        <div className="h-64">
          <Bar 
            data={wardChartData} 
            options={{ 
              maintainAspectRatio: false, 
              plugins: { legend: { display: false } },
              scales: {
                y: { beginAtZero: true, grid: { display: false } },
                x: { grid: { display: false } }
              }
            }} 
          />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">Trend Analysis</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Issue reporting has increased by 12% this week compared to last week.</p>
          <div className="text-2xl font-bold text-blue-600">+12.4%</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <Clock className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">Avg. Resolution Time</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">The average time to resolve a critical issue is currently 18.5 hours.</p>
          <div className="text-2xl font-bold text-green-600">18.5 hrs</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">Ward Efficiency</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Ward 5 shows the highest resolution rate at 94% this month.</p>
          <div className="text-2xl font-bold text-purple-600">94.2%</div>
        </div>
      </div>
    </div>
  );
}
