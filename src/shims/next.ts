// Nur Typen, damit `import type { Metadata } from "next"` weiter funktioniert
export type Metadata = { title?: string; description?: string; [key: string]: unknown };
