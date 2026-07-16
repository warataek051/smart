import { Buffer } from 'buffer';
import process from 'process';

if (typeof global.Buffer === 'undefined') {
  global.Buffer = Buffer;
}

if (typeof global.process === 'undefined') {
  global.process = process as any;
} else {
  global.process = global.process || (process as any);
}

(global.process as any).env = (global.process as any).env || {};
(global.process as any).browser = true;
// ใช้ try-catch ครอบไว้ เพื่อป้องกันกรณีที่มันแก้ไขไม่ได้
try {
  (global.process as any).version = (global.process as any).version || 'v0.0';
} catch (e) {
  // ถ้าแก้ไขไม่ได้ ก็ปล่อยผ่านไป ไม่ต้องทำอะไรครับ
}if (typeof global.process.nextTick !== 'function') {
  global.process.nextTick = process.nextTick.bind(process);
}

if (typeof global.location === 'undefined') {
  (global as any).location = { protocol: 'https:' };
}
