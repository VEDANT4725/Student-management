import React, { useEffect, useState } from 'react';
import { Search, Star, MessageSquare, TrendingUp, Plus } from 'lucide-react';
import { feedbackData, studentsData, trainersData } from '../data/sampleData';

export const Feedback = () => {
  const [feedback, setFeedback] = useState(feedbackData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFeedback, setFilteredFeedback] = useState(feedbackData);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFeedback, setNewFeedback] = useState({
    student_id: '',
    trainer_id: '',
    date: '',
    context: '',
    feedback: '',
    embedding: ''
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('gsap').then(({ gsap }) => {
        gsap.fromTo('.feedback-card', 
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }
        );
      });
    }
  }, [filteredFeedback]);

  useEffect(() => {
    const filtered = feedback.filter(f => {
      const student = studentsData.find(s => s.student_id === f.student_id);
      const trainer = trainersData.find(t => t.trainer_id === f.trainer_id);
      return (
        student?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainer?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.comments.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    setFilteredFeedback(filtered);
  }, [searchTerm, feedback]);

  const getStudentName = (studentId: number) => {
    const student = studentsData.find(s => s.student_id === studentId);
    return student ? student.full_name : 'Unknown';
  };

  const getTrainerName = (trainerId: number) => {
    const trainer = trainersData.find(t => t.trainer_id === trainerId);
    return trainer ? trainer.full_name : 'Unknown';
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return 'text-green-600';
    if (rating >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const avgRating = feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length;

  const handleAddFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const feedbackEntry = {
      feedback_id: Date.now(),
      student_id: parseInt(newFeedback.student_id),
      trainer_id: parseInt(newFeedback.trainer_id),
      rating: 5, // default rating
      comments: newFeedback.feedback,
      ...newFeedback
    };
    setFeedback([...feedback, feedbackEntry]);
    setNewFeedback({
      student_id: '',
      trainer_id: '',
      date: '',
      context: '',
      feedback: '',
      embedding: ''
    });
    setShowAddForm(false);
    console.log('New feedback added:', feedbackEntry);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNewFeedback({
      ...newFeedback,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Feedback Management</h2>
          <p className="text-gray-600">Monitor student feedback and ratings</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={20} />
            <span>Add Feedback</span>
          </button>
          <div className="bg-white rounded-xl px-4 py-2 border border-gray-200 shadow-sm">
            <div className="flex items-center space-x-2">
              <Star className="text-yellow-500" size={20} />
              <span className="text-gray-900 font-semibold">{avgRating.toFixed(1)}</span>
              <span className="text-gray-600 text-sm">Average Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Feedback Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-900">Add New Feedback</h3>
          <form onSubmit={handleAddFeedback} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
              <input
                type="number"
                name="student_id"
                value={newFeedback.student_id}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Trainer ID</label>
              <input
                type="number"
                name="trainer_id"
                value={newFeedback.trainer_id}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                name="date"
                value={newFeedback.date}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Context</label>
              <input
                type="text"
                name="context"
                value={newFeedback.context}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Feedback</label>
              <textarea
                name="feedback"
                value={newFeedback.feedback}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Embedding</label>
              <textarea
                name="embedding"
                value={newFeedback.embedding}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
                placeholder="Optional embedding data"
              />
            </div>
            <div className="md:col-span-2 flex space-x-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Feedback
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          />
        </div>
      </div>

      {/* Feedback Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredFeedback.map((fb, index) => (
          <div key={fb.feedback_id} className="feedback-card bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {getStudentName(fb.student_id).charAt(0)}
                </div>
                <div>
                  <h3 className="text-gray-900 font-semibold">{getStudentName(fb.student_id)}</h3>
                  <p className="text-gray-600 text-sm">for {getTrainerName(fb.trainer_id)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Star className={`${getRatingColor(fb.rating)} fill-current`} size={16} />
                <span className={`${getRatingColor(fb.rating)} font-semibold`}>{fb.rating}</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex space-x-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={star <= fb.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}
                  />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{fb.comments}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Feedback ID: {fb.feedback_id}</span>
              <span>2 days ago</span>
            </div>
          </div>
        ))}
      </div>

      {/* Feedback Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white/80 text-sm">Total Feedback</h3>
              <p className="text-white text-2xl font-bold">{feedback.length}</p>
            </div>
            <MessageSquare size={32} className="text-white/80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white/80 text-sm">Avg Rating</h3>
              <p className="text-white text-2xl font-bold">{avgRating.toFixed(1)}</p>
            </div>
            <Star size={32} className="text-white/80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white/80 text-sm">5-Star Reviews</h3>
              <p className="text-white text-2xl font-bold">{feedback.filter(f => f.rating === 5).length}</p>
            </div>
            <TrendingUp size={32} className="text-white/80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white/80 text-sm">Response Rate</h3>
              <p className="text-white text-2xl font-bold">85%</p>
            </div>
            <MessageSquare size={32} className="text-white/80" />
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="bg-white/95 backdrop-blur-lg rounded-xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 text-gray-900">Rating Distribution</h3>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = feedback.filter(f => f.rating === rating).length;
            const percentage = (count / feedback.length) * 100;
            
            return (
              <div key={rating} className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 w-12">
                  <span className="text-gray-900 text-sm">{rating}</span>
                  <Star size={12} className="text-yellow-500 fill-current" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-gray-600 text-sm w-12 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
