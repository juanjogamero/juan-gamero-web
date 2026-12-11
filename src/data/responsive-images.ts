// Las fotos actuales son ilustrativas de Pexels, no fotografías del taller.
// Elegir una variante de ancho evita descargar la versión de escritorio en todos los dispositivos.
export const imageWidths = [320,480,640,760,960,1080,1440,1920,2200];
export function imageSrcSet(src: string, widths: number[]) {
  return widths.map(width => { const url = new URL(src); url.searchParams.set('w',String(width)); return url.href+' '+width+'w'; }).join(', ');
}
