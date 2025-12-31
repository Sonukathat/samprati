
import React from 'react';
import Hero from '../components/Home/Hero';
import Impact from '../components/Home/Impact';
import { PROGRAMS, TESTIMONIALS, GALLERY } from '../constants';
import { ArrowRight, CheckCircle2, Heart, Users, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      <Hero />

      {/* Welcome Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full z-0 opacity-50" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-100 rounded-full z-0 opacity-50" />
              <img
                src="https://picsum.photos/seed/welcome/800/600"
                alt="Welcome to Samprati"
                className="rounded-2xl shadow-2xl relative z-10 transform transition-transform hover:scale-[1.02]"
              />
            </div>
            <div className="lg:w-1/2 space-y-6">
              <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Welcome to Samprati</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
                Healing the world through <span className="text-blue-600 italic underline decoration-amber-500">Selfless Service</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Samprati Foundation is a non-profit organization dedicated to serving humanity. We work towards providing care, dignity, and support to the most vulnerable sections of society, including elderly citizens, orphaned children, women in distress, and individuals with physical or mental challenges.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {['Dignity for Seniors', 'Care for Orphans', 'Women Skills', 'Holistic Health'].map((item) => (
                  <div key={item} className="flex items-center space-x-2">
                    <CheckCircle2 className="text-green-500 w-5 h-5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors group"
                >
                  Read More About Our Vision <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Activities */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Our Core Activities</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-16">
            We focus on areas where our intervention can make the most profound impact on lives and communities.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS.slice(0, 6).map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all hover:-translate-y-2 group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={prog.imageUrl}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-lg">
                    {prog.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{prog.title}</h3>
                  <p className="text-slate-600 mb-6 text-sm">{prog.description}</p>
                  <Link to={`/programs/${prog.id}`} className="text-blue-600 font-bold text-sm inline-flex items-center">
                    Learn More <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Impact />

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-slate-900">What People Say</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-50 p-8 rounded-2xl relative">
                <Star className="absolute top-8 right-8 text-amber-400 fill-current w-5 h-5" />
                <p className="text-slate-600 italic mb-8 leading-relaxed">"{t.message}"</p>
                <div className="flex items-center space-x-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <span className="text-sm text-blue-600">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How You Can Help */}
      <section className="py-24 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-16">How You Can Help</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Heart className="w-12 h-12" />, title: 'Donate', text: 'Financial contributions help us maintain facilities and buy supplies.', btn: 'Give Now' },
              { icon: <Users className="w-12 h-12" />, title: 'Volunteer', text: 'Your time is as valuable as money. Join our community of helpers.', btn: 'Join Us' },
              { icon: <ShieldCheck className="w-12 h-12" />, title: 'Partner', text: 'Corporate partnerships for CSR initiatives and sustainable projects.', btn: 'Partner with Us' },
            ].map((card, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="mb-6 p-6 rounded-2xl bg-white/10 group-hover:bg-amber-500 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-blue-100 mb-8 max-w-xs">{card.text}</p>
                <button className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white px-8 py-3 rounded-full font-bold transition-all">
                  {card.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-slate-900">Life at Samprati</h2>
              <p className="text-slate-600 mt-2">Glimpses of our daily work and moments of joy.</p>
            </div>
            <Link to="/gallery" className="hidden sm:inline-flex items-center text-blue-600 font-bold hover:underline">
              View Full Gallery <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {GALLERY.slice(0, 8).map((img) => (
              <div key={img.id} className="relative group aspect-square overflow-hidden rounded-xl">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <p className="text-white text-center font-bold text-sm">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/gallery" className="inline-flex items-center text-blue-600 font-bold">
              View All Photos <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-amber-500 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black/5 rounded-full" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            "Your small help can bring a big smile."
          </h2>
          <p className="text-white/90 text-xl mb-12">
            Make an impact today. Join us in our journey to serve humanity and spread compassion to those who need it most.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-white text-amber-600 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-slate-50 transition-all">
              Donate Now
            </button>
            <button className="bg-blue-900 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-950 transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
