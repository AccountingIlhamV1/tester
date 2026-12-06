import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Database, RefreshCw, Sparkles } from 'lucide-react';
import {
  Bar as ReBar,
  BarChart as ReBarChart,
  CartesianGrid as ReCartesianGrid,
  ResponsiveContainer as ReResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis as ReXAxis,
  YAxis as ReYAxis,
} from 'recharts';
import { AI_HISTORY, revenueTrend } from '../data/mock';
import { Badge, Button, Card } from '../components/ui/primitives';

export function AIAnalysis() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  // FIX: results hidden until the first analysis actually runs.
  const [showResult, setShowResult] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const runAnalysis = (textOverride?: string) => {
    const text = (textOverride ?? query).trim();
    if (!text || loading) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setQuery(text);
    setLoading(true);
    setShowResult(false);
    timerRef.current = setTimeout(() => {
      setLoading(false);
      setShowResult(true);
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-56px)] flex animate-[fadeIn_200ms_ease-out]">
      <div className="hidden lg:flex flex-col w-[260px] border-r border-[#E5E9E4] bg-white flex-shrink-0">
        <div className="p-3 border-b border-[#E5E9E4]">
          <label className="text-[11px] font-semibold text-[#A0A7A1] uppercase tracking-wider mb-2 block">Dataset</label>
          <button className="w-full flex items-center gap-2 px-2.5 py-2 border border-[#E5E9E4] rounded-md hover:bg-[#F7F8F6] text-[12.5px] cursor-pointer">
            <Database size={14} className="text-[#263D35]" />
            <span className="flex-1 text-left font-medium text-[#202722]">Monthly Sales Report</span>
            <ChevronDown size={13} className="text-[#A0A7A1]" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          <div className="px-2 py-2 text-[11px] font-semibold text-[#A0A7A1] uppercase tracking-wider">History</div>
          {AI_HISTORY.map((h, i) => (
            <button
              key={h.id}
              onClick={() => setQuery(h.query)}
              className={`w-full text-left px-2.5 py-2 rounded-md mb-0.5 cursor-pointer ${i === 0 ? 'bg-[#E8EFEA]' : 'hover:bg-[#F7F8F6]'}`}
            >
              <div className="text-[12.5px] text-[#202722] line-clamp-2">{h.query}</div>
              <div className="text-[11px] text-[#A0A7A1] mt-0.5">
                {h.dataset} · {h.time}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#F7F8F6]">
        <div className="p-5 lg:p-7 max-w-[900px] mx-auto">
          <div className="mb-5">
            <h1 className="text-[22px] font-semibold text-[#202722]">AI Data Analysis</h1>
            <p className="text-[13px] text-[#737B75] mt-0.5">Explore your datasets and discover meaningful insights.</p>
          </div>

          <Card className="mb-4">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-md bg-[#E8EFEA] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles size={14} className="text-[#263D35]" />
              </div>
              <div className="flex-1">
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      runAnalysis();
                    }
                  }}
                  placeholder="Ask a question about your data…"
                  rows={2}
                  className="w-full resize-none border-0 text-[13.5px] focus:outline-none bg-transparent"
                />
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0F2EF]">
                  <span className="text-[11.5px] text-[#A0A7A1]">Press Enter to run</span>
                  <Button size="sm" icon={loading ? RefreshCw : Sparkles} onClick={() => runAnalysis()} disabled={loading || !query.trim()}>
                    {loading ? 'Analyzing…' : 'Run analysis'}
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {['Analyze monthly revenue trends', 'Identify unusual transactions', 'Group expenses by department', 'Find duplicate customer records'].map((p) => (
              <button
                key={p}
                onClick={() => runAnalysis(p)}
                className="text-[11.5px] text-[#737B75] hover:text-[#202722] px-2.5 py-1 bg-white border border-[#E5E9E4] rounded-full hover:border-[#C9D0C9] cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-white border border-[#E5E9E4] rounded-lg animate-pulse" />
              ))}
            </div>
          ) : showResult ? (
            <div className="space-y-4">
              <Card>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-[14px] font-semibold text-[#202722]">Executive Summary</h2>
                  <Badge variant="info">AI generated</Badge>
                </div>
                <p className="text-[13px] text-[#3D4A42] leading-relaxed">
                  Revenue has shown consistent month-over-month growth over the last 6 months, with November reaching its highest point at <strong>$56,900</strong> — a 35% increase compared to June.
                </p>
              </Card>
              <Card>
                <h2 className="text-[14px] font-semibold text-[#202722] mb-3">Key Findings</h2>
                {['Revenue grew 35% between June and November.', 'Software transactions generate the highest average order value at $14,200.', 'Consulting revenue is concentrated in the Sales department.'].map((f, i) => (
                  <div key={i} className="flex gap-2.5 mb-2.5">
                    <div className="w-4 h-4 rounded-full bg-[#E8EFEA] text-[#263D35] flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-[12.5px] text-[#3D4A42]">{f}</p>
                  </div>
                ))}
              </Card>
              <Card>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-[14px] font-semibold text-[#202722]">Monthly Revenue</h2>
                    <p className="text-[11.5px] text-[#A0A7A1] mt-0.5">Jun – Nov 2024</p>
                  </div>
                  <Badge variant="neutral">Calculated</Badge>
                </div>
                <div style={{ height: 200 }}>
                  <ReResponsiveContainer width="100%" height="100%">
                    <ReBarChart data={revenueTrend} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
                      <ReCartesianGrid strokeDasharray="2 4" stroke="#EEF0ED" vertical={false} />
                      <ReXAxis dataKey="month" tick={{ fontSize: 11, fill: '#A0A7A1' }} axisLine={false} tickLine={false} />
                      <ReYAxis tick={{ fontSize: 11, fill: '#A0A7A1' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                      <ReTooltip formatter={(v) => [`$${Number(v).toLocaleString()}`, 'Revenue']} />
                      <ReBar dataKey="revenue" fill="#263D35" radius={[3, 3, 0, 0]} />
                    </ReBarChart>
                  </ReResponsiveContainer>
                </div>
              </Card>
              <Card>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-[14px] font-semibold text-[#202722]">Recommendations</h2>
                  <Badge variant="info">AI generated</Badge>
                </div>
                {['Increase investment in software category marketing.', 'Investigate the 7.5% October acceleration.', 'Consider expanding consulting offerings.'].map((r, i) => (
                  <div key={i} className="flex gap-2.5 mb-2">
                    <CheckCircle2 size={13} className="text-[#5B8A5B] flex-shrink-0 mt-0.5" />
                    <p className="text-[12.5px] text-[#3D4A42]">{r}</p>
                  </div>
                ))}
              </Card>
            </div>
          ) : (
            <Card>
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <div className="w-12 h-12 rounded-full bg-[#F0F2EF] flex items-center justify-center mb-4">
                  <Sparkles size={22} className="text-[#A0A7A1]" />
                </div>
                <div className="text-[14px] font-medium text-[#202722] mb-1">No analysis yet</div>
                <div className="text-[12.5px] text-[#737B75]">Pick a suggestion above or type your own question.</div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
