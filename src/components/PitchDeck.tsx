import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Download, Euro, Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';
import TitleSlide from './slides/TitleSlide';
import ProblemSlide from './slides/ProblemSlide';
import EnhancedSolutionSlide from './slides/EnhancedSolutionSlide';
import MarketSlide from './slides/MarketSlide';
import BusinessModelSlide from './slides/BusinessModelSlide';
import TechnologySlide from './slides/TechnologySlide';
import TractionSlide from './slides/TractionSlide';
import TeamSlide from './slides/TeamSlide';
import FinancialsSlide from './slides/FinancialsSlide';
import CompetitiveSlide from './slides/CompetitiveSlide';
import CallToActionSlide from './slides/CallToActionSlide';
import RevenueStreamsSlide from './slides/RevenueStreamsSlide';
import ProductPortfolioSlide from './slides/ProductPortfolioSlide';

const PitchDeck: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scenario, setScenario] = useState<'base' | 'upside' | 'conservative'>('base');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const slides = [
    { id: 0, title: 'QDero - Quantum+AI', component: TitleSlide },
    { id: 1, title: 'Problem', component: ProblemSlide },
    { id: 2, title: 'Solution', component: EnhancedSolutionSlide },
    { id: 3, title: 'Market Opportunity', component: MarketSlide },
    { id: 4, title: 'Business Model', component: BusinessModelSlide },
    { id: 5, title: 'Revenue Streams', component: RevenueStreamsSlide },
    { id: 6, title: 'Product Portfolio', component: ProductPortfolioSlide },
    { id: 7, title: 'Technology Advantage', component: TechnologySlide },
    { id: 8, title: 'Traction & Milestones', component: TractionSlide },
    { id: 9, title: 'Team', component: TeamSlide },
    { id: 10, title: 'Financial Projections', component: FinancialsSlide },
    { id: 11, title: 'Competitive Analysis', component: CompetitiveSlide },
    { id: 12, title: 'Call to Action', component: CallToActionSlide },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const exportToPDF = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>QDero Investor Pitch Deck</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; background: #0a0f1c; color: #e2e8f0; }
              .slide { page-break-after: always; padding: 20px; }
              .slide:last-child { page-break-after: avoid; }
              h1 { color: #00d4ff; font-size: 24px; margin-bottom: 10px; }
              p { margin: 10px 0; }
              .header { text-align: center; margin-bottom: 30px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>QDero - Quantum+AI Platform</h1>
              <p>Investor Pitch Deck - Series A Funding Round</p>
              <p>€12M Investment Opportunity</p>
            </div>
            <div class="slide">
              <h2>Executive Summary</h2>
              <p>QDero is revolutionizing enterprise computing by making quantum+AI accessible through our cloud-native platform.</p>
              <p>Market Opportunity: €27.9B obtainable market in target regions</p>
              <p>Funding Ask: €12M Series A for 18-month runway to profitability</p>
              <p>Market Opportunity: €27.9B obtainable market in target regions</p>
              <p>Funding Ask: €12M Series A for 18-month runway to profitability</p>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      <div className={`transition-all duration-300 ${sidebarOpen ? 'w-80' : 'w-0'} overflow-hidden`}>
        <Sidebar 
          slides={slides}
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
          scenario={scenario}
          setScenario={setScenario}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      </div>
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-black/20 backdrop-blur-sm border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-white hover:bg-white/10"
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
              <Badge variant="outline" className="bg-cyan-400/20 text-cyan-300 border-cyan-400/30">
                <Euro className="w-3 h-3 mr-1" />
                Series A - €12M
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="qdero-button text-white hover:scale-105 transition-transform"
                onClick={exportToPDF}
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          <div className="max-w-6xl mx-auto">
            <CurrentSlideComponent scenario={scenario} />
          </div>
        </div>

        <footer className="bg-white/80 backdrop-blur-sm border-t px-6 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={prevSlide}
              disabled={currentSlide === 0}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <div className="text-sm font-medium">
              {slides[currentSlide].title} ({currentSlide + 1}/{slides.length})
            </div>
            
            <Button 
              variant="outline" 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default PitchDeck;