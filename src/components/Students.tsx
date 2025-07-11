
import React, { useEffect, useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, DollarSign } from 'lucide-react';
import { studentsData } from '../data/sampleData';

export const Students = () => {
  const [students, setStudents] = useState(studentsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState(studentsData);

  useEffect(() => {
    // GSAP animation
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.student-row', 
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1 }
        );
      });
    }
  }, [filteredStudents]);

  useEffect(() => {
    const filtered = students.filter(student =>
      student.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStudents(filtered);
  }, [searchTerm, students]);

  const getPaymentStatus = (total: number, paid: number) => {
    const percentage = (paid / total) * 100;
    if (percentage === 100) return { status: 'Paid', color: 'text-green-400 bg-green-400/20' };
    if (percentage >= 50) return { status: 'Partial', color: 'text-yellow-400 bg-yellow-400/20' };
    return { status: 'Pending', color: 'text-red-400 bg-red-400/20' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Students Management</h2>
          <p className="text-gray-400">Manage student records and fee payments</p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors">
          <Plus size={20} />
          <span>Add Student</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-700/50 border border-gray-600 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
            />
          </div>
          <select className="bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Status</option>
            <option>Paid</option>
            <option>Partial</option>
            <option>Pending</option>
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="text-left p-4 text-gray-300 font-semibold">Student</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Email</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Total Fee</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Paid</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Balance</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Status</th>
                <th className="text-left p-4 text-gray-300 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => {
                const paymentStatus = getPaymentStatus(student.total_fee, student.fee_paid);
                const balance = student.total_fee - student.fee_paid;
                
                return (
                  <tr key={student.student_id} className="student-row border-t border-gray-700 hover:bg-gray-700/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {student.full_name.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{student.full_name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-300">{student.email}</td>
                    <td className="p-4 text-white">${student.total_fee.toLocaleString()}</td>
                    <td className="p-4 text-green-400">${student.fee_paid.toLocaleString()}</td>
                    <td className="p-4 text-red-400">${balance.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${paymentStatus.color}`}>
                        {paymentStatus.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-400 hover:bg-blue-400/20 rounded-lg transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 text-green-400 hover:bg-green-400/20 rounded-lg transition-colors">
                          <DollarSign size={16} />
                        </button>
                        <button className="p-2 text-yellow-400 hover:bg-yellow-400/20 rounded-lg transition-colors">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 text-red-400 hover:bg-red-400/20 rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl">
          <h3 className="text-white/80 text-sm">Total Revenue</h3>
          <p className="text-white text-2xl font-bold">
            ${students.reduce((sum, s) => sum + s.fee_paid, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 rounded-xl">
          <h3 className="text-white/80 text-sm">Pending Amount</h3>
          <p className="text-white text-2xl font-bold">
            ${students.reduce((sum, s) => sum + (s.total_fee - s.fee_paid), 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl">
          <h3 className="text-white/80 text-sm">Collection Rate</h3>
          <p className="text-white text-2xl font-bold">
            {Math.round((students.reduce((sum, s) => sum + s.fee_paid, 0) / students.reduce((sum, s) => sum + s.total_fee, 0)) * 100)}%
          </p>
        </div>
      </div>
    </div>
  );
};
