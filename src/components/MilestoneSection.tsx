import React from 'react';
import { Milestone } from '../data';

interface MilestoneSectionProps {
  milestone: Milestone;
  isCompleted: boolean;
  onToggleCompletion: (id: string) => void;
  isActive: boolean;
}

const MilestoneSection: React.FC<MilestoneSectionProps> = ({
  milestone,
  isCompleted,
  onToggleCompletion,
  isActive
}) => {
  return (
    <section className={`py-12 ${isActive ? 'active' : ''}`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3 mb-3">
            {isCompleted && (
              <span className="text-sm font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full flex items-center gap-2 animate-pulse">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Completed
              </span>
            )}
            <span className="inline-block bg-gray-100 bg-opacity-50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
              Step {milestone.order}
            </span>
          </div>
          <button
            onClick={() => onToggleCompletion(milestone.id)}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 ${
              isCompleted
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
            }`}
          >
            {isCompleted ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Mark Incomplete
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Mark Complete
              </span>
            )}
          </button>
        </div>

        {/* Title and Description */}
        <h2 className="text-3xl font-bold text-black mb-4 text-left">
          {milestone.title}
        </h2>
        <p className="text-lg text-gray-800 leading-relaxed mb-8 text-left">
          {milestone.description}
        </p>

        {/* Goals Section */}
        {milestone.goals && (
          <div className="bg-gray-200 bg-opacity-50 border-l-4 border-gray-400 p-6 rounded-r-lg mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-black mb-3">
                  Goals
                </h3>
                <ul className="space-y-2">
                  {milestone.goals.map((goal, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-600 mt-1">•</span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Courses Section */}
        {milestone.courses && (
          <div className="bg-gray-200 bg-opacity-50 border-l-4 border-gray-400 p-6 rounded-r-lg mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17 1.94.591a1 1 0 00.941-.049l7-4a1 1 0 000-1.682l-7-4zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-black mb-3">
                  Recommended Courses
                </h3>
                <ul className="space-y-2">
                  {milestone.courses.map((course, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-600 mt-1">•</span>
                      {course.includes('http') ? (
                        <a 
                          href={course.split(' - ')[1]} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-700 hover:text-gray-800 underline"
                        >
                          {course.split(' - ')[0]}
                        </a>
                      ) : (
                        <span>{course}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Projects Section */}
        {milestone.projects && (
          <div className="bg-gray-200 bg-opacity-50 border-l-4 border-gray-400 p-6 rounded-r-lg mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-black mb-3">
                  Project Ideas
                </h3>
                <ul className="space-y-2">
                  {milestone.projects.map((project, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-600 mt-1">•</span>
                      <span>{project}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Why it matters section */}
        <div className="bg-gray-200 bg-opacity-50 border-l-4 border-gray-400 p-6 rounded-r-lg mb-8">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-black mb-2">
                Why This Matters
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {milestone.whyItMatters}
              </p>
            </div>
          </div>
        </div>

        {/* Resources Section */}
        {milestone.resources && (
          <div className="bg-gray-200 bg-opacity-50 border-l-4 border-gray-400 p-6 rounded-r-lg mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-black mb-3">
                  Additional Resources
                </h3>
                <ul className="space-y-2">
                  {milestone.resources.map((resource, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-gray-600 mt-1">•</span>
                      {resource.includes('http') ? (
                        <a 
                          href={resource.split(' - ')[1]} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-700 hover:text-gray-800 underline"
                        >
                          {resource.split(' - ')[0]}
                        </a>
                      ) : (
                        <span>{resource}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Proof of completion section */}
        <div className="bg-gray-200 bg-opacity-50 p-6 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-lg font-semibold text-black mb-3">
                Proof of Completion
              </h3>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {milestone.proofOfCompletion}
                </p>
                <div className="mt-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center gap-2 text-xs text-orange-700">
                    <span className="font-medium">💡 Add your certificates, GitHub links, project screenshots, or other evidence here</span>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MilestoneSection;
