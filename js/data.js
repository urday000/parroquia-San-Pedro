export const defaults={nombre:'Parroquia San Pedro de Aplao',titulo:'Caminemos juntos en la fe',subtitulo:'Una comunidad de esperanza, oración y servicio.',mensaje:'Bienvenidos a este espacio de encuentro con nuestra comunidad parroquial.',historia:'Información histórica pendiente de confirmación.',telefono:'',correo:'',direccion:'Aplao, Castilla, Arequipa',foto:'',fotoComunidad:'',etiquetaComunidad:'Nuestra comunidad',tituloComunidad:'Una parroquia para todos',logo:'',noticias:[],misas:[]};
import {db} from './firebase-config.js';
import {doc,getDoc,onSnapshot,runTransaction} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
let cache=structuredClone(defaults), revision=0;
const privateRef=doc(db,'gestion','contenido'), publicRef=doc(db,'publicacion','contenido');
export function read(){return structuredClone(cache)}
export async function loadAdmin(){const snap=await getDoc(privateRef);cache={...structuredClone(defaults),...snap.data()?.data};revision=snap.data()?.revision||0;return read()}
export function subscribePublic(render,error){return onSnapshot(publicRef,s=>{cache={...structuredClone(defaults),...s.data()};render()},error)}
export async function save(data){const clean=structuredClone(data);const published={...clean,misas:clean.misas.filter(r=>r.publicado),noticias:clean.noticias.filter(r=>r.publicado)};await runTransaction(db,async t=>{const current=await t.get(privateRef);if((current.data()?.revision||0)!==revision)throw Error('Otro administrador modificó los datos. Recarga antes de continuar.');t.set(privateRef,{data:clean,revision:revision+1});t.set(publicRef,published)});revision++;cache=clean}
export function el(tag,text,cls){const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n}
export function imageURL(value){try{const u=new URL(value,location.href);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
