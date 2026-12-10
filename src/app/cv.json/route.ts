import { resumeDataEn, resumeDataEs } from "@/data/resume";

// Se genera como archivo estático (out/cv.json) en `next build` con output: "export".
export const dynamic = "force-static";

/**
 * CV en JSON para otras aplicaciones (por ejemplo, notas.rampmaster.dev usa `presentation`
 * y `headline` para la ficha del docente en la presentación de inicio).
 */
export function GET() {
  return Response.json({
    version: 1,
    source: "https://rampmaster.dev",
    es: resumeDataEs,
    en: resumeDataEn,
  });
}
