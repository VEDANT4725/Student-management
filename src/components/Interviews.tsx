
import React, { useEffect, useState } from 'react';
import { Search, Plus, Eye, Edit, Trash2, Calendar, Building } from 'lucide-react';
import { AddInterviewModal } from './AddInterviewModal';

const interviewsData = [
  {
    id: 1,
    student_id: 1,
    student_name: 'John Doe',
    company_name: 'Tech Corp',
    job_role: 'Frontend Developer',
    interview_date: '2024-01-15',
    interview_stage: 'Technical Round',
    status: 'Scheduled',
    offered: false,
    salary_offered: 60000
  },
  {
    id: 2,
    student_id: 2,
    student_name: 'Jane Smith',
    company_name: 'Innovation Labs',
    job_role: 'Full Stack Developer',
    interview_date: '2024-01-12',
    interview_stage: 'Final Round',
    status: 'Completed',
    offered: true,
    salary_offered: 75000
  }
];

export const Interviews = () => {
  const [interviews, setInterviews] = useState(interviewsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredInterviews, setFilteredInterviews] = useState(interviewsData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.interview-row', 
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1 }
        );
      });
    }
  }, [filteredInterviews]);

  useEffect(() => {
    const filtered = interviews.filter(interview =>
      interview.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      interview.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      interview.job_role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInterviews(filtered);
  }, [searchTerm, interviews]);

  const handleAddInterview = (data: any) => {
    const newInterview = {
      id: Date.now(),
      student_name: `Student ${data.student_id}`,
      ...data
    };
    setInterviews([...interviews, newInterview]);
    console.log('New interview added:', newInterview);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-green-600 bg-green-50';
      case 'Scheduled': return 'text-blue-600 bg-blue-50';
      case 'Cancelled': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Interview Management</h2>
          <p className="text-gray-600">Track student interviews and job placements</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>Add Interview</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search interviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Interviews Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-gray-700 font-semibold">Student</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Company</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Role</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Date</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Stage</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Status</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Offered</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInterviews.map((interview) => (
                <tr key={interview.id} className="interview-row border-t border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {interview.student_name.charAt(0)}
                      </div>
                      <span className="text-gray-900 font-medium">{interview.student_name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Building size={16} className="text-gray-400" />
                      <span className="text-gray-700">{interview.company_name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-700">{interview.job_role}</td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-gray-700">{new Date(interview.interview_date).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-700">{interview.interview_stage}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(interview.status)}`}>
                      {interview.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      interview.offered ? 'text-green-600 bg-green-50' : 'text-gray-600 bg-gray-50'
                    }`}>
                      {interview.offered ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Total Interviews</h3>
          <p className="text-white text-2xl font-bold">{interviews.length}</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Job Offers</h3>
          <p className="text-white text-2xl font-bold">
            {interviews.filter(i => i.offered).length}
          </p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Success Rate</h3>
          <p className="text-white text-2xl font-bold">
            {Math.round((interviews.filter(i => i.offered).length / interviews.length) * 100)}%
          </p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Avg Salary</h3>
          <p className="text-white text-2xl font-bold">
            ${Math.round(interviews.reduce((sum, i) => sum + (i.salary_offered || 0), 0) / interviews.length).toLocaleString()}
          </p>
        </div>
      </div>

      <AddInterviewModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddInterview}
      />
    </div>
  );
};
