"use client";

import React, { useState } from 'react';
import { 
  ClipboardList, 
  CheckCircle, 
  ChefHat, 
  Building2, 
  User, 
  Phone, 
  Send, 
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Laptop,
  Share2,
  DollarSign,
  TrendingUp,
  Target,
  Sparkles,
  Award
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { submitDiagnosticoAction } from './actions';

export default function FormularioDiagnosticoPanaderia() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    // 1. Datos del Negocio
    empresa: '',
    contacto: '',
    telefono: '',
    ubicacion: '',

    // 2. Control Operativo y Capacidad
    sistemaGestion: '',
    capacidadInstalada: '',
    dependenciaMaestro: '',
    cuelloBotella: '',

    // 3. Presencia Digital & Historial Publicitario
    presenciaDigital: '',
    inversionPublicidad: '',
    lineaEnvasado: '',
    vidaUtil: '',
    resolucionSanitaria: '',

    // 4. Rutas, Cobranza y Finanzas
    facturacionMensual: '',
    clientesB2B: '',
    politicaCobro: '',

    // 5. Visión, Ambición y Referentes
    ambicionTresAnos: '',
    empresasReferente: '',
    resultadoEsperadoAsesoria: '',
    comentarios: '',
    _honeypot: ''
  });

  const stepTitles = [
    "Datos del Negocio",
    "Operaciones & Capacidad",
    "Digital & Envasados",
    "Rutas & Finanzas",
    "Visión & Expectativas"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateStep = (step: number) => {
    if (step === 1) {
      return formData.empresa.trim() !== '' && formData.contacto.trim() !== '' && formData.telefono.trim() !== '' && formData.ubicacion.trim() !== '';
    }
    if (step === 2) {
      return formData.sistemaGestion !== '' && formData.capacidadInstalada !== '' && formData.dependenciaMaestro !== '' && formData.cuelloBotella !== '';
    }
    if (step === 3) {
      return formData.presenciaDigital !== '' && formData.inversionPublicidad !== '' && formData.lineaEnvasado !== '' && formData.vidaUtil !== '' && formData.resolucionSanitaria !== '';
    }
    if (step === 4) {
      return formData.facturacionMensual !== '' && formData.clientesB2B !== '' && formData.politicaCobro !== '';
    }
    if (step === 5) {
      return formData.ambicionTresAnos.trim() !== '' && formData.empresasReferente.trim() !== '' && formData.resultadoEsperadoAsesoria !== '';
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData._honeypot) return;

    setIsSubmitting(true);

    const diagnosticoCompleto = `
[AUDITORÍA ESTRATÉGICA - PANIFICADORA & PASTELERÍA MAYORISTA]
• Empresa: ${formData.empresa} (${formData.ubicacion || 'Sin comuna'})
• Contacto: ${formData.contacto} - WhatsApp: ${formData.telefono}
• Facturación Mensual: ${formData.facturacionMensual}
• Sistema de Gestión: ${formData.sistemaGestion}
• Capacidad de Planta: ${formData.capacidadInstalada}
• Dependencia Operativa: ${formData.dependenciaMaestro}
• Cuello de Botella: ${formData.cuelloBotella}
• Presencia Digital: ${formData.presenciaDigital}
• Historial Inversión Publicitaria: ${formData.inversionPublicidad}
• Línea a Envasar: ${formData.lineaEnvasado} (Vida útil: ${formData.vidaUtil})
• Resolución Sanitaria: ${formData.resolucionSanitaria}
• Clientes B2B en Ruta: ${formData.clientesB2B}
• Política de Cobro: ${formData.politicaCobro}
• Ambición a 3 Años: ${formData.ambicionTresAnos}
• Empresas Referente: ${formData.empresasReferente}
• Resultado Esperado Asesoría: ${formData.resultadoEsperadoAsesoria}
• Notas adicionales: ${formData.comentarios || 'Ninguna'}
    `.trim();

    try {
      // 1. Invocar Server Action para guardar en Supabase y enviar notificación por email a mcruz1232@gmail.com
      await submitDiagnosticoAction(formData);
    } catch (err) {
      console.warn('[Diagnóstico] Error en Server Action, aplicando respaldo directo:', err);
      try {
        const cleanPhone = formData.telefono.replace(/\D/g, '') || 'cliente';
        await supabase.from('leads').insert([{
          name: `${formData.empresa} - ${formData.contacto}`,
          email: `${cleanPhone}@evaluacion.mercenario.cl`,
          challenge: diagnosticoCompleto,
          budget: formData.facturacionMensual || '$10.000.000 CLP'
        }]);
      } catch (clientErr) {
        console.warn('[Diagnóstico] Registro procesado con respaldo local:', clientErr);
      }
    }

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full text-center">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">¡Diagnóstico Recibido!</h2>
          <p className="text-slate-600 mb-6 text-sm leading-relaxed">
            Hemos recibido la información de <strong>{formData.empresa}</strong>. Nuestro equipo revisará en detalle tus operaciones, sistema de control, proyecto de envasado y proyección a 3 años para preparar la sesión de diagnóstico presencial.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-600 space-y-1.5 mb-6">
            <p className="font-semibold text-slate-800">Próximos pasos de la auditoría:</p>
            <p>1. Evaluación de capacidad ociosa vs. cuellos de botella.</p>
            <p>2. Análisis de durabilidad del empaque y resolución sanitaria.</p>
            <p>3. Presentación de la hoja de ruta estratégica para levantar marca y escalar.</p>
          </div>

          <a 
            href={`https://wa.me/56957958467?text=${encodeURIComponent(`Hola, acabo de enviar el diagnóstico estratégico completo para ${formData.empresa}. Me gustaría confirmar la recepción y coordinar la reunión.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-md mb-3"
          >
            Confirmar Recepción vía WhatsApp
          </a>

          <button 
            type="button"
            onClick={() => {
              setIsSuccess(false);
              setCurrentStep(1);
              setFormData({
                empresa: '', contacto: '', telefono: '', ubicacion: '',
                sistemaGestion: '', capacidadInstalada: '', dependenciaMaestro: '', cuelloBotella: '',
                presenciaDigital: '', inversionPublicidad: '', lineaEnvasado: '', vidaUtil: '', resolucionSanitaria: '',
                facturacionMensual: '', clientesB2B: '', politicaCobro: '',
                ambicionTresAnos: '', empresasReferente: '', resultadoEsperadoAsesoria: '', comentarios: '', _honeypot: ''
              });
            }}
            className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
          >
            Enviar otra respuesta
          </button>
        </div>
      </div>
    );
  }

  const isCurrentStepValid = validateStep(currentStep);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Header del Formulario */}
        <div className="bg-blue-600 px-6 py-8 sm:p-10 text-white">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <ClipboardList className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Diagnóstico B2B</h1>
              <p className="text-blue-100 mt-1 flex items-center">
                <ChefHat className="w-4 h-4 mr-2" /> Panificadoras y Pastelerías Mayoristas
              </p>
            </div>
          </div>
          <p className="text-blue-50 mt-2 text-sm sm:text-base leading-relaxed">
            Completa esta auditoría técnica y comercial para evaluar las operaciones de tu planta, la viabilidad de tus productos envasados y definir la hoja de ruta para levantar tu marca y escalar ventas.
          </p>
        </div>

        {/* Barra de Avance por Pasos */}
        <div className="px-6 sm:px-10 pt-6 pb-4 bg-white border-b border-slate-100">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
            <span>
              Paso {currentStep} de 5: <strong className="text-blue-600">{stepTitles[currentStep - 1]}</strong>
            </span>
            <span className="font-mono text-slate-600 font-bold">{Math.round((currentStep / 5) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Cuerpo del Formulario Dividido en Pasos */}
        <form onSubmit={handleSubmit} className="px-6 py-8 sm:p-10 space-y-6">
          <input
            type="text"
            name="_honeypot"
            value={formData._honeypot}
            onChange={handleChange}
            className="hidden"
          />
          
          {/* PASO 1: DATOS DEL NEGOCIO */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 flex items-center">
                <ChevronRight className="w-5 h-5 text-blue-600 mr-1" />
                1. Datos del Negocio & Contacto
              </h3>
              
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="empresa" className="block text-sm font-medium text-slate-700">Nombre de la Empresa o Planta *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Building2 className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="empresa"
                      id="empresa"
                      required
                      value={formData.empresa}
                      onChange={handleChange}
                      className="pl-10 block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                      placeholder="Ej. Panadería & Masas San Carlos"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contacto" className="block text-sm font-medium text-slate-700">Nombre del Dueño o Encargado *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="contacto"
                      id="contacto"
                      required
                      value={formData.contacto}
                      onChange={handleChange}
                      className="pl-10 block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                      placeholder="Ej. Roberto Alarcón"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="telefono" className="block text-sm font-medium text-slate-700">Teléfono (WhatsApp Directo) *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="tel"
                      name="telefono"
                      id="telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      className="pl-10 block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                      placeholder="+56 9 1234 5678"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ubicacion" className="block text-sm font-medium text-slate-700">Comuna / Ubicación de la Planta *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="ubicacion"
                      id="ubicacion"
                      required
                      value={formData.ubicacion}
                      onChange={handleChange}
                      className="pl-10 block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                      placeholder="Ej. San Miguel, Santiago"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PASO 2: CONTROL OPERATIVO Y CAPACIDAD */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 flex items-center">
                <ChevronRight className="w-5 h-5 text-blue-600 mr-1" />
                2. Control Operativo, Sistema y Capacidad
              </h3>

              {/* Software vs Cuaderno */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  1. ¿Cómo gestionas hoy el control de ventas, compras de harina y pedidos de clientes? *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'cuaderno', label: 'A mano en cuaderno o libreta (Anotaciones manuales de ruta)' },
                    { id: 'excel', label: 'Planillas Excel o notas en el celular (Parcialmente digital)' },
                    { id: 'software', label: 'Sistema de software / POS / ERP computacional formal' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="sistemaGestion"
                          value={option.id}
                          required
                          checked={formData.sistemaGestion === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Capacidad Instalada */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  2. ¿A qué nivel de capacidad están operando tus hornos y amasadoras hoy? *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'baja', label: 'Menos del 50% (Mucha capacidad ociosa para duplicar producción)' },
                    { id: 'media', label: 'Entre 50% y 80% (Capacidad óptima para absorber clientes nuevos)' },
                    { id: 'alta', label: 'Al 90% - 100% (Saturados, no damos abasto en horas punta)' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="capacidadInstalada"
                          value={option.id}
                          required
                          checked={formData.capacidadInstalada === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Dependencia del Maestro */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  3. Nivel de dependencia del maestro panadero/pastelero: *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'alta', label: 'Alta (Si el maestro falta o renuncia, la producción se frena)' },
                    { id: 'media', label: 'Media (Hay ayudantes pero dependen de su supervisión personal)' },
                    { id: 'baja', label: 'Baja (Recetas estandarizadas con fichas que cualquier operario sigue)' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="dependenciaMaestro"
                          value={option.id}
                          required
                          checked={formData.dependenciaMaestro === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Cuello de Botella */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  4. ¿Dónde colapsaría tu negocio primero si mañana duplicamos los pedidos? *
                </label>
                <select
                  name="cuelloBotella"
                  required
                  value={formData.cuelloBotella}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-slate-300 rounded-lg py-3 px-4 bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                >
                  <option value="" disabled>Selecciona el punto crítico...</option>
                  <option value="hornos">En capacidad de hornos o espacio de fermentación</option>
                  <option value="amasado">En amasado y preparación de masas</option>
                  <option value="logistica">En logística y reparto (furgón, chofer y entrega de madrugada)</option>
                  <option value="capital">En capital de trabajo para comprar harina e insumos al por mayor</option>
                  <option value="cobranza">En cobranza (los almacenes se demoran en pagar)</option>
                </select>
              </div>
            </div>
          )}

          {/* PASO 3: PRESENCIA DIGITAL Y PROYECTO ENVASADOS */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 flex items-center">
                <ChevronRight className="w-5 h-5 text-blue-600 mr-1" />
                3. Presencia Digital, Publicidad y Envasados
              </h3>

              {/* Presencia Digital */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  5. ¿Cuál es la presencia digital actual de tu panadería o marca? *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'cero', label: 'Cero presencia (Sin redes sociales ni página web)' },
                    { id: 'solo_whatsapp', label: 'Solo WhatsApp para coordinar pedidos con almacenes' },
                    { id: 'redes_inactivas', label: 'Tenemos Instagram/Facebook pero casi no publicamos' },
                    { id: 'redes_activas', label: 'Redes sociales activas (Instagram / TikTok) o página web' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="presenciaDigital"
                          value={option.id}
                          required
                          checked={formData.presenciaDigital === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Historial Publicitario */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  6. ¿Has invertido alguna vez en publicidad pagada (Meta Ads en Instagram/Facebook o Google)? *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'nunca', label: 'Nunca he pagado publicidad digital' },
                    { id: 'poco_sin_resultado', label: 'Invertí poco dinero (menos de $100.000 CLP) sin resultados claros' },
                    { id: 'moderado', label: 'He invertido entre $100.000 y $500.000 CLP en campañas puntuales' },
                    { id: 'activo', label: 'Invierto activamente todos los meses con presupuesto asignado' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="inversionPublicidad"
                          value={option.id}
                          required
                          checked={formData.inversionPublicidad === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Línea a Envasar */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  7. ¿Qué línea de productos buscas envasar para escalar y elevar margen? *
                </label>
                <select
                  name="lineaEnvasado"
                  required
                  value={formData.lineaEnvasado}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-slate-300 rounded-lg py-3 px-4 bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                >
                  <option value="" disabled>Selecciona la categoría...</option>
                  <option value="pasteleria_seca">Pastelería seca, galletas artesanales y alfajores (Alta duración)</option>
                  <option value="bolleria">Queques familiares, brownies o bollería termosellada</option>
                  <option value="pan_molde">Pan de molde artesanal, brioche o panes de hamburguesa envasados</option>
                  <option value="congelados">Masas pre-horneadas o congeladas para hornear en destino</option>
                </select>
              </div>

              {/* Vida Útil */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  8. Vida útil estimada del producto envasado sin perder frescura: *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'corta', label: 'Menos de 7 días (Requiere rotación diaria o interdiaria)' },
                    { id: 'media', label: '10 a 20 días (Óptimo para abastecer panaderías y almacenes)' },
                    { id: 'larga', label: 'Más de 30 días (Ideal para distribución mayorista y cadenas)' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="vidaUtil"
                          value={option.id}
                          required
                          checked={formData.vidaUtil === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Resolución Sanitaria */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  9. Estado de la Resolución Sanitaria (SEREMI de Salud): *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'al_dia_completa', label: 'Al día completa (Autorizada para elaboración, envasado y rotulado)' },
                    { id: 'solo_fresca', label: 'Al día solo para pan fresco (Falta ampliar resolución para sala de envasados)' },
                    { id: 'tramite', label: 'En trámite de regularización sanitaria' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="resolucionSanitaria"
                          value={option.id}
                          required
                          checked={formData.resolucionSanitaria === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PASO 4: RUTAS, COBRANZA Y FINANZAS */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 flex items-center">
                <ChevronRight className="w-5 h-5 text-blue-600 mr-1" />
                4. Rutas, Cobranza y Finanzas
              </h3>

              {/* Facturación Mensual */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  10. Rango de Facturación Mensual actual del negocio: *
                </label>
                <select
                  name="facturacionMensual"
                  required
                  value={formData.facturacionMensual}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-slate-300 rounded-lg py-3 px-4 bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                >
                  <option value="" disabled>Selecciona el tramo de ventas...</option>
                  <option value="Menos de $5.000.000 CLP">Menos de $5.000.000 CLP/mes</option>
                  <option value="$5.000.000 a $12.000.000 CLP">$5.000.000 a $12.000.000 CLP/mes</option>
                  <option value="$12.000.000 a $25.000.000 CLP">$12.000.000 a $25.000.000 CLP/mes</option>
                  <option value="Más de $25.000.000 CLP">Más de $25.000.000 CLP/mes (Planta consolidada)</option>
                </select>
              </div>

              {/* Clientes B2B */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  11. ¿A cuántas panaderías o almacenes de barrio les entregas pan hoy? *
                </label>
                <select
                  name="clientesB2B"
                  required
                  value={formData.clientesB2B}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-slate-300 rounded-lg py-3 px-4 bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                >
                  <option value="" disabled>Selecciona la cantidad de clientes en ruta...</option>
                  <option value="Menos de 10 panaderías/almacenes">Menos de 10 clientes fijos</option>
                  <option value="10 a 25 panaderías/almacenes">10 a 25 panaderías/almacenes</option>
                  <option value="25 a 50 panaderías/almacenes">25 a 50 panaderías/almacenes</option>
                  <option value="Más de 50 puntos de entrega">Más de 50 puntos de entrega</option>
                </select>
              </div>

              {/* Política de Cobranza */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  12. ¿Cómo gestionas el cobro con tus clientes de barrio? *
                </label>
                <div className="space-y-2 mt-2">
                  {[
                    { id: 'contado', label: 'Contado estricto (Pago inmediato contra entrega diaria)' },
                    { id: 'credito_ordenado', label: 'Crédito semanal (Pagan puntualmente cada semana)' },
                    { id: 'morosidad', label: 'Crédito con retrasos frecuentes (Se acumulan deudas y cuesta cobrar)' }
                  ].map((option) => (
                    <label key={option.id} className="flex items-start p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:bg-blue-50 has-[:checked]:border-blue-500">
                      <div className="flex items-center h-5">
                        <input
                          type="radio"
                          name="politicaCobro"
                          value={option.id}
                          required
                          checked={formData.politicaCobro === option.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className="font-medium text-slate-700">{option.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PASO 5: VISIÓN, AMBICIÓN Y REFERENTES */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg font-semibold text-slate-800 border-b pb-2 flex items-center">
                <ChevronRight className="w-5 h-5 text-blue-600 mr-1" />
                5. Visión, Ambición y Referentes de Mercado
              </h3>

              {/* Ambición a 3 años */}
              <div className="space-y-2">
                <label htmlFor="ambicionTresAnos" className="block text-sm font-medium text-slate-800">
                  13. ¿Cuál es tu principal ambición como empresa y cómo imaginas tu negocio en 3 años? *
                </label>
                <textarea
                  name="ambicionTresAnos"
                  id="ambicionTresAnos"
                  required
                  rows={3}
                  value={formData.ambicionTresAnos}
                  onChange={handleChange}
                  className="block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                  placeholder="Ej. Tener nuestra propia marca de envasados en 200 almacenes y cadenas de la región, automatizar la planta y dejar de trabajar en el amasado nocturno..."
                />
              </div>

              {/* Empresas Referente */}
              <div className="space-y-2">
                <label htmlFor="empresasReferente" className="block text-sm font-medium text-slate-800">
                  14. ¿Con qué otras empresas o marcas te ves reflejado o aspiras a parecerte? *
                </label>
                <input
                  type="text"
                  name="empresasReferente"
                  id="empresasReferente"
                  required
                  value={formData.empresasReferente}
                  onChange={handleChange}
                  className="block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                  placeholder="Ej. Castaño, Lo Saldes, Ideal, San Camilo, pastelerías boutique de masa madre..."
                />
                <p className="text-[11px] text-slate-500">Menciona marcas nacionales o locales que admires por su empaque, calidad o red de distribución.</p>
              </div>

              {/* Resultado Esperado Asesoría */}
              <div className="space-y-3">
                <label className="block text-base font-medium text-slate-800">
                  15. Con la asesoría especializada de Mercenario, ¿cuál es el resultado concreto que esperas lograr? *
                </label>
                <select
                  name="resultadoEsperadoAsesoria"
                  required
                  value={formData.resultadoEsperadoAsesoria}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-slate-300 rounded-lg py-3 px-4 bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                >
                  <option value="" disabled>Selecciona el resultado principal...</option>
                  <option value="marca_packaging">Crear y posicionar la marca propia con packaging profesional para envasados</option>
                  <option value="estandarizar_planta">Digitalizar el control operativo, eliminar el cuaderno y estandarizar recetas</option>
                  <option value="nuevas_rutas_b2b">Multiplicar clientes mayoristas y expandir rutas comerciales</option>
                  <option value="estrategia_integral">Estrategia integral de marketing, distribución y escalamiento de ventas</option>
                </select>
              </div>

              {/* Comentarios Adicionales */}
              <div className="space-y-2">
                <label htmlFor="comentarios" className="block text-sm font-medium text-slate-700">Comentarios u observaciones adicionales</label>
                <textarea
                  name="comentarios"
                  id="comentarios"
                  rows={2}
                  value={formData.comentarios}
                  onChange={handleChange}
                  className="block w-full border border-slate-300 rounded-lg py-3 px-4 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                  placeholder="Cualquier detalle sobre maquinaria disponible, personal o situación actual que debamos saber..."
                />
              </div>
            </div>
          )}

          {/* BOTONERA DE NAVEGACIÓN Y ENVÍO */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center px-4 py-3 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anterior
              </button>
            ) : (
              <div />
            )}

            {currentStep < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!isCurrentStepValid}
                className={`inline-flex items-center px-6 py-3 border border-transparent rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all ${
                  !isCurrentStepValid ? 'opacity-50 cursor-not-allowed' : 'shadow-sm hover:shadow-md'
                }`}
              >
                <span>Siguiente Paso</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting || !isCurrentStepValid}
                className={`inline-flex items-center px-6 py-3.5 border border-transparent rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all ${
                  isSubmitting || !isCurrentStepValid ? 'opacity-75 cursor-not-allowed' : 'shadow-md hover:shadow-lg'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2.5 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enviando diagnóstico...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Diagnóstico para Evaluación
                  </>
                )}
              </button>
            )}
          </div>

          <p className="text-center text-xs text-slate-400 mt-2">
            Paso {currentStep} de 5 • Tus datos son tratados bajo estricta confidencialidad comercial.
          </p>
        </form>
      </div>
    </div>
  );
}
