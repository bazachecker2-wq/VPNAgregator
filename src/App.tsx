/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Shield, Activity, Globe, Zap, List, ExternalLink, Copy, CheckCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [servers, setServers] = useState<any[]>([]);
  const [selectedServer, setSelectedServer] = useState<any | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "Инициализация краулера...",
    "Поиск узлов в GitHub репозиториях...",
  ]);

  useEffect(() => {
    const fetchServers = () => {
      fetch('/api/servers')
        .then(res => res.json())
        .then(data => {
          setServers(data);
          const newLog = `[${new Date().toLocaleTimeString()}] Найдено ${data.length} активных узлов.`;
          setSystemLogs(prev => [newLog, ...prev.slice(0, 4)]);
        });
    };

    fetchServers();
    const interval = setInterval(fetchServers, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const bestNode = [...servers].sort((a, b) => a.latency - b.latency)[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-6 flex flex-col gap-4 overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-center bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white">
              AETHER <span className="text-blue-500">VPN</span>
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Агрегатор и краулер v2.4</p>
          </div>
        </div>
        <div className="hidden md:flex gap-8 items-center">
            <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase font-black">Статус системы</span>
                <p className="text-green-400 font-bold flex items-center justify-end gap-2 text-sm">
                    ● В сети <span className="text-slate-700 font-normal">| 14.2мс</span>
                </p>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex items-center gap-3">
                <div className="text-right">
                    <p className="text-xs font-bold text-white">Админ-панель</p>
                    <p className="text-[10px] text-slate-500 font-mono">root@aether-agg-01</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                </div>
            </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-12 grid-rows-6 gap-4">
        {/* Global Statistics */}
        <section className="col-span-12 lg:col-span-3 row-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between group hover:border-slate-700 transition-colors">
          <div className="flex justify-between items-start">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Статистика</h3>
            <Globe className="w-4 h-4 text-slate-600" />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-4xl font-black text-white leading-none">{servers.length}</p>
              <p className="text-[11px] text-slate-400 mt-1 font-medium italic">Активных узлов найдено</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/50">
                <p className="text-lg font-black text-blue-400">98%</p>
                <p className="text-[9px] uppercase font-bold text-slate-500">Uptime</p>
              </div>
              <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/50">
                <p className="text-lg font-black text-emerald-400">100%</p>
                <p className="text-[9px] uppercase font-bold text-slate-500">Валид</p>
              </div>
            </div>
          </div>
        </section>

        {/* Discovery Engine */}
        <section className="col-span-12 lg:col-span-6 row-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Activity className="w-4 h-4 text-blue-400" />
                </div>
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Движок обнаружения</h3>
            </div>
            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-black rounded-full uppercase animate-pulse">Сканирование GitHub...</span>
          </div>
          <div className="flex-1 space-y-3 overflow-hidden">
            {systemLogs.map((log, i) => (
                <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={i} 
                    className="flex items-center justify-between text-[11px] p-3 bg-slate-950/40 border border-slate-800/50 rounded-xl font-mono text-slate-400"
                >
                    <span className="truncate mr-4">{log}</span>
                    <span className="text-blue-500/50 shrink-0">ВЫПОЛНЕНО</span>
                </motion.div>
            ))}
          </div>
        </section>

        {/* Quick Connect */}
        <section className="col-span-12 lg:col-span-3 row-span-3 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center gap-6 shadow-2xl shadow-blue-500/20">
          {bestNode ? (
            <>
                 <div className="bg-white p-4 rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform">
                    <QRCodeSVG value={bestNode.link} size={112} level="H" />
                </div>
                <div>
                    <h4 className="font-black text-white text-lg">Лучший узел</h4>
                    <p className="text-xs text-blue-100/70 mt-1 uppercase tracking-wider font-bold">
                        {bestNode.name} • {bestNode.latency}мс
                    </p>
                </div>
                <button 
                    onClick={() => handleCopy(bestNode.link)}
                    className="w-full bg-white text-blue-900 font-black py-4 rounded-2xl text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                    {copySuccess ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copySuccess ? "Скопировано!" : "Копировать ссылку"}
                </button>
            </>
          ) : (
            <p className="text-white/50 italic animate-pulse">Поиск лучшего узла...</p>
          )}
        </section>

        {/* Main Server List */}
        <section className="col-span-12 lg:col-span-9 row-span-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/80 flex justify-between items-center sticky top-0 z-10 backdrop-blur-md">
            <div className="flex items-center gap-3">
                <List className="w-4 h-4 text-slate-500" />
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Список активных серверов</h3>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 bg-slate-800 rounded-lg text-[9px] font-black uppercase text-slate-400">ПРОТОКОЛ: ВСЕ</div>
              <div className="px-3 py-1 bg-slate-800 rounded-lg text-[9px] font-black uppercase text-slate-400">СОРТИРОВКА: ПИНГ</div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <table className="w-full text-left">
              <thead className="text-[10px] text-slate-500 uppercase border-b border-slate-800/50 sticky top-0 bg-slate-900">
                <tr>
                  <th className="px-6 py-4 font-black">Сервер</th>
                  <th className="px-6 py-4 font-black">Протокол</th>
                  <th className="px-6 py-4 font-black text-center">Пинг</th>
                  <th className="px-6 py-4 font-black">Трафик / Скорость</th>
                  <th className="px-6 py-4 font-black">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/30">
                {servers.length === 0 && (
                    <tr>
                        <td colSpan={5} className="py-20 text-center text-slate-500 italic">
                            Загрузка серверов...
                        </td>
                    </tr>
                )}
                {servers.map((server) => (
                  <motion.tr 
                    layout
                    key={server.id} 
                    onClick={() => setSelectedServer(server)}
                    className="group bg-slate-950/20 hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-5 flex items-center gap-4">
                      <span className="text-2xl filter grayscale group-hover:grayscale-0 transition-all">{server.flag}</span>
                      <div>
                        <p className="text-xs font-black text-white group-hover:text-blue-400 transition-colors">{server.name}</p>
                        <p className="text-[9px] text-slate-500 font-mono mt-0.5">{server.ip}</p>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                        <span className="text-[10px] font-mono px-2 py-1 bg-blue-500/5 text-blue-400 border border-blue-500/10 rounded-md">
                            {server.protocol}
                        </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                                className={`h-full transition-all duration-500 ${server.latency < 50 ? 'bg-emerald-500' : server.latency < 150 ? 'bg-amber-500' : 'bg-red-500'}`}
                                style={{ width: `${Math.min(100, (server.latency / 300) * 100)}%` }}
                            ></div>
                        </div>
                        <p className={`text-[10px] mt-2 font-mono font-bold ${server.latency < 50 ? 'text-emerald-500' : server.latency < 150 ? 'text-amber-400' : 'text-red-500'}`}>
                            {Math.round(server.latency)}мс
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[10px] font-mono text-slate-400">{server.traffic}</td>
                    <td className="px-6 py-5 text-right">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 text-emerald-500 border border-emerald-500/10 text-[9px] font-black uppercase">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            {server.health === "Healthy" ? "ЗДОРОВ" : "АКТИВЕН"}
                        </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Small Status Card */}
        <section className="col-span-12 lg:col-span-3 row-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between group hover:border-slate-700 transition-colors">
          <div>
            <h3 className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-tight">Проверка целостности</h3>
            <p className="text-sm font-bold text-white mt-1">Остаток задач: 14</p>
          </div>
          <div className="relative w-12 h-12">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray="126" strokeDashoffset={126 * (1 - 0.75)} className="text-blue-500 transition-all duration-1000" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white">75%</span>
          </div>
        </section>
      </main>

      {/* Footer / Logs */}
      <footer className="flex gap-4">
        <div className="flex-1 bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-3 flex items-center gap-6 overflow-hidden">
           <span className="text-[10px] font-black text-blue-500 uppercase shrink-0 flex items-center gap-2">
                <Activity className="w-3 h-3" />
                Логи LIVE:
           </span>
           <div className="flex gap-8 animate-marquee whitespace-nowrap overflow-hidden">
             {systemLogs.map((log, i) => (
                <p key={i} className="text-[10px] font-mono text-slate-500">{log}</p>
             ))}
           </div>
        </div>
        <div className="hidden lg:flex bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-3 items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          </div>
          <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">Cluster A-1</span>
        </div>
      </footer>

      {/* Modal / Overlay */}
      <AnimatePresence>
        {selectedServer && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-6" 
                onClick={() => setSelectedServer(null)}
            >
                <motion.div 
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] w-full max-w-md shadow-2xl relative overflow-hidden" 
                    onClick={e => e.stopPropagation()}
                >
                    <div className="absolute top-0 right-0 p-4">
                        <button onClick={() => setSelectedServer(null)} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
                            <X className="w-6 h-6 text-slate-500" />
                        </button>
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-4xl">{selectedServer.flag}</span>
                        <div>
                            <h2 className="text-2xl font-black text-white leading-tight">{selectedServer.name}</h2>
                            <p className="text-blue-500 font-mono text-xs uppercase tracking-widest font-bold">{selectedServer.protocol}</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[2rem] flex items-center justify-center shadow-inner relative group">
                            <QRCodeSVG value={selectedServer.link} size={200} level="H" />
                        </div>

                        <div className="space-y-2">
                             <label className="text-[10px] uppercase font-black text-slate-500 tracking-widest ml-1">Конфигурация (Deep-link)</label>
                             <div className="flex gap-2">
                                <input 
                                    readOnly 
                                    value={selectedServer.link} 
                                    className="flex-1 bg-slate-950 border border-slate-800 p-4 rounded-2xl text-xs font-mono text-blue-400 focus:outline-none" 
                                />
                                <button 
                                    onClick={() => handleCopy(selectedServer.link)}
                                    className="p-4 bg-slate-800 hover:bg-slate-700 rounded-2xl transition-all"
                                >
                                    {copySuccess ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
                                </button>
                             </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
                            <div>
                                <p className="text-[9px] uppercase font-black text-slate-500 tracking-widest">Задержка</p>
                                <p className="text-xl font-black text-white">{Math.round(selectedServer.latency)}мс</p>
                            </div>
                            <div>
                                <p className="text-[9px] uppercase font-black text-slate-500 tracking-widest">Трафик</p>
                                <p className="text-xl font-black text-white">Без лимита</p>
                            </div>
                        </div>

                        <button 
                            onClick={() => setSelectedServer(null)} 
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-sm transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                        >
                            ЗАКРЫТЬ
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 20s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
}

