import React from 'react';

/**
 * Interactive Swara Frequency visualizer for NaadSwar
 */
export const LiveSwaraDemo = () => {
    const swaras = [
        { name: 'Sa', freq: '261 Hz', octave: 'Madhya' },
        { name: 'Re', freq: '293 Hz', octave: 'Madhya' },
        { name: 'Ga', freq: '329 Hz', octave: 'Madhya' },
        { name: 'Ma', freq: '349 Hz', octave: 'Madhya' },
        { name: 'Pa', freq: '392 Hz', octave: 'Madhya' },
        { name: 'Dha', freq: '440 Hz', octave: 'Madhya' },
        { name: 'Ni', freq: '493 Hz', octave: 'Madhya' },
    ];

    return (
        <div className="border border-[#D0CFC8] dark:border-[#2D2D29] bg-[#ECEBE5]/60 dark:bg-[#1C1C19] p-6 md:p-8 my-8">
            <p className="font-mono text-[10px] text-[#5E5E5A] dark:text-[#A09D94] uppercase tracking-widest mb-6">
                Madhya Saptak · Seven Swaras Real-Time Frequency Mapping
            </p>
            <div className="flex items-end gap-2 h-28">
                {swaras.map((s, i) => (
                    <div key={s.name} className="flex flex-col items-center gap-2 flex-1">
                        <div
                            style={{ height: `${40 + i * 8}px` }}
                            className="w-full bg-[#6B705C]/30 dark:bg-[#8F967D]/40 border-t-2 border-[#6B705C] dark:border-[#8F967D] transition-all duration-300"
                        />
                        <span className="font-mono text-xs font-bold text-[#111111] dark:text-[#E8E6DF]">{s.name}</span>
                        <span className="font-mono text-[10px] text-[#5E5E5A] dark:text-[#A09D94]">{s.freq}</span>
                    </div>
                ))}
            </div>
            <p className="font-mono text-[10px] text-[#5E5E5A] dark:text-[#A09D94] mt-4 text-center">
                ↑ How NaadSwar maps detected pitch to Indian classical microtonal notation
            </p>
        </div>
    );
};

export default LiveSwaraDemo;
