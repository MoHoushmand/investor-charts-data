import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ComposedChart, Area, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { TrendingUp, Globe } from 'lucide-react';

const MarketSlide: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tam');

  const tamData = [
    { year: '2024', quantum: 850, ai: 1200, combined: 2050 },
    { year: '2025', quantum: 978, ai: 1380, combined: 2358 },
    { year: '2026', quantum: 1125, ai: 1587, combined: 2712 },
    { year: '2027', quantum: 1294, ai: 1825, combined: 3119 },
    { year: '2028', quantum: 1488, ai: 2099, combined: 3587 }
  ];

  const samSegments = [
    { name: 'Enterprise AI', value: 45, growth: 28, companies: 15000 },
    { name: 'Quantum Computing', value: 25, growth: 35, companies: 8500 },
    { name: 'Cloud Infrastructure', value: 30, growth: 22, companies: 12000 },
    { name: 'Edge Computing', value: 18, growth: 40, companies: 6000 },
    { name: 'IoT Integration', value: 12, growth: 32, companies: 4500 }
  ];

  const somRegionalData = [
    { region: 'DACH', companies: 2500, value: 8.5, penetration: 12 },
    { region: 'Nordics', companies: 1200, value: 4.2, penetration: 8 },
    { region: 'Benelux', companies: 800, value: 2.8, penetration: 15 },
    { region: 'UK', companies: 1800, value: 6.1, penetration: 10 },
    { region: 'France', companies: 1500, value: 5.3, penetration: 7 }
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
        <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 qdaria-tabs-list">
          <TabsTrigger value="tam" className="qdaria-tab-trigger">TAM - €3.6T</TabsTrigger>
          <TabsTrigger value="sam" className="qdaria-tab-trigger">SAM - €130B</TabsTrigger>
          <TabsTrigger value="som" className="qdaria-tab-trigger">SOM - €27.9B</TabsTrigger>
        </TabsList>

        <TabsContent value="tam">
          <Card className="qdaria-card glowing-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Globe className="w-6 h-6 qdaria-icon" />Global Market Evolution (in €B)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={tamData}>
                  <defs>
                    <linearGradient id="gradientCombined" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#CCFF00" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#66FF00" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(204, 255, 0, 0.1)" />
                  <XAxis dataKey="year" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ 
                    backgroundColor: 'rgba(10, 10, 15, 0.8)', 
                    border: '1px solid #CCFF00', 
                    borderRadius: '8px',
                    boxShadow: '0 0 15px rgba(204, 255, 0, 0.5)',
                    backdropFilter: 'blur(5px)'
                  }} />
                  <Area type="monotone" dataKey="combined" fill="url(#gradientCombined)" stroke="#CCFF00" strokeWidth={2} name="Total Market" />
                  <Bar dataKey="quantum" fill="#66FF00" name="Quantum Market" />
                  <Line type="monotone" dataKey="ai" stroke="#9AFF00" strokeWidth={3} name="AI Market" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sam">
          <Card className="qdaria-card glowing-border">
            <CardHeader>
              <CardTitle className="text-white">Serviceable Market Segments</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart outerRadius="80%" data={samSegments}>
                  <PolarGrid stroke="rgba(204, 255, 0, 0.2)" />
                  <PolarAngleAxis dataKey="name" stroke="#CCFF00" />
                  <PolarRadiusAxis angle={30} domain={[0, 50]} stroke="#94a3b8" />
                  <Radar name="Market Value (€B)" dataKey="value" stroke="#66FF00" fill="#66FF00" fillOpacity={0.6} />
                  <Radar name="Growth Rate (%)" dataKey="growth" stroke="#9AFF00" fill="#9AFF00" fillOpacity={0.4} />
                   <Tooltip contentStyle={{ 
                    backgroundColor: 'rgba(10, 10, 15, 0.8)', 
                    border: '1px solid #CCFF00', 
                    borderRadius: '8px',
                    boxShadow: '0 0 15px rgba(204, 255, 0, 0.5)',
                    backdropFilter: 'blur(5px)'
                  }} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="som">
          <Card className="qdaria-card glowing-border">
            <CardHeader>
              <CardTitle className="text-white">Regional Obtainable Market</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={somRegionalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(204, 255, 0, 0.1)" />
                  <XAxis dataKey="region" stroke="#94a3b8" />
                  <YAxis yAxisId="left" stroke="#66FF00" label={{ value: 'Value (€B)', angle: -90, position: 'insideLeft', fill: '#66FF00' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#CCFF00" label={{ value: 'Penetration (%)', angle: 90, position: 'insideRight', fill: '#CCFF00' }} />
                  <Tooltip contentStyle={{ 
                    backgroundColor: 'rgba(10, 10, 15, 0.8)', 
                    border: '1px solid #CCFF00', 
                    borderRadius: '8px',
                    boxShadow: '0 0 15px rgba(204, 255, 0, 0.5)',
                    backdropFilter: 'blur(5px)'
                  }} />
                  <Bar dataKey="value" yAxisId="left" fill="#66FF00" name="Market Value" />
                  <Line type="monotone" dataKey="penetration" yAxisId="right" stroke="#CCFF00" strokeWidth={3} name="Penetration Rate" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MarketSlide;