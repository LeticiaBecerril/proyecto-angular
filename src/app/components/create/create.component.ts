import { Component, OnInit } from '@angular/core';
import { Proyecto } from '../../models/proyecto';
import { ProyectoService } from '../../services/proyecto.service';
import { Global } from '../../services/global';
import { UploadService } from '../../services/upload.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css'],
  providers: [ProyectoService, UploadService]
})
export class CreateComponent implements OnInit {

  public proyecto: Proyecto;
  public url: string;
  public titulo: string;
  public status: string;
  public save_proyecto: any;
  public filesToUpload: Array<File>;




  constructor(
    private _proyectoService: ProyectoService,
    private _uploadService: UploadService

  ) {
    this.titulo = "Crear proyecto";
    this.proyecto = new Proyecto('', '', '', '', 2023, '');
    this.status = 'failed';
    this.save_proyecto = '';
    this.filesToUpload = [];
    this.url = Global.url;
  }

  ngOnInit() {
  }

  onSubmit(form: any) {
    // Guardar datos básicos
    this._proyectoService.saveProject(this.proyecto).subscribe(
      response => {
        console.log(response);

        if (response.project) {
          // Subir la imagen
          this._uploadService.makeFileRequest(Global.url + "upload-image/" + response.project._id, [], this.filesToUpload, 'imagen')
            .then((result: any) => {

              this.save_proyecto = result.project;
              this.status = 'success';
              console.log(result);
              form.reset();
            });
        } else {
          this.save_proyecto = response.project
          this.status = 'failed';
        }
      },
      error => {
        console.log(<any>error);
      }
    );


  }

  fileChangeEvent(fileInput: any) {
    console.log(fileInput);
    this.filesToUpload = <Array<File>>fileInput.target.files;
  }

}

