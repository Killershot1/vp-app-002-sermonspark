import { ScrollViewStyleReset } from "expo-router/html";
import type { ReactNode } from "react";
import APP_CONFIG from "../src/config/app-config";

export default function Root({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta
          name="description"
          content="SermonSpark AI helps pastors prepare sermon outlines, biblical commentary, illustrations, and calls to action."
        />
        <meta property="og:title" content={APP_CONFIG.APP_NAME} />
        <meta property="og:description" content={APP_CONFIG.APP_TAGLINE} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={APP_CONFIG.WEBSITE_URL} />
        <title>{APP_CONFIG.APP_NAME}</title>
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}

