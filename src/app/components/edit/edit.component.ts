import { Component, OnInit } from '@angular/core';
import { Proyecto } from '../../models/proyecto';
import { ProyectoService } from '../../services/proyecto.service';
import { UploadService } from '../../services/upload.service';
import { Global } from '../../services/global';
import { Router, ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-edit',
  templateUrl: '../create/create.component.html',
  styleUrls: ['./edit.component.css'],
  providers: [ProyectoService, UploadService]
})
export class EditComponent implements OnInit {
  
  public titulo: string;
  public proyecto: Proyecto;
  public save_proyecto:any;
  public status: string;
  public filesToUpload: Array<File>;
  public url: string;

  constructor(
    private _proyectoService: ProyectoService,
    private _uploadService: UploadService,
    private _route: ActivatedRoute,
    private _router: Router
  ){
    this.titulo = "Editar proyecto";
    this.url = Global.url;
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
        this.proyecto = response.project;
      },
      error => {
        console.log(<any>error);
      }
    )
  }

  onSubmit(proyectoForm:any){
    this._proyectoService.updateProject(this.proyecto).subscribe(
    response => {
        if(response.project){
        
        // Subir la imagen
        if(this.filesToUpload){
          this._uploadService.makeFileRequest(Global.url+"upload-image/"+response.project._id, [], this.filesToUpload, 'imagen')
          .then((result:any) => {
            this.save_proyecto = result.project;
            this.status = 'success';
          });
        }else{
          this.save_proyecto = response.project;
          this.status = 'success';
        }
        
      }else{
        this.status = 'failed';
      }
      },
      error => {
        console.log(<any>error);
      }
    );
  }

  fileChangeEvent(fileInput: any){
    this.filesToUpload = <Array<File>>fileInput.target.files;
  }


}

