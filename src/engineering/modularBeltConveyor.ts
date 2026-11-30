export type EngineeringStatus = 'preliminary' | 'technical_review' | 'blocked';
export type ModularBeltInput = { conveyorLengthMm: number | null; sprocketPitchDiameterIn?: number | null };
export type EngineeringCheck = { id: string; label: string; value: string; status: 'calculated' | 'reference' | 'pending' | 'warning'; detail: string };
export type ModularBeltPreview = { status: EngineeringStatus; checks: EngineeringCheck[]; supportCount: number | null };

/** Only explicitly confirmed rules are calculated. Unknown catalog/mechanical data remains pending. */
export function calculateModularBeltPreview(input: ModularBeltInput): ModularBeltPreview {
  const checks: EngineeringCheck[] = [];
  const length = input.conveyorLengthMm;
  let supportCount: number | null = null;
  let status: EngineeringStatus = 'preliminary';

  if (length !== null && Number.isFinite(length) && length > 0) {
    supportCount = Math.max(2, Math.ceil(length / 1500));
    checks.push({ id: 'support-count', label: 'Ensambles de soporte', value: String(supportCount), status: 'calculated', detail: 'Regla confirmada: máximo nominal 1,500 mm y mínimo 2 ensambles; redondeo siempre hacia arriba.' });
    const endpointSpacing = length / (supportCount - 1);
    if (endpointSpacing > 1500) {
      checks.push({ id: 'support-layout', label: 'Distribución de soportes', value: 'Revisión requerida', status: 'warning', detail: 'Una distribución entre extremos daría ' + endpointSpacing.toFixed(0) + ' mm. Falta definir retiros y posiciones para demostrar la separación máxima de 1,500 mm.' });
      status = 'technical_review';
    }
  } else {
    checks.push({ id: 'support-count', label: 'Ensambles de soporte', value: 'Pendiente', status: 'pending', detail: 'Captura el largo del conveyor para aplicar la regla de cantidad.' });
  }

  if (input.sprocketPitchDiameterIn === 5.1) {
    checks.push({ id: 'frame-depth', label: 'Peralte de bastidor', value: '5.5 in', status: 'reference', detail: 'Referencia confirmada para diámetro de paso de 5.1 in. No extrapolar a otros sprockets.' });
  } else {
    checks.push({ id: 'frame-depth', label: 'Peralte de bastidor', value: 'Pendiente de selección', status: 'pending', detail: 'Los patines son estándar; el peralte depende del diámetro de paso de banda/sprocket. Se requiere la tabla o relación geométrica para otra variante.' });
  }

  checks.push(
    { id: 'belt-length', label: 'Longitud de banda', value: 'Pendiente de catálogo y geometría', status: 'pending', detail: 'Se calculará el recorrido y se redondeará a pasos enteros usando el paso y las reglas de montaje del fabricante.' },
    { id: 'gearmotor', label: 'Motorreductor', value: 'Pendiente de dimensionamiento', status: 'pending', detail: 'Requiere carga, velocidad, régimen de trabajo, transmisión y catálogo de selección.' },
    { id: 'shaft-bearing', label: 'Interfaz flecha/chumacera', value: 'Revisión de ingeniería', status: 'pending', detail: 'Excel: flecha de 1.5 in; chumacera indicada para eje de 1.25 in. Falta documentar el detalle de transición y montaje.' },
    { id: 'fasteners', label: 'Tornillería', value: 'Pendiente de tabla', status: 'pending', detail: 'Las cantidades se asignarán por componente cuando ingeniería proporcione la tabla.' }
  );
  return { status, checks, supportCount };
}
