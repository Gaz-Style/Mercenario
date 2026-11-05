'use server';

import { createClient } from '@/lib/supabase/server';
import { sendEmail } from '@/lib/email';

export async function submitDiagnosticoAction(payload: {
  empresa: string;
  contacto: string;
  telefono: string;
  ubicacion: string;
  sistemaGestion: string;
  capacidadInstalada: string;
  dependenciaMaestro: string;
  cuelloBotella: string;
  presenciaDigital: string;
  inversionPublicidad: string;
  lineaEnvasado: string;
  vidaUtil: string;
  resolucionSanitaria: string;
  facturacionMensual: string;
  clientesB2B: string;
  politicaCobro: string;
  ambicionTresAnos: string;
  empresasReferente: string;
  resultadoEsperadoAsesoria: string;
  comentarios: string;
}) {
  const cleanPhone = payload.telefono.replace(/\D/g, '') || 'cliente';
  const emailLead = `${cleanPhone}@evaluacion.mercenario.cl`;

  const diagnosticoTexto = `
======================================================
AUDITORÍA DE VIABILIDAD - PANIFICADORA & PASTELERÍA
======================================================
1. DATOS DEL NEGOCIO:
• Empresa: ${payload.empresa}
• Dueño/Contacto: ${payload.contacto}
• Teléfono WhatsApp: ${payload.telefono}
• Ubicación de la Planta: ${payload.ubicacion || 'No especificada'}

2. OPERACIONES & CONTROL:
• Sistema de Gestión: ${payload.sistemaGestion}
• Capacidad de Hornos: ${payload.capacidadInstalada}
• Dependencia del Maestro: ${payload.dependenciaMaestro}
• Cuello de Botella Crítico: ${payload.cuelloBotella}

3. DIGITAL & ENVASADOS:
• Presencia Digital: ${payload.presenciaDigital}
• Historial Inversión en Publicidad: ${payload.inversionPublicidad}
• Línea que Busca Envasar: ${payload.lineaEnvasado}
• Vida Útil Esperada: ${payload.vidaUtil}
• Resolución Sanitaria (SEREMI): ${payload.resolucionSanitaria}

4. RUTAS & FINANZAS:
• Facturación Mensual: ${payload.facturacionMensual}
• Clientes B2B en Ruta: ${payload.clientesB2B}
• Política de Cobranza: ${payload.politicaCobro}

5. VISIÓN & REFERENTES:
• Ambición a 3 Años: ${payload.ambicionTresAnos}
• Empresas/Marcas Referente: ${payload.empresasReferente}
• Resultado Esperado con Mercenario: ${payload.resultadoEsperadoAsesoria}
• Observaciones: ${payload.comentarios || 'Sin comentarios adicionales'}
======================================================
  `.trim();

  // 1. Guardar en Supabase
  try {
    const supabase = await createClient();
    await supabase.from('leads').insert([{
      name: `${payload.empresa} - ${payload.contacto}`,
      email: emailLead,
      challenge: diagnosticoTexto,
      budget: payload.facturacionMensual || '$10.000.000 CLP'
    }]);
  } catch (dbErr) {
    console.warn('[Diagnóstico Action] Error guardando en Supabase:', dbErr);
  }

  // 2. Enviar correo de notificación ejecutiva al administrador (mcruz1232@gmail.com)
  try {
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'mcruz1232@gmail.com';
    const htmlEmail = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: auto; padding: 25px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; color: #1a202c;">
        <div style="background-color: #2563eb; padding: 18px 24px; border-radius: 8px 8px 0 0; margin: -25px -25px 20px -25px; color: #ffffff;">
          <span style="font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; opacity: 0.9;">Nuevo Diagnóstico B2B Recibido</span>
          <h1 style="margin: 6px 0 0 0; font-size: 20px; font-weight: 800;">${payload.empresa}</h1>
          <p style="margin: 4px 0 0 0; font-size: 13px; opacity: 0.9;">Dueño: ${payload.contacto} • Tel: ${payload.telefono}</p>
        </div>

        <div style="font-size: 13px; line-height: 1.6;">
          <h3 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-top: 15px; font-size: 14px;">1. Operaciones & Control</h3>
          <p><strong>• Sistema de Gestión:</strong> ${payload.sistemaGestion}</p>
          <p><strong>• Capacidad de Hornos:</strong> ${payload.capacidadInstalada}</p>
          <p><strong>• Dependencia del Maestro:</strong> ${payload.dependenciaMaestro}</p>
          <p><strong>• Cuello de Botella:</strong> ${payload.cuelloBotella}</p>

          <h3 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-top: 15px; font-size: 14px;">2. Proyecto Envasados & Digital</h3>
          <p><strong>• Presencia Digital:</strong> ${payload.presenciaDigital}</p>
          <p><strong>• Inversión en Publicidad:</strong> ${payload.inversionPublicidad}</p>
          <p><strong>• Línea a Envasar:</strong> ${payload.lineaEnvasado}</p>
          <p><strong>• Vida Útil:</strong> ${payload.vidaUtil}</p>
          <p><strong>• Resolución Sanitaria:</strong> ${payload.resolucionSanitaria}</p>

          <h3 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-top: 15px; font-size: 14px;">3. Finanzas, Rutas & Ambición</h3>
          <p><strong>• Facturación Mensual:</strong> ${payload.facturacionMensual}</p>
          <p><strong>• Clientes en Ruta:</strong> ${payload.clientesB2B}</p>
          <p><strong>• Cobranza:</strong> ${payload.politicaCobro}</p>
          <p><strong>• Ambición a 3 Años:</strong> ${payload.ambicionTresAnos}</p>
          <p><strong>• Empresas Referente:</strong> ${payload.empresasReferente}</p>
          <p><strong>• Objetivo con Mercenario:</strong> ${payload.resultadoEsperadoAsesoria}</p>
          ${payload.comentarios ? `<p><strong>• Comentarios:</strong> ${payload.comentarios}</p>` : ''}
        </div>

        <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #e2e8f0; text-align: center;">
          <a href="https://wa.me/${cleanPhone}" style="display: inline-block; background-color: #16a34a; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: bold;">
            Abrir Chat con el Emprendedor en WhatsApp
          </a>
        </div>
      </div>
    `;

    await sendEmail({
      to: adminEmail,
      subject: `🍞 Nuevo Diagnóstico Panadería: ${payload.empresa} (${payload.contacto})`,
      text: diagnosticoTexto,
      html: htmlEmail
    });
  } catch (emailErr) {
    console.warn('[Diagnóstico Action] Error despachando correo:', emailErr);
  }

  return { success: true };
}

