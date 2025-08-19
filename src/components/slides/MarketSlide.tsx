import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart, Area, AreaChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Treemap } from 'recharts';
import { TrendingUp, Target, Globe, Building, DollarSign, Users, Award, Zap } from 'lucide-react';

const MarketSlide: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tam');

  const tamData = [
    { year: '2024', quantum: 850, ai: 1200, combined: 2050, growth: 15 },
    { year: '2025', quantum: 978, ai: 1380, combined: 2358, growth: 15 },
    { year: '2026', quantum: 1125, ai: 1587, combined: 2712, growth: 15 },
    { year: '2027', quantum: 1294, ai: 1825, combined: 3119, growth: 15 },
    { year: '2028', quantum: 1488, ai: 2099, combined: 3587, growth: 15 }
  ];

  const samSegments = [
    { name: 'Enterprise AI', value: 45, growth: 28, companies: 15000, revenue: 45 },
    { name: 'Quantum Computing', value: 25, growth: 35, companies: 8500, revenue: 25 },
    { name: 'Cloud Infrastructure', value: 30, growth: 22, companies: 12000, revenue: 30 },
    { name: 'Edge Computing', value: 18, growth: 40, companies: 6000, revenue: 18 },
    { name: 'IoT Integration', value: 12, growth: 32, companies: 4500, revenue: 12 }
  ];

  const somRegionalData = [
    { region: 'DACH', companies: 2500, value: 8.5, penetration: 12, competition: 'Medium' },
    { region: 'Nordics', companies: 1200, value: 4.2, penetration: 8, competition: 'Low' },
    { region: 'Benelux', companies: 800, value: 2.8, penetration: 15, competition: 'High' },
    { region: 'UK', companies: 1800, value: 6.1, penetration: 10, competition: 'Medium' },
    { region: 'France', companies: 1500, value: 5.3, penetration: 7, competition: 'High' }
  ];

  const competitorAnalysis = [
    { name: 'IBM Quantum', marketShare: 35, revenue: 2100, employees: 15000, focus: 'Hardware', strength: 85 },
    { name: 'Google Quantum', marketShare: 25, revenue: 1500, employees: 8000, focus: 'Research', strength: 90 },
    { name: 'Microsoft Azure', marketShare: 20, revenue: 1200, employees: 12000, focus: 'Cloud', strength: 80 },
    { name: 'QDaria', marketShare: 5, revenue: 300, employees: 150, focus: 'Enterprise', strength: 75 },
    { name: 'Others', marketShare: 15, revenue: 900, employees: 25000, focus: 'Various', strength: 60 }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-5xl font-bold qdaria-gradient-text">Market Opportunity</h1>
        <p className="text-2xl text-gray-300 mt-4">€3.6T+ Quantum-AI Enterprise Market by 2028</p>
        <div className="flex justify-center gap-4 mt-6">
          <Badge className="qdaria-badge text-lg px-4 py-2">
            <TrendingUp className="w-5 h-5 mr-2" />35% CAGR
          </Badge>
          <Badge className="qdaria-badge text-lg px-4 py-2">
            <Globe className="w-5 h-5 mr-2" />Global Market
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
          <TabsTrigger value="tam">TAM - €3.6T Total Market</TabsTrigger>
          <TabsTrigger value="sam">SAM - €130B Serviceable</TabsTrigger>
          <TabsTrigger value="som">SOM - €27.9B Obtainable</TabsTrigger>
        </TabsList>

        <TabsContent value="tam" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Globe className="w-6 h-6 text-[#CCFF00]" />Global Market Evolution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={tamData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '2px solid #CCFF00', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="combined" fill="url(#gradientCombined)" stroke="#CCFF00" strokeWidth={2} />
                    <Bar dataKey="quantum" fill="#66FF00" />
                    <Line type="monotone" dataKey="ai" stroke="#9AFF00" strokeWidth={3} />
                    <defs>
                      <linearGradient id="gradientCombined" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#CCFF00" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#66FF00" stopOpacity={0.2}/>
                      </linearGradient>
                    </defs>
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Market Intelligence</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#CCFF00]">Metric</TableHead>
                      <TableHead className="text-[#CCFF00]">2024</TableHead>
                      <TableHead className="text-[#CCFF00]">2028</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="text-gray-300">Enterprise AI Adoption</TableCell>
                      <TableCell className="text-white">65%</TableCell>
                      <TableCell className="text-white">95%</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="text-gray-300">Quantum Investment</TableCell>
                      <TableCell className="text-white">€15B</TableCell>
                      <TableCell className="text-white">€45B</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="text-gray-300">Cloud Migration</TableCell>
                      <TableCell className="text-white">78%</TableCell>
                      <TableCell className="text-white">98%</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sam" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Market Segments Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <Treemap data={samSegments} dataKey="value" ratio={4/3} stroke="#CCFF00" fill="#66FF00">
                    <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '2px solid #CCFF00' }} />
                  </Treemap>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Segment Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#CCFF00]">Segment</TableHead>
                      <TableHead className="text-[#CCFF00]">Revenue</TableHead>
                      <TableHead className="text-[#CCFF00]">Growth</TableHead>
                      <TableHead className="text-[#CCFF00]">Companies</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {samSegments.map((segment, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-gray-300">{segment.name}</TableCell>
                        <TableCell className="text-white">€{segment.revenue}B</TableCell>
                        <TableCell className="text-[#CCFF00]">{segment.growth}%</TableCell>
                        <TableCell className="text-white">{segment.companies.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="som" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Regional Market Penetration</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={somRegionalData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="region" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '2px solid #CCFF00' }} />
                    <Bar dataKey="value" fill="#CCFF00" />
                    <Bar dataKey="penetration" fill="#66FF00" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Competitive Landscape</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#CCFF00]">Company</TableHead>
                      <TableHead className="text-[#CCFF00]">Share</TableHead>
                      <TableHead className="text-[#CCFF00]">Revenue</TableHead>
                      <TableHead className="text-[#CCFF00]">Focus</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {competitorAnalysis.map((competitor, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-gray-300">{competitor.name}</TableCell>
                        <TableCell className="text-white">{competitor.marketShare}%</TableCell>
                        <TableCell className="text-white">€{competitor.revenue}M</TableCell>
                        <TableCell className="text-[#CCFF00]">{competitor.focus}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MarketSlide;