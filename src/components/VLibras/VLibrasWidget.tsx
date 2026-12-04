import { useEffect } from 'react';

declare global {
  interface Window {
    VLibras?: {
      Widget: new (rootPath: string) => void;
    };
  }
}

declare module 'react' {
  // The generic parameter is required to match React's HTMLAttributes interface.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface HTMLAttributes<T> {
    vw?: string;
    'vw-access-button'?: string;
    'vw-plugin-wrapper'?: string;
  }
}

const VLIBRAS_SCRIPT_ID = 'vlibras-plugin-script';
const VLIBRAS_SCRIPT_URL = 'https://vlibras.gov.br/app/vlibras-plugin.js';
const VLIBRAS_APP_URL = 'https://vlibras.gov.br/app';

export function VLibrasWidget() {
  useEffect(() => {
    const initWidget = () => {
      if (window.VLibras) {
        new window.VLibras.Widget(VLIBRAS_APP_URL);
      }
    };

    const existingScript = document.getElementById(VLIBRAS_SCRIPT_ID) as HTMLScriptElement | null;

    if (existingScript) {
      initWidget();
      return;
    }

    const script = document.createElement('script');
    script.id = VLIBRAS_SCRIPT_ID;
    script.src = VLIBRAS_SCRIPT_URL;
    script.async = true;
    script.onload = initWidget;
    document.body.appendChild(script);
  }, []);

  return (
    <div vw="" className="enabled">
      <div vw-access-button="" className="active" />
      <div vw-plugin-wrapper="">
        <div className="vw-plugin-top-wrapper" />
      </div>
    </div>
  );
}