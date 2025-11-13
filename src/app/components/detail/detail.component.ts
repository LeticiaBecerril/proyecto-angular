import { Component, OnInit } from '@angular/core';
import { Proyecto } from '../../models/proyecto';
import { ProyectoService } from '../../services/proyecto.service';
import { Global } from '../../services/global';
import { Router, ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css'],
  providers: [ProyectoService]
})
export class DetailComponent implements OnInit {
   public url: string;  
   public project: Proyecto;
   public confirm: boolean;

  constructor(
      private _proyectoService: ProyectoService, 
      private _router: Router,
      private _route: ActivatedRoute
      ){
      this.url = Global.url; 
      this.confirm = false;
   }

  ngOnInit(){
    this._route.params.subscribe(params => {
      let id = params.id;

      this.getProject(id);
    });
  }

  getProject(id:any){
    this._proyectoService.getProject(id).subscribe(
      response => {
        
        console.log(response);
        
        this.project = response.project;
      },
      error => {
        console.log(<any>error);
      }
    )
  }
  deleteProject(id:any){
    this._proyectoService.deleteProject(id).subscribe(
      response => {
        if(response.project){
          this._router.navigate(['/proyectos']);
        }
      },
      error => {
        console.log(<any>error);
      }
    );
  }

  
  setConfirm(confirm:any){
    this.confirm = confirm;
  }


}