import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar, PieChart, Pie, Cell, Sankey } from 'recharts';
import { TrendingUp, DollarSign, Target, Users, Zap, Award } from 'lucide-react';

const FinancialsSlide: React.FC = () => {
  const [scenario, setScenario] = useState('base');

  const revenueProjections = {
    conservative: [
      { year: '2024', revenue: 2.5, costs: 1.8, profit: 0.7, customers: 25, arr: 100 },
      { year: '2025', revenue: 5.2, costs: 3.1, profit: 2.1, customers: 52, arr: 200 },
      { year: '2026', revenue: 11.8, costs: 6.2, profit: 5.6, customers: 118, arr: 400 },
      { year: '2027', revenue: 24.5, costs: 11.5, profit: 13.0, customers: 245, arr: 800 },
      { year: '2028', revenue: 48.2, costs: 20.1, profit: 28.1, customers: 482, arr: 1600 }
    ],
    base: [
      { year: '2024', revenue: 3.2, costs: 2.1, profit: 1.1, customers: 32, arr: 125 },
      { year: '2025', revenue: 8.5, costs: 4.2, profit: 4.3, customers: 85, arr: 300 },
      { year: '2026', revenue: 22.1, costs: 9.8, profit: 12.3, customers: 221, arr: 750 },
      { year: '2027', revenue: 52.8, costs: 21.2, profit: 31.6, customers: 528, arr: 1800 },
      { year: '2028', revenue: 118.5, costs: 42.5, profit: 76.0, customers: 1185, arr: 4200 }
    ],
    upside: [
      { year: '2024', revenue: 4.1, costs: 2.5, profit: 1.6, customers: 41, arr: 150 },
      { year: '2025', revenue: 12.8, costs: 5.8, profit: 7.0, customers: 128, arr: 450 },
      { year: '2026', revenue: 38.5, costs: 15.2, profit: 23.3, customers: 385, arr: 1200 },
      { year: '2027', revenue: 95.2, costs: 35.8, profit: 59.4, customers: 952, arr: 3000 },
      { year: '2028', revenue: 225.8, costs: 78.2, profit: 147.6, customers: 2258, arr: 7500 }
    ]
  };

  const unitEconomics = [
    { metric: 'Customer Acquisition Cost (CAC)', value: '€12,500', benchmark: '€15,000', status: 'good' },
    { metric: 'Customer Lifetime Value (LTV)', value: '€125,000', benchmark: '€90,000', status: 'excellent' },
    { metric: 'LTV/CAC Ratio', value: '10:1', benchmark: '6:1', status: 'excellent' },
    { metric: 'Payback Period', value: '8 months', benchmark: '12 months', status: 'good' },
    { metric: 'Gross Margin', value: '85%', benchmark: '70%', status: 'excellent' },
    { metric: 'Net Revenue Retention', value: '145%', benchmark: '110%', status: 'excellent' }
  ];

  const cashFlowData = [
    { quarter: 'Q1 24', operating: -0.8, investing: -2.1, financing: 5.2, net: 2.3 },
    { quarter: 'Q2 24', operating: -0.5, investing: -0.8, financing: 0.0, net: -1.3 },
    { quarter: 'Q3 24', operating: 0.2, investing: -1.2, financing: 0.0, net: -1.0 },
    { quarter: 'Q4 24', operating: 0.8, investing: -0.5, financing: 0.0, net: 0.3 },
    { quarter: 'Q1 25', operating: 1.5, investing: -0.8, financing: 8.5, net: 9.2 },
    { quarter: 'Q2 25', operating: 2.2, investing: -1.2, financing: 0.0, net: 1.0 }
  ];

  const fundingRounds = [
    { round: 'Pre-Seed', amount: 1.2, valuation: 8, investors: 'Angel Investors', date: '2023' },
    { round: 'Seed', amount: 5.2, valuation: 25, investors: 'Tier 1 VCs', date: '2024' },
    { round: 'Series A', amount: 15.0, valuation: 85, investors: 'Growth VCs', date: '2025' },
    { round: 'Series B', amount: 35.0, valuation: 250, investors: 'Strategic + VCs', date: '2026' }
  ];

  const currentData = revenueProjections[scenario as keyof typeof revenueProjections];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-5xl font-bold qdaria-gradient-text">Financial Projections</h1>
        <p className="text-2xl text-gray-300 mt-4">€118M ARR by 2028 • 76% Net Profit Margin</p>
        <div className="flex justify-center gap-4 mt-6">
          <Badge className="qdaria-badge text-lg px-4 py-2">
            <TrendingUp className="w-5 h-5 mr-2" />185% YoY Growth
          </Badge>
          <Badge className="qdaria-badge text-lg px-4 py-2">
            <DollarSign className="w-5 h-5 mr-2" />10:1 LTV/CAC
          </Badge>
        </div>
      </div>

      <Tabs value={scenario} onValueChange={setScenario} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
          <TabsTrigger value="conservative">Conservative</TabsTrigger>
          <TabsTrigger value="base">Base Case</TabsTrigger>
          <TabsTrigger value="upside">Upside</TabsTrigger>
        </TabsList>

        <TabsContent value={scenario} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Revenue & Profitability</CardTitle>
                <CardDescription className="text-gray-300">{scenario.charAt(0).toUpperCase() + scenario.slice(1)} Scenario</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '2px solid #CCFF00', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="revenue" fill="url(#revenueGradient)" stroke="#CCFF00" strokeWidth={2} />
                    <Bar dataKey="costs" fill="#FF6B6B" opacity={0.7} />
                    <Line type="monotone" dataKey="profit" stroke="#66FF00" strokeWidth={3} dot={{ fill: '#66FF00', strokeWidth: 2, r: 6 }} />
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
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
                <CardTitle className="text-white">Unit Economics</CardTitle>
                <CardDescription className="text-gray-300">Key Performance Metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#CCFF00]">Metric</TableHead>
                      <TableHead className="text-[#CCFF00]">QDaria</TableHead>
                      <TableHead className="text-[#CCFF00]">Industry</TableHead>
                      <TableHead className="text-[#CCFF00]">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {unitEconomics.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-gray-300 text-sm">{item.metric}</TableCell>
                        <TableCell className="text-white font-semibold">{item.value}</TableCell>
                        <TableCell className="text-gray-400">{item.benchmark}</TableCell>
                        <TableCell>
                          <Badge className={item.status === 'excellent' ? 'bg-[#66FF00] text-black' : 'qdaria-badge'}>
                            {item.status === 'excellent' ? 'Excellent' : 'Good'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Cash Flow Analysis</CardTitle>
                <CardDescription className="text-gray-300">Quarterly Cash Flow Breakdown (€M)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="quarter" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '2px solid #CCFF00' }} />
                    <Bar dataKey="operating" fill="#CCFF00" />
                    <Bar dataKey="investing" fill="#FF6B6B" />
                    <Bar dataKey="financing" fill="#66FF00" />
                    <Line type="monotone" dataKey="net" stroke="#9AFF00" strokeWidth={3} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="qdaria-card">
              <CardHeader>
                <CardTitle className="text-white">Funding Roadmap</CardTitle>
                <CardDescription className="text-gray-300">Capital Raising Strategy</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#CCFF00]">Round</TableHead>
                      <TableHead className="text-[#CCFF00]">Amount</TableHead>
                      <TableHead className="text-[#CCFF00]">Valuation</TableHead>
                      <TableHead className="text-[#CCFF00]">Timeline</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fundingRounds.map((round, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-gray-300">{round.round}</TableCell>
                        <TableCell className="text-white">€{round.amount}M</TableCell>
                        <TableCell className="text-[#CCFF00]">€{round.valuation}M</TableCell>
                        <TableCell className="text-white">{round.date}</TableCell>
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

export default FinancialsSlide;