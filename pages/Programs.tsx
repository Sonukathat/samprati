
import React from 'react';
import { PROGRAMS } from '../constants';

const Programs: React.FC = () => {
  return (
    <div className="pt-24 flex flex-col">
      {/* Header */}
      <section className="bg-amber-500 text-white py-24 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4 px-4">Our Programs & Initiatives</h1>
        <p className="text-xl opacity-90 max-w-3xl mx-auto px-4">
          Empowering communities through dedicated support structures and compassionate intervention.
        </p>
      </section>

      {/* Program List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {PROGRAMS.map((prog, index) => (
            <div
              key={prog.id}
              className={`flex flex-col lg:flex-row gap-16 items-center ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:w-1/2 relative">
                <div className={`absolute -inset-4 ${index % 2 === 0 ? 'bg-blue-50' : 'bg-amber-50'} rounded-3xl -z-10`} />
                <img
                  src={prog.imageUrl}
                  alt={prog.title}
                  className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                />
              </div>
              <div className="lg:w-1/2 space-y-6">
                <div className="inline-block p-4 bg-white rounded-2xl shadow-lg mb-4">
                  {prog.icon}
                </div>
                <h2 className="text-4xl font-serif font-bold text-slate-900">{prog.title}</h2>
                <div className="w-20 h-1 bg-amber-500" />
                <p className="text-lg text-slate-600 leading-relaxed">
                  {prog.description} Our specialized team ensures that every individual under this program receives the highest quality of care and attention. We believe in providing solutions that are sustainable and foster independence.
                </p>
                <div className="pt-6">
                  <h4 className="font-bold text-slate-900 mb-4">Key Features:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-600">
                    {['24/7 Professional Support', 'Personalized Care Plans', 'Community Integration', 'Holistic Wellbeing'].map(feature => (
                      <li key={feature} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="bg-blue-900 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-800 transition-colors shadow-lg">
                  Support this Program
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Ready to make a difference?</h2>
          <p className="text-slate-400 mb-12 text-lg leading-relaxed">
            Your support enables us to keep these programs running and expand our reach to more people who need our help. Every contribution matters.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-amber-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-amber-600 transition-all">
              Donate to a Program
            </button>
            <button className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-slate-900 transition-all">
              Volunteer Opportunities
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
