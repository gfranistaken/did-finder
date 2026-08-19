export interface DIDReference {
  label: string;
  url: string;
}

export interface DIDRequirement {
  number: string;
  title: string;
  content: string;
  asterisk: boolean;
  children: DIDRequirement[];
}

export interface DIDFigure {
  number: string;
  caption: string;
  page: number;
  image_data?: string;
}

export interface DIDAppendixPage {
  label: string;
  page: number;
  image_data?: string;
}

export interface DIDDocument {
  document_number: string;
  slug: string;
  title: string;
  summary: string;
  approval_date: string;
  did_format?: string;
  "963c_compliant"?: boolean;
  amsc_number: string;
  limitation: string;
  dtic_applicable: string;
  gidep_applicable: string;
  office_of_primary_responsibility: string;
  preparing_activity: string;
  project_number: string;
  applicable_forms: string;
  approval_limitation?: string;
  form_version?: string;
  use_relationship: string;
  description_purpose?: string;
  application_interrelationship?: string;
  supersedes: string[];
  related_dids: string[];
  references: DIDReference[];
  distribution_statement: string;
  preparation_instructions: DIDRequirement[];
  figures?: DIDFigure[];
  appendix_pages?: DIDAppendixPage[];
  _source?: {
    source_file: string;
    extraction_date: string;
    extraction_method: string;
  };
  _schema_version: string;
  _filename?: string;
}

export interface DIDSummary {
  document_number: string;
  slug: string;
  title: string;
  summary: string;
  approval_date: string;
  preparing_activity: string;
}

// slug -> full-text search blob, served as /search-index.json.
export type SearchIndex = Record<string, string>;
