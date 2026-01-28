export {};

declare global {
  interface Window {
    chrome?: {
      webview?: {
        postMessage: (msg: any) => void;
        addEventListener: any;
        removeEventListener: any;
      };
    };
  }
}
