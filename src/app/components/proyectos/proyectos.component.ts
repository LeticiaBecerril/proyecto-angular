import { Component, OnInit } from '@angular/core';
import { Proyecto } from '../../models/proyecto';
import { ProyectoService } from '../../services/proyecto.service';
import { Global } from '../../services/global';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.css'],
  providers: [ProyectoService]
})
export class ProyectosComponent implements OnInit {
  public proyectos: Proyecto[];
  public url: string;

  constructor(
    private _proyectoService: ProyectoService
  ){
    this.url = Global.url;
    this.proyectos = [];
  }

  ngOnInit(){
    this.getProjects();
  }

  getProjects(){
    this._proyectoService.getProjects().subscribe(
      response => {
        console.log(response);

        if(response.projects){
          this.proyectos = response.projects;
        }
      },
      error => {
        console.log(<any>error);
      }
    );
  }

}


