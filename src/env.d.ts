/// <reference types="vite/client" />

// 本文件必须是「脚本文件」：不能出现顶层 import / export，
// 否则下面的 declare module "*.xxx" 会被当作模块增强，对全局不生效。
interface ImportMetaEnv {
  readonly VITE_APP_BASE_URL: string;
}

declare module "*.vue" {
  import type { DefineComponent } from "vue";

  const component: DefineComponent<Record<string, never>, Record<string, never>, unknown>;
  export default component;
}
