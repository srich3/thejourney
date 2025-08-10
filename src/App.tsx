import React, { useState, useEffect } from 'react';
import { Element, scroller } from 'react-scroll';
import ProgressBar from './components/ProgressBar';
import MilestoneSection from './components/MilestoneSection';
import { milestones } from './data';

const App: React.FC = () => {
  const [completedMilestones, setCompletedMilestones] = useState<Set<string>>(new Set());
  const [activeMilestone, setActiveMilestone] = useState<string>('introduction');

  // Load completed milestones from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('completedMilestones');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCompletedMilestones(new Set(parsed));
      } catch (error) {
        console.error('Error parsing saved milestones:', error);
      }
    }
  }, []);

  // Save completed milestones to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('completedMilestones', JSON.stringify(Array.from(completedMilestones)));
  }, [completedMilestones]);

  // Handle milestone completion toggle
  const handleToggleCompletion = (id: string) => {
    setCompletedMilestones(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  // Handle scroll spy to update active milestone
  const handleScrollSpy = (id: string) => {
    setActiveMilestone(id);
  };

  // Calculate progress percentage
  const progressPercentage = Math.round((completedMilestones.size / milestones.length) * 100);

  return (
    <div className="min-h-screen bg-orange-100">
      {/* Header/Hero Section */}
      <header className="bg-orange-200 text-black">
        <div className="container mx-auto px-6 py-20 text-right">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            My Journey to Becoming an AI/ML Research Scientist
          </h1>
          <p className="text-xl md:text-2xl text-gray-800 max-w-4xl ml-auto leading-relaxed">
            Follow my step-by-step progress, from fundamentals to independent research.
          </p>
          
          {/* Progress overview in header */}
          <div className="mt-12 bg-white/20 backdrop-blur-sm rounded-2xl p-6 max-w-md ml-auto">
            <div className="text-4xl font-bold text-black mb-2">
              {progressPercentage}%
            </div>
            <div className="text-gray-800">
              {completedMilestones.size} of {milestones.length} milestones completed
            </div>
            <div className="w-full bg-white/30 rounded-full h-2 mt-3">
              <div 
                className="bg-orange-600 h-2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Progress Bar - Desktop */}
        <ProgressBar
          milestones={milestones}
          completedMilestones={completedMilestones}
          activeMilestone={activeMilestone}
          onMilestoneChange={handleScrollSpy}
        />

        {/* Content Area */}
        <main className="flex-1 lg:ml-32 px-6 py-12 lg:pt-12 pt-24">
          {/* Milestone Sections */}
          <div className="space-y-8">
            {milestones.map((milestone) => (
              <Element key={milestone.id} name={milestone.id}>
                <MilestoneSection
                  milestone={milestone}
                  isCompleted={completedMilestones.has(milestone.id)}
                  onToggleCompletion={handleToggleCompletion}
                  isActive={activeMilestone === milestone.id}
                />
              </Element>
            ))}
          </div>

          {/* Footer */}
          <footer className="mt-20 text-right text-gray-600 py-8">
            <p className="text-lg">
              🚀 Keep pushing forward on your journey to becoming an AI/ML Research Scientist!
            </p>
            <p className="text-sm mt-2">
              This progress tracker helps you stay focused and motivated on your path.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
