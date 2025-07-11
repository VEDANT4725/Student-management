import React, { useEffect, useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, Mail } from 'lucide-react';
import { trainersData, batchesData } from '../data/sampleData';
import { AddTrainerModal } from './AddTrainerModal';

export const Trainers = () => {
  const [trainers, setTrainers] = useState(trainersData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTrainers, setFilteredTrainers] = useState(trainersData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.trainer-card', 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }
        );
      });
    }
  }, [filteredTrainers]);

  useEffect(() => {
    const filtered = trainers.filter(trainer =>
      trainer.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trainer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTrainers(filtered);
  }, [searchTerm, trainers]);

  const getTrainerBatches = (trainerId: number) => {
    return batchesData.filter(batch => batch.trainer_id === trainerId);
  };

  const handleAddTrainer = (data: any) => {
    const newTrainer = {
      trainer_id: Date.now(),
      ...data
    };
    setTrainers([...trainers, newTrainer]);
    console.log('New trainer added:', newTrainer);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Trainers Management</h2>
          <p className="text-gray-600">Manage trainer profiles and assignments</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>Add Trainer</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search trainers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Trainers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrainers.map((trainer, index) => {
          const trainerBatches = getTrainerBatches(trainer.trainer_id);
          
          return (
            <div key={trainer.trainer_id} className="trainer-card bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 shadow-sm">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {trainer.full_name.split(' ').map(n => n.charAt(0)).join('')}
                </div>
                <div>
                  <h3 className="text-gray-900 text-lg font-semibold">{trainer.full_name}</h3>
                  <p className="text-gray-600 text-sm">{trainer.email}</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-gray-900 font-medium mb-2">Assigned Batches ({trainerBatches.length})</h4>
                <div className="space-y-2">
                  {trainerBatches.slice(0, 2).map((batch) => (
                    <div key={batch.batch_id} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-gray-900 text-sm font-medium">{batch.course_name}</p>
                      <p className="text-gray-600 text-xs">{batch.days} • {batch.start_time} - {batch.end_time}</p>
                    </div>
                  ))}
                  {trainerBatches.length > 2 && (
                    <p className="text-blue-600 text-xs">+{trainerBatches.length - 2} more batches</p>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye size={16} />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Mail size={16} />
                  </button>
                  <button className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  trainerBatches.length > 0 ? 'text-green-600 bg-green-50' : 'text-gray-600 bg-gray-50'
                }`}>
                  {trainerBatches.length > 0 ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Total Trainers</h3>
          <p className="text-white text-2xl font-bold">{trainers.length}</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Active Trainers</h3>
          <p className="text-white text-2xl font-bold">
            {trainers.filter(t => getTrainerBatches(t.trainer_id).length > 0).length}
          </p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Total Batches</h3>
          <p className="text-white text-2xl font-bold">{batchesData.length}</p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl shadow-lg">
          <h3 className="text-white/80 text-sm">Avg Batches/Trainer</h3>
          <p className="text-white text-2xl font-bold">
            {(batchesData.length / trainers.length).toFixed(1)}
          </p>
        </div>
      </div>

      <AddTrainerModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddTrainer}
      />
    </div>
  );
};
