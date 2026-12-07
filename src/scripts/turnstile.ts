// Configuración necesaria para renderizar un widget Turnstile.
export interface TurnstileOptions {
  sitekey: string;
  action: string;
  theme: "light" | "dark" | "auto";
  language: string;
  size: "normal" | "compact" | "flexible";
  "response-field": boolean;
  "refresh-expired": "auto" | "manual" | "never";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": (errorCode: string) => void;
  "timeout-callback": () => void;
  "unsupported-callback": () => void;
}

// Operaciones de Cloudflare utilizadas por nuestra aplicación.
export interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileOptions): string;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
  getResponse(widgetId: string): string;
}

const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js" +
  "?render=explicit&onload=secnodeTurnstileOnload";

const browser = window as Window & {
  turnstile?: TurnstileApi;
  secnodeTurnstileOnload?: () => void;
};

// Compartir la misma carga entre todos los componentes.
let loadingPromise: Promise<TurnstileApi> | undefined;

/**
 * Carga la API oficial de Cloudflare una sola vez.
 * Utiliza el callback oficial de inicialización para
 * mantener la compatibilidad con la carga asíncrona.
 */
export function loadTurnstile(): Promise<TurnstileApi> {
  if (loadingPromise) {
    return loadingPromise;
  }

  loadingPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");

    const timeoutId = window.setTimeout(() => {
      fail("Tiempo de espera agotado al cargar Turnstile.");
    }, 15000);

    function fail(message: string): void {
      window.clearTimeout(timeoutId);

      delete browser.secnodeTurnstileOnload;

      script.remove();

      reject(new Error(message));
    }

    // Cloudflare ejecutará este callback cuando
    // su API esté preparada para renderizar widgets.
    browser.secnodeTurnstileOnload = () => {
      const api = browser.turnstile;

      if (!api || typeof api.render !== "function") {
        fail("La API de Turnstile no está disponible.");
        return;
      }

      window.clearTimeout(timeoutId);

      delete browser.secnodeTurnstileOnload;

      resolve(api);
    };

    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;

    script.addEventListener(
      "error",
      () => {
        fail("No se pudo descargar Cloudflare Turnstile.");
      },
      { once: true },
    );

    document.head.appendChild(script);
  }).catch((error: unknown) => {
    loadingPromise = undefined;
    throw error;
  });

  return loadingPromise;
}
