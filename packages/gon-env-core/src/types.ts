export type EnvMap = Readonly<Record<string, string>>;
export interface EnvDiff { missing: string[]; extra: string[]; empty: string[] }
export interface EnvValidation { valid: boolean; missing: string[]; empty: string[] }

