// Información pública del titular: completar únicamente con datos confirmados.
// Los borradores de preview no constituyen una revisión jurídica final.
export const legal = {
  reviewed: false,
  legalName: '',
  taxId: '',
  businessAddress: '',
  contactEmail: '',
  registration: '', // datos registrales o «No procede», según forma jurídica
  authorization: '', // autorizaciones/colegiación si corresponde o «No procede»
  hosting: '',
  retention: '',
  recipients: '',
  transfers: '',
  additionalProcessing: '', // publicidad, DPD, decisiones automatizadas, etc., según proceda
  cookieInventory: '', // comprobación del despliegue definitivo y proveedores
  reviewDate: ''
};
export const legalRoutes = ['aviso-legal/','politica-de-privacidad/','politica-de-cookies/'];
export const legalReady = legal.reviewed === true && Object.entries(legal).every(([key,value])=>key==='reviewed'||(typeof value==='string'&&value.trim().length>0));
export const publicPhone = '+34 675 731 867';
