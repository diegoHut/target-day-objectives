// src/data/objetivos.js
export const anios = ['2026', '2027']

export const categorias = [
  {
    id: 'sustentabilidad',
    nombre: 'Sustentabilidad',
    icono: 'leaf',
    metricaImpacto: { valor: '-14%', etiqueta: 'toneladas de C02 producidas respecto a 2027' },
    acciones: [
      {
        id: 'sus-consumo-agua',
        titulo: 'Consumo de Agua',
        descripcion: 'Factibilidad para centralizar el proceso de lavado de mangueras',
        medida: 'M3',
        objetivo2026: '-10%',
        resultado2026: '-29.5%',
        objetivo2027: '-10%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 12
      },
      {
        id: 'sus-consumo-electricidad',
        titulo: 'Consumo energético Electricidad',
        descripcion: 'Indicador de desempeño energético en Terminado KWh/Volúmen de aire comprimido.',
        medida: 'Kw/h',
        objetivo2026: '-3.5%',
        resultado2026: '-12.6%',
        objetivo2027: '-3%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 13
      },
      {
        id: 'sus-consumo-gas',
        titulo: 'Consumo energético Gas',
        descripcion: 'Puesta en marcha de caldera Bosch.',
        medida: 'M3',
        objetivo2026: '-15%',
        resultado2026: '-42.0%',
        objetivo2027: '-20%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 21
      },
      {
        id: 'sus-emisiones-co2',
        titulo: 'Reducir emisiones de CO2 anual (Alcance 1 y 2)',
        descripcion: 'Seguimiento a los planes de reducción de consumo de gas natural y electricidad para impactar en Alcance 1 y Alcance 2.',
        medida: 'ton',
        objetivo2026: '-10%',
        resultado2026: '-34.2%',
        objetivo2027: '-14%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 15
      },
      {
        id: 'sus-residuos-peligrosos',
        titulo: 'Generación de Residuos peligrosos',
        descripcion: 'Presentar un prototipo para mejorar la limpieza de la tina de solvente. Cambio en el método de limpieza de tinas de solvente',
        medida: 'TON',
        objetivo2026: '≤52',
        resultado2026: '≤48.8',
        objetivo2027: '≤38',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 50
      },
    ],
  },
  {
    id: 'seguridad',
    nombre: 'Seguridad',
    icono: 'shield',
    metricaImpacto: { valor: '0', etiqueta: 'Accidentes con días perdidos' },
    acciones: [
      {
        id: 'seg-situaciones-riesgo',
        titulo: 'Número de situaciones de riesgo por persona',
        descripcion: 'Verificar infraestructura de eRisk para reportes de DS asociados a comportamiento. Enviar un reporte mensual del indicador y el manual de cómo levantar una DS',
        medida: 'DS',
        objetivo2026: '4',
        resultado2026: '4.1',
        objetivo2027: '5',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 5
      },
      {
        id: 'seg-trir',
        titulo: 'TRIR',
        descripcion: 'Implementeación del procedimiento de LOTOTO al 100%',
        medida: ' ',
        objetivo2026: '0',
        resultado2026: '0.17',
        objetivo2027: '0',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 0.1
      },
      {
        id: 'seg-auditoria-safering',
        titulo: 'Auditoría SAFERING',
        descripcion: 'Implementar el proceso de SAFE START para mejorar la cultura de seguridad',
        medida: '',
        objetivo2026: '≥ 84%',
        resultado2026: '92%',
        objetivo2027: '≥ 93%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: 95
      },
      {
        id: 'seg-sistemas-gestion',
        titulo: 'Unificar los sistemas de Gestión (140001, 500001, 450001)',
        descripcion: 'Integrar en las cláusiñas 4, 5, 7, 9, y 10 la información general del sistema MASSEn y en las cláusulas restantes considerar la información referente a cada estándar ISO',
        medida: '',
        objetivo2026: '',
        resultado2026: '',
        objetivo2027: 'OK',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      }
    ],
  },
  {
    id: 'ergonomia',
    nombre: 'Ergonomía',
    icono: 'ergonomia',
    metricaImpacto: { valor: '60%', etiqueta: 'Evaluación en la planta' },
    acciones: [
      {
        id: 'seg-evaluacion-ergonomica',
        titulo: 'Evaluación ergonómica de estaciones de trabajo',
        descripcion: 'Generar un programa de evaluaciones ergonómicas que incluya todas las estaciones de trabajo. Presentación de avances en las reuniones mensuales.',
        medida: '',
        objetivo2026: '0%',
        resultado2026: '',
        objetivo2027: '60%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      }
    ]
  },
  {
    id: 'mantenimiento',
    nombre: 'Mantenimiento',
    icono: 'wrench',
    metricaImpacto: { valor: '', etiqueta: '' },
    acciones: [
      {
        id: 'man-tiempo-muerto',
        titulo: 'Tiempo Muerto Mensual',
        descripcion: 'Porcentaje de tiempo muerto respecto al TTO.',
        medida: '%',
        objetivo2026: '≤0.5% del TTO',
        resultado2026: '',
        objetivo2027: '≤0.5% del TTO',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
      {
        id: 'man-disponibilidad',
        titulo: 'Disponibilidad de maquinaria',
        descripcion: 'Disponibilidad de maquinaria respecto al TTO.',
        medida: '%',
        objetivo2026: '≥99.5% del TTO',
        resultado2026: '',
        objetivo2027: '≥99.5% del TTO',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
      {
        id: 'man-cumplimiento-preventivo',
        titulo: 'Cumplimiento de Mantenimiento Preventivo',
        descripcion: 'Cumplimiento mensual del plan de mantenimiento preventivo.',
        medida: '',
        objetivo2026: '≥99% Mensual vs Programado',
        resultado2026: '',
        objetivo2027: '100%',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
      {
        id: 'man-software-maintainx',
        titulo: 'Implementar Software de Mantenimiento',
        descripcion: 'Digitalización de levantamiento de órdenes de trabajo e indicadores',
        medida: '',
        objetivo2026: '',
        resultado2026: '',
        objetivo2027: 'MaintainX',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
    ],
  },
  {
    id: 'mantenimiento-vulcanizado',
    nombre: 'Mantenimiento Vulcanizado',
    icono: 'wrench',
    metricaImpacto: { valor: '11', etiqueta: 'Autocalves con entrada de carros automáticos' },
    acciones: [
      {
        id: 'man-autoclaves',
        titulo: 'Eficientar el proceso de ingreso de carros en autoclaves',
        descripcion: 'Implementación de sistema de sincronización para la entrada de carros de autoclave',
        medida: '',
        objetivo2026: '0',
        resultado2026: '',
        objetivo2027: '11',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
    ],
  },
  {
    id: 'digitalizacion',
    nombre: 'Digitalización',
    icono: 'grid',
    metricaImpacto: { valor: '', etiqueta: '' },
    acciones: [
      {
        id: 'dig-oee-digital',
        titulo: 'Implementación de OEE digital en GM, QC y NISSAN L02G',
        descripcion: 'Despliegue del OEE digital en las líneas GM, QC y NISSAN L02G.',
        medida: 'Cantidad',
        objetivo2026: '15',
        resultado2026: '17',
        objetivo2027: '73',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
      {
        id: 'dig-autoclaves',
        titulo: 'Colección de datos de autoclaves (Arranque coordinado)',
        descripcion: 'Colección de datos de autoclaves con arranque coordinado.',
        medida: 'Cantidad',
        objetivo2026: 'N/A',
        resultado2026: '',
        objetivo2027: '11',
        estado: '',
        comparativa: '',
        grafica: null,
        scale: null
      },
    ],
  },
]