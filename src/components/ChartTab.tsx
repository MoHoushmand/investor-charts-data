import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChevronDown, ChevronUp, BarChart3 } from 'lucide-react';

interface ChartTabProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  data?: any[];
  dataColumns?: { key: string; label: string }[];
}

const ChartTab: React.FC<ChartTabProps> = ({ 
  title, 
  icon = <BarChart3 className="w-5 h-5" />, 
  children, 
  data = [], 
  dataColumns = [] 
}) => {
  const [showTable, setShowTable] = useState(false);

  return (
    <Card className="qdero-chart-container">
      <CardHeader className="pb-4">
        <CardTitle className="qdero-chart-title flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="qdero-chart-content">
          {children}
        </div>
        
        {data.length > 0 && dataColumns.length > 0 && (
          <Collapsible open={showTable} onOpenChange={setShowTable}>
            <CollapsibleTrigger asChild>
              <Button className="qdero-table-toggle w-full">
                {showTable ? <ChevronUp className="w-4 h-4 mr-2" /> : <ChevronDown className="w-4 h-4 mr-2" />}
                {showTable ? 'Hide Data Table' : 'Show Data Table'}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2">
              <Table className="qdero-data-table">
                <TableHeader>
                  <TableRow>
                    {dataColumns.map((col) => (
                      <TableHead key={col.key}>{col.label}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((row, index) => (
                    <TableRow key={index}>
                      {dataColumns.map((col) => (
                        <TableCell key={col.key}>
                          {typeof row[col.key] === 'number' ? 
                            row[col.key].toLocaleString() : 
                            row[col.key]
                          }
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>
    </Card>
  );
};

export default ChartTab;