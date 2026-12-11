import { siteLocation } from '../src/data/site.mjs';
export const testBasePath=siteLocation(process.env.DEPLOY_TARGET).base;
export const testBase='http://127.0.0.1:4321'+testBasePath;
