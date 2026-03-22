// V4.5 Harness — IPC Protocol
// Purpose: Message type definitions and serialization for inter-process communication.

export interface IPCMessage {
  /* TODO */
}

export function serialize(msg: IPCMessage): string {
  throw new Error("Not implemented");
}

export function deserialize(raw: string): IPCMessage {
  throw new Error("Not implemented");
}
