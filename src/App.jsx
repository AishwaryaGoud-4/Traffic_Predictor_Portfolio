import React from 'react';

const BoxCard = ({ children, className = "" }) => (
  <div className={`rounded-xl bg-white shadow-[0_4px_20px_rgb(0,0,0,0.08)] transition-shadow p-6 ${className}`}>
    {children}
  </div>
);

const SectionHeader = ({ title }) => (
  <div className="flex items-center gap-4 mb-8">
    <div className="h-1 w-8 bg-blue-600 rounded"></div>
    <h2 className="text-lg md:text-xl font-bold text-blue-700 uppercase tracking-widest">{title}</h2>
    <div className="h-0.5 flex-1 bg-gradient-to-r from-blue-100 to-transparent"></div>
  </div>
);

const StatCard = ({ icon, count, label }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl p-4 sm:p-5 bg-white shadow-md hover:shadow-[0_10px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 text-center h-full group cursor-default">
    <div className="text-3xl sm:text-4xl flex-shrink-0 leading-none group-hover:scale-125 transition-transform duration-500">{icon}</div>
    <div className="w-full flex-1 flex flex-col justify-center">
      <div className="text-xl sm:text-2xl font-extrabold text-blue-900 leading-tight">{count}</div>
      <div className="text-[10px] sm:text-[11px] text-gray-500 uppercase tracking-widest font-bold mt-1 leading-snug">{label}</div>
    </div>
  </div>
);

const ArchitectureLayer = ({ title, bgClass = "bg-blue-50/50", children }) => (
  <div className={`rounded-xl p-6 ${bgClass} mb-4 shadow-inner`}>
    <h3 className="text-sm font-extrabold text-blue-900 uppercase tracking-widest mb-5">{title}</h3>
    {children}
  </div>
);

const APIEndpointLayer = ({ title, endpoints }) => (
  <div className="flex-1">
    <h4 className="text-sm font-extrabold text-gray-800 mb-4 tracking-wide uppercase">{title}</h4>
    <div className="space-y-2.5 font-mono text-sm">
      {endpoints.map((ep, i) => (
        <div key={i} className="flex gap-4 text-gray-600 items-center bg-gray-50 px-3 py-2 rounded shadow-sm">
          <span className={`w-12 font-bold ${ep.method === 'GET' ? 'text-green-600' : ep.method === 'POST' ? 'text-blue-600' : ep.method === 'PUT' ? 'text-orange-600' : 'text-red-600'}`}>{ep.method}</span>
          <span>{ep.path}</span>
        </div>
      ))}
    </div>
  </div>
);

const UseCaseBox = ({ role, icon, colorClass, cases }) => (
  <div className="flex gap-4 md:gap-8 mb-8">
    <div className="flex flex-col items-center z-10 w-20">
      <div className={`w-16 h-16 rounded-full ${colorClass} bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-3xl font-extrabold mb-3 shadow-[0_8px_20px_rgb(0,0,0,0.15)] ring-4 ring-white`}>
        {icon}
      </div>
      <span className="text-xs md:text-sm font-extrabold text-blue-900 uppercase tracking-widest text-center">{role}</span>
    </div>
    <div className="flex-1 space-y-4 relative border-l-[3px] border-dashed border-blue-200 pl-8 md:pl-12 pb-4">
      {cases.map((c, i) => (
        <div key={i} className="relative group">
          {/* Visual Connector Line */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-8 md:-left-12 w-8 md:w-12 border-t-[3px] border-dashed border-blue-200 transition-colors duration-300 group-hover:border-blue-400"></div>
          
          <div className="bg-white border border-gray-100 rounded-full px-6 py-4 text-sm md:text-base font-bold text-gray-700 text-center shadow-[0_4px_15px_rgb(0,0,0,0.06)] hover:shadow-[0_12px_25px_rgb(0,0,0,0.12)] hover:text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 cursor-default">
            {c}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ImageCard = ({ title, src, index }) => (
  <div 
    className="relative group overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] animate-fadeIn transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_15px_35px_rgb(0,0,0,0.15)]" 
    style={{ animationDelay: `${(index % 9) * 100}ms`, animationFillMode: 'both' }}
  >
    <div className="bg-gradient-to-r from-blue-700 to-blue-600 px-5 py-4 flex items-center gap-4">
      <div className="bg-white text-blue-800 font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-md">
        {index + 1}
      </div>
      <h3 className="text-base font-bold text-white tracking-widest uppercase">{title}</h3>
    </div>
    <div className="bg-gray-50 flex justify-center items-center relative overflow-hidden py-8 px-6">
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300 z-10 pointer-events-none"></div>
      <img 
        src={src} 
        alt={title} 
        className="w-auto h-auto max-h-64 object-contain shadow-[0_4px_15px_rgb(0,0,0,0.06)] rounded-lg transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:shadow-[0_12px_35px_rgb(0,0,0,0.15)] relative z-0" 
        loading="lazy" 
      />
    </div>
  </div>
);

export default function App() {
  const images = [
    { title: "Login Screen", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792403/photo_2026-04-21_22-33-41_klecrm.jpg" },
    { title: "Login Screen (Filled)", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792889/photo_2026-04-21_23-04-02_hsdvdt.jpg" },
    { title: "Registration Screen", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792889/photo_2026-04-21_23-03-46_pr0l8a.jpg" },
    { title: "Registration Process", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792889/photo_2026-04-21_23-03-56_gevd5m.jpg" },
    { title: "Home Dashboard", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792403/photo_2026-04-21_22-33-54_v4zfc2.jpg" },
    { title: "Home Dashboard (Active Input)", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776795973/photo_2026-04-21_23-55-31_guz81e.jpg" },
    { title: "Global Traffic Data", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792403/photo_2026-04-21_22-34-19_zeexzw.jpg" },
    { title: "Analytics Overview", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792403/photo_2026-04-21_22-34-11_zxz8v2.jpg" },
    { title: "User History Logs", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792403/photo_2026-04-21_22-34-25_bixixv.jpg" },
    { title: "Profile Management", src: "https://res.cloudinary.com/dstypxe4o/image/upload/v1776792403/photo_2026-04-21_22-34-30_erkdvp.jpg" }
  ];

  return (
    <div className="min-h-screen bg-[#fafbfc] text-gray-800 font-sans p-6 md:p-10 leading-relaxed">
      {/* Header */}
      <header className="mb-16 border-b border-gray-200 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="flex items-center gap-5">
          <div className="bg-blue-600 text-white font-extrabold px-4 py-2 rounded-lg text-lg shadow-lg">TP</div>
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 leading-tight tracking-tight mb-1">Traffic Predictor System</h1>
            <p className="text-gray-500 font-semibold tracking-wider text-base">Full Stack Application - Prototype & Wireframes</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-gray-500 font-extrabold uppercase mr-2 tracking-widest animate-pulse">Tech Stack</span>
          <span className="text-sm shadow-sm text-blue-700 bg-white px-3 py-1.5 rounded-full font-bold transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-default">React</span>
          <span className="text-sm shadow-sm text-green-700 bg-white px-3 py-1.5 rounded-full font-bold transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-default">Node.js</span>
          <span className="text-sm shadow-sm text-emerald-700 bg-white px-3 py-1.5 rounded-full font-bold transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-default">MongoDB</span>
          <span className="text-sm shadow-sm text-purple-700 bg-white px-3 py-1.5 rounded-full font-bold transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-default">JWT Auth</span>
          <span className="text-sm shadow-sm text-orange-700 bg-white px-3 py-1.5 rounded-full font-bold transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-default">Axios</span>
        </div>
      </header>

      {/* Main Structure Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 mb-20">
        
        {/* Left Column */}
        <div className="xl:col-span-7 flex flex-col gap-10">
          
          {/* PROJECT OVERVIEW */}
          <section>
            <SectionHeader title="Project Overview" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 animate-fadeIn">
              <StatCard icon="👤" count="1" label="User Roles" />
              <StatCard icon="🔗" count="12" label="REST APIs" />
              <StatCard icon="🗄️" count="1" label="Database" />
              <StatCard icon="📦" count="5" label="Modules" />
              <StatCard icon="🗺️" count="Live" label="Map Integration" />
              <StatCard icon="🧠" count="1" label="Algorithm" />
              <StatCard icon="🔐" count="JWT" label="Auth Type" />
              <StatCard icon="⚡" count="99%" label="Uptime Goal" />
              <StatCard icon="🚦" count="Smart" label="Traffic System" />
              <StatCard icon="🌐" count="Cloud" label="Hosting" />
              <StatCard icon="📱" count="Yes" label="Responsive" />
              <StatCard icon="🛡️" count="Bcrypt" label="Encryption" />
            </div>
          </section>

          {/* SYSTEM ARCHITECTURE */}
          <section>
            <SectionHeader title="System Architecture" />
            <BoxCard className="animate-fadeIn" style={{ animationDelay: '100ms' }}>
              <ArchitectureLayer title="Client Layer" bgClass="bg-blue-50/40">
                <div className="flex justify-center">
                  <div className="text-center bg-white px-8 py-5 rounded-xl shadow-md w-80 hover:shadow-lg transition-shadow">
                    <div className="text-base font-extrabold text-blue-900 mb-2 tracking-wide">🚘 Traffic Predictor Portal</div>
                    <div className="text-sm text-cyan-600 font-bold uppercase tracking-wider">React + Tailwind + Leaflet</div>
                  </div>
                </div>
              </ArchitectureLayer>
              
              <div className="flex justify-center my-3 text-purple-400 text-xl font-bold">↕</div>

              <ArchitectureLayer title="" bgClass="bg-purple-50/40">
                <div className="text-center text-base font-extrabold text-purple-800 tracking-wide">
                  🔒 API Gateway & Auth Middleware (JWT / Express.js)
                </div>
              </ArchitectureLayer>

              <div className="flex justify-center my-3 text-green-400 text-xl font-bold">↕</div>

              <ArchitectureLayer title="Node.js Backend (Express)" bgClass="bg-green-50/40">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  <div className="bg-white rounded-lg p-4 text-center text-sm font-extrabold text-green-700 shadow-md">Auth Service</div>
                  <div className="bg-white rounded-lg p-4 text-center text-sm font-extrabold text-green-700 shadow-md">Traffic Prediction</div>
                  <div className="bg-white rounded-lg p-4 text-center text-sm font-extrabold text-green-700 shadow-md">History Service</div>
                  <div className="bg-white rounded-lg p-4 text-center text-sm font-extrabold text-green-700 shadow-md">Location Service</div>
                </div>
              </ArchitectureLayer>

              <div className="flex justify-center my-3 text-emerald-400 text-xl font-bold">↕</div>

              <ArchitectureLayer title="MongoDB Database" bgClass="bg-emerald-50/40">
                <div className="text-center text-sm font-extrabold text-emerald-800 tracking-widest uppercase">
                  Users • Traffic Logs • Predictions • Route Details
                </div>
              </ArchitectureLayer>
            </BoxCard>
          </section>
        </div>

        {/* Right Column */}
        <div className="xl:col-span-5 h-full">
          <SectionHeader title="Use Case Diagram" />
          <BoxCard className="h-[90%] pb-12 animate-fadeIn flex flex-col justify-between" style={{ animationDelay: '300ms' }}>
            <div>
              <div className="text-center text-blue-900 font-extrabold mb-12 text-base md:text-lg uppercase tracking-widest bg-blue-50 py-3 rounded-lg border border-blue-100 shadow-sm mx-4">Traffic Predictor Core Uses</div>
              
              <UseCaseBox 
                role="End User" 
                icon="U" 
                colorClass="bg-blue-600"
                cases={[
                  "Register & Login to System",
                  "Input GPS Coordinates & Locations",
                  "View Real-time Traffic Predictions",
                  "Assess Map Overlays & Polylines",
                  "Receive Live Route Alerts",
                  "Browse Search History & Saved Routes",
                  "Modify Account Preferences"
                ]}
              />
              
              <div className="mt-12 flex flex-col items-center justify-center border-t-2 border-gray-100 pt-8">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Included Sub-Modules</span>
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="bg-gradient-to-r from-blue-50 to-white text-blue-800 shadow-sm border border-blue-200 font-bold px-6 py-2.5 rounded-full text-xs hover:shadow-md transition-shadow cursor-default">«Include» Auth Module</span>
                  <span className="bg-gradient-to-r from-blue-50 to-white text-blue-800 shadow-sm border border-blue-200 font-bold px-6 py-2.5 rounded-full text-xs hover:shadow-md transition-shadow cursor-default">«Include» Geolocation API</span>
                  <span className="bg-gradient-to-r from-blue-50 to-white text-blue-800 shadow-sm border border-blue-200 font-bold px-6 py-2.5 rounded-full text-xs hover:shadow-md transition-shadow cursor-default">«Include» Alert Engine</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-12 mb-2 p-5 bg-gray-50 border-2 border-dashed border-gray-200 shadow-inner rounded-xl">
               <span className="text-sm text-gray-500 font-bold tracking-wide uppercase">Note: Administrative Portal Disabled Internally</span>
            </div>
          </BoxCard>
        </div>
      </div>

      {/* API ENDPOINT REFERENCE */}
      <section className="mb-20">
        <SectionHeader title="API Endpoint Reference" />
        <BoxCard className="flex flex-col md:flex-row justify-between gap-10 p-8 bg-white animate-fadeIn" style={{ animationDelay: '200ms' }}>
          <APIEndpointLayer title="Auth APIs" endpoints={[
            { method: 'POST', path: '/api/auth/register' },
            { method: 'POST', path: '/api/auth/login' },
            { method: 'GET', path: '/api/auth/me' }
          ]} />
          <APIEndpointLayer title="Traffic APIs" endpoints={[
            { method: 'GET', path: '/api/traffic/predict' },
            { method: 'GET', path: '/api/traffic/history' },
            { method: 'POST', path: '/api/traffic/log' }
          ]} />
          <APIEndpointLayer title="User APIs" endpoints={[
            { method: 'GET', path: '/api/users/profile' },
            { method: 'PUT', path: '/api/users/update' },
            { method: 'DELETE', path: '/api/users/delete' }
          ]} />
        </BoxCard>
      </section>

      {/* Screen flow Prototype / UI Wireframes */}
      <div className="mt-24 pt-10 border-t-2 border-gray-200">
        <SectionHeader title="UI Wireframes — Key Screens" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-14 mt-12">
          {images.map((img, idx) => (
             <ImageCard key={idx} index={idx} title={img.title} src={img.src} />
          ))}
        </div>
      </div>

    </div>
  );
}
