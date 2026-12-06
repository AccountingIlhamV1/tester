import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CloudUpload,
  FileJson,
  FileSpreadsheet,
  FileText,
} from 'lucide-react';
import type { PageId, ToastData } from '../types';
import { TX_DATA } from '../data/mock';
import { Badge, Button, Card } from '../components/ui/primitives';

const STEPS = [
  { n: 1, label: 'Upload file' },
  { n: 2, label: 'Preview data' },
  { n: 3, label: 'Configure columns' },
  { n: 4, label: 'Confirm import' },
];

interface Props {
  onToast: (message: string, type?: ToastData['type']) => void;
  onNavigate: (page: PageId) => void;
}

export function ImportData({ onToast, onNavigate }: Props) {
  const [step, setStep] = useState(1);
  const [uploaded, setUploaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // FIX: clear the simulated upload interval on unmount.
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startUpload = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setUploaded(true);
    setProgress(0);
    let p = 0;
    intervalRef.current = setInterval(() => {
      p += 15;
      setProgress(Math.min(100, p));
      if (p >= 100 && intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, 120);
  };

  const reset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setUploaded(false);
    setProgress(0);
  };

  return (
    <div className="p-5 lg:p-7 max-w-[900px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-[#202722]">Import Data</h1>
        <p className="text-[13px] text-[#737B75] mt-0.5">Upload CSV, XLSX, or JSON files to your workspace.</p>
      </div>

      <div className="flex items-center mb-6 overflow-x-auto pb-2">
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex items-center flex-shrink-0">
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                  step > s.n
                    ? 'bg-[#263D35] text-white'
                    : step === s.n
                      ? 'bg-[#E8EFEA] text-[#263D35] ring-2 ring-[#263D35]'
                      : 'bg-[#F0F2EF] text-[#A0A7A1]'
                }`}
              >
                {step > s.n ? <Check size={13} /> : s.n}
              </div>
              <span className={`text-[12.5px] font-medium whitespace-nowrap ${step >= s.n ? 'text-[#202722]' : 'text-[#A0A7A1]'}`}>{s.label}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-3 min-w-8 ${step > s.n ? 'bg-[#263D35]' : 'bg-[#E5E9E4]'}`} />}
          </div>
        ))}
      </div>

      <Card>
        {step === 1 && !uploaded && (
          <div className="border-2 border-dashed border-[#E5E9E4] rounded-lg p-10 text-center bg-[#FAFBFA]">
            <div className="w-12 h-12 rounded-full bg-[#E8EFEA] flex items-center justify-center mx-auto mb-4">
              <CloudUpload size={22} className="text-[#263D35]" />
            </div>
            <div className="text-[14px] font-medium text-[#202722] mb-1">Drag and drop your file here</div>
            <div className="text-[12.5px] text-[#737B75] mb-4">or click below to browse files</div>
            <Button onClick={startUpload}>Browse files</Button>
            <div className="mt-5 pt-4 border-t border-[#E5E9E4] flex items-center justify-center gap-4 text-[11.5px] text-[#A0A7A1]">
              <span className="inline-flex items-center gap-1.5">
                <FileText size={12} /> CSV
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileSpreadsheet size={12} /> XLSX
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileJson size={12} /> JSON
              </span>
            </div>
          </div>
        )}

        {step === 1 && uploaded && (
          <div>
            <div className="flex items-center gap-3 p-3 border border-[#E5E9E4] rounded-lg mb-4">
              <div className="w-9 h-9 rounded-md bg-[#E8EFEA] flex items-center justify-center">
                <FileText size={16} className="text-[#263D35]" />
              </div>
              <div className="flex-1">
                <div className="text-[13px] font-medium text-[#202722]">monthly_sales_november.csv</div>
                <div className="text-[11.5px] text-[#A0A7A1]">2.4 MB · CSV</div>
              </div>
              {progress === 100 ? (
                <Badge variant="success">
                  <CheckCircle2 size={11} /> Ready
                </Badge>
              ) : (
                <span className="text-[12px] font-medium text-[#737B75]">{progress}%</span>
              )}
            </div>
            {progress < 100 && (
              <div className="h-1 bg-[#F0F2EF] rounded-full overflow-hidden mb-4">
                <div className="h-full bg-[#263D35] transition-all" style={{ width: `${progress}%` }} />
              </div>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={reset}>
                Re-upload
              </Button>
              <Button onClick={() => setStep(2)} disabled={progress < 100}>
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-[14px] font-semibold text-[#202722] mb-3">Preview data</h3>
            <div className="overflow-x-auto border border-[#E5E9E4] rounded-lg mb-4">
              <table className="w-full text-[12.5px]">
                <thead>
                  <tr className="bg-[#FAFBFA] border-b border-[#E5E9E4]">
                    {['Transaction ID', 'Date', 'Customer', 'Category', 'Amount'].map((h) => (
                      <th key={h} className="text-left px-3 py-2 font-medium text-[#737B75]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TX_DATA.slice(0, 5).map((r) => (
                    <tr key={r.id} className="border-b border-[#EEF0ED] last:border-0">
                      <td className="px-3 py-2 font-medium">{r.id}</td>
                      <td className="px-3 py-2 text-[#737B75]">{r.date}</td>
                      <td className="px-3 py-2">{r.customer}</td>
                      <td className="px-3 py-2">
                        <Badge>{r.category}</Badge>
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">${r.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between">
              <Button variant="secondary" icon={ArrowLeft} onClick={() => setStep(1)}>
                Back
              </Button>
              <Button onClick={() => setStep(3)}>Continue</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-[14px] font-semibold text-[#202722] mb-3">Configure columns</h3>
            {[
              { src: 'transaction_id', dst: 'Transaction ID' },
              { src: 'date', dst: 'Date' },
              { src: 'customer_name', dst: 'Customer' },
              { src: 'amount_usd', dst: 'Amount' },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-2 p-2.5 border border-[#E5E9E4] rounded-md mb-2">
                <span className="font-mono text-[12px] text-[#737B75] bg-[#F0F2EF] px-1.5 py-0.5 rounded">{c.src}</span>
                <ArrowRight size={14} className="text-[#A0A7A1]" />
                <input defaultValue={c.dst} className="flex-1 h-8 px-2 text-[12.5px] border border-[#E5E9E4] rounded-md focus:outline-none focus:border-[#263D35]" />
              </div>
            ))}
            <div className="flex justify-between mt-4">
              <Button variant="secondary" icon={ArrowLeft} onClick={() => setStep(2)}>
                Back
              </Button>
              <Button onClick={() => setStep(4)}>Continue</Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-[14px] font-semibold text-[#202722] mb-3">Confirm import</h3>
            {[
              { l: 'File', v: 'monthly_sales_november.csv' },
              { l: 'Records', v: '12,450' },
              { l: 'Columns', v: '7 of 7' },
            ].map((r) => (
              <div key={r.l} className="flex justify-between py-2 border-b border-[#F0F2EF]">
                <span className="text-[12.5px] text-[#737B75]">{r.l}</span>
                <span className="text-[12.5px] font-medium">{r.v}</span>
              </div>
            ))}
            <div className="flex justify-between mt-4">
              <Button variant="secondary" icon={ArrowLeft} onClick={() => setStep(3)}>
                Back
              </Button>
              <Button
                icon={Check}
                onClick={() => {
                  onToast('Dataset imported successfully');
                  onNavigate('datasets');
                }}
              >
                Confirm import
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
