
import React, { useEffect, useRef } from 'react';
import { Users, UserCheck, BookOpen, Star, DollarSign, TrendingUp } from 'lucide-react';
import { studentsData, trainersData, coursesData, feedbackData } from '../data/sampleData';

export const Dashboard = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const pieChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // GSAP animations
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.stat-card', 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }
        );
        gsap.fromTo('.chart-container', 
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, delay: 0.3 }
        );
      });
    }

    // Initialize Chart.js charts
    if (typeof window !== 'undefined' && chartRef.current && pieChartRef.current) {
      import('chart.js/auto').then(({ default: Chart }) => {
        // Revenue Chart
        new Chart(chartRef.current!, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'Revenue',
              data: [12000, 15000, 18000, 14000, 20000, 25000],
              borderColor: 'rgb(0, 119, 181)',
              backgroundColor: 'rgba(0, 119, 181, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                labels: {
                  color: '#374151'
                }
              }
            },
            scales: {
              x: {
                ticks: { color: '#374151' },
                grid: { color: 'rgba(55,65,81,0.1)' }
              },
              y: {
                ticks: { color: '#374151' },
                grid: { color: 'rgba(55,65,81,0.1)' }
              }
            }
          }
        });

        // Course Distribution Pie Chart
        new Chart(pieChartRef.current!, {
          type: 'doughnut',
          data: {
            labels: coursesData.map(course => course.course_name),
            datasets: [{
              data: [30, 25, 20, 15, 10],
              backgroundColor: [
                '#0077B5',
                '#0E76A8',
                '#39A2DB',
                '#7BB3F0',
                '#A8CCF0'
              ]
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                labels: {
                  color: '#374151'
                }
              }
            }
          }
        });
      });
    }
  }, []);

  const stats = [
    {
      title: 'Total Students',
      value: studentsData.length,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      change: '+12%'
    },
    {
      title: 'Active Trainers',
      value: trainersData.length,
      icon: UserCheck,
      color: 'from-green-500 to-green-600',
      change: '+3%'
    },
    {
      title: 'Courses',
      value: coursesData.length,
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      change: '+8%'
    },
    {
      title: 'Avg Rating',
      value: (feedbackData.reduce((sum, f) => sum + f.rating, 0) / feedbackData.length).toFixed(1),
      icon: Star,
      color: 'from-yellow-500 to-yellow-600',
      change: '+0.2'
    },
    {
      title: 'Total Revenue',
      value: `$${studentsData.reduce((sum, s) => sum + s.fee_paid, 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'from-red-500 to-red-600',
      change: '+15%'
    },
    {
      title: 'Collection Rate',
      value: `${Math.round((studentsData.reduce((sum, s) => sum + s.fee_paid, 0) / studentsData.reduce((sum, s) => sum + s.total_fee, 0)) * 100)}%`,
      icon: TrendingUp,
      color: 'from-indigo-500 to-indigo-600',
      change: '+5%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`stat-card bg-gradient-to-r ${stat.color} p-6 rounded-xl shadow-lg`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm">{stat.title}</p>
                  <p className="text-white text-2xl font-bold">{stat.value}</p>
                  <p className="text-white/60 text-xs">{stat.change} from last month</p>
                </div>
                <Icon size={32} className="text-white/80" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Revenue Trend</h3>
          <canvas ref={chartRef}></canvas>
        </div>
        
        <div className="chart-container bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Course Distribution</h3>
          <canvas ref={pieChartRef}></canvas>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="chart-container bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-gray-900">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'New student enrolled', name: 'Alice Johnson', time: '2 hours ago' },
            { action: 'Feedback received', name: 'Bob Smith', time: '4 hours ago' },
            { action: 'Payment received', name: 'Charlie Brown', time: '6 hours ago' },
            { action: 'Course completed', name: 'Diana Prince', time: '1 day ago' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-gray-900 font-medium">{activity.action}</p>
                <p className="text-gray-600 text-sm">{activity.name}</p>
              </div>
              <span className="text-gray-500 text-sm">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
