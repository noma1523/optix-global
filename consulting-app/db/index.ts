import {drizzle} from 'drizzle-orm/better-sqlite3';
import {nodeRuntime} from '@/lib/optix/node-runtime.mjs';
import * as schema from './schema';
export function getDb(){return drizzle(nodeRuntime().sqlite,{schema})}
