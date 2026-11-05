'use client';

import React, { useState, useTransition } from 'react';
import { 
  Sparkles, 
  Bot, 
  AlertTriangle, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  RefreshCw, 
  Building2, 
  Phone, 
  Calendar, 
  FileText, 
  TrendingUp, 
  ShieldAlert, 
  Target, 
  DollarSign, 
  HelpCircle,
  Share2,
  Printer
} from 'lucide-react';
import { DiagnosticoLead, generarAnalisisIAAction } from './actions';

export default function DiagnosticosClient({ initialLeads }: { initialLeads: DiagnosticoLead[] }) {
  const [leads, setLeads] = useState<DiagnosticoLead[]>(initialLeads);
  const [selectedLead, setSelectedLead] = useState<DiagnosticoLead>(initialLeads[0] || null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [provider, setProvider] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);

  const handleSelectLead = (lead: DiagnosticoLead) => {
    setSelectedLead(lead);
    setAnalysis(null);
    setProvider(null);
  };

  const handleRunAiAnalysis = () => {
    if (!selectedLead) return;
    startTransition(async () => {
      const res = await generarAnalisisIAAction(selectedLead.challenge);
      if (res.success) {
        setAnalysis(res.analysis);
        setProvider(res.provider || 'DeepSeek AI');
      } else {
        alert('Error al generar análisis con IA: ' + (res.error || 'Error desconocido'));
      }
    });
  };

  const copyClientFormLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/evaluacion-escalabilidad`;
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const copyReportToClipboard = () => {
    if (!analysis) return;
    navigator.clipboard.writeText(analysis);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2500);
  };

  // Helper para extraer campos clave del texto plano
  const parseLeadField = (text: string, label: string) => {
    const regex = new RegExp(`•\\s*${label}:\\s*(.+?)(?=\\n•|$)`, 'is');
    const match = text.match(regex);
    return match ? match[1].trim() : null;
  };

  const formatFecha = (iso: string) => {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return iso;
      const day = String(d.getDate()).padStart(2, '0');
      const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      const month = monthNames[d.getMonth()];
      const year = d.getFullYear();
      const hours = String(d.getHours()).padStart(2, '0');
      const mins = String(d.getMinutes()).padStart(2, '0');
      return `${day} ${month} ${year}, ${hours}:${mins}`;
    } catch {
      return iso;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50">
      {/* Barra Superior con Acciones Rápidas */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
              Módulo Consultoría B2B
            </span>
            <span className="text-xs font-mono text-slate-400">
              Actualizado en tiempo real
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Auditorías de Planta & Escalabilidad
          </h1>
          <p className="text-sm text-slate-500">
            Revisión interna de diagnósticos operacionales para preparación de reunión con clientes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={copyClientFormLink}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 shadow-xs transition-colors"
          >
            {copiedLink ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-slate-500" />}
            {copiedLink ? '¡Enlace Copiado!' : 'Copiar Link para Cliente'}
          </button>

          <a
            href="/evaluacion-escalabilidad"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-xs transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Abrir Formulario en Vivo
          </a>
        </div>
      </div>

      {/* Contenedor Principal: 2 Columnas */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 overflow-hidden">
        
        {/* Columna Izquierda (5 columnas): Selector y Respuestas del Emprendedor */}
        <div className="lg:col-span-5 flex flex-col min-h-0 gap-4">
          
          {/* Selector de Casos Recibidos */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Diagnósticos Recibidos ({leads.length})
              </h2>
              <span className="text-xs text-slate-400">Selecciona para analizar</span>
            </div>
            
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {leads.map((lead) => {
                const isSelected = selectedLead?.id === lead.id;
                return (
                  <button
                    key={lead.id}
                    onClick={() => handleSelectLead(lead)}
                    className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/70 text-blue-900 shadow-xs font-medium'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span className="truncate pr-2">{lead.name}</span>
                      <span className="text-[10px] text-slate-400 shrink-0" suppressHydrationWarning>
                        {formatFecha(lead.created_at)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate">{lead.budget || 'Rango no especificado'}</span>
                      <span className="text-blue-600 font-mono font-medium">B2B Audit</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarjeta de Detalle del Diagnóstico Seleccionado */}
          {selectedLead ? (
            <div className="bg-white rounded-xl border border-slate-200 flex-1 flex flex-col min-h-0 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {selectedLead.name}
                  </h3>
                  <p className="text-xs text-slate-500" suppressHydrationWarning>
                    Fecha de Envío: {formatFecha(selectedLead.created_at)}
                  </p>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                  Pendiente de Reunión
                </span>
              </div>

              {/* Contenido scrolleable de las respuestas */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                
                {/* 1. Finanzas y Sistema */}
                <div className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                    1. Finanzas & Control de Operación
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>
                      <span className="font-semibold block text-slate-700">Facturación:</span>
                      {selectedLead.budget || parseLeadField(selectedLead.challenge, 'Facturación Mensual') || 'No indicada'}
                    </div>
                    <div>
                      <span className="font-semibold block text-slate-700">Sistema de Gestión:</span>
                      <span className="font-medium text-amber-700">
                        {parseLeadField(selectedLead.challenge, 'Sistema de Gestión') || 'A mano o no especificado'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. Operación y Capacidad */}
                <div className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                    <Building2 className="w-4 h-4 text-indigo-600" />
                    2. Capacidad de Hornos & Dependencia
                  </div>
                  <div className="space-y-1.5 text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-700">Ocupación Hornos: </span>
                      {parseLeadField(selectedLead.challenge, 'Capacidad de Planta') || 'N/D'}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Dependencia de Maestros: </span>
                      {parseLeadField(selectedLead.challenge, 'Dependencia Operativa') || 'N/D'}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Cuello de Botella: </span>
                      <span className="text-red-700 font-medium">
                        {parseLeadField(selectedLead.challenge, 'Cuello de Botella') || 'N/D'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Marketing & Presencia Digital */}
                <div className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                    <Target className="w-4 h-4 text-emerald-600" />
                    3. Presencia Digital & Pauta Previa
                  </div>
                  <div className="space-y-1.5 text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-700">Canales Digitales: </span>
                      {parseLeadField(selectedLead.challenge, 'Presencia Digital') || 'N/D'}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Inversión Publicitaria Previa: </span>
                      {parseLeadField(selectedLead.challenge, 'Historial Inversión Publicitaria') || 'N/D'}
                    </div>
                  </div>
                </div>

                {/* 4. Envasados, Sanidad & Rutas */}
                <div className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    4. Proyecto de Envasados & Ruta B2B
                  </div>
                  <div className="space-y-1.5 text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-700">Línea que desea envasar: </span>
                      {parseLeadField(selectedLead.challenge, 'Línea a Envasar') || 'N/D'}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Vida Útil: </span>
                      {parseLeadField(selectedLead.challenge, 'Vida Útil') || 'N/D'}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Resolución SEREMI: </span>
                      <span className="text-rose-700 font-semibold">
                        {parseLeadField(selectedLead.challenge, 'Resolución Sanitaria') || 'N/D'}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Almacenes en Ruta: </span>
                      {parseLeadField(selectedLead.challenge, 'Clientes B2B en Ruta') || 'N/D'}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-700">Política de Cobro: </span>
                      <span className="text-amber-800">
                        {parseLeadField(selectedLead.challenge, 'Política de Cobro') || 'N/D'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. Ambición & Expectativas */}
                <div className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                    <TrendingUp className="w-4 h-4 text-purple-600" />
                    5. Visión a 3 Años & Expectativa
                  </div>
                  <div className="space-y-2 text-slate-600">
                    <div>
                      <span className="font-semibold block text-slate-700">¿Dónde se ve en 3 años?</span>
                      <p className="mt-0.5 text-slate-800 italic bg-white p-2 rounded border border-slate-200">
                        "{parseLeadField(selectedLead.challenge, 'Ambición a 3 Años') || 'No detallado'}"
                      </p>
                    </div>
                    <div>
                      <span className="font-semibold block text-slate-700">Empresas Referente:</span>
                      <p className="mt-0.5 text-slate-800">
                        {parseLeadField(selectedLead.challenge, 'Empresas Referente') || 'No indicadas'}
                      </p>
                    </div>
                    <div>
                      <span className="font-semibold block text-slate-700">¿Qué espera de la asesoría de Mercenario?</span>
                      <p className="mt-0.5 text-slate-800 font-medium">
                        {parseLeadField(selectedLead.challenge, 'Resultado Esperado Asesoría') || 'No especificado'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Transcripción Cruda Opcional */}
                <details className="text-[11px] text-slate-400 cursor-pointer pt-2">
                  <summary className="hover:text-slate-600">Ver Transcripción Cruda Completa</summary>
                  <pre className="mt-2 p-2 bg-slate-900 text-slate-200 rounded font-mono text-[10px] whitespace-pre-wrap">
                    {selectedLead.challenge}
                  </pre>
                </details>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400">
              No hay diagnósticos cargados.
            </div>
          )}
        </div>

        {/* Columna Derecha (7 columnas): Centro de Inteligencia y Análisis IA DeepSeek */}
        <div className="lg:col-span-7 flex flex-col min-h-0 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          
          {/* Header del Panel IA */}
          <div className="p-4 border-b border-slate-200 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-blue-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold tracking-wide">
                    Centro de Inteligencia Estratégica
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    DEEPSEEK V3 / GPT-4
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {provider ? `Generado con: ${provider}` : 'Listo para procesar y desenmascarar el modelo del cliente'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {analysis && (
                <button
                  onClick={copyReportToClipboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                  title="Copiar informe"
                >
                  {copiedReport ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedReport ? 'Copiado' : 'Copiar'}
                </button>
              )}

              <button
                onClick={handleRunAiAnalysis}
                disabled={isPending || !selectedLead}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md disabled:opacity-50 transition-all cursor-pointer"
              >
                {isPending ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Auditando Operaciones...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{analysis ? 'Regenerar Análisis IA' : 'Generar Análisis Estratégico IA'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Cuerpo del Análisis IA */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
            {isPending ? (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>
                  <Sparkles className="w-6 h-6 text-blue-600 absolute inset-0 m-auto" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Procesando Auditoría en DeepSeek AI...
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mt-1">
                    Cruzando ocupación de hornos, márgenes de pan fresco vs envasados, resolución SEREMI y vicios de gestión en cuaderno.
                  </p>
                </div>
              </div>
            ) : analysis ? (
              <div className="prose prose-slate max-w-none text-xs leading-relaxed space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-900 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Documento de Uso Interno Confidencial</span>
                    Este análisis es exclusivo para el equipo de Mercenario antes de la reunión con el cliente. No compartir directamente este texto sin filtrar.
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs whitespace-pre-wrap text-slate-800 font-sans leading-relaxed text-xs">
                  {analysis}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Auditoría lista para liderar la negociación.
                  </span>
                  <a
                    href="https://wa.me/56987654321" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-600 font-semibold hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Contactar al Cliente vía WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                  <Sparkles className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-700">
                    Ningún Análisis Generado Todavía
                  </h4>
                  <p className="text-xs text-slate-500 max-w-md mt-1">
                    Haz clic en el botón superior <strong className="text-blue-600">"Generar Análisis Estratégico IA"</strong> para que DeepSeek cruce los datos de producción, logística y finanzas del cliente y te entregue la hoja de ruta y preguntas para la reunión.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

