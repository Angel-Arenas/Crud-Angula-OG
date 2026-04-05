import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';

// En proyectos standalone se usa bootstrapApplication en lugar de platformBrowserDynamic
// provideHttpClient() reemplaza a HttpClientModule en el providers global
bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),   // ← disponible a nivel raíz para todos los componentes
  ]
}).catch(err => console.error(err));