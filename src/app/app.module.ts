import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { routing, appRoutingProviders } from './app.routing';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AboutComponent } from './components/about/about.component';
import { ProyectosComponent } from './components/proyectos/proyectos.component';
import { CreateComponent } from './components/create/create.component';
import { ContactComponent } from './components/contact/contact.component';
import { DetailComponent } from './components/detail/detail.component';
import { ErrorComponent } from './components/error/error.component';
import { EditComponent } from './components/edit/edit.component';



@NgModule({
  declarations: [
    AppComponent,
    AboutComponent,
    ProyectosComponent,
    CreateComponent,
    ContactComponent,
    DetailComponent,
    ErrorComponent,
    EditComponent
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    routing,  
    HttpClientModule, 
    FormsModule
  ],
  providers: [
     appRoutingProviders
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }