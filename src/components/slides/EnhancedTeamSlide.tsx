import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import ChartTab from '@/components/ChartTab';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Users, Award, Brain, Rocket, Globe, Star, Briefcase, GraduationCap } from 'lucide-react';

const EnhancedTeamSlide: React.FC = () => {
  const teamExpertise = [
    { area: 'Quantum Computing', level: 95, years: 12, publications: 45 },
    { area: 'AI/ML Engineering', level: 92, years: 8, publications: 32 },
    { area: 'Enterprise Software', level: 88, years: 15, publications: 18 },
    { area: 'Distributed Systems', level: 90, years: 10, publications: 28 },
    { area: 'Cybersecurity', level: 85, years: 7, publications: 22 },
    { area: 'Product Strategy', level: 93, years: 12, publications: 15 }
  ];

  const advisoryBoard = [
    { name: 'Dr. Sarah Chen', role: 'Quantum Research', company: 'MIT', impact: 95, network: 8500 },
    { name: 'Marcus Rodriguez', role: 'Enterprise Sales', company: 'Ex-IBM', impact: 88, network: 12000 },
    { name: 'Prof. Elena Volkov', role: 'AI Strategy', company: 'Stanford', impact: 92, network: 6800 },
    { name: 'James Park', role: 'Venture Capital', company: 'Sequoia', impact: 85, network: 15000 }
  ];

  const teamGrowth = [
    { quarter: 'Q1 2024', engineers: 12, researchers: 8, business: 5, total: 25 },
    { quarter: 'Q2 2024', engineers: 18, researchers: 12, business: 8, total: 38 },
    { quarter: 'Q3 2024', engineers: 28, researchers: 18, business: 12, total: 58 },
    { quarter: 'Q4 2024', engineers: 42, researchers: 25, business: 18, total: 85 },
    { quarter: 'Q1 2025', engineers: 65, researchers: 35, business: 25, total: 125 }
  ];

  const culturalMetrics = [
    { metric: 'Employee Satisfaction', score: 94, benchmark: 78 },
    { metric: 'Retention Rate', score: 96, benchmark: 82 },
    { metric: 'Innovation Index', score: 92, benchmark: 65 },
    { metric: 'Diversity Score', score: 88, benchmark: 71 },
    { metric: 'Learning Growth', score: 95, benchmark: 69 },
    { metric: 'Work-Life Balance', score: 91, benchmark: 74 }
  ];

  const COLORS = ['#00d4ff', '#66b3ff', '#0099cc', '#33ccff'];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-5xl font-bold qdero-gradient-text">World-Class Team</h1>
        <p className="text-2xl text-gray-300 mt-4">Quantum Computing & AI Pioneers</p>
        <div className="flex justify-center gap-4 mt-6">
          <Badge className="qdero-badge text-lg px-4 py-2">
            <Users className="w-5 h-5 mr-2" />85+ Experts
          </Badge>
          <Badge className="qdero-badge text-lg px-4 py-2">
            <Award className="w-5 h-5 mr-2" />200+ Patents
          </Badge>
          <Badge className="qdero-badge text-lg px-4 py-2">
            <Star className="w-5 h-5 mr-2" />94% Satisfaction
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="expertise" className="w-full">
        <TabsList className="qdero-chart-tabs grid w-full grid-cols-4">
          <TabsTrigger value="expertise" className="qdero-chart-tab">Team Expertise</TabsTrigger>
          <TabsTrigger value="advisory" className="qdero-chart-tab">Advisory Board</TabsTrigger>
          <TabsTrigger value="growth" className="qdero-chart-tab">Team Growth</TabsTrigger>
          <TabsTrigger value="culture" className="qdero-chart-tab">Culture Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="expertise">
          <ChartTab 
            title="Core Team Expertise Analysis" 
            icon={<Brain className="w-6 h-6" />}
            data={teamExpertise}
            dataColumns={[
              { key: 'area', label: 'Expertise Area' },
              { key: 'level', label: 'Skill Level %' },
              { key: 'years', label: 'Average Experience (Years)' },
              { key: 'publications', label: 'Research Publications' }
            ]}
          >
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={teamExpertise}>
                <PolarGrid stroke="rgba(0, 212, 255, 0.3)" />
                <PolarAngleAxis dataKey="area" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar name="Skill Level" dataKey="level" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.3} strokeWidth={3} />
                <Radar name="Experience" dataKey="years" stroke="#66b3ff" fill="#66b3ff" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip contentStyle={{ backgroundColor: '#0a0f1c', border: '2px solid #00d4ff', borderRadius: '8px', color: '#e2e8f0' }} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartTab>
        </TabsContent>

        <TabsContent value="advisory">
          <ChartTab 
            title="Advisory Board Impact & Network Analysis" 
            icon={<Award className="w-6 h-6" />}
            data={advisoryBoard}
            dataColumns={[
              { key: 'name', label: 'Advisor Name' },
              { key: 'role', label: 'Expertise Area' },
              { key: 'company', label: 'Institution' },
              { key: 'impact', label: 'Impact Score' },
              { key: 'network', label: 'Network Size' }
            ]}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={advisoryBoard}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.2)" />
                  <XAxis dataKey="name" stroke="#94a3b8" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#0a0f1c', border: '2px solid #00d4ff', borderRadius: '8px', color: '#e2e8f0' }} />
                  <Bar dataKey="impact" fill="url(#impactGradient)" />
                  <defs>
                    <linearGradient id="impactGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#66b3ff" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={advisoryBoard}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, network }) => `${name}: ${(network/1000).toFixed(1)}K`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="network"
                    stroke="#00d4ff"
                    strokeWidth={2}
                  >
                    {advisoryBoard.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0a0f1c', border: '2px solid #00d4ff', borderRadius: '8px', color: '#e2e8f0' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartTab>
        </TabsContent>

        <TabsContent value="growth">
          <ChartTab 
            title="Team Growth Trajectory" 
            icon={<Rocket className="w-6 h-6" />}
            data={teamGrowth}
            dataColumns={[
              { key: 'quarter', label: 'Quarter' },
              { key: 'engineers', label: 'Engineers' },
              { key: 'researchers', label: 'Researchers' },
              { key: 'business', label: 'Business Team' },
              { key: 'total', label: 'Total Headcount' }
            ]}
          >
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={teamGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.2)" />
                <XAxis dataKey="quarter" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0a0f1c', border: '2px solid #00d4ff', borderRadius: '8px', color: '#e2e8f0' }} />
                <Line type="monotone" dataKey="engineers" stroke="#00d4ff" strokeWidth={3} dot={{ fill: '#00d4ff', strokeWidth: 2, r: 6 }} name="Engineers" />
                <Line type="monotone" dataKey="researchers" stroke="#66b3ff" strokeWidth={3} dot={{ fill: '#66b3ff', strokeWidth: 2, r: 6 }} name="Researchers" />
                <Line type="monotone" dataKey="business" stroke="#0099cc" strokeWidth={3} dot={{ fill: '#0099cc', strokeWidth: 2, r: 6 }} name="Business" />
                <Line type="monotone" dataKey="total" stroke="#33ccff" strokeWidth={4} dot={{ fill: '#33ccff', strokeWidth: 2, r: 8 }} name="Total" />
              </LineChart>
            </ResponsiveContainer>
          </ChartTab>
        </TabsContent>

        <TabsContent value="culture">
          <ChartTab 
            title="Company Culture & Performance Metrics" 
            icon={<Globe className="w-6 h-6" />}
            data={culturalMetrics}
            dataColumns={[
              { key: 'metric', label: 'Cultural Metric' },
              { key: 'score', label: 'QDero Score %' },
              { key: 'benchmark', label: 'Industry Benchmark %' }
            ]}
          >
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={culturalMetrics} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.2)" />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="metric" type="category" stroke="#94a3b8" width={150} />
                <Tooltip contentStyle={{ backgroundColor: '#0a0f1c', border: '2px solid #00d4ff', borderRadius: '8px', color: '#e2e8f0' }} />
                <Bar dataKey="score" fill="#00d4ff" name="QDero Score" />
                <Bar dataKey="benchmark" fill="#66b3ff" opacity={0.6} name="Industry Benchmark" />
              </BarChart>
            </ResponsiveContainer>
          </ChartTab>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EnhancedTeamSlide;