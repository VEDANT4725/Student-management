
import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { Dashboard } from '../components/Dashboard';
import { Students } from '../components/Students';
import { Trainers } from '../components/Trainers';
import { Batches } from '../components/Batches';
import { Courses } from '../components/Courses';
import { Interviews } from '../components/Interviews';
import { Feedback } from '../components/Feedback';
import { ChatBot } from '../components/ChatBot';
import { ThreeBackground } from '../components/ThreeBackground';

const Index = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'trainers':
        return <Trainers />;
      case 'batches':
        return <Batches />;
      case 'courses':
        return <Courses />;
      case 'interviews':
        return <Interviews />;
      case 'feedback':
        return <Feedback />;
      case 'chatbot':
        return <ChatBot />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 relative overflow-hidden">
      <ThreeBackground />
      
      <div className="relative z-10 flex">
        <Sidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
        
        <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <TopBar 
            toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
          />
          
          <main className="p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
