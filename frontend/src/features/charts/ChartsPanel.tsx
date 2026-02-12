import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { generateChartData } from './chartMath';
import type { ScenarioType, ScenarioParameters } from '../../types/physics';
import { BarChart3 } from 'lucide-react';

interface ChartsPanelProps {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
  currentTime: number;
}

export function ChartsPanel({ scenario, parameters, currentTime }: ChartsPanelProps) {
  const data = generateChartData(scenario, parameters);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Motion Graphs
        </CardTitle>
        <CardDescription>Position, velocity, and acceleration over time</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.922 0 0)" />
              <XAxis 
                dataKey="time" 
                label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }}
                stroke="oklch(0.556 0 0)"
              />
              <YAxis 
                label={{ value: 'Position (m)', angle: -90, position: 'insideLeft' }}
                stroke="oklch(0.556 0 0)"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'oklch(1 0 0)',
                  border: '1px solid oklch(0.922 0 0)',
                  borderRadius: '6px'
                }}
              />
              <Legend />
              <ReferenceLine x={currentTime} stroke="oklch(0.646 0.222 41.116)" strokeWidth={2} />
              <Line 
                type="monotone" 
                dataKey="position" 
                stroke="oklch(0.6 0.118 184.704)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.922 0 0)" />
              <XAxis 
                dataKey="time" 
                label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }}
                stroke="oklch(0.556 0 0)"
              />
              <YAxis 
                label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }}
                stroke="oklch(0.556 0 0)"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'oklch(1 0 0)',
                  border: '1px solid oklch(0.922 0 0)',
                  borderRadius: '6px'
                }}
              />
              <Legend />
              <ReferenceLine x={currentTime} stroke="oklch(0.646 0.222 41.116)" strokeWidth={2} />
              <Line 
                type="monotone" 
                dataKey="velocity" 
                stroke="oklch(0.769 0.188 70.08)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.922 0 0)" />
              <XAxis 
                dataKey="time" 
                label={{ value: 'Time (s)', position: 'insideBottom', offset: -5 }}
                stroke="oklch(0.556 0 0)"
              />
              <YAxis 
                label={{ value: 'Acceleration (m/s²)', angle: -90, position: 'insideLeft' }}
                stroke="oklch(0.556 0 0)"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'oklch(1 0 0)',
                  border: '1px solid oklch(0.922 0 0)',
                  borderRadius: '6px'
                }}
              />
              <Legend />
              <ReferenceLine x={currentTime} stroke="oklch(0.646 0.222 41.116)" strokeWidth={2} />
              <Line 
                type="monotone" 
                dataKey="acceleration" 
                stroke="oklch(0.398 0.07 227.392)" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
