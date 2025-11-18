/// <reference types="zudoku/client" />

interface ImportMetaEnv {
  readonly ZUDOKU_PUBLIC_GITHUB_CLIENT_ID: string;
  readonly ZUDOKU_PUBLIC_GITHUB_CLIENT_SECRET: string;
  readonly ZUDOKU_PUBLIC_GITHUB_REDIRECT_URI: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

