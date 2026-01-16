export {};
declare global {
  interface Window {
    api: {
      listPorts(): Promise<any[]>;
      connectPort(path: string): Promise<boolean>;
      ping(): Promise<string>;
      closePort(): Promise<boolean>;
    };
  }
}
