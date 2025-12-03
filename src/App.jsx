import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  MapPin, 
  AlertTriangle, 
  Activity, 
  Home, 
  ChevronRight, 
  Info, 
  Phone, 
  ShieldAlert, 
  X,
  Search
} from 'lucide-react';

// --- Static Data (Mock Database) ---
const INITIAL_INSECT_DB = [
  {
    name: "Mosquito",
    scientificName: "Culicidae",
    severity: "Low",
    description: "Common flying insect. Bites result in itchy, red bumps.",
    symptoms: ["Itching", "Red bump", "Mild swelling"],
    firstAid: [
      "Wash with soap and water.",
      "Apply ice pack for 10 minutes.",
      "Apply anti-itch cream or calamine lotion.",
      "Avoid scratching to prevent infection."
    ],
    medicalAdvice: "Seek care if you experience fever, body aches, or signs of Dengue/Malaria.",
    color: "bg-blue-100 text-blue-800"
  },
  {
    name: "Deer Tick",
    scientificName: "Ixodes scapularis",
    severity: "High",
    description: "Small arachnid found in woods. Can transmit Lyme disease.",
    symptoms: ["Bullseye rash", "Fever", "Fatigue", "Muscle aches"],
    firstAid: [
      "Remove tick immediately with fine-tipped tweezers.",
      "Pull upward with steady, even pressure.",
      "Clean bite area with rubbing alcohol or soap.",
      "Save the tick in a sealed bag/jar if possible."
    ],
    medicalAdvice: "IMMEDIATE medical attention required to test for Lyme disease.",
    color: "bg-red-100 text-red-800"
  },
  {
    name: "Brown Recluse Spider",
    scientificName: "Loxosceles reclusa",
    severity: "Critical",
    description: "Venomous spider. Bite may be painless initially but becomes necrotic.",
    symptoms: ["Reddened skin followed by a blister", "Pain increases over 2-8 hours", "Open sore (ulcer)", "Fever"],
    firstAid: [
      "Clean wound with soap and water.",
      "Elevate the area.",
      "Apply cool compress (not ice directly).",
      "Do NOT apply heat."
    ],
    medicalAdvice: "Go to Emergency Room immediately. Bring the spider if safely possible.",
    color: "bg-purple-100 text-purple-800"
  },
  {
    name: "Bed Bug",
    scientificName: "Cimex lectularius",
    severity: "Low",
    description: "Small parasites that bite sleeping humans. Bites often appear in lines.",
    symptoms: ["Itchy welts", "Cluster of bites", "Small blood spots on sheets"],
    firstAid: [
      "Wash bites with soap and water.",
      "Apply corticosteroid cream.",
      "Take oral antihistamine for itching."
    ],
    medicalAdvice: "Consult a dermatologist if allergic reaction occurs. Contact pest control.",
    color: "bg-orange-100 text-orange-800"
  },
  {
    name: "Honey Bee",
    scientificName: "Apis mellifera",
    severity: "Moderate",
    description: "Flying insect with a stinger. Risk of anaphylaxis if allergic.",
    symptoms: ["Sharp pain", "Swelling", "Redness", "Warmth"],
    firstAid: [
      "Remove stinger immediately by scraping (don't pinch).",
      "Wash with soap and water.",
      "Apply cold pack.",
      "Take pain reliever."
    ],
    medicalAdvice: "Call emergency services if breathing is difficult or tongue swells (Anaphylaxis).",
    color: "bg-yellow-100 text-yellow-800"
  }
];

