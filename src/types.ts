export enum ProtocolMeasure {
  ADVERTENCIA = 1,
  SUSPENSION_TEMPORAL = 2,
  SUSPENSION_DEFINITIVA = 3,
}

export interface PracticalCase {
  title: string;
  description: string;
}

export interface MeasureInfo {
  id: ProtocolMeasure;
  title: string;
  description: string;
  practicalCase: PracticalCase;
}

export interface ModelPhrase {
  context: string;
  text: string;
}

export interface DisciplinaryConsequence {
  infractor: string;
  consequences: string[];
}
