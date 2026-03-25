import { ProtocolMeasure, MeasureInfo, ModelPhrase, DisciplinaryConsequence } from './types';

export const PROTOCOL_MEASURES: MeasureInfo[] = [
  {
    id: ProtocolMeasure.ADVERTENCIA,
    title: "Medida 1: Advertencia",
    description: "El árbitro detendrá el partido y comunicará al delegado de campo la existencia de violencia verbal continuada. El delegado, vía megafonía o personalmente, advertirá a los autores para que cesen. El árbitro anotará la incidencia en el acta (hora, descripción, medida aplicada).",
    practicalCase: {
      title: "Partido Juvenil — Minuto 34",
      description: "Aficionados locales insultan reiteradamente al asistente. El árbitro detiene el juego, informa al delegado y este avisa por megafonía. Los insultos cesan. El árbitro reanuda y lo anota en el acta."
    }
  },
  {
    id: ProtocolMeasure.SUSPENSION_TEMPORAL,
    title: "Medida 2: Suspensión Temporal",
    description: "Si persiste la violencia verbal, el árbitro suspenderá temporalmente el partido e invitará a los equipos a los vestuarios. Se repetirán los mensajes por megafonía. Si se identifica y expulsa a los autores, el partido podrá reanudarse.",
    practicalCase: {
      title: "Mismo partido — Minuto 51",
      description: "Los insultos se reanudan. El árbitro suspende temporalmente. Tras 10 minutos y salida de los aficionados problemáticos, reanuda el encuentro y anota en el acta la hora de inicio y fin de la suspensión."
    }
  },
  {
    id: ProtocolMeasure.SUSPENSION_DEFINITIVA,
    title: "Medida 3: Suspensión Definitiva",
    description: "Si los autores no pueden ser expulsados, o si nuevos espectadores reproducen actos similares, el árbitro acordará la suspensión definitiva. La decisión es irrevocable. El acta detallada debe remitirse al órgano disciplinario en un máximo de 24 horas.",
    practicalCase: {
      title: "Minuto 67 — Incidente racista",
      description: "Nuevo grupo profiere comentarios racistas. Sin poder identificar a los autores y habiéndose aplicado ya las Medidas 1 y 2, el árbitro suspende definitivamente y remite el acta completa al Comité de Competición."
    }
  }
];

export const MODEL_PHRASES: ModelPhrase[] = [
  {
    context: "Al aplicar Medida 1",
    text: "Detengo el partido por violencia verbal continuada. Delegado, proceda según protocolo e informe por megafonía."
  },
  {
    context: "Al delegado (Medida 1)",
    text: "Le comunico la existencia de violencia verbal. Solicito que advierta por megafonía a los responsables y que cesen de inmediato."
  },
  {
    context: "A los capitanes (Medida 2)",
    text: "Suspensión temporal por persistencia de violencia verbal. Ambos equipos a vestuarios. Informaré cuando sea posible reanudar."
  },
  {
    context: "Al aplicar Medida 3",
    text: "Declaro la suspensión definitiva del partido por violencia verbal reiterada. La decisión quedará reflejada en el acta."
  },
  {
    context: "Ante expresiones racistas",
    text: "Lo ocurrido constituye una manifestación discriminatoria. Queda recogido en el acta y será comunicado al órgano disciplinario."
  }
];

export const DISCIPLINARY_CONSEQUENCES: DisciplinaryConsequence[] = [
  {
    infractor: "Club local",
    consequences: ["Pérdida del partido", "Multa económica", "Cierre temporal del campo o prohibición de acceso de público"]
  },
  {
    infractor: "Espectador responsable",
    consequences: ["Expulsión inmediata del recinto", "Prohibición de acceso a instalaciones deportivas", "Posible denuncia ante autoridades"]
  },
  {
    infractor: "Jugador o técnico",
    consequences: ["Sanción disciplinaria según el Código Disciplinario: desde apercibimiento hasta inhabilitación temporal"]
  },
  {
    infractor: "Delegado de campo",
    consequences: ["Responsabilidad subsidiaria si no adoptó las medidas a su alcance para evitar o atajar los incidentes"]
  }
];
