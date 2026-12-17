import type {CapacitorConfig} from '@capacitor/cli';
// Confirme o appId antes de publicar: depois da publicação ele não muda.
const config:CapacitorConfig={appId:'br.com.listainteligente.app',appName:'Lista Inteligente',webDir:'dist',android:{minWebViewVersion:111},plugins:{CapacitorSQLite:{androidIsEncryption:false}}};
export default config;
