
import React, { useEffect, useState } from 'react';
import { Search, Plus, Edit, Trash2, BookOpen, Clock, DollarSign } from 'lucide-react';
import { coursesData } from '../data/sampleData';

export const Courses = () => {
  const [courses, setCourses] = useState(coursesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCourses, setFilteredCourses] = useState(coursesData);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.course-card', 
          { rotateY: 90, opacity: 0 },
          { rotateY: 0, opacity: 1, duration: 0.6, stagger: 0.1 }
        );
      });
    }
  }, [filteredCourses]);

  useEffect(() => {
    const filtered = courses.filter(course =>
      course.course_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Course Management</h2>
          <p className="text-gray-600">Manage course catalog and pricing</p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Plus size={20} />
          <span>Add Course</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course, index) => (
          <div key={course.course_id} className="course-card bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 transform hover:scale-105 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <BookOpen size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-gray-900 text-lg font-semibold">{course.course_name}</h3>
                <p className="text-gray-600 text-sm">Course ID: {course.course_id}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-700">
                  <Clock size={16} className="text-blue-600" />
                  <span className="text-sm">Duration</span>
                </div>
                <span className="text-gray-900 font-medium">{course.duration}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-gray-700">
                  <DollarSign size={16} className="text-green-600" />
                  <span className="text-sm">Fee</span>
                </div>
                <span className="text-gray-900 font-bold">${course.fee.toLocaleString()}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Total Courses</h3>
          <p className="text-white text-2xl font-bold">{courses.length}</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Avg Duration</h3>
          <p className="text-white text-2xl font-bold">3.4 months</p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Avg Fee</h3>
          <p className="text-white text-2xl font-bold">
            ${Math.round(courses.reduce((sum, c) => sum + c.fee, 0) / courses.length).toLocaleString()}
          </p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Popular Course</h3>
          <p className="text-white text-lg font-bold">React Dev</p>
        </div>
      </div>
    </div>
  );
};
