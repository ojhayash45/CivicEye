import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Users, CheckCircle2, BarChart3 } from 'lucide-react';
import { useIssues } from '../context/IssueContext';

export default function Home() {
  const { issues } = useIssues();

  const stats = [
    { label: 'Total Issues Today', value: issues.length, icon: Zap, color: 'text-blue-600' },
    { label: 'Critical Issues', value: issues.filter(i => i.severity >= 8).length, icon: ShieldCheck, color: 'text-red-600' },
    { label: 'Resolved Issues', value: issues.filter(i => i.status === 'Resolved').length, icon: CheckCircle2, color: 'text-green-600' },
    { label: 'Active Wards', value: new Set(issues.map(i => i.ward)).size, icon: Users, color: 'text-purple-600' },
  ];

  const workflow = [
    { title: 'Citizen Report', desc: 'Upload photo & location', icon: Zap },
    { title: 'AI Detection', desc: 'Auto-categorize & score', icon: ShieldCheck },
    { title: 'Severity Scoring', desc: 'Prioritize critical issues', icon: BarChart3 },
    { title: 'Dept Routing', desc: 'Assign to relevant team', icon: Users },
    { title: 'Resolution', desc: 'Track & verify fix', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6"
            >
              Smart City, <span className="text-blue-600">Smarter Solutions</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 dark:text-slate-400 mb-10"
            >
              AI-Powered Civic Infrastructure Monitoring System. Report problems in seconds, track resolutions in real-time.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                to="/report"
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 group"
              >
                Report an Issue
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                Open Municipal Dashboard
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <div className={`${stat.color} mb-4`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">How it Works</h2>
            <p className="text-slate-600 dark:text-slate-400">Seamless integration between citizens and municipal authorities.</p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
              {workflow.map((step, idx) => (
                <div key={step.title} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border-2 border-blue-600 flex items-center justify-center mb-6 shadow-xl shadow-blue-600/10">
                    <step.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
