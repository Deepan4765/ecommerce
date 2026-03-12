/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_DEFAULT_LOCALE: string;
  readonly VITE_FEATURE_MARKETPLACE: string;
  readonly VITE_PAYMENT_PROVIDER: string;
  readonly VITE_STRIPE_PUBLIC_KEY: string;
  readonly VITE_RAZORPAY_KEY_ID: string;
  readonly VITE_ANALYTICS_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

