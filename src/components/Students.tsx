import React, { useEffect, useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, DollarSign } from 'lucide-react';
import { studentsData } from '../data/sampleData';
import { AddStudentModal } from './AddStudentModal';

export const Students = () => {
  const [students, setStudents] = useState(studentsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState(studentsData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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
    if (percentage === 100) return { status: 'Paid', color: 'text-green-600 bg-green-50' };
    if (percentage >= 50) return { status: 'Partial', color: 'text-yellow-600 bg-yellow-50' };
    return { status: 'Pending', color: 'text-red-600 bg-red-50' };
  };

  const handleAddStudent = (data: any) => {
    const newStudent = {
      student_id: Date.now(),
      ...data,
      total_fee: parseFloat(data.total_fee),
      fee_paid: parseFloat(data.fee_paid)
    };
    setStudents([...students, newStudent]);
    console.log('New student added:', newStudent);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Students Management</h2>
          <p className="text-gray-600">Manage student records and fee payments</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>Add Student</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>
          <select className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Status</option>
            <option>Paid</option>
            <option>Partial</option>
            <option>Pending</option>
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-gray-700 font-semibold">Student</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Email</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Total Fee</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Paid</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Balance</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Status</th>
                <th className="text-left p-4 text-gray-700 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => {
                const paymentStatus = getPaymentStatus(student.total_fee, student.fee_paid);
                const balance = student.total_fee - student.fee_paid;
                
                return (
                  <tr key={student.student_id} className="student-row border-t border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {student.full_name.charAt(0)}
                        </div>
                        <span className="text-gray-900 font-medium">{student.full_name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-700">{student.email}</td>
                    <td className="p-4 text-gray-900">${student.total_fee.toLocaleString()}</td>
                    <td className="p-4 text-green-600">${student.fee_paid.toLocaleString()}</td>
                    <td className="p-4 text-red-600">${balance.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${paymentStatus.color}`}>
                        {paymentStatus.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <DollarSign size={16} />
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
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Total Revenue</h3>
          <p className="text-white text-2xl font-bold">
            ${students.reduce((sum, s) => sum + s.fee_paid, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Pending Amount</h3>
          <p className="text-white text-2xl font-bold">
            ${students.reduce((sum, s) => sum + (s.total_fee - s.fee_paid), 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Collection Rate</h3>
          <p className="text-white text-2xl font-bold">
            {Math.round((students.reduce((sum, s) => sum + s.fee_paid, 0) / students.reduce((sum, s) => sum + s.total_fee, 0)) * 100)}%
          </p>
        </div>
      </div>

      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddStudent}
      />
    </div>
  );
};
