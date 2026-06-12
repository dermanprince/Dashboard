/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  camionsInitiaux, 
  signalementsInitiaux, 
  communesPerformanceInitiales 
} from './data';
import { 
  Camion, 
  Signalement, 
  CommunePerformance, 
  NotificationLog, 
  TruckStatus 
} from './types';

// Component Imports
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import KpiCards from './components/KpiCards';
import MapAbidjan from './components/MapAbidjan';
import AlertsManager from './components/AlertsManager';
import PerformanceSection from './components/PerformanceSection';
import FleetManager from './components/FleetManager';
import SchedulePlan from './components/SchedulePlan';

// Authentication and Onboarding Flow Imports
import LoginPageWrapper from './pages/login';
import SignupPage from './pages/signup';
import OnboardingPage from './pages/onboarding';
import PersonalizedHeader from './components/dashboard/PersonalizedHeader';
import MonComptePage from './pages/mon-compte';
import ToastContainer from './components/ui/Toast';

// Hooks & state managers
import { useAuth } from './hooks/useAuth';
import { useUser } from './hooks/useUser';
import { setOnboardingCompleted } from './lib/storage';

// Icon imports
import { 
  RotateCcw, 
  FileDown, 
  Calendar, 
  Play, 
  Pause, 
  TrendingUp, 
  ThumbsUp, 
  CheckCircle,
  Clock,
  MapPin,
  RefreshCw,
  AlertTriangle,
  X
} from 'lucide-react';

