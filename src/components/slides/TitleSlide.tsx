
      import React from 'react';
      import { Card } from '@/components/ui/card';
      import { Badge } from '@/components/ui/badge';
      import { Button } from '@/components/ui/button';
      import { Zap, Shield, Cpu, GraduationCap, Euro, MapPin, Sparkles, TrendingUp } from 'lucide-react';
      
      interface TitleSlideProps {
        scenario: 'base' | 'upside' | 'conservative';
      }
      
      const TitleSlide: React.FC<TitleSlideProps> = ({ scenario }) => {
        const companies = [
          'Volkswagen', 'Mercedes-Benz', 'BMW', 'Equinor', 'DNB', 
          'Telenor', 'Siemens', 'Bosch', 'BASF'
        ];
      
        return (
          <div className="space-y-8 font-['Inter',sans-serif]">
            {/* Hero Section */}
            <div className="text-center space-y-6">
              <div className="space-y-4">
                <img src="/QDaria.svg" alt="QDaria" className="w-96 mx-auto" />
                <p className="text-3xl text-slate-300 font-light tracking-wide">
                  Quantum+AI for Industrial-Scale Impact
                </p>
                <div className="flex justify-center items-center gap-2 text-lg text-cyan-400">
                  <Sparkles className="w-6 h-6" />
                  <span>Next-Generation Computing Solutions</span>
                  <Sparkles className="w-6 h-6" />
                </div>
              </div>
      
              <div className="flex justify-center gap-4">
                <img src="/logomark.png" alt="Logomark" className="w-24 h-24" />
                <Badge className="px-6 py-3 text-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/25">
                  <MapPin className="w-5 h-5 mr-2" />
                  Europe Focus
                </Badge>
              </div>
            </div>
      
            {/* Platform Overview */}
            <Card className="qdero-card p-8 border-2">
              <h2 className="text-3xl font-bold mb-8 text-center qdero-gradient-text">Platform Suite</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center space-y-4 group">
                  <div className="relative">
                    <img src="/Zipminator.svg" alt="Zipminator" className="w-16 h-16 mx-auto text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                    <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
                  </div>
                  <h3 className="font-bold text-lg text-white">Zipminator</h3>
                  <p className="text-sm text-slate-300">Post-Quantum Cryptography</p>
                </div>
                <div className="text-center space-y-4 group">
                  <div className="relative">
                    <img src="/Qm9.svg" alt="Qm9" className="w-16 h-16 mx-auto text-orange-400 group-hover:text-orange-300 transition-colors" />
                    <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
                  </div>
                  <h3 className="font-bold text-lg text-white">Qm9</h3>
                  <p className="text-sm text-slate-300">FinTech Solutions</p>
                </div>
                <div className="text-center space-y-4 group">
                  <div className="relative">
                    <img src="/QMikeAI.svg" alt="QMikeAI" className="w-16 h-16 mx-auto text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                    <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
                  </div>
                  <h3 className="font-bold text-lg text-white">QMikeAI</h3>
                  <p className="text-sm text-slate-300">HPC & Engineering</p>
                </div>
                <div className="text-center space-y-4 group">
                  <div className="relative">
                    <img src="/QDiana.svg" alt="QDiana" className="w-16 h-16 mx-auto text-purple-400 group-hover:text-purple-300 transition-colors" />
                    <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
                  </div>
                  <h3 className="font-bold text-lg text-white">QDiana</h3>
                  <p className="text-sm text-slate-300">Education Platform</p>
                </div>
              </div>
            </Card>
      
            {/* Target Companies */}
            <Card className="qdero-card p-8 border-2">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-8 h-8 text-cyan-400" />
                <h2 className="text-2xl font-bold qdero-gradient-text">Priority Enterprise Targets</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {companies.map((company) => (
                  <Badge 
                    key={company} 
                    className="px-4 py-2 text-base bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 border border-cyan-400/30 hover:border-cyan-400/50 transition-all shadow-lg"
                  >
                    {company}
                  </Badge>
                ))}
              </div>
              <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-orange-500/10 rounded-lg border border-cyan-400/20">
                <p className="text-slate-300 font-medium">
                  <span className="text-cyan-400 font-bold">20</span> strategic enterprises across Norway & Germany • 
                  <span className="text-orange-400 font-bold"> 3</span> meetings each • 
                  <span className="text-emerald-400 font-bold"> 60</span> total engagements
                </p>
              </div>
            </Card>
      
            {/* Strategic Partners */}
            <Card className="qdero-card p-8 border-2">
              <h2 className="text-3xl font-bold mb-8 text-center qdero-gradient-text">Strategic Partners</h2>
              <div className="flex justify-center items-center gap-12">
                <img src="/rigetti.svg" alt="Rigetti" className="w-48 h-24" />
                <img src="/me.webp" alt="Management Events" className="w-48 h-24" />
              </div>
            </Card>
      
            {/* Presenter Info */}
            <div className="text-center">
              <p className="text-slate-400 text-lg">
                Presented by <span className="qdero-gradient-text font-semibold">QDaria Team</span> • 2024 Investor Series
              </p>
            </div>
          </div>
        );
      };
      
      export default TitleSlide;
      