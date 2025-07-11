
import React, { useEffect, useState } from 'react';
import { Search, Plus, Edit, Trash2, Clock, Calendar, Users } from 'lucide-react';
import { batchesData, trainersData } from '../data/sampleData';

export const Batches = () => {
  const [batches, setBatches] = useState(batchesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBatches, setFilteredBatches] = useState(batchesData);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.batch-card', 
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1 }
        );
      });
    }
  }, [filteredBatches]);

  useEffect(() => {
    const filtered = batches.filter(batch =>
      batch.course_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBatches(filtered);
  }, [searchTerm, batches]);

  const getTrainerName = (trainerId: number) => {
    const trainer = trainersData.find(t => t.trainer_id === trainerId);
    return trainer ? trainer.full_name : 'Unknown';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Batch Management</h2>
          <p className="text-gray-400">Manage training batches and schedules</p>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors">
          <Plus size={20} />
          <span>Create Batch</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search batches..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
          />
        </div>
      </div>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBatches.map((batch, index) => (
          <div key={batch.batch_id} className="batch-card bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-white text-lg font-semibold mb-1">{batch.course_name}</h3>
                <p className="text-gray-400 text-sm">Batch #{batch.batch_id}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium text-green-400 bg-green-400/20">
                Active
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2 text-gray-300">
                <Users size={16} className="text-blue-400" />
                <span className="text-sm">Trainer: {getTrainerName(batch.trainer_id)}</span>
              </div>
              
              <div className="flex items-center space-x-2 text-gray-300">
                <Calendar size={16} className="text-green-400" />
                <span className="text-sm">{batch.days}</span>
              </div>
              
              <div className="flex items-center space-x-2 text-gray-300">
                <Clock size={16} className="text-purple-400" />
                <span className="text-sm">{batch.start_time} - {batch.end_time}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-gray-700">
              <div className="flex space-x-2">
                <button className="p-2 text-yellow-400 hover:bg-yellow-400/20 rounded-lg transition-colors">
                  <Edit size={16} />
                </button>
                <button className="p-2 text-red-400 hover:bg-red-400/20 rounded-lg transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
              <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Schedule Overview */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 text-white">Weekly Schedule</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
            const dayBatches = batches.filter(batch => batch.days.includes(day));
            return (
              <div key={day} className="bg-gray-700/30 rounded-lg p-3">
                <h4 className="text-white font-medium text-center mb-2">{day}</h4>
                <div className="space-y-1">
                  {dayBatches.map((batch) => (
                    <div key={batch.batch_id} className="bg-blue-600/20 text-blue-300 text-xs p-2 rounded">
                      <div className="font-medium">{batch.course_name}</div>
                      <div>{batch.start_time}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
