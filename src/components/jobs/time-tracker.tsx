'use client';

import { useState, useEffect, useRef } from 'react';
import type { Job } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Square, List } from 'lucide-react';
import { usePathname } from 'next/navigation';

type TimerState = 'stopped' | 'running' | 'paused';

export default function TimeTracker({ job }: { job: Job }) {
  const [timerState, setTimerState] = useState<TimerState>('stopped');
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (timerState === 'running') {
      intervalRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [timerState]);

  const handleStart = () => setTimerState('running');
  const handlePause = () => setTimerState('paused');
  const handleStop = () => {
    setTimerState('stopped');
    // Here you would typically save the time entry
    console.log(`Time logged: ${elapsedTime} seconds`);
    setElapsedTime(0);
  };
  
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const isTechnician = pathname.startsWith('/technician');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Time Tracking</CardTitle>
        <CardDescription>Log time spent on this job.</CardDescription>
      </CardHeader>
      <CardContent>
        {isTechnician && (
          <div className="flex flex-col items-center gap-4 p-6 border rounded-lg bg-card-foreground/5 mb-6">
            <div className="text-5xl font-bold font-mono text-center text-primary tabular-nums">
              {formatTime(elapsedTime)}
            </div>
            <div className="flex gap-2">
              {timerState !== 'running' ? (
                <Button onClick={handleStart} className="bg-green-600 hover:bg-green-700 text-white">
                  <Play className="mr-2 h-4 w-4" /> Start
                </Button>
              ) : (
                <Button onClick={handlePause} variant="secondary">
                  <Pause className="mr-2 h-4 w-4" /> Pause
                </Button>
              )}
              <Button onClick={handleStop} variant="destructive" disabled={timerState === 'stopped'}>
                <Square className="mr-2 h-4 w-4" /> Stop
              </Button>
            </div>
          </div>
        )}
         <div className="space-y-4">
            <h3 className="text-md font-semibold flex items-center gap-2"><List className="h-4 w-4" /> Time Log</h3>
            {job.timeEntries.length > 0 ? (
                job.timeEntries.map(entry => (
                    <div key={entry.id} className="flex justify-between items-center text-sm">
                        <p className="text-muted-foreground">{job.assignedTechnicians[0].name}</p>
                        <p className="font-medium">{formatTime(entry.duration)}</p>
                    </div>
                ))
            ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No time entries logged yet.</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
