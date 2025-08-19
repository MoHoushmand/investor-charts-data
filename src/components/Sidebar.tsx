import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Minus, X } from 'lucide-react';

interface SidebarProps {
  slides: Array<{ id: number; title: string; component: React.ComponentType<any> }>;
  currentSlide: number;
  setCurrentSlide: (slide: number) => void;
  scenario: 'base' | 'upside' | 'conservative';
  setScenario: (scenario: 'base' | 'upside' | 'conservative') => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  slides,
  currentSlide,
  setCurrentSlide,
  scenario,
  setScenario,
  isOpen,
  onToggle,
}) => {
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className={`${isOpen ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 border-r border-cyan-400/20 shadow-2xl flex flex-col h-full`}>
      <div className="p-6 border-b border-cyan-400/20 bg-gradient-to-r from-cyan-400/20 to-orange-400/20">
        <div className="flex items-center justify-between">
          <div>
            <img src="/D64.png" alt="QDaria" className="w-24" />
            <p className="text-cyan-300 text-sm">Quantum+AI Platform</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <Progress value={progress} className="mt-3 bg-cyan-500/30" />
      </div>

      <div className="flex-1 overflow-auto p-4">
        <h3 className="text-sm font-semibold mb-3 text-white">Slides</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {slides.map((slide) => (
            <Button
              key={slide.id}
              variant={currentSlide === slide.id ? "default" : "ghost"}
              className={`w-full justify-start text-left h-auto p-3 transition-all duration-200 ${
                currentSlide === slide.id 
                  ? 'bg-gradient-to-r from-cyan-400/20 to-orange-400/20 text-white border border-cyan-400/30 shadow-lg' 
                  : 'hover:bg-white/10 text-gray-300 hover:text-white'
              }`}
              onClick={() => setCurrentSlide(slide.id)}
            >
              <div>
                <div className="text-xs opacity-70">
                  {String(slide.id + 1).padStart(2, '0')}
                </div>
                <div className="font-medium text-sm">
                  {slide.title.replace("QDero", "QDaria")}
                </div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-cyan-400/20 bg-gradient-to-r from-slate-800 to-slate-900">
        <h3 className="text-sm font-semibold mb-3 text-white">Key Metrics</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-300">Target Companies</span>
            <Badge variant="secondary" className="bg-cyan-400/20 text-cyan-300">20</Badge>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-300">Meetings Planned</span>
            <Badge variant="secondary" className="bg-cyan-400/20 text-cyan-300">60</Badge>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-300">Funding Ask</span>
            <Badge variant="default" className="bg-gradient-to-r from-cyan-400 to-orange-400 text-white">€12M</Badge>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;