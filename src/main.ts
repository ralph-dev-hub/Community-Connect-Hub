// Zone.js is required unless you opt into zoneless mode
import 'zone.js';

import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';  // 👈 import withFetch
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Angular Material + Animations
import { importProvidersFrom } from '@angular/core';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    // ✅ Angular core + your app providers
    provideHttpClient(withFetch()),   // 👈 enable fetch for HttpClient

    importProvidersFrom(
      // add Angular Material modules here if needed
    ),
    ...appConfig.providers
  ]
}).catch((err) => console.error(err));

