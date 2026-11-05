'use server';

import { createClient } from '@/lib/supabase/server';

export interface DiagnosticoLead {
  id: string;
  name: string;
  email: string;
  challenge: string;
  budget: string;
  created_at: string;
}

export async function getDiagnosticosAction(): Promise<DiagnosticoLead[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return getFallbackDiagnosticos();
    }

    // Filtrar los que correspondan a diagnósticos o auditorías
    const filtrados = data.filter((l: any) => 
      l.email?.includes('@evaluacion.mercenario.cl') || 
      l.challenge?.includes('AUDITORÍA') ||
      l.challenge?.includes('PANIFICADORA')
    );

    return filtrados.length > 0 ? filtrados : getFallbackDiagnosticos();
  } catch (err) {
    console.warn('[Diagnosticos Action] Error cargando de Supabase, usando respaldo:', err);
    return getFallbackDiagnosticos();
  }
}

function getFallbackDiagnosticos(): DiagnosticoLead[] {
  return [
    {
      id: 'demo-1',
      name: 'Panadería & Pastelería La Espiga Dorada - Carlos Morales',
      email: '56987654321@evaluacion.mercenario.cl',
      budget: '$8.000.000 a $18.000.000 CLP/mes',
      created_at: '2026-11-04T20:30:00.000Z',
      challenge: `
[AUDITORÍA ESTRATÉGICA - PANIFICADORA & PASTELERÍA MAYORISTA]
• Empresa: Panadería & Pastelería La Espiga Dorada (San Miguel, Santiago)
• Contacto: Carlos Morales - WhatsApp: +56 9 8765 4321
• Facturación Mensual: $8.000.000 a $18.000.000 CLP/mes
• Sistema de Gestión: A mano en cuaderno o libreta (Anotaciones manuales de ruta)
• Capacidad de Planta: Al 90% - 100% (Saturados, no damos abasto en horas punta)
• Dependencia Operativa: Alta (Si el maestro falta o renuncia, la producción se frena)
• Cuello de Botella: En logística y reparto (furgón, chofer y entrega de madrugada)
• Presencia Digital: Solo WhatsApp para coordinar pedidos con almacenes
• Historial Inversión Publicitaria: Invertí poco dinero (menos de $100.000 CLP) sin resultados claros
• Línea a Envasar: Pastelería seca, galletas artesanales y alfajores (Alta duración)
• Vida Útil: 10 a 20 días (Óptimo para abastecer panaderías y almacenes)
• Resolución Sanitaria: Al día solo para pan fresco (Falta ampliar resolución para sala de envasados)
• Clientes B2B en Ruta: 25 a 50 panaderías/almacenes
• Política de Cobro: Crédito con retrasos frecuentes (Se acumulan deudas y cuesta cobrar)
• Ambición a 3 Años: Quiero tener mi propia marca de queques y alfajores envasados en 150 almacenes y supermercados regionales, abrir un segundo local y salir de la producción nocturna.
• Empresas Referente: Ideal en pan de molde y envasados, y Lo Saldes en calidad de pastelería
• Resultado Esperado Asesoría: Crear y posicionar la marca propia con packaging profesional para envasados
• Notas adicionales: Tenemos 2 furgones de reparto. Mi maestro pastelero lleva 8 años conmigo pero no tiene recetas escritas en fichas.
      `.trim()
    }
  ];
}