// Helper format tool for computing relative elapsed time in French dynamically
export function getRelativeTime(createdAtStr?: string): string {
  if (!createdAtStr) return "À l'instant";
  const diffMs = Date.now() - new Date(createdAtStr).getTime();
  if (diffMs <= 0) return "À l'instant";
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "À l'instant";
  if (diffMin < 60) return `Il y a ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Il y a ${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return `Il y a ${diffDays} j`;
}

// Formate la date actuelle en français avec le jour capitalisé et l'heure en temps réel
export function formatFrenchDate(date: Date): string {
  const formatted = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const capitalized = formatted.charAt(0).toUpperCase() + formatted.slice(1);
  const formattedTime = date.toLocaleTimeString('fr-FR');
  return `${capitalized} - ${formattedTime}`;
}

export default function App() {
  // Client-Side Router State
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const navigateTo = (path: string) => {
    window.history.pushState(null, '', path);
    setCurrentPath(path);
  };

  // Sync back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Custom Authentication & User state hooks
  const { 
    isAuthenticated, 
    isOnboarded, 
    setIsAuthenticated, 
    setIsOnboarded, 
    logout 
  } = useAuth();

  const { 
    user, 
    updateUser, 
    getInitials 
  } = useUser();

  const initials = getInitials();

  // Navigation & View Tab
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Primary States
  const [camions, setCamions] = useState<Camion[]>(camionsInitiaux);
  const [signalements, setSignalements] = useState<Signalement[]>(() => {
    return signalementsInitiaux.map(s => ({
      ...s,
      tempsEcoule: getRelativeTime(s.createdAt)
    }));
  });
  const [communesPerf, setCommunesPerf] = useState<CommunePerformance[]>(communesPerformanceInitiales);

  // Stats Counters
  const [completedRounds, setCompletedRounds] = useState<number>(8);
  const [totalRounds, setTotalRounds] = useState<number>(12);
  const [householdsServed, setHouseholdsServed] = useState<number>(12450);

  // Selection states
  const [selectedCamion, setSelectedCamion] = useState<Camion | null>(null);
  const [selectedSignalement, setSelectedSignalement] = useState<Signalement | null>(null);
  const [activeKpiFilter, setActiveKpiFilter] = useState<string | null>(null);

  // Time & Date System (Starts at current browser local time & ticks dynamically)
  const [time, setTime] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);

      // Periodically update the relative times on active signalements
      setSignalements(prev => prev.map(s => {
        if (s.gravite === 'resolu') return s;
        const newTemps = getRelativeTime(s.createdAt);
        if (s.tempsEcoule !== newTemps) {
          return { ...s, tempsEcoule: newTemps };
        }
        return s;
      }));

      // Periodically update the relative times on notifications
      setNotifications(prev => prev.map(n => {
        if (!n.createdAt) return n;
        const newTemps = getRelativeTime(n.createdAt);
        if (n.temps !== newTemps) {
          return { ...n, temps: newTemps };
        }
        return n;
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Notification logs system with dynamic base timestamps
  const [notifications, setNotifications] = useState<NotificationLog[]>(() => [
    { 
      id: '1', 
      type: 'alert', 
      message: "🚨 ALERTE: Bac plein signalé face à la Cité Rouge (Cocody)", 
      temps: getRelativeTime(new Date(Date.now() - 12 * 60000).toISOString()), 
      lu: false,
      createdAt: new Date(Date.now() - 12 * 60000).toISOString()
    },
    { 
      id: '2', 
      type: 'info', 
      message: "🚚 Camion #4 (MC-2045-CI) signale caisse remplie à 88% à Marcory", 
      temps: getRelativeTime(new Date(Date.now() - 18 * 60000).toISOString()), 
      lu: false,
      createdAt: new Date(Date.now() - 18 * 60000).toISOString()
    },
    { 
      id: '3', 
      type: 'success', 
      message: "✅ Tournée réalisée avec succès par l'équipe d'Alassane Sow à Abobo", 
      temps: getRelativeTime(new Date(Date.now() - 32 * 60000).toISOString()), 
      lu: false,
      createdAt: new Date(Date.now() - 32 * 60000).toISOString()
    }
  ]);

  const addNotification = (type: 'alert' | 'info' | 'success', message: string) => {
    const newNotif: NotificationLog = {
      id: String(Date.now()),
      type,
      message,
      temps: "À l'instant",
      lu: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, lu: true } : n));
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, lu: true })));
  };

  // Modals visibility states
  const [isNewTicketModalOpen, setIsNewTicketModalOpen] = useState<boolean>(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState<boolean>(false);

  // New ticket modal inputs
  const [newTicketType, setNewTicketType] = useState<'Bac plein' | 'Décharge sauvage' | 'Encombrants' | 'Dépôt sauvage'>('Bac plein');
  const [newTicketCommune, setNewTicketCommune] = useState<string>('Cocody');
  const [newTicketLocalisation, setNewTicketLocalisation] = useState<string>('');
  const [newTicketDesc, setNewTicketDesc] = useState<string>('');

  // Simulation Engine (Wandering / Dispatch Movement physics)
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(true);

  useEffect(() => {
    if (!isSimulationActive) return;

    const interval = setInterval(() => {
      setCamions(prevCamions => 
        prevCamions.map(truck => {
          // If the truck status is 'actif' and it has targets, move towards targets
          if (truck.statut === 'actif') {
            let nextX = truck.coordonnees.x;
            let nextY = truck.coordonnees.y;

            if (truck.targetCoordonnees) {
              const dx = truck.targetCoordonnees.x - truck.coordonnees.x;
              const dy = truck.targetCoordonnees.y - truck.coordonnees.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance > 3) {
                // Move truck 6 pixels closer per tick
                const step = 6;
                nextX += (dx / distance) * step;
                nextY += (dy / distance) * step;
                
                // Slow consumption of fuel and increase fill levels
                const updatedFuel = Math.max(2, truck.carburant - 0.2);
                const updatedTrash = Math.min(100, truck.niveauDechets + 0.15);

                return {
                  ...truck,
                  coordonnees: { x: nextX, y: nextY },
                  carburant: Number(updatedFuel.toFixed(1)),
                  niveauDechets: Number(updatedTrash.toFixed(1)),
                  vitesse: 35
                };
              } else {
                // Arrived at target! 
                // Look up matching alert and resolve it
                const matchedTicket = signalements.find(s => s.coordonnees.x === truck.targetCoordonnees?.x && s.coordonnees.y === truck.targetCoordonnees?.y);
                if (matchedTicket && matchedTicket.gravite === 'urgent') {
                  setTimeout(() => {
                    handleResolveTicket(matchedTicket.id, truck.id);
                  }, 100);
                }

                return {
                  ...truck,
                  coordonnees: truck.targetCoordonnees,
                  targetCoordonnees: undefined,
                  vitesse: 0,
                  niveauDechets: Math.min(100, truck.niveauDechets + 15) // picks up trash
                };
              }
            } else {
              // Idle actifs: wander lightly around original neighborhood center as patrol route simulation
              const wanderX = truck.coordonnees.x + (Math.random() - 0.5) * 4;
              const wanderY = truck.coordonnees.y + (Math.random() - 0.5) * 4;
              return {
                ...truck,
                coordonnees: { x: wanderX, y: wanderY },
                vitesse: 20
              };
            }
          }
          return truck;
        })
      );
    }, 1200);

    return () => clearInterval(interval);
  }, [isSimulationActive, signalements]);

  // Resolve Alert Ticket Logic
  const handleResolveTicket = (ticketId: string, truckId: number) => {
    setSignalements(prev => prev.map(s => s.id === ticketId ? { ...s, gravite: 'resolu' as const, tempsEcoule: 'Résolu' } : s));
    setCompletedRounds(prev => prev + 1);
    setHouseholdsServed(prev => prev + 15);
    
    // Refresh targeted performances
    const resolvedTicket = signalements.find(s => s.id === ticketId);
    if (resolvedTicket) {
      setCommunesPerf(prev => prev.map(c => {
        if (c.nom === resolvedTicket.commune) {
          const updated = Math.min(100, c.realise + 4);
          const updatedTrend = c.tendance + 1;
          return { ...c, realise: updated, tendance: updatedTrend };
        }
        return c;
      }));

      addNotification('success', `✅ ALERTE RÉSOLUE: Le signalement ${ticketId} à ${resolvedTicket.commune} a été libéré par Camion #${truckId}.`);
    }
  };

  // Trigger dispatch coordinates assignment
  const handleDispatchAssign = (ticketId: string, truckId: number) => {
    const targetTicket = signalements.find(s => s.id === ticketId);
    if (!targetTicket) return;

    setCamions(prev => prev.map(c => {
      if (c.id === truckId) {
        return {
          ...c,
          statut: 'actif' as const,
          targetCoordonnees: targetTicket.coordonnees,
          vitesse: 45
        };
      }
      return c;
    }));

    setSignalements(prev => prev.map(s => s.id === ticketId ? { ...s, assignedTruckId: truckId } : s));
    addNotification('info', `📍 DISPATCH: Camion #${truckId} dépêché vers ${targetTicket.localisation} pour traiter ${targetTicket.type}.`);
  };

  // Update specific truck parameters
  const handleUpdateTruckStatus = (id: number, status: TruckStatus) => {
    setCamions(prev => prev.map(c => c.id === id ? { ...c, statut: status, vitesse: status === 'actif' ? 25 : 0 } : c));
    addNotification('info', `⚙️ STATUT MODIFIÉ: Le camion #${id} est désormais ${status === 'actif' ? 'En Service' : status === 'pause' ? 'En Pause' : 'Hors Service (Panne/Atelier)'}.`);
  };

  // Refuel truck
  const handleRefreshFuel = (id: number) => {
    setCamions(prev => prev.map(c => c.id === id ? { ...c, carburant: 100 } : c));
    addNotification('success', `⚡ RAVITAILLEMENT: Réservoir du camion #${id} rempli à 100%.`);
  };

  // Save/Generate Mock New Alert Ticket
  const handleCreateNewTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketLocalisation.trim()) return;

    // Estimate coordinates based on commune
    let coords = { x: 400, y: 250 };
    if (newTicketCommune === 'Cocody') coords = { x: 575 + Math.random() * 20, y: 185 + Math.random() * 20 };
    else if (newTicketCommune === 'Marcory') coords = { x: 520 + Math.random() * 20, y: 370 + Math.random() * 20 };
    else if (newTicketCommune === 'Yopougon') coords = { x: 135 + Math.random() * 20, y: 205 + Math.random() * 20 };
    else if (newTicketCommune === 'Abobo') coords = { x: 345 + Math.random() * 20, y: 95 + Math.random() * 20 };

    const generatedId = `WA-2024-${Math.floor(1000 + Math.random() * 9000)}`;
    
    // Choose thumbnail representation
    let photoType: 'bac_vert' | 'decharge_plastique' | 'gravats' | 'pneus_vieux' = 'bac_vert';
    if (newTicketType === 'Décharge sauvage') photoType = 'decharge_plastique';
    if (newTicketType === 'Encombrants') photoType = 'gravats';
    if (newTicketType === 'Dépôt sauvage') photoType = 'pneus_vieux';

    const newTicket: Signalement = {
      id: generatedId,
      type: newTicketType,
      description: newTicketDesc || "Dépôt sauvage d'ordures repéré obstruant la voie publique.",
      gravite: 'urgent',
      localisation: newTicketLocalisation,
      commune: newTicketCommune,
      coordonnees: coords,
      signaleur: "Signalement Automatique",
      photoType,
      tempsEcoule: "À l'instant",
      createdAt: new Date().toISOString()
    };

    setSignalements(prev => [newTicket, ...prev]);
    
    // Update commune performance downward since a new alert appeared!
    setCommunesPerf(prev => prev.map(c => {
      if (c.nom === newTicketCommune) {
        return { ...c, realise: Math.max(30, c.realise - 2), tendance: c.tendance - 1 };
      }
      return c;
    }));

    addNotification('alert', `🚨 URGENCE: Nouveau signalement ${generatedId} (${newTicketType}) reçu à ${newTicketCommune}.`);
    
    // Reset forms and close
    setNewTicketLocalisation('');
    setNewTicketDesc('');
    setIsNewTicketModalOpen(false);
  };

  // Filter systems on trucks & tickets based on top-bar lookup
  const filteredCamions = useMemo(() => {
    return camions.filter(c => {
      const q = searchQuery.toLowerCase();
      return (
        c.matricule.toLowerCase().includes(q) ||
        c.nomChauffeur.toLowerCase().includes(q) ||
        c.commune.toLowerCase().includes(q) ||
        c.id.toString() === q
      );
    });
  }, [camions, searchQuery]);

  const filteredTickets = useMemo(() => {
    return signalements.filter(s => {
      const q = searchQuery.toLowerCase();
      return (
        s.id.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q) ||
        s.localisation.toLowerCase().includes(q) ||
        s.commune.toLowerCase().includes(q)
      );
    });
  }, [signalements, searchQuery]);

  // Derived KPI aggregates
  const activeTrucksCount = camions.filter(c => c.statut === 'actif').length;
  const urgentCount = signalements.filter(s => s.gravite === 'urgent' && !s.assignedTruckId).length;
  const idleActiveTrucks = camions.filter(c => c.statut === 'actif' && !c.targetCoordonnees);

  // Quick helper reset mock dataset
  const handleResetWorkspace = () => {
    setCamions(camionsInitiaux);
    setSignalements(
      signalementsInitiaux.map(s => {
        const offsetMin = s.id === "WA-2024-0847" ? 12 : s.id === "WA-2024-2019" ? 24 : s.id === "WA-2024-1144" ? 45 : 60;
        const freshCreatedAt = new Date(Date.now() - offsetMin * 60 * 1000).toISOString();
        return {
          ...s,
          createdAt: freshCreatedAt,
          tempsEcoule: getRelativeTime(freshCreatedAt)
        };
      })
    );
    setCommunesPerf(communesPerformanceInitiales);
    setCompletedRounds(8);
    setTotalRounds(12);
    setHouseholdsServed(12450);

    // clear selected elements
    setSelectedCamion(null);
    setSelectedSignalement(null);

    addNotification('info', "♻️ SYSTÈME RÉINITIALISÉ: Données mock d'aujourd'hui restaurées.");
  };

  // Redirection / Routing Rules
  if (!isAuthenticated) {
    if (currentPath === '/signup') {
      return (
        <SignupPage 
          onSuccess={(email) => {
            // Log in the user but mark onboarding as pending
            sessionStorage.setItem('wastealert_authenticated', 'true');
            setIsAuthenticated(true);
            setIsOnboarded(false);
            setOnboardingCompleted(false);
            updateUser({ email, firstName: '', lastName: '', phone: '', company: '', zones: [] });
            navigateTo('/onboarding');
          }}
          onNavigateToLogin={() => navigateTo('/login')}
        />
      );
    }
    
    // Default to /login
    return (
      <LoginPageWrapper 
        onLoginSuccess={() => {
          sessionStorage.setItem('wastealert_authenticated', 'true');
          setIsAuthenticated(true);
          setIsOnboarded(true); // Default users (e.g. dispatcher@ecoeburnie.ci) are pre-onboarded
          setOnboardingCompleted(true);
          navigateTo('/');
        }}
        onNavigateToSignup={() => navigateTo('/signup')}
      />
    );
  }

  // Authenticated users who are NOT onboarded (e.g. fresh sign up) MUST go through Onboarding wizard
  if (!isOnboarded) {
    return (
      <OnboardingPage 
        onComplete={() => {
          setIsOnboarded(true);
          setOnboardingCompleted(true);
          navigateTo('/');
        }}
        onCancel={() => {
          // Log out and clear
          sessionStorage.removeItem('wastealert_authenticated');
          setIsAuthenticated(false);
          navigateTo('/login');
        }}
      />
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans antialiased text-slate-800">
      
      {/* 1. LEFT SIDEBAR */}
      <Sidebar 
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          setActiveKpiFilter(null);
        }}
        urgentCount={urgentCount}
        onLogout={() => setIsLogoutModalOpen(true)}
        user={user}
        initials={initials}
      />

      {/* Primary Workspace container */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* 2. TOPBAR */}
        <Topbar 
          currentTab={currentTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNewTicketModal={() => setIsNewTicketModalOpen(true)}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
          user={user}
          initials={initials}
          onLogout={() => setIsLogoutModalOpen(true)}
          onNavigate={(tab) => setCurrentTab(tab)}
        />

        {/* Content canvas - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {currentTab === 'settings' ? (
            <MonComptePage 
              onBackToDashboard={() => setCurrentTab('dashboard')} 
              onTabChange={(tab) => setCurrentTab(tab)}
            />
          ) : (
            <>
              {/* Personalized Greetings header banner for active operator */}
              {currentTab === 'dashboard' && <PersonalizedHeader user={user} />}

              {/* Main header block */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                    {currentTab === 'dashboard' ? "Vue d'ensemble" : 
                     currentTab === 'flotte' ? "Gestion de la flotte" : 
                     currentTab === 'planning' ? "Quarts et Quotas" : 
                     currentTab === 'alerts' ? "Signalements Citoyens" : "Espace Opérations"}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-wide">
                    {formatFrenchDate(time)}
                  </p>
                </div>

                <div className="flex gap-2 items-center">
                  {/* Simulation Toggle speed button */}
                  <button
                    onClick={() => {
                      setIsSimulationActive(!isSimulationActive);
                      addNotification('info', `Simulation ${!isSimulationActive ? 'REACTIVE' : 'DESACTIVEE'}`);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSimulationActive ? 'bg-amber-100 text-amber-850 hover:bg-amber-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {isSimulationActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isSimulationActive ? "Pause Flux" : "Démarrer Flux Sim."}</span>
                  </button>

                  <button 
                    onClick={handleResetWorkspace}
                    title="Actualiser les statistiques"
                    className="p-2 bg-white hover:bg-slate-50 text-slate-600 rounded-lg border border-slate-150 transition active:scale-95"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>

                  <button 
                    onClick={() => {
                      addNotification('success', "📊 EXPORT: Un fichier CSV avec le statut de la flotte a été téléchargé.");
                      alert("Rapport Exporté avec succès ! Format: CSV - WasteAlert_Abidjan_ECO_Eburnie.csv");
                    }}
                    className="bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 transition flex items-center gap-1.5"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Exporter</span>
                  </button>
                </div>
              </div>

              {/* Render Dashboard Layout or subpages */}
              {currentTab === 'dashboard' ? (
                <>
                  {/* 4 KPI CARDS */}
                  <KpiCards 
                    activeTrucks={activeTrucksCount}
                    totalTrucks={camions.length}
                    completedRounds={completedRounds}
                    totalRounds={totalRounds}
                    urgentTicketsCount={urgentCount}
                    householdsServed={householdsServed}
                    onCardClick={(type) => setActiveKpiFilter(activeKpiFilter === type ? null : type)}
                    activeFilter={activeKpiFilter}
                  />

                  {activeKpiFilter && (
                    <div className="bg-emerald-50 rounded-lg p-3 text-xs text-brand-green font-bold flex items-center justify-between border-l-4 border-l-brand-green shadow-xs">
                      <span>Filtrage actif sur : {activeKpiFilter === 'trucks' ? 'Camions' : activeKpiFilter === 'rounds' ? 'Tournées complétées' : activeKpiFilter === 'urgents' ? 'Signalements' : 'Ménages'}.</span>
                      <button onClick={() => setActiveKpiFilter(null)} className="text-slate-500 font-bold hover:text-slate-800">×</button>
                    </div>
                  )}

                  {/* TWO COLUMNS MAP + TICKETS */}
                  <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">
                    
                    {/* Left Column (60%, 6 cols in xl) */}
                    <div className="xl:col-span-6 space-y-4">
                      <MapAbidjan 
                        camions={filteredCamions}
                        signalements={filteredTickets}
                        onSelectCamion={setSelectedCamion}
                        onSelectSignalement={setSelectedSignalement}
                        selectedCamion={selectedCamion}
                        selectedSignalement={selectedSignalement}
                        onQuickAssign={(tick) => handleDispatchAssign(tick.id, idleActiveTrucks[0]?.id || 1)}
                      />
                    </div>

                    {/* Right Column (40%, 4 cols in xl) */}
                    <div className="xl:col-span-4 space-y-4">
                      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-slate-805 text-sm md:text-base">Signalements Urgents ({urgentCount})</h3>
                          <p className="text-xs text-brand-muted">Dispatch rapide vers la flotte</p>
                        </div>
                        <button 
                          onClick={() => setCurrentTab('alerts')}
                          className="text-xs font-bold text-brand-green hover:hover:text-emerald-805"
                        >
                          Voir tous
                        </button>
                      </div>

                      <AlertsManager 
                        tickets={filteredTickets.filter(s => s.gravite === 'urgent')}
                        idleTrucks={idleActiveTrucks}
                        onDispatchAssign={handleDispatchAssign}
                        onSelectTicket={setSelectedSignalement}
                        selectedTicket={selectedSignalement}
                        compactMode={true}
                      />
                    </div>

                  </div>

                  {/* D) Performance de la semaine */}
                  <PerformanceSection 
                    communes={communesPerf}
                    onSelectCommune={(communeName) => {
                      setSearchQuery(communeName || '');
                      addNotification('info', `Filtre géographique : ${communeName || 'Toutes les communes'}`);
                    }}
                    selectedCommune={searchQuery}
                  />
                </>
              ) : currentTab === 'flotte' ? (
                <FleetManager 
                  camions={filteredCamions}
                  onSelectCamion={(cam) => {
                    setSelectedCamion(cam);
                    setCurrentTab('dashboard');
                  }}
                  onUpdateTruckStatus={handleUpdateTruckStatus}
                  onRefreshFuel={handleRefreshFuel}
                />
              ) : currentTab === 'planning' ? (
                <SchedulePlan camions={camions} />
              ) : currentTab === 'alerts' ? (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  <div className="xl:col-span-2">
                    <AlertsManager 
                      tickets={filteredTickets}
                      idleTrucks={idleActiveTrucks}
                      onDispatchAssign={handleDispatchAssign}
                      onSelectTicket={setSelectedSignalement}
                      selectedTicket={selectedSignalement}
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-850">
                      <h4 className="font-bold text-xs uppercase text-slate-205 mb-2.5">Instructions Alerte Eco Eburnie</h4>
                      <ul className="space-y-2 text-[11px] text-slate-350 list-disc list-inside">
                        <li>Un signalement passe de <span className="text-red-400 font-bold">URGENT</span> à <span className="text-emerald-400 font-bold">PRIS EN CHARGE</span> dès l'assignation d'un camion.</li>
                        <li>Le camion s'oriente immédiatement vers le signalement sur la carte interactive d'Abidjan pour collecter le bac.</li>
                        <li>Secteurs prioritaires : Marcory & Cocody (Période haute).</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-8 text-center max-w-lg mx-auto">
                  <CheckCircle className="w-12 h-12 text-brand-green/70 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-800 text-lg">Module en cours de d'initialisation</h3>
                  <p className="text-xs text-brand-muted mt-2">Le dispatcher ECO Eburnie gère activement la flotte depuis le tableau de bord principal.</p>
                  <button 
                    onClick={() => setCurrentTab('dashboard')}
                    className="mt-4 bg-brand-green text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition"
                  >
                    Retour dashboard
                  </button>
                </div>
              )}
            </>
          )}

        </div>

        {/* Outer Minimal Footer with software info */}
        <footer className="h-10 bg-white border-t border-slate-100 px-6 flex items-center justify-between text-[10px] text-brand-muted font-semibold z-20">
          <span>WasteAlert CI © 2026 Abidjan. Tous droits réservés.</span>
          <span>Opérateur connecté : ECO Eburnie SA (Dispatcher_Abidjan_04)</span>
        </footer>

      </main>

      {/* MODAL: REPORT A NEW DITTY ALERT */}
      {isNewTicketModalOpen && (
        <div id="new-alert-modal-container" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 border border-slate-100 mx-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="font-black text-slate-850 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                Dépôt de Signalement Citoyen
              </h3>
              <button 
                onClick={() => setIsNewTicketModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewTicket} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-slate-655 font-bold mb-1.5 uppercase tracking-wide">Type d'obstruction :</label>
                <select
                  value={newTicketType}
                  onChange={(e) => setNewTicketType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-750 px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-green"
                >
                  <option value="Bac plein">🗑️ Bac plein débordant</option>
                  <option value="Décharge sauvage">🚮 Décharge sauvage d'ordures</option>
                  <option value="Encombrants">🧱 Gravats / Encombrants industriels</option>
                  <option value="Dépôt sauvage">🛞 Pneus ou métaux usagés</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-655 font-bold mb-1.5 uppercase tracking-wide font-sans">Commune d'Abidjan :</label>
                <select
                  value={newTicketCommune}
                  onChange={(e) => setNewTicketCommune(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-202 text-slate-750 px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-green"
                >
                  <option value="Cocody">Cocody</option>
                  <option value="Marcory">Marcory</option>
                  <option value="Yopougon">Yopougon</option>
                  <option value="Abobo">Abobo</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-655 font-bold mb-1.5 uppercase tracking-wide">Adresse précise :</label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Riviera 3, face pharmacie de l'Ivoirien"
                  value={newTicketLocalisation}
                  onChange={(e) => setNewTicketLocalisation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-750 px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-green placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-slate-655 font-bold mb-1.5 uppercase tracking-wide">Description / Notes régie :</label>
                <textarea
                  rows={3}
                  placeholder="Indiques ici les détails d'accès pour les camions de gabarit moyen ou lourds..."
                  value={newTicketDesc}
                  onChange={(e) => setNewTicketDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-205 text-slate-750 px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-green placeholder:text-slate-400"
                />
              </div>

              <div className="pt-3 border-t border-slate-50 flex gap-2">
                <button
                  type="submit"
                  className="w-full bg-brand-green hover:bg-emerald-700 text-white font-bold py-2 rounded-lg transition"
                >
                  📡 Publier l'Alerte au Dispatch
                </button>
                <button
                  type="button"
                  onClick={() => setIsNewTicketModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 rounded-lg transition"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: LOGOUT CONFIRMATION */}
      {isLogoutModalOpen && (
        <div id="logout-confirm-container" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border border-slate-100 mx-4 text-center">
            <h3 className="font-black text-slate-800 text-base mb-2">Confirmer la déconnexion ?</h3>
            <p className="text-xs text-brand-muted leading-relaxed mb-5">
              Êtes-vous certain de vouloir fermer l'espace opérateur de WasteAlert CI ? Les camions de collecte ECO Eburnie continueront leur service conformément au planning.
            </p>
            <div className="flex gap-2 justify-center text-xs font-bold">
              <button 
                onClick={() => {
                  setIsLogoutModalOpen(false);
                  logout();
                  navigateTo('/login');
                }}
                className="bg-rose-650 bg-rose-600 hover:bg-rose-750 text-white px-5 py-2 rounded-lg transition"
              >
                Oui, Déconnexion
              </button>
              <button 
                onClick={() => setIsLogoutModalOpen(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-lg transition"
              >
                Rester connecté
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating alert toast container */}
      <ToastContainer />

    </div>
  );
}
