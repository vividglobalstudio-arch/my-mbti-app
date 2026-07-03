export type Letter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type Dimension = "EI" | "SN" | "TF" | "JP";

export interface QuestionOption {
  text: string;
  value: Letter;
}

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: [QuestionOption, QuestionOption];
}

export interface PartnerMatch {
  type: string;
  title: string;
  reason: string;
}

export interface Persona {
  type: string;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestPartner: PartnerMatch;
  worstPartner: PartnerMatch;
}
