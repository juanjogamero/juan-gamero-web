// Datos comerciales que se muestran en las tres páginas informativas.
// No almacenar NIF, domicilios particulares ni documentación privada en Git.
export const publicName = 'Carpintería Metálica Juan Gamero';
export const publicPhone = '+34 675 731 867';
export const publicTel = '+34675731867';
export const legalRoutes = ['aviso-legal/','politica-de-privacidad/','politica-de-cookies/'];
// La revisión se registra por separado del contenido visible.
// No marcar como revisado sin aprobación efectiva de los textos definitivos.
export const legal = { reviewed: false, reviewDate: '' };
export const legalReady = legal.reviewed === true && /^\d{4}-\d{2}-\d{2}$/.test(legal.reviewDate);
