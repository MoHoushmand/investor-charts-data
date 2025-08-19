import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Shield, Zap, Users, Target } from 'lucide-react';

interface CompetitiveSlideProps {
  scenario: 'base' | 'upside' | 'conservative';
}

const CompetitiveSlide: React.FC<CompetitiveSlideProps> = ({ scenario }) => {
  const competitorData = [
    { name: 'QDaria', breadth: 85, depth: 90, funding: 12, category: 'us' },
    { name: 'IBM Quantum', breadth: 95, depth: 85, funding: 1000, category: 'hyperscaler' },
    { name: 'Google Quantum', breadth: 90, depth: 95, funding: 800, category: 'hyperscaler' },
    { name: 'Rigetti', breadth: 60, depth: 85, funding: 200, category: 'hardware' },
    { name: 'IonQ', breadth: 55, depth: 80, funding: 150, category: 'hardware' },
    { name: 'Xanadu', breadth: 65, depth: 75, funding: 100, category: 'software' },
    { name: 'Cambridge Quantum', breadth: 70, depth: 70, funding: 80, category: 'software' },
  ];

  const capabilityData = [
    { capability: 'Quantum Computing', QDaria: 90, IBM: 95, Google: 95, Rigetti: 85 },
    { capability: 'AI Integration', QDaria: 95, IBM: 80, Google: 90, Rigetti: 60 },
    { capability: 'Enterprise Focus', QDaria: 90, IBM: 85, Google: 70, Rigetti: 75 },
    { capability: 'Security (PQC)', QDaria: 95, IBM: 75, Google: 80, Rigetti: 65 },
    { capability: 'Hardware Agnostic', QDaria: 95, IBM: 60, Google: 50, Rigetti: 40 },
    { capability: 'Time to Market', QDaria: 85, IBM: 70, Google: 75, Rigetti: 80 },
  ];

  const differentiators = [
    {
      title: 'Hardware Agnostic Platform',
      description: 'Works across QPU vendors, avoiding lock-in',
      advantage: 'High',
      icon: Shield
    },
    {
      title: 'Integrated AI+Quantum',
      description: 'Native AI orchestration with quantum acceleration',
      advantage: 'High',
      icon: Zap
    },
    {
      title: 'Enterprise-First Design',
      description: 'Built for enterprise security and compliance',
      advantage: 'Medium',
      icon: Users
    },
    {
      title: 'Rapid Deployment',
      description: 'Faster implementation than hyperscaler solutions',
      advantage: 'High',
      icon: Target
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'us': return '#10b981';
      case 'hyperscaler': return '#3b82f6';
      case 'hardware': return '#8b5cf6';
      case 'software': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Competitive Landscape
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Differentiated positioning in the quantum computing ecosystem
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              Market Positioning
            </CardTitle>
            <CardDescription>
              Breadth vs Depth analysis with funding scale
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="breadth" name="Market Breadth" domain={[40, 100]} />
                <YAxis dataKey="depth" name="Technical Depth" domain={[60, 100]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-3 border rounded shadow">
                          <p className="font-semibold">{data.name}</p>
                          <p>Breadth: {data.breadth}%</p>
                          <p>Depth: {data.depth}%</p>
                          <p>Funding: ${data.funding}M</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                {competitorData.map((entry, index) => (
                  <Scatter
                    key={index}
                    data={[entry]}
                    fill={getCategoryColor(entry.category)}
                    r={Math.sqrt(entry.funding) * 2}
                  />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge className="bg-green-100 text-green-800">QDaria (Us)</Badge>
              <Badge className="bg-blue-100 text-blue-800">Hyperscalers</Badge>
              <Badge className="bg-purple-100 text-purple-800">Hardware</Badge>
              <Badge className="bg-orange-100 text-orange-800">Software</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              Capability Comparison
            </CardTitle>
            <CardDescription>
              Head-to-head analysis across key dimensions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={capabilityData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="capability" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                <Radar name="QDaria" dataKey="QDaria" stroke="#10b981" fill="#10b981" fillOpacity={0.3} strokeWidth={2} />
                <Radar name="IBM" dataKey="IBM" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
                <Radar name="Google" dataKey="Google" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-600" />
            Key Differentiators
          </CardTitle>
          <CardDescription>
            Unique advantages that set QDaria apart from competitors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {differentiators.map((diff, index) => {
              const IconComponent = diff.icon;
              return (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-slate-50">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{diff.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{diff.description}</div>
                    <Badge 
                      variant={diff.advantage === 'High' ? 'default' : 'secondary'}
                      className="mt-2"
                    >
                      {diff.advantage} Advantage
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        <Card className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100">
          <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-800">95%</div>
          <div className="text-sm text-green-600">Hardware Agnostic</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-blue-800">90%</div>
          <div className="text-sm text-blue-600">AI Integration</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-purple-800">85%</div>
          <div className="text-sm text-purple-600">Enterprise Focus</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100">
          <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-orange-800">6mo</div>
          <div className="text-sm text-orange-600">Time to Deploy</div>
        </Card>
      </div>
    </div>
  );
};

export default CompetitiveSlide;