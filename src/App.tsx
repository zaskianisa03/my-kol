import { useEffect, useState } from 'react';
import { AppView, ActivityItem, KolProfile, NotificationPrefs, UserAccount } from './types';
import { INITIAL_ACTIVITIES, MOCK_KOLS } from './data/mockKols';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardOverview } from './components/views/DashboardOverview';
import { KolDiscoveryView } from './components/views/KolDiscoveryView';
import { PerformanceAnalyticsView } from './components/views/PerformanceAnalyticsView';
import { SentimentAnalysisView } from './components/views/SentimentAnalysisView';
import { FakeAudienceDetectionView } from './components/views/FakeAudienceDetectionView';
import { ComparisonView } from './components/views/ComparisonView';
import { ReportsView } from './components/views/ReportsView';
import { SettingsView } from './components/views/SettingsView';

const STORAGE_KEYS = {
  USER: 'findmykol_current_user',
  ACCOUNTS: 'findmykol_accounts',
  SHORTLIST: 'findmykol_shortlist',
  NOTIFICATIONS: 'findmykol_notifications',
};

const DEMO_USER: UserAccount = {
  id: 'demo-user',
  fullName: 'Jihan Oktavia',
  email: 'jihan@findmykol.com',
  role: 'Social Media Strategist',
  organization: 'Lumina Digital Brand',
};

export default function App() {
  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? (JSON.parse(saved) as UserAccount) : null;
    } catch {
      return null;
    }
  });

  const [view, setView] = useState<AppView>(() => (user ? 'dashboard' : 'landing'));

  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SHORTLIST);
      return saved ? (JSON.parse(saved) as string[]) : ['jessica-id', 'beautywithme'];
    } catch {
      return ['jessica-id', 'beautywithme'];
    }
  });

  const [notifications, setNotifications] = useState<NotificationPrefs>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return saved
        ? (JSON.parse(saved) as NotificationPrefs)
        : { weeklyDigest: true, authenticityAlerts: true, shortlistUpdates: true };
    } catch {
      return { weeklyDigest: true, authenticityAlerts: true, shortlistUpdates: true };
    }
  });

  const [kols, setKols] = useState<KolProfile[]>(MOCK_KOLS);
  const [activeKol, setActiveKol] = useState<KolProfile>(MOCK_KOLS[0]);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SHORTLIST, JSON.stringify(shortlistIds));
    } catch {
      // ignore storage quota error
    }
  }, [shortlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications]);

  const persistUser = (account: UserAccount | null) => {
    setUser(account);
    try {
      if (account) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(account));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {
      // ignore
    }
  };

  const handleLogin = (email: string, password: string): { ok: boolean; error?: string } => {
    try {
      const rawAccounts = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const accounts: UserAccount[] = rawAccounts ? JSON.parse(rawAccounts) : [];
      const match = accounts.find((a) => a.email.toLowerCase() === email.toLowerCase());
      if (match) {
        if (match.password && match.password !== password) {
          return { ok: false, error: 'Password yang Anda masukkan tidak sesuai.' };
        }
        persistUser(match);
        setView('dashboard');
        return { ok: true };
      }
    } catch {
      // ignore
    }

    // Simulated fallback login for smooth prototyping
    const simulated: UserAccount = {
      id: `user-${Date.now()}`,
      fullName: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role: 'Digital Marketer',
      organization: 'FindMyKOL Workspace',
      password,
    };
    persistUser(simulated);
    setView('dashboard');
    return { ok: true };
  };

  const handleRegister = (
    fullName: string,
    email: string,
    password: string
  ): { ok: boolean; error?: string } => {
    const newAccount: UserAccount = {
      id: `user-${Date.now()}`,
      fullName,
      email,
      role: 'Social Media Strategist',
      organization: 'FindMyKOL Workspace',
      password,
    };
    try {
      const rawAccounts = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const accounts: UserAccount[] = rawAccounts ? JSON.parse(rawAccounts) : [];
      const exists = accounts.some((a) => a.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return { ok: false, error: 'Email sudah terdaftar. Silakan Login.' };
      }
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify([...accounts, newAccount]));
    } catch {
      // ignore
    }
    persistUser(newAccount);
    setView('dashboard');
    return { ok: true };
  };

  const handleDemoLogin = () => {
    persistUser(DEMO_USER);
    setView('dashboard');
  };

  const handleLogout = () => {
    persistUser(null);
    setView('landing');
  };

  const handleToggleShortlist = (kolId: string) => {
    setShortlistIds((prev) =>
      prev.includes(kolId) ? prev.filter((id) => id !== kolId) : [...prev, kolId]
    );
  };

  const handleSelectKol = (kol: KolProfile) => {
    setActiveKol(kol);
    setKols((prev) => (prev.some((k) => k.id === kol.id) ? prev : [kol, ...prev]));
  };

  const handleSelectKolAndNavigate = (kolId: string, targetView: AppView) => {
    const found = kols.find((k) => k.id === kolId);
    if (found) setActiveKol(found);
    setView(targetView);
  };

  const handleLogActivity = (kol: KolProfile, type: ActivityItem['type'] = 'analysis') => {
    const labelMap: Record<ActivityItem['type'], string> = {
      analysis: 'Analysis completed',
      report: 'New report generated',
      sentiment: 'Sentiment analysis finished',
      authenticity: 'Authenticity audit checked',
    };
    const nextItem: ActivityItem = {
      id: `act-${Date.now()}`,
      title: labelMap[type],
      target: kol.username,
      kolId: kol.id,
      timestamp: 'Baru saja',
      type,
    };
    setActivities((prev) => [nextItem, ...prev.slice(0, 7)]);
  };

  const handleUpdateProfile = (updates: Partial<UserAccount>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistUser(updated);
  };

  if (view === 'landing') {
    return (
      <LandingPage
        isAuthenticated={Boolean(user)}
        onNavigateLogin={() => setView('login')}
        onNavigateRegister={() => setView('register')}
        onEnterDashboard={() => setView('dashboard')}
      />
    );
  }

  if (view === 'login' || view === 'register') {
    return (
      <AuthPage
        mode={view}
        onSwitchMode={(nextMode) => setView(nextMode)}
        onBackHome={() => setView('landing')}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onDemoLogin={handleDemoLogin}
      />
    );
  }

  const activeUser = user || DEMO_USER;

  return (
    <DashboardLayout
      currentView={view}
      onNavigate={(nextView) => setView(nextView)}
      user={activeUser}
      shortlistCount={shortlistIds.length}
      onLogout={handleLogout}
      onGoHome={() => setView('landing')}
    >
      {view === 'dashboard' && (
        <DashboardOverview
          kols={kols}
          shortlistIds={shortlistIds}
          activities={activities}
          onSelectKolAndNavigate={handleSelectKolAndNavigate}
          onNavigate={setView}
        />
      )}

      {view === 'discovery' && (
        <KolDiscoveryView
          kols={kols}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onSelectKolAndNavigate={handleSelectKolAndNavigate}
        />
      )}

      {view === 'performance' && (
        <PerformanceAnalyticsView
          kols={kols}
          activeKol={activeKol}
          onSelectKol={handleSelectKol}
          onLogActivity={(kol) => handleLogActivity(kol, 'analysis')}
        />
      )}

      {view === 'sentiment' && (
        <SentimentAnalysisView
          kols={kols}
          activeKol={activeKol}
          onSelectKol={handleSelectKol}
        />
      )}

      {view === 'fake-audience' && (
        <FakeAudienceDetectionView
          kols={kols}
          activeKol={activeKol}
          onSelectKol={handleSelectKol}
        />
      )}

      {view === 'comparison' && (
        <ComparisonView
          kols={kols}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
        />
      )}

      {view === 'reports' && (
        <ReportsView
          kols={kols}
          activeKol={activeKol}
          onSelectKol={handleSelectKol}
          onLogReportDownload={(kol) => handleLogActivity(kol, 'report')}
        />
      )}

      {view === 'settings' && (
        <SettingsView
          user={activeUser}
          notifications={notifications}
          onUpdateProfile={handleUpdateProfile}
          onUpdateNotifications={setNotifications}
          onLogout={handleLogout}
        />
      )}
    </DashboardLayout>
  );
}
