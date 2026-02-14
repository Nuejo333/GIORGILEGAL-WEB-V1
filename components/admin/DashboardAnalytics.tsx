import React from 'react';
import { Users, Clock, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const DashboardAnalytics: React.FC = () => {
    // Mock Data for Analytics
    const stats = [
        { label: 'Monthly Visitors', value: '12,405', change: '+12%', icon: Users },
        { label: 'Avg. Read Time', value: '4m 12s', change: '+5%', icon: Clock },
        { label: 'Traffic Source', value: 'LinkedIn', change: '64%', icon: Globe },
    ];

    const trafficData = [45, 52, 38, 65, 55, 78, 92, 85, 96, 112, 105, 125, 110, 135];
    const maxTraffic = Math.max(...trafficData);
    const points = trafficData.map((val, i) => `${(i / (trafficData.length - 1)) * 100},${100 - (val / maxTraffic) * 100}`).join(' ');

    return (
        <div className="animate-fade-in space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white border border-neutral-200 p-8 flex flex-col justify-between h-40 relative overflow-hidden group hover:border-black transition-colors">
                        <div className="flex justify-between items-start z-10">
                            <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-400">{stat.label}</span>
                            <stat.icon className="w-4 h-4 text-neutral-300 group-hover:text-black transition-colors" />
                        </div>
                        <div className="z-10">
                            <h3 className="font-serif text-4xl text-ink">{stat.value}</h3>
                            <p className="font-sans text-[10px] text-green-600 mt-2 font-bold">{stat.change} <span className="text-neutral-300 font-normal">vs last month</span></p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Graph */}
            <div className="bg-white border border-neutral-200 p-8 relative">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h3 className="font-serif text-2xl">Traffic History</h3>
                        <p className="font-sans text-[10px] uppercase tracking-widest text-neutral-400">30 Day Trend</p>
                    </div>
                    <div className="font-serif text-4xl italic text-neutral-200">
                        {trafficData[trafficData.length - 1]} Views
                    </div>
                </div>

                <div className="relative h-64 w-full">
                    <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                        {/* Gradient definition */}
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#000000" stopOpacity="0.1" />
                                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        {/* Fill Area */}
                        <path d={`M0,100 L${points} L100,100 Z`} fill="url(#gradient)" />
                        {/* Stroke Line */}
                        <polyline points={points} fill="none" stroke="black" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                        {/* Points */}
                        {trafficData.map((val, i) => (
                            <circle
                                key={i}
                                cx={`${(i / (trafficData.length - 1)) * 100}%`}
                                cy={`${100 - (val / maxTraffic) * 100}%`}
                                r="3"
                                className="fill-white stroke-black hover:fill-black transition-colors cursor-pointer"
                                strokeWidth="2"
                            />
                        ))}
                    </svg>
                </div>
                <div className="flex justify-between mt-4 border-t border-neutral-100 pt-4">
                    {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((w, i) => (
                        <span key={i} className="font-sans text-[10px] uppercase tracking-widest text-neutral-300">{w}</span>
                    ))}
                </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Traffic Sources */}
                <div className="bg-white border border-neutral-200 p-8">
                    <h3 className="font-serif text-2xl mb-6">Sources</h3>
                    <div className="space-y-6">
                        {[
                            { label: 'LinkedIn', val: 65 },
                            { label: 'Direct', val: 20 },
                            { label: 'Google', val: 10 },
                            { label: 'Newsletter', val: 5 }
                        ].map((source, i) => (
                            <div key={i}>
                                <div className="flex justify-between mb-2 font-sans text-[10px] uppercase tracking-widest">
                                    <span>{source.label}</span>
                                    <span>{source.val}%</span>
                                </div>
                                <div className="w-full h-1 bg-neutral-100">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${source.val}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="h-full bg-black"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Content */}
                <div className="bg-white border border-neutral-200 p-8">
                    <h3 className="font-serif text-2xl mb-6">Top Content</h3>
                    <div className="space-y-4">
                        {[
                            { title: 'Legal Strategy in the Digital Age', type: 'Article', views: '1,204' },
                            { title: 'The Sovereign Individual', type: 'Book Review', views: '984' },
                            { title: 'Antifragile', type: 'Book Review', views: '856' },
                            { title: 'Corporate Responsibility', type: 'Article', views: '742' },
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-3 border-b border-neutral-100 last:border-0">
                                <div>
                                    <h4 className="font-serif text-lg leading-none mb-1">{item.title}</h4>
                                    <span className="font-sans text-[9px] uppercase tracking-widest text-neutral-400">{item.type}</span>
                                </div>
                                <div className="font-serif italic text-neutral-500">{item.views}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardAnalytics;
