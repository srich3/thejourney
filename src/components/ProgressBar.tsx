import React from 'react';
import { Milestone } from '../data';
import { Link } from 'react-scroll';

interface ProgressBarProps {
  milestones: Milestone[];
  completedMilestones: Set<string>;
  activeMilestone: string;
  onMilestoneChange?: (id: string) => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  milestones,
  completedMilestones,
  activeMilestone,
  onMilestoneChange
}) => {
  return (
    <>
      {/* Desktop Progress Bar */}
      <div className="fixed left-8 top-1/2 transform -translate-y-1/2 hidden lg:block">
        <div className="flex flex-col items-center space-y-4">
          {/* Progress line */}
          <div className="w-0.5 h-96 bg-gray-300 relative">
            {/* Progress fill */}
            <div 
              className="absolute top-0 left-0 w-full bg-orange-500 transition-all duration-500 ease-out"
              style={{ 
                height: `${(completedMilestones.size / milestones.length) * 100}%` 
              }}
            />
          </div>
          
          {/* Progress percentage */}
          <div className="mt-6 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {Math.round((completedMilestones.size / milestones.length) * 100)}%
            </div>
            <div className="text-sm text-gray-600">
              {completedMilestones.size} of {milestones.length} completed
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Progress Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-orange-200 shadow-lg z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-medium text-gray-800">
              Progress: {completedMilestones.size}/{milestones.length}
            </div>
            <div className="text-lg font-bold text-orange-700">
              {Math.round((completedMilestones.size / milestones.length) * 100)}%
            </div>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2">
            <div 
              className="bg-orange-600 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(completedMilestones.size / milestones.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProgressBar;
