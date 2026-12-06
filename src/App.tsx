import { useCallback, useEffect, useState } from 'react';
import { Briefcase } from 'lucide-react';
import type { Dataset, PageId, ToastData } from './types';
import { RECENT_DATASETS } from './data/mock';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { CommandPalette } from './components/layout/CommandPalette';
import { Toast } from './components/ui/overlays';
import { Dashboard } from './pages/Dashboard';
import { AllDatasets } from './pages/Datasets';
import { DatasetDetail } from './pages/DatasetDetail';
import { AIAnalysis } from './pages/AIAnalysis';
import { ImportData } from './pages/ImportData';
import { Reports } from './pages/Reports';
import { ActivityLogs, AssistantPage, CategoriesPage, DataSourcesPage, Placeholder, SettingsPage } from './pages/MiscPages';

export default function App() {
  const [page, setPage] = useState<PageId>('dashboard');
  const [currentDataset, setCurrentDataset] = useState<Dataset | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [cmdk, setCmdk] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdk(true);
      }
      if (e.key === 'Escape') setCmdk(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // NOTE: navigation is in-app state (not URL routes) so the build works
  // on any static host, including GitHub Pages, with no server rewrites.
  const navigate = useCallback(
    (p: PageId, dataset?: Dataset) => {
      setPage(p);
      if (dataset) setCurrentDataset(dataset);
      else if (p === 'detail' && !currentDataset) setCurrentDataset(RECENT_DATASETS[0]);
    },
    [currentDataset],
  );

  const showToast = useCallback((message: string, type: ToastData['type'] = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const closeToast = useCallback(() => setToast(null), []);

  return (
    <div className="flex h-screen bg-[#F7F8F6] text-[#202722] overflow-hidden">
      <Sidebar
        page={page}
        onNavigate={navigate}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileSidebar}
        onMobileClose={() => setMobileSidebar(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar page={page} onOpenMobile={() => setMobileSidebar(true)} onSearch={() => setCmdk(true)} />
        <main className="flex-1 overflow-y-auto">
          {page === 'dashboard' && <Dashboard onNavigate={navigate} onToast={showToast} />}
          {page === 'datasets' && <AllDatasets onNavigate={navigate} onToast={showToast} />}
          {page === 'detail' && <DatasetDetail dataset={currentDataset} onBack={() => navigate('datasets')} onToast={showToast} />}
          {page === 'analysis' && <AIAnalysis />}
          {page === 'import' && <ImportData onToast={showToast} onNavigate={navigate} />}
          {page === 'reports' && <Reports onToast={showToast} />}
          {page === 'activity' && <ActivityLogs />}
          {page === 'categories' && <CategoriesPage />}
          {page === 'sources' && <DataSourcesPage />}
          {page === 'settings' && <SettingsPage />}
          {page === 'assistant' && <AssistantPage />}
          {page === 'workspace' && <Placeholder title="My Workspace" subtitle="Personal dashboard." icon={Briefcase} />}
        </main>
      </div>
      <CommandPalette open={cmdk} onClose={() => setCmdk(false)} onNavigate={navigate} />
      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
