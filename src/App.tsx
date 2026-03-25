/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldAlert, 
  MessageSquare, 
  ClipboardList, 
  Gavel, 
  Info, 
  ArrowRight,
  AlertTriangle,
  X,
  CheckCircle2,
  Copy,
  ChevronRight,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROTOCOL_MEASURES, MODEL_PHRASES, DISCIPLINARY_CONSEQUENCES } from './constants';
import { ProtocolMeasure } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'protocol' | 'phrases' | 'report' | 'consequences' | 'about'>('protocol');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [quickActionStep, setQuickActionStep] = useState<number>(0); // 0: Start, 1: Medida 1, 2: Medida 2, 3: Medida 3

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Simple feedback could be added here
  };

  const NavItem = ({ id, icon: Icon, label }: { id: any, icon: any, label: string }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsMenuOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left ${
        activeTab === id 
          ? 'bg-rfaf-green text-white shadow-md' 
          : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-bottom border-slate-200 p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-rfaf-green rounded-lg flex items-center justify-center text-white font-bold">R</div>
          <h1 className="font-display font-bold text-rfaf-green">RFAF Protocolo</h1>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-0 z-40 bg-white border-r border-slate-200 p-6 transition-transform md:relative md:translate-x-0 md:w-72 flex flex-col gap-8
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="hidden md:flex items-center gap-3">
          <div className="w-10 h-10 bg-rfaf-green rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-rfaf-green/20">R</div>
          <div>
            <h1 className="font-display font-bold text-rfaf-green leading-tight">RFAF</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Comité de Árbitros</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-grow">
          <NavItem id="protocol" icon={ShieldAlert} label="Protocolo de Actuación" />
          <NavItem id="phrases" icon={MessageSquare} label="Frases Modelo" />
          <NavItem id="report" icon={ClipboardList} label="Acta de Incidencias" />
          <NavItem id="consequences" icon={Gavel} label="Consecuencias" />
          <div className="mt-auto pt-6 border-t border-slate-100">
            <NavItem id="about" icon={Info} label="Sobre el Protocolo" />
          </div>
        </nav>

        <div className="bg-rfaf-blue/5 p-4 rounded-2xl border border-rfaf-blue/10">
          <p className="text-[10px] uppercase font-bold text-rfaf-blue mb-1">Recordatorio Clave</p>
          <p className="text-xs text-rfaf-blue/80 leading-relaxed">
            Actuar con firmeza y serenidad. No confrontar directamente con los infractores.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-8 lg:p-12 max-w-5xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'protocol' && (
            <motion.div
              key="protocol"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h2 className="text-3xl font-display font-bold text-slate-900">Protocolo de Actuación</h2>
                <p className="text-slate-500">Medidas escalonadas ante violencia verbal continuada.</p>
              </header>

              {/* Quick Action Interactive Diagram */}
              <section className="card p-6 bg-gradient-to-br from-rfaf-green to-rfaf-blue text-white overflow-visible relative">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <ShieldAlert size={24} />
                    Guía de Acción Rápida
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                    {[0, 1, 2, 3].map((step) => (
                      <div key={step} className="relative">
                        <button
                          onClick={() => setQuickActionStep(step)}
                          className={`w-full p-4 rounded-xl text-left transition-all border-2 ${
                            quickActionStep === step 
                              ? 'bg-white text-rfaf-green border-white shadow-xl scale-105 z-20' 
                              : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          <div className="text-[10px] font-bold uppercase mb-1 opacity-60">
                            {step === 0 ? 'Inicio' : `Medida ${step}`}
                          </div>
                          <div className="font-bold text-sm leading-tight">
                            {step === 0 && "¿Violencia Verbal?"}
                            {step === 1 && "Advertencia"}
                            {step === 2 && "Suspensión Temporal"}
                            {step === 3 && "Suspensión Definitiva"}
                          </div>
                        </button>
                        {step < 3 && (
                          <div className="hidden md:block absolute top-1/2 -right-2 translate-x-full -translate-y-1/2 z-0">
                            <ChevronRight className="opacity-30" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-white/10 rounded-xl border border-white/20 min-h-[100px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={quickActionStep}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                      >
                        {quickActionStep === 0 && (
                          <div className="space-y-2">
                            <p className="font-medium">¿Se detecta violencia verbal continuada?</p>
                            <p className="text-sm text-white/70">Insultos, amenazas graves o manifestaciones racistas/sexistas proferidas de forma continuada.</p>
                            <button onClick={() => setQuickActionStep(1)} className="text-sm font-bold flex items-center gap-1 hover:underline mt-2">
                              SÍ, activar Medida 1 <ArrowRight size={14} />
                            </button>
                          </div>
                        )}
                        {quickActionStep > 0 && (
                          <div className="space-y-2">
                            <p className="font-medium">{PROTOCOL_MEASURES[quickActionStep - 1].title}</p>
                            <p className="text-sm text-white/70">{PROTOCOL_MEASURES[quickActionStep - 1].description}</p>
                            <div className="flex gap-4 mt-3">
                              <button 
                                onClick={() => setQuickActionStep(0)}
                                className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg font-bold"
                              >
                                Cesa la violencia
                              </button>
                              {quickActionStep < 3 && (
                                <button 
                                  onClick={() => setQuickActionStep(quickActionStep + 1)}
                                  className="text-xs bg-white text-rfaf-green px-3 py-1.5 rounded-lg font-bold shadow-sm"
                                >
                                  Persiste la violencia
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </section>

              {/* Detailed Measures */}
              <div className="space-y-6">
                {PROTOCOL_MEASURES.map((measure) => (
                  <div key={measure.id} className="card group">
                    <div className="flex flex-col md:flex-row">
                      <div className={`p-6 md:w-1/3 flex flex-col justify-center items-center text-center gap-2 ${
                        measure.id === 1 ? 'bg-amber-50 text-amber-700' :
                        measure.id === 2 ? 'bg-orange-50 text-orange-700' :
                        'bg-red-50 text-red-700'
                      }`}>
                        <span className="text-5xl font-display font-black opacity-20">{measure.id}</span>
                        <h4 className="font-bold uppercase tracking-wider text-sm">{measure.title.split(': ')[1]}</h4>
                      </div>
                      <div className="p-6 md:w-2/3 space-y-4">
                        <p className="text-slate-600 leading-relaxed">{measure.description}</p>
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Caso Práctico</p>
                          <p className="font-bold text-sm text-slate-800 mb-1">{measure.practicalCase.title}</p>
                          <p className="text-xs text-slate-500 italic leading-relaxed">{measure.practicalCase.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'phrases' && (
            <motion.div
              key="phrases"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h2 className="text-3xl font-display font-bold text-slate-900">Frases Modelo</h2>
                <p className="text-slate-500">Utiliza estas frases literales en campo para evitar improvisar bajo presión.</p>
              </header>

              <div className="grid gap-4">
                {MODEL_PHRASES.map((phrase, idx) => (
                  <div key={idx} className="card p-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <div className="flex-grow space-y-1">
                      <p className="text-[10px] font-bold uppercase text-rfaf-green">{phrase.context}</p>
                      <p className="text-lg font-medium text-slate-800 italic">"{phrase.text}"</p>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(phrase.text)}
                      className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-rfaf-green transition-colors"
                    >
                      <Copy size={16} />
                      Copiar
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'report' && (
            <motion.div
              key="report"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h2 className="text-3xl font-display font-bold text-slate-900">Acta de Incidencias</h2>
                <p className="text-slate-500">Plantilla para la redacción de incidencias por violencia verbal.</p>
              </header>

              <div className="card p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Competición / Categoría</label>
                    <input type="text" className="w-full border-b border-slate-200 py-2 focus:border-rfaf-green outline-none transition-colors" placeholder="Ej. 2ª Andaluza Senior" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Fecha y Hora</label>
                    <input type="text" className="w-full border-b border-slate-200 py-2 focus:border-rfaf-green outline-none transition-colors" placeholder="25/03/2026 - 12:00" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Equipo Local</label>
                    <input type="text" className="w-full border-b border-slate-200 py-2 focus:border-rfaf-green outline-none transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Equipo Visitante</label>
                    <input type="text" className="w-full border-b border-slate-200 py-2 focus:border-rfaf-green outline-none transition-colors" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-slate-800 border-b pb-2">Incidencias Registradas</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-400 uppercase text-[10px]">
                          <th className="pb-4 pr-4">Hora</th>
                          <th className="pb-4 pr-4">Medida Aplicada</th>
                          <th className="pb-4">Descripción de los hechos</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[1, 2, 3].map(i => (
                          <tr key={i}>
                            <td className="py-4 pr-4"><input type="text" className="w-16 bg-transparent outline-none" placeholder="00'" /></td>
                            <td className="py-4 pr-4">
                              <select className="bg-transparent outline-none text-rfaf-green font-medium">
                                <option>Medida 1</option>
                                <option>Medida 2</option>
                                <option>Medida 3</option>
                              </select>
                            </td>
                            <td className="py-4"><input type="text" className="w-full bg-transparent outline-none" placeholder="Describa lo ocurrido..." /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3">
                  <AlertTriangle className="text-amber-600 shrink-0" size={20} />
                  <p className="text-xs text-amber-700 leading-relaxed">
                    <strong>Recordatorio:</strong> Remitir el acta detallada al Comité de Competición en un plazo máximo de 24 horas tras la finalización del encuentro.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'consequences' && (
            <motion.div
              key="consequences"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h2 className="text-3xl font-display font-bold text-slate-900">Consecuencias Disciplinarias</h2>
                <p className="text-slate-500">Sanciones previstas en el Reglamento de Disciplina Deportiva de la RFAF.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {DISCIPLINARY_CONSEQUENCES.map((item, idx) => (
                  <div key={idx} className="card p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                        <Gavel size={20} />
                      </div>
                      <h4 className="font-bold text-slate-800">{item.infractor}</h4>
                    </div>
                    <ul className="space-y-2">
                      {item.consequences.map((c, cIdx) => (
                        <li key={cIdx} className="flex gap-2 text-sm text-slate-600">
                          <CheckCircle2 size={16} className="text-rfaf-green shrink-0 mt-0.5" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="card p-6 bg-slate-900 text-white">
                <p className="text-[10px] font-bold uppercase text-rfaf-green mb-2">Caso Real — Suspensión Definitiva</p>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "Tras la suspensión definitiva del partido por comentarios racistas hacia un jugador visitante, el Comité de Competición instruyó expediente disciplinario al club local. El resultado fue: pérdida del partido por 0-3, multa económica y clausura del campo durante 2 jornadas."
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <header className="space-y-2">
                <h2 className="text-3xl font-display font-bold text-slate-900">Sobre el Protocolo</h2>
                <p className="text-slate-500">Información general y ámbito de aplicación.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-slate-800 flex items-center gap-2">
                    <Info size={20} className="text-rfaf-blue" />
                    Motivos y Objetivos
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    La violencia verbal en los campos de fútbol es una realidad incuestionable. Eliminar insultos hacia rivales y árbitros es uno de los principales objetivos de la RFAF.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Este protocolo combate amenazas, insultos y manifestaciones racistas, xenófobas, sexistas e intolerantes.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-slate-800 flex items-center gap-2">
                    <ShieldAlert size={20} className="text-rfaf-green" />
                    Ámbito de Aplicación
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Obligatorio en todas las competiciones oficiales y amistosas bajo organización o tutela de la RFAF y sus Delegaciones Territoriales.
                  </p>
                  <div className="bg-slate-100 p-4 rounded-xl">
                    <p className="text-[10px] font-bold uppercase text-slate-400 mb-1">Destinatarios</p>
                    <p className="text-xs text-slate-600">Árbitros, delegados de campo, clubes, jugadores, técnicos y público asistente.</p>
                  </div>
                </div>
              </div>

              <div className="card p-6 border-l-4 border-rfaf-green">
                <h4 className="font-bold text-slate-800 mb-2 italic">¿Cómo distinguir violencia verbal de protesta puntual?</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Una protesta aislada y sin expresiones ofensivas <strong>NO</strong> es violencia verbal. Si el mismo jugador reitera comentarios despectivos con tono amenazante durante varios minutos, <strong>SÍ</strong> entra en el ámbito de este protocolo.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
