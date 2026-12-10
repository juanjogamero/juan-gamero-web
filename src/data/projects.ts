// Selección provisional de publicaciones públicas de Juan Gamero.
// Cuando dispongamos de los originales, añadir la ruta de cada foto a image.
export interface Project {code:string;title:string;category:string;service:string;description:string;image?:string;}
export const projects: Project[] = [
  {
    "code": "DVTaD5HjL3A",
    "title": "Reja de seguridad a medida",
    "category": "rejas",
    "service": "rejas",
    "description": "Reja de hierro de fabricación propia, preparada para su entrega."
  },
  {
    "code": "DUycs_VDCgH",
    "title": "Puerta metálica de servicio",
    "category": "puertas",
    "service": "puertas",
    "description": "Puerta de servicio fabricada a medida en el taller."
  },
  {
    "code": "DUydCX7jKOe",
    "title": "Tejado de chapa imitación teja",
    "category": "cubiertas",
    "service": "tejados",
    "description": "Instalación de chapa con acabado de teja tradicional en un chalet."
  },
  {
    "code": "DUybpXHDD6x",
    "title": "Estructura de nave para el olivar",
    "category": "estructuras",
    "service": "estructuras",
    "description": "Entramado metálico para guardar tractores, maquinaria y aperos agrícolas."
  },
  {
    "code": "DUycOa6jPZ_",
    "title": "Chapado lateral y frontal de nave",
    "category": "cerramientos",
    "service": "cerramientos",
    "description": "Cerramiento fabricado y montado sobre una estructura que ya estaba en pie."
  },
  {
    "code": "DUyaZOjjLx_",
    "title": "Puerta de malla para granja",
    "category": "puertas",
    "service": "ganaderia",
    "description": "Acceso para instalaciones ganaderas con marco metálico y cierre de malla."
  },
  {
    "code": "DUyaKrDDF2Y",
    "title": "Cubierta translúcida para patio",
    "category": "cubiertas",
    "service": "translucidas",
    "description": "Estructura ligera con paneles translúcidos que permiten el paso de luz natural."
  },
  {
    "code": "DUya1uKjFed",
    "title": "Porche metálico para vehículos",
    "category": "cubiertas",
    "service": "porches",
    "description": "Estructura metálica destinada a crear un espacio exterior cubierto."
  },
  {
    "code": "DUybMcLDO3F",
    "title": "Cubierta de chapa con acabado en teja",
    "category": "cubiertas",
    "service": "tejados",
    "description": "Trabajo de cubierta metálica con acabado de aspecto tradicional."
  }
];
export const categories = [{id:'todos',label:'Todos'},{id:'rejas',label:'Rejas y forja'},{id:'puertas',label:'Puertas y cancelas'},{id:'barandas',label:'Barandas'},{id:'cubiertas',label:'Tejados y porches'},{id:'estructuras',label:'Estructuras'},{id:'cerramientos',label:'Cerramientos'},{id:'arreglos',label:'Arreglos y piezas'}];