export async function generarAnalisisIAAction(diagnosticoTexto: string): Promise<{ success: boolean; analysis: string; provider?: string; error?: string }> {
  const deepseekKey = process.env.DEEPSEEK_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  const promptSystem = `
Eres el Director de Estrategia Industrial y Negocios de "Mercenario" (consultora de operaciones, software y marketing de alto nivel en Chile).
Tu objetivo es analizar las respuestas de una auditoría realizada a un dueño de una panadería tradicional que entrega pan al por mayor a almacenes de barrio, tiene pastelería y quiere envasar productos para escalar creyendo que su solución es "hacer marketing y publicidad".

Debes entregar un INFORME ESTRATÉGICO INTERNO CRÍTICO (para uso exclusivo del equipo de Mercenario antes de la reunión con el cliente), estructurado estrictamente en los siguientes 5 puntos:

1. DIAGNÓSTICO CRUDO DE LA REALIDAD (La Ilusión del Cliente vs La Realidad Operativa):
- Desenmascara la contradicción de su negocio (ej: si anota en cuaderno, si está saturado en hornos, o si la cobranza es morosa).
- Explica por qué "hacer marketing para vender más pan fresco" lo va a quebrar en lugar de ayudarlo.

2. SEMÁFORO DE VIABILIDAD & RIESGOS CRÍTICOS:
- 🟢 Puntos a Favor (Activos reales que sí tiene el negocio).
- 🟡 Riesgos Operacionales (El cuaderno, el maestro pastelero, furgón).
- 🔴 Banderas Rojas Graves (Resolución sanitaria incompleta, morosidad de almacenes, mermas).

3. EL CAMINO QUE MERCENARIO DEBE SUGERIRLE (La Hoja de Ruta):
- Qué recomendarle en concreto paso por paso.
- Por qué NO debe gastar en pauta de Facebook/Instagram todavía.
- Cómo estructurar el proyecto de envasados (pastelería seca con margen del 50% vs pan fresco con 12%).
- Cómo digitalizar sus pedidos de almacenes para frenar la fuga de plata.

4. ESTRATEGIA Y PREGUNTAS QUIRÚRGICAS PARA LA REUNIÓN:
- 3 Preguntas de impacto exactas para hacerle en la mesa que demuestren que conocemos su negocio mejor que él.
- El argumento exacto para cerrar la contratación/asesoría.

5. PROPUESTA COMERCIAL SUGERIDA (Qué servicio venderle y en cuánto):
- Servicio recomendado y rango de honorarios / modelo de trabajo en Chile.

Tono: Ejecutivo, analítico, incisivo, con visión de negocios de comida/alimentos, sin rodeos teóricos y en español de negocios chileno/latam.
`;

  // Intentar DeepSeek
  if (deepseekKey) {
    try {
      const res = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${deepseekKey}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { role: 'system', content: promptSystem },
            { role: 'user', content: `Analiza este diagnóstico de panadería y elabora el informe estratégico para la reunión:\n\n${diagnosticoTexto}` }
          ],
          temperature: 0.3
        })
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) return { success: true, analysis: content, provider: 'DeepSeek AI' };
      }
    } catch (err) {
      console.warn('[Analisis IA] Error con DeepSeek, intentando fallback:', err);
    }
  }

  // Fallback OpenAI si existiera
  if (openAiKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: promptSystem },
            { role: 'user', content: `Analiza este diagnóstico de panadería y elabora el informe estratégico para la reunión:\n\n${diagnosticoTexto}` }
          ],
          temperature: 0.3
        })
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) return { success: true, analysis: content, provider: 'OpenAI GPT-4o' };
      }
    } catch (err) {
      console.warn('[Analisis IA] Error con OpenAI fallback:', err);
    }
  }

  // Fallback Heurístico Estructurado si no hay conectividad de IA externa
  return {
    success: true,
    provider: 'Motor Heurístico Mercenario (Offline Fallback)',
    analysis: `
# INFORME DE ANÁLISIS ESTRATÉGICO INTERNO (MERCENARIO INTELLIGENCE)

### 1. DIAGNÓSTICO CRUDO DE LA REALIDAD (Ilusión vs. Operaciones)
El cliente cree que su obstáculo es "la falta de marketing y redes sociales". Sin embargo, el análisis operativo revela lo siguiente:
* **La Trampa del Cuaderno:** Al registrar ventas y compras a mano, no existe cálculo de costo estándar por kilo. La merma en harina y manteca no está cuantificada, lo que genera una fuga de rentabilidad invisible.
* **La Trampa del Pan Fresco B2B:** Su producción de pan tradicional tiene márgenes inferiores al 15% y depende de furgones de madrugada. Si hacemos marketing para meter 15 panaderías más a su ruta, colapsará sus despachos sin aumentar sus ganancias netas.
* **Dependencia Humana:** La calidad y el volumen dependen enteramente de la memoria del maestro pastelero. Si renuncia o se enferma, la planta se detiene.

### 2. SEMÁFORO DE VIABILIDAD
* 🟢 **A Favor:** Tiene una red activa de 25 a 50 almacenes en ruta (canal de distribución ya abierto y validado).
* 🟡 **Riesgo Operativo:** Capacidad de hornos al límite en horas punta. El crecimiento debe venir por productos horneados en turnos de tarde (pastelería seca).
* 🔴 **Bandera Roja Legal:** Su resolución sanitaria actual solo cubre panadería fresca. Vender productos envasados con tabla nutricional y sellos MINSAL a terceros requiere ampliación de sala de envasado.

### 3. EL CAMINO QUE DEBEMOS SUGERIRLE (Hoja de Ruta Mercenario)
1. **Frenar cualquier pauta en redes sociales para pan fresco:** Explicarle que la pauta no vende pan tradicional a almacenes.
2. **Priorizar Pastelería Seca Envasada:** Desarrollar empaques profesionales para 2 productos clave (ej. galletas artesanales y alfajores) con vida útil sobre 20 días y margen del 50%.
3. **Venta Cruzada en sus propios almacenes:** En lugar de gastar bencina buscando almacenes nuevos, colocar exhibidores con su pastelería envasada en los 30 almacenes donde hoy ya entrega pan fresco.
4. **Digitalizar pedidos en WhatsApp:** Eliminar el cuaderno y activar toma de pedidos automatizada la noche anterior.

### 4. MATRIZ DE PREGUNTAS QUIRÚRGICAS PARA LA REUNIÓN
* *"¿Cuánto te cuesta exactamente producir 1 docena de alfajores considerando luz, gas y la merma del maestro?"*
* *"¿Cuánta plata tienes hoy en la calle en deudas de almacenes que se retrasan en pagarte?"*
* *"Tu resolución sanitaria de la SEREMI, ¿incluye sala de envasado o solo elaboración fresca?"*

### 5. MODELO DE PROPUESTA COMERCIAL
* **Fase 1 (Mes 1):** Digitalización de pedidos + Fichas técnicas de costo exacto.
* **Fase 2 (Mes 2):** Creación de marca, packaging con sellos y diseño de exhibidor para almacenes.
* **Honorarios sugeridos:** $1.200.000 a $1.800.000 CLP de implementación + fee mensual o porcentaje de venta sobre la línea envasada.
    `.trim()
  };
}
