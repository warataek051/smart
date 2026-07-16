import { Buffer } from 'buffer';
import process from 'process';

const root = globalThis as typeof globalThis & {
  Buffer?: typeof Buffer;
  process?: typeof process;
};

if (!root.Buffer) {
  root.Buffer = Buffer;
}

if (!root.process) {
  root.process = process;
}