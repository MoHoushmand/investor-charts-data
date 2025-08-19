import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Cpu, Zap, Shield, Clock } from 'lucide-react';

interface TechnologySlideProps {
  scenario: 'base' | 'upside' | 'conservative';
}

const TechnologySlide: React.FC<TechnologySlideProps> = ({ scenario }) => {
  const performanceData = [
    { name: 'Classical', latency: 100, throughput: 1000, reliability: 85 },
    { name: 'QDaria Hybrid', latency: 12, throughput: 8500, reliability: 99.5 },
    { name: 'Pure Quantum', latency: 8, throughput: 12000, reliability: 94 },
  ];

  const architectureMetrics = [
    { component: 'QPU Integration', readiness: 95, impact: 'High' },
    { component: 'PQC Security', readiness: 88, impact: 'Critical' },
    { component: 'Hybrid Orchestration', readiness: 92, impact: 'High' },
    { component: 'Error Correction', readiness: 78, impact: 'Medium' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Technology Advantage
        </h1>
        <p className="text-xl text-muted-foreground mt-2">
          Hybrid quantum-classical orchestration with enterprise-grade reliability
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-600" />
              Performance Comparison
            </CardTitle>
            <CardDescription>
              Latency vs throughput across computing paradigms
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="latency" fill="#3b82f6" name="Latency (ms)" />
                <Bar dataKey="throughput" fill="#8b5cf6" name="Throughput (ops/s)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              Architecture Readiness
            </CardTitle>
            <CardDescription>
              Core technology components and deployment status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {architectureMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{metric.component}</span>
                    <Badge variant={metric.impact === 'Critical' ? 'destructive' : 
                                 metric.impact === 'High' ? 'default' : 'secondary'}>
                      {metric.impact}
                    </Badge>
                  </div>
                  <Progress value={metric.readiness} className="h-2" />
                  <div className="text-sm text-muted-foreground">
                    {metric.readiness}% ready for production
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-blue-800">99.5%</div>
          <div className="text-sm text-blue-600">Uptime SLA</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100">
          <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-800">12ms</div>
          <div className="text-sm text-green-600">Avg Latency</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <Shield className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-purple-800">256-bit</div>
          <div className="text-sm text-purple-600">PQC Security</div>
        </Card>
        <Card className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100">
          <Cpu className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-orange-800">8.5K</div>
          <div className="text-sm text-orange-600">Ops/Second</div>
        </Card>
      </div>
    </div>
  );
};

export default TechnologySlide;