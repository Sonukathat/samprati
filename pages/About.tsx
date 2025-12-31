
import React from 'react';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 flex flex-col">
      {/* Header */}
      <section className="bg-blue-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">About Samprati Foundation</h1>
        <p className="text-xl opacity-90 max-w-2xl mx-auto px-4">Dedicated to building a compassionate world where every individual lives with dignity and care.</p>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-slate-900">Our Story & Identity</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                Founded with a core belief that service to humanity is service to God, Samprati Foundation has grown from a small group of volunteers to a structured NGO impacting thousands of lives.
              </p>
              <p className="text-slate-600 leading-relaxed text-lg">
                Based in Ahmedabad, we operate multiple centers for elder care, children's homes, and skill development institutes. Our approach is holistic—we don't just provide aid; we provide a family, a community, and a path toward self-reliance.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <span className="block text-3xl font-bold text-blue-600">10+</span>
                  <span className="text-sm text-slate-600">Years of Experience</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <span className="block text-3xl font-bold text-blue-600">500+</span>
                  <span className="text-sm text-slate-600">Core Volunteers</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/a1/400/500" alt="Work" className="rounded-2xl shadow-lg mt-8" />
              <img src="https://picsum.photos/seed/a2/400/500" alt="Work" className="rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-xl border-t-8 border-blue-600">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6 font-serif">Our Mission</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To serve and uplift the most marginalized members of society by providing them with holistic care, quality education, professional healthcare, and emotional support, ensuring every individual can live a life of respect and self-worth.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl border-t-8 border-amber-500">
              <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Eye className="w-10 h-10 text-amber-500" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6 font-serif">Our Vision</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To create a society free from poverty and neglect, where empathy is the driving force of human interaction, and where the elderly, the orphaned, and the distressed find hope, home, and healing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Heart className="w-8 h-8" />, color: 'text-red-500', title: 'Compassion', desc: 'Empathy in every action' },
              { icon: <ShieldCheck className="w-8 h-8" />, color: 'text-blue-500', title: 'Integrity', desc: 'Transparency in everything' },
              { icon: <ShieldCheck className="w-8 h-8" />, color: 'text-green-500', title: 'Equality', desc: 'Serving all without bias' },
              { icon: <ShieldCheck className="w-8 h-8" />, color: 'text-amber-500', title: 'Excellence', desc: 'Highest standard of care' },
            ].map((v, i) => (
              <div key={i} className="p-8 space-y-4">
                <div className={`${v.color} flex justify-center`}>{v.icon}</div>
                <h4 className="text-xl font-bold text-slate-900">{v.title}</h4>
                <p className="text-slate-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