export default function App() {
  // State
  const [currentView, setCurrentView] = useState('home'); // home, camera, result, doctors
  const [scanResult, setScanResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recentScans, setRecentScans] = useState([]);
  
  // Initialize Mock Data
  useEffect(() => {
    // Load from localStorage if available, otherwise empty array
    const savedScans = localStorage.getItem('biteguard_local_scans');
    if (savedScans) {
      setRecentScans(JSON.parse(savedScans));
    }
  }, []);

  // --- Mock Logic ---

  const saveScan = (insectData) => {
    const newScan = {
      id: Date.now().toString(), // Simple unique ID
      insectName: insectData.name,
      severity: insectData.severity,
      timestamp: new Date().toISOString(),
      insectData: insectData
    };

    const updatedScans = [newScan, ...recentScans];
    setRecentScans(updatedScans);
    localStorage.setItem('biteguard_local_scans', JSON.stringify(updatedScans));
  };

  const handleSimulateScan = (file) => {
    setIsAnalyzing(true);
    setCurrentView('camera');

    // Simulate AI processing delay (2.5 seconds)
    setTimeout(() => {
      // Randomly pick an insect to simulate "Identification"
      const randomInsect = INITIAL_INSECT_DB[Math.floor(Math.random() * INITIAL_INSECT_DB.length)];
      
      const result = {
        ...randomInsect,
        imagePreview: file ? URL.createObjectURL(file) : null
      };

      setScanResult(result);
      saveScan(result); // Save to local state/storage
      setIsAnalyzing(false);
      setCurrentView('result');
    }, 2500);
  };

  // --- Views ---

  const HomeView = () => (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-emerald-600 p-6 rounded-b-3xl shadow-lg z-10">
        <div className="flex justify-between items-center text-white mb-6">
          <div>
            <h1 className="text-2xl font-bold">BiteGuard.ai</h1>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <ShieldAlert size={20} />
          </div>
        </div>

        {/* Hero Action */}
        <div className="bg-white rounded-2xl p-4 shadow-xl flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-3 text-emerald-600">
            <Camera size={32} />
          </div>
          <h2 className="text-gray-800 font-semibold text-lg">New Bite Incident?</h2>
          <p className="text-gray-500 text-xs mb-4 px-4">Instant identification & severity assessment.</p>
          <label className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl cursor-pointer transition-colors shadow-md flex items-center justify-center gap-2">
            <Camera size={18} />
            <span>Scan Bite Now</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={(e) => {
                if(e.target.files[0]) handleSimulateScan(e.target.files[0]);
              }}
            />
          </label>
        </div>
      </div>

      {/* Recent History */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">Recent History</h3>
          {recentScans.length > 0 && (
            <button 
              onClick={() => {
                setRecentScans([]);
                localStorage.removeItem('biteguard_local_scans');
              }}
              className="text-red-400 text-xs font-medium hover:text-red-600"
            >
              Clear
            </button>
          )}
        </div>

        {recentScans.length === 0 ? (
          <div className="text-center py-10 text-gray-400 bg-white rounded-xl border border-dashed border-gray-300">
            <Activity className="mx-auto mb-2 opacity-50" />
            <p>No scans yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentScans.map((scan) => (
              <div key={scan.id} onClick={() => { setScanResult(scan.insectData); setCurrentView('result'); }} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${scan.insectData?.severity === 'Critical' || scan.insectData?.severity === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                  <AlertTriangle size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{scan.insectName}</h4>
                  <p className="text-xs text-gray-500">
                     Severity: <span className={scan.severity === 'High' || scan.severity === 'Critical' ? 'text-red-500 font-bold' : 'text-green-600'}>{scan.severity}</span>
                  </p>
                </div>
                <ChevronRight size={18} className="text-gray-400" />
              </div>
            ))}
          </div>
        )}

        {/* Educational Card */}
        <div className="mt-6 bg-indigo-50 p-4 rounded-xl border border-indigo-100">
          <div className="flex gap-3">
            <Info className="text-indigo-600 shrink-0" />
            <div>
              <h4 className="font-bold text-indigo-900 text-sm">Did you know?</h4>
              <p className="text-indigo-700 text-xs mt-1">
                This is a mock application. No real images are sent to a server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CameraSimulationView = () => (
    <div className="flex flex-col h-full bg-black relative">
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        {isAnalyzing ? (
          <div className="text-center space-y-4">
            <div className="w-20 h-20 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <div className="bg-black/50 backdrop-blur-md px-6 py-2 rounded-full">
              <p className="text-emerald-400 font-mono animate-pulse">Analyzing Pattern...</p>
            </div>
            <div className="text-white/60 text-xs max-w-[200px] mx-auto text-center">
              Simulating AI Analysis...
            </div>
          </div>
        ) : (
          <p className="text-white">Ready</p>
        )}
      </div>
      {/* Fake camera UI */}
      <div className="absolute top-0 left-0 right-0 p-4 z-30 flex justify-between">
        <X className="text-white drop-shadow-lg cursor-pointer" onClick={() => setCurrentView('home')} />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-30 flex items-center justify-center">
        <div className="text-white/50 text-sm mb-8">Processing Image...</div>
      </div>
    </div>
  );

  const ResultView = () => {
    if (!scanResult) return null;

    const isUrgent = scanResult.severity === 'High' || scanResult.severity === 'Critical';

    return (
      <div className="flex flex-col h-full bg-slate-50 overflow-y-auto pb-20">
        {/* Top Image Area */}
        <div className="relative h-64 bg-slate-200">
          {scanResult.imagePreview ? (
            <img src={scanResult.imagePreview} className="w-full h-full object-cover" alt="Bite" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-800 text-white">
              <span className="text-sm">Analysis Visualization</span>
            </div>
          )}
          <div className="absolute top-4 left-4" onClick={() => setCurrentView('home')}>
             <div className="w-8 h-8 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white cursor-pointer">
               <ChevronRight className="rotate-180" size={20} />
             </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20">
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 uppercase tracking-wide ${isUrgent ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
              Severity: {scanResult.severity}
            </div>
            <h1 className="text-3xl font-bold text-white mb-1">{scanResult.name}</h1>
            <p className="text-white/80 text-sm italic">{scanResult.scientificName}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Action Alert */}
          {isUrgent && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-pulse">
              <div className="flex gap-3">
                <AlertTriangle className="text-red-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-red-800">Seek Medical Attention</h3>
                  <p className="text-sm text-red-700 mt-1">{scanResult.medicalAdvice}</p>
                  <button onClick={() => setCurrentView('doctors')} className="mt-3 bg-red-600 text-white text-xs px-4 py-2 rounded-lg font-bold">
                    Find Doctors Nearby
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* First Aid */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
              <Activity className="text-emerald-500" size={18} />
              Immediate First Aid
            </h3>
            <ul className="space-y-3">
              {scanResult.firstAid?.map((step, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 text-xs font-bold">
                    {idx + 1}
                  </div>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Symptoms to Watch */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-gray-800 mb-3">Symptoms to Watch</h3>
            <div className="flex flex-wrap gap-2">
              {scanResult.symptoms?.map((sym, idx) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                  {sym}
                </span>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
               <button className="w-full py-2 text-indigo-600 text-sm font-semibold hover:bg-indigo-50 rounded-lg transition-colors">
                 + Log Symptoms to Tracker
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DoctorsView = () => {
    // Mock Doctor Data
    const doctors = [
      { id: 1, name: "Dr. Sarah Chen", specialty: "Dermatologist", dist: "0.8 km", rating: 4.9, available: true },
      { id: 2, name: "City General ER", specialty: "Emergency Care", dist: "1.2 km", rating: 4.5, available: true },
      { id: 3, name: "Dr. James Wilson", specialty: "General Practitioner", dist: "2.5 km", rating: 4.7, available: false },
    ];

    return (
      <div className="flex flex-col h-full bg-slate-50">
        <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 rounded-full">
              <ChevronRight className="rotate-180 text-gray-600" size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Nearby Care</h1>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search specialists..." 
              className="w-full bg-slate-100 py-2.5 pl-10 pr-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex justify-between items-end px-1">
             <h2 className="font-bold text-gray-700">Recommended for Bites</h2>
             <span className="text-xs text-emerald-600 font-medium cursor-pointer">View Map</span>
          </div>

          {doctors.map(doc => (
            <div key={doc.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex gap-4">
              <div className="w-16 h-16 bg-slate-200 rounded-lg overflow-hidden shrink-0">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${doc.name}`} alt="doc" className="w-full h-full bg-indigo-50" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800">{doc.name}</h3>
                  <span className="flex items-center text-xs font-bold text-amber-500">
                    ★ {doc.rating}
                  </span>
                </div>
                <p className="text-xs text-emerald-600 font-medium mb-1">{doc.specialty}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <MapPin size={12} /> {doc.dist} away
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-emerald-600 text-white text-xs py-2 rounded-lg font-medium hover:bg-emerald-700">
                    Book Visit
                  </button>
                  <button className="w-10 flex items-center justify-center border border-slate-200 rounded-lg text-emerald-600 hover:bg-emerald-50">
                    <Phone size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-6 bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-3">
             <AlertTriangle className="text-orange-500 shrink-0" />
             <div>
               <h4 className="text-orange-800 font-bold text-sm">Emergency?</h4>
               <p className="text-orange-700 text-xs mt-1">If you experience trouble breathing, call 911 (or local emergency) immediately.</p>
             </div>
          </div>
        </div>
      </div>
    );
  };

  const Navigation = () => (
    <div className="h-20 bg-white border-t border-slate-200 flex justify-around items-center px-2 pb-2">
      <button 
        onClick={() => setCurrentView('home')}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${currentView === 'home' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <Home size={24} />
        <span className="text-[10px] font-medium">Home</span>
      </button>
      
      <button 
        onClick={() => document.getElementById('camera-trigger').click()}
        className="flex flex-col items-center justify-center -mt-8"
      >
        <div className="w-14 h-14 bg-emerald-600 rounded-full shadow-lg shadow-emerald-200 flex items-center justify-center text-white hover:scale-105 transition-transform">
          <Camera size={24} />
        </div>
        <span className="text-[10px] font-medium text-emerald-600 mt-1">Scan</span>
        {/* Hidden trigger for nav button */}
        <input 
          id="camera-trigger"
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={(e) => {
            if(e.target.files[0]) handleSimulateScan(e.target.files[0]);
          }}
        />
      </button>

      <button 
        onClick={() => setCurrentView('doctors')}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${currentView === 'doctors' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <MapPin size={24} />
        <span className="text-[10px] font-medium">Care</span>
      </button>
    </div>
  );

  return (
    <div className="max-w-md mx-auto h-[100vh] bg-white shadow-2xl overflow-hidden flex flex-col font-sans">
      <div className="flex-1 relative overflow-hidden">
        {currentView === 'home' && <HomeView />}
        {currentView === 'camera' && <CameraSimulationView />}
        {currentView === 'result' && <ResultView />}
        {currentView === 'doctors' && <DoctorsView />}
      </div>
      
      {/* Show Nav unless in immersive camera/result modes */}
      {currentView !== 'camera' && currentView !== 'result' && <Navigation />}
    </div>
  );
}