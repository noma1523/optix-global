import {betterAuth} from 'better-auth';
import {nodeRuntime} from './optix/node-runtime.mjs';
export function authOptions(sqlite,environment=process.env){
  const baseURL=environment.BETTER_AUTH_URL||environment.RENDER_EXTERNAL_URL||(environment.NODE_ENV!=='production'?'http://localhost:3000':'');
  const secret=environment.BETTER_AUTH_SECRET;
  if(!baseURL||!secret||secret.length<32)throw Error('Configurer BETTER_AUTH_URL et BETTER_AUTH_SECRET avant le démarrage.');
  const url=new URL(baseURL);
  if(url.origin!==baseURL||environment.NODE_ENV==='production'&&url.protocol!=='https:')throw Error('Origine de connexion invalide : HTTPS requis en production.');
  return {appName:'Optix Global',database:sqlite,baseURL,secret,trustedOrigins:[baseURL],
    emailAndPassword:{enabled:true,disableSignUp:true,minPasswordLength:12,maxPasswordLength:128},
    session:{expiresIn:8*60*60,updateAge:30*60,cookieCache:{enabled:false}},
    rateLimit:{enabled:true,storage:'database',window:60,max:30,customRules:{'/sign-in/email':{window:60,max:5}}},
    advanced:{useSecureCookies:url.protocol==='https:',defaultCookieAttributes:{httpOnly:true,sameSite:'lax'},ipAddress:{ipAddressHeaders:['x-forwarded-for']}},
  };
}
let instance;
export function getAuth(){return instance??=(betterAuth(authOptions(nodeRuntime().sqlite)));}
