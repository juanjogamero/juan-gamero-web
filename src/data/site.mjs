// Único origen canónico del dominio definitivo. La vista previa nunca es indexable.
export const productionOrigin = 'https://metalicasgamero.es';
export const isIndexableSite = (stage, site, base) => stage === 'production' && new URL(site).origin === productionOrigin && base === '/';
export const productionUrl = route => new URL(route, productionOrigin + '/').href;

export const isIndexableRoute = (route, registry) => Boolean(registry[route]) && registry[route].indexable !== false;
