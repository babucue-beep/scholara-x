import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "in.scholarax.app",
  appName: "Scholara X",
  webDir: "www",
  server: {
    url: "https://scholara-x-g61v.vercel.app",
    cleartext: false,
  },
};

export default config;
