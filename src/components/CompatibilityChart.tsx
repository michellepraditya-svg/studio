'use client';
import { PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts';

type TraitData = {
    name: string;
    user: number;
    idol: number;
}[];

interface CompatibilityChartProps {
    data: TraitData;
}

export function CompatibilityChart({ data }: CompatibilityChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <defs>
                    <radialGradient id="userGradient" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                    </radialGradient>
                     <radialGradient id="idolGradient" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.4}/>
                        <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0.1}/>
                    </radialGradient>
                </defs>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} className="font-headline uppercase tracking-wider" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="You" dataKey="user" stroke="hsl(var(--primary))" fill="url(#userGradient)" fillOpacity={1} strokeWidth={2} />
                <Radar name="Idol" dataKey="idol" stroke="hsl(var(--accent))" fill="url(#idolGradient)" fillOpacity={1} strokeWidth={2} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                    }}
                    labelStyle={{
                        color: 'hsl(var(--foreground))'
                    }}
                />
            </RadarChart>
        </ResponsiveContainer>
    );
}
