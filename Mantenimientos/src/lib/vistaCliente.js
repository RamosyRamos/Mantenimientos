// ── Vistas del cliente: el rechazo es interno (decisión de Tavo, 18/10/2026) ──
//
// El informe público (/servicio/:slug, ClientReport) y el historial por placa
// (/historial, ClientHistory) leen la fila entera de `servicios` (select=*).
// Un servicio que se rechazó, se corrigió y se aprobó conserva motivo_rechazo,
// rechazado_por y rechazado_at como historial INTERNO: el cliente nunca los ve.
// Las dos vistas pasan cada fila por acá antes de guardarla en su estado, así
// ningún render puede mostrarlos por descuido.
//
// Puro, sin React ni red: lo prueba vistaCliente.test.mjs (npm test).

export const CAMPOS_RECHAZO = ["rechazado", "motivo_rechazo", "rechazado_por", "rechazado_at"];

export function sinRechazo(fila) {
  if (!fila || typeof fila !== "object") return fila;
  const copia = { ...fila };
  for (const campo of CAMPOS_RECHAZO) delete copia[campo];
  return copia;
}

// Viñetas de RENDER para el detail de cada ítem (espejo de bulletize en
// Taller/src/lib/informeSecciones.js): cada línea con contenido arranca con
// '• ', sin duplicar en líneas que ya traen •/-. No se guarda en el dato.
// Las usan las DOS vistas del cliente, con whiteSpace "pre-wrap": sin eso el
// HTML junta los renglones en una sola frase (le pasaba a /historial hasta el
// 18/12/2026, que además pintaba el texto sin viñetas).
export const bulletize = (texto) => String(texto || "")
  .split("\n")
  .map(l => (l.trim() && !/^\s*[•\-]/.test(l)) ? `• ${l}` : l)
  .join("\n");
