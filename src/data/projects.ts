// Fotografías auténticas publicadas por el taller en Instagram.
// Las miniaturas WebP se sirven desde nuestra web, sin depender de URLs temporales de Instagram.
export interface Project {code:string;title:string;category:string;service:string;description:string;image:string;}
export const projects: Project[] = [
  {
    "code": "DVTaD5HjL3A",
    "title": "Reja de seguridad a medida",
    "category": "rejas",
    "service": "rejas",
    "description": "Reja de hierro de fabricación propia, preparada para su entrega.",
    "image": "images/trabajos/DVTaD5HjL3A.webp"
  },
  {
    "code": "DUycs_VDCgH",
    "title": "Puerta metálica de servicio",
    "category": "puertas",
    "service": "puertas",
    "description": "Puerta de servicio fabricada a medida en el taller.",
    "image": "images/trabajos/DUycs_VDCgH.webp"
  },
  {
    "code": "DUydCX7jKOe",
    "title": "Tejado de chapa imitación teja",
    "category": "cubiertas",
    "service": "tejados",
    "description": "Instalación de chapa con acabado de teja tradicional en un chalet.",
    "image": "images/trabajos/DUydCX7jKOe.webp"
  },
  {
    "code": "DUycOa6jPZ_",
    "title": "Chapado lateral y frontal de nave",
    "category": "cerramientos",
    "service": "cerramientos",
    "description": "Cerramiento fabricado y montado sobre una estructura que ya estaba en pie.",
    "image": "images/trabajos/DUycOa6jPZ_.webp"
  },
  {
    "code": "DUyaZOjjLx_",
    "title": "Puerta de malla para granja",
    "category": "puertas",
    "service": "ganaderia",
    "description": "Acceso para instalaciones ganaderas con marco metálico y cierre de malla.",
    "image": "images/trabajos/DUyaZOjjLx_.webp"
  },
  {
    "code": "DUyaKrDDF2Y",
    "title": "Cubierta translúcida para patio",
    "category": "cubiertas",
    "service": "translucidas",
    "description": "Estructura ligera con paneles translúcidos que permiten el paso de luz natural.",
    "image": "images/trabajos/DUyaKrDDF2Y.webp"
  },
  {
    "code": "DUya1uKjFed",
    "title": "Porche metálico para vehículos",
    "category": "cubiertas",
    "service": "porches",
    "description": "Estructura metálica destinada a crear un espacio exterior cubierto.",
    "image": "images/trabajos/DUya1uKjFed.webp"
  },
  {
    "code": "DUybMcLDO3F",
    "title": "Cubierta de chapa con acabado en teja",
    "category": "cubiertas",
    "service": "tejados",
    "description": "Trabajo de cubierta metálica con acabado de aspecto tradicional.",
    "image": "images/trabajos/DUybMcLDO3F.webp"
  },
  {
    "code": "DUxzJvvjGCM",
    "title": "Cerramientos a medida",
    "category": "cerramientos",
    "service": "cerramientos",
    "description": "Publicación del taller sobre soluciones de cerramiento personalizadas.",
    "image": "images/trabajos/DUxzJvvjGCM.webp"
  },
  {
    "code": "DUxzEkVjKiS",
    "title": "Presentación del taller",
    "category": "arreglos",
    "service": "soldadura",
    "description": "Presentación de Carpintería Metálica Juan Gamero y su trabajo en Casariche.",
    "image": "images/trabajos/DUxzEkVjKiS.webp"
  },
  {
    "code": "DUxy-FsjBzq",
    "title": "Detalles del oficio y soldadura",
    "category": "arreglos",
    "service": "soldadura",
    "description": "Publicación sobre el cuidado de las soldaduras y los acabados del hierro.",
    "image": "images/trabajos/DUxy-FsjBzq.webp"
  },
  {
    "code": "DUybpXHDD6x",
    "title": "Estructura agrícola de archivo",
    "category": "cerramientos",
    "service": "cerramientos",
    "description": "Fotografía de archivo de una estructura agrícola publicada por el taller. No forma parte de los servicios actuales ofrecidos.",
    "image": "images/trabajos/DUybpXHDD6x.webp"
  }
];
export const categories = [{id:'todos',label:'Todos'},{id:'rejas',label:'Rejas y forja'},{id:'puertas',label:'Puertas y cancelas'},{id:'barandas',label:'Barandas'},{id:'cubiertas',label:'Tejados y porches'},{id:'cerramientos',label:'Cerramientos'},{id:'arreglos',label:'Arreglos y piezas'}];
