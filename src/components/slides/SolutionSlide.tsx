import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Zap, Brain, Shield, Rocket, Target, Layers, Database, Cpu } from 'lucide-react';

const SolutionSlide: React.FC<{ scenario?: string }> = ({ scenario = 'base' }) => {
  const [activeTab, setActiveTab] = useState('platform');

  const platformCapabilities = [
    { subject: 'AI/ML', A: 95, B: 60, fullMark: 100 },
    { subject: 'Quantum Computing', A: 90, B: 20, fullMark: 100 },
    { subject: 'Data Processing', A: 88, B: 70, fullMark: 100 },
    { subject: 'Scalability', A: 92, B: 45, fullMark: 100 },
    { subject: 'Security', A: 94, B: 55, fullMark: 100 },
    { subject: 'Integration', A: 89, B: 40, fullMark: 100 },
  ];

  const performanceData = [
    { metric: 'Processing Speed', qdaria: 100, traditional: 15 },
    { metric: 'Accuracy', qdaria: 98, traditional: 78 },
    { metric: 'Cost Efficiency', qdaria: 85, traditional: 35 },
    { metric: 'Scalability', qdaria: 95, traditional: 42 },
    { metric: 'Time to Deploy', qdaria: 90, traditional: 25 },
  ];

  const aiProductsData = [
    { category: 'Agentic AI', products: 450, revenue: 12.5 },
    { category: 'Data Analytics', products: 380, revenue: 8.7 },
    { category: 'ML Platforms', products: 290, revenue: 15.2 },
    { category: 'Computer Vision', products: 220, revenue: 9.8 },
    { category: 'NLP Solutions', products: 340, revenue: 11.3 },
    { category: 'Quantum AI', products: 120, revenue: 18.9 },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4 qdaria-gradient-text">
          QDaria Solution: Quantum+AI Platform
        </h1>
        <p className="text-xl text-gray-300 max-w-4xl mx-auto">
          Revolutionary platform combining quantum computing with AI to solve enterprise challenges at unprecedented scale
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-cyan-400/20">
          <TabsTrigger value="platform" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-400/20 data-[state=active]:to-orange-400/20">
            <Layers className="w-4 h-4 mr-2" />
            Platform Overview
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-400/20 data-[state=active]:to-orange-400/20">
            <Rocket className="w-4 h-4 mr-2" />
            Performance Edge
          </TabsTrigger>
          <TabsTrigger value="products" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-400/20 data-[state=active]:to-orange-400/20">
            <Database className="w-4 h-4 mr-2" />
            AI Product Suite
          </TabsTrigger>
        </TabsList>

        <TabsContent value="platform" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-cyan-400" />
                QDaria vs Traditional Solutions
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={platformCapabilities}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <PolarRadiusAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Radar name="QDaria" dataKey="A" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.3} strokeWidth={2} />
                  <Radar name="Traditional" dataKey="B" stroke="#ff6b35" fill="#ff6b35" fillOpacity={0.2} strokeWidth={2} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="qdaria-card p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Core Capabilities</h3>
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-cyan-400/20">
                  <Brain className="w-6 h-6 text-cyan-400 mr-3" />
                  <div>
                    <h4 className="text-white font-medium">1500+ AI Products</h4>
                    <p className="text-gray-400 text-sm">Comprehensive AI solution library</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-cyan-400/20">
                  <Zap className="w-6 h-6 text-orange-400 mr-3" />
                  <div>
                    <h4 className="text-white font-medium">Quantum Integration</h4>
                    <p className="text-gray-400 text-sm">Native quantum computing capabilities</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-cyan-400/20">
                  <Shield className="w-6 h-6 text-green-400 mr-3" />
                  <div>
                    <h4 className="text-white font-medium">Enterprise Security</h4>
                    <p className="text-gray-400 text-sm">Quantum-safe encryption protocols</p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-slate-800/50 rounded-lg border border-cyan-400/20">
                  <Cpu className="w-6 h-6 text-purple-400 mr-3" />
                  <div>
                    <h4 className="text-white font-medium">Agentic AI Systems</h4>
                    <p className="text-gray-400 text-sm">Autonomous problem-solving agents</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card className="qdaria-card p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Rocket className="w-5 h-5 mr-2 text-orange-400" />
              Performance Comparison: QDaria vs Traditional Solutions
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="metric" stroke="#94a3b8" angle={-45} textAnchor="end" height={100} />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #00d4ff',
                    borderRadius: '8px'
                  }} 
                />
                <Legend />
                <Bar dataKey="qdaria" fill="#00d4ff" name="QDaria Platform" radius={[4, 4, 0, 0]} />
                <Bar dataKey="traditional" fill="#ff6b35" name="Traditional Solutions" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-cyan-400/20">
                <div className="text-2xl font-bold text-cyan-400">10x</div>
                <div className="text-sm text-gray-300">Faster Processing</div>
              </div>
              <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-orange-400/20">
                <div className="text-2xl font-bold text-orange-400">60%</div>
                <div className="text-sm text-gray-300">Cost Reduction</div>
              </div>
              <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-green-400/20">
                <div className="text-2xl font-bold text-green-400">95%</div>
                <div className="text-sm text-gray-300">Accuracy Rate</div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Database className="w-5 h-5 mr-2 text-purple-400" />
                AI Product Portfolio Distribution
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={aiProductsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="category" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} fontSize={10} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #00d4ff',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area type="monotone" dataKey="products" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.3} name="Products Count" />
                </AreaChart>
              </ResponsiveContainer>
            </Card>

            <Card className="qdaria-card p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Revenue per Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={aiProductsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="category" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} fontSize={10} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #00d4ff',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="revenue" fill="#ff6b35" name="Avg Revenue (€M)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <Card className="qdaria-card p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Platform Architecture</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg border border-cyan-400/30">
                <Shield className="w-12 h-12 mx-auto text-cyan-400 mb-3" />
                <h4 className="font-bold text-white mb-2">Zipminator</h4>
                <p className="text-sm text-gray-300">Post-Quantum Cryptography</p>
                <div className="mt-3 text-cyan-400 font-semibold">450+ Products</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg border border-orange-400/30">
                <Zap className="w-12 h-12 mx-auto text-orange-400 mb-3" />
                <h4 className="font-bold text-white mb-2">Qm9</h4>
                <p className="text-sm text-gray-300">FinTech Solutions</p>
                <div className="mt-3 text-orange-400 font-semibold">380+ Products</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg border border-green-400/30">
                <Cpu className="w-12 h-12 mx-auto text-green-400 mb-3" />
                <h4 className="font-bold text-white mb-2">QMikeAI</h4>
                <p className="text-sm text-gray-300">HPC & Engineering</p>
                <div className="mt-3 text-green-400 font-semibold">290+ Products</div>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-400/30">
                <Brain className="w-12 h-12 mx-auto text-purple-400 mb-3" />
                <h4 className="font-bold text-white mb-2">QDiana</h4>
                <p className="text-sm text-gray-300">Education Platform</p>
                <div className="mt-3 text-purple-400 font-semibold">220+ Products</div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SolutionSlide;