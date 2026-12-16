// Progetto Sanity del vecchio sito; i contenuti del nuovo sito stanno nel dataset "sito" (il vecchio sito usa "production")
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "iahxe77m";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "sito";
export const apiVersion = "2025-01-01";
