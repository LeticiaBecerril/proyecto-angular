import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs-compat/Observable';
import { Proyecto } from '../models/proyecto';
import { Global } from './global';

@Injectable()
export class ProyectoService{
	public url:string;
	

	constructor(
		private _http: HttpClient
	){
		this.url = Global.url;
	}

	testService(){
		return 'Servicio de Angular';
	}

	saveProject(proyecto: Proyecto): Observable<any>{
		let params = JSON.stringify(proyecto);
		let headers = new HttpHeaders().set('Content-Type','application/json');

		return this._http.post(this.url+'salvar-proyecto', params, {headers: headers});
	}

	getProjects(): Observable<any>{
		let headers = new HttpHeaders().set('Content-Type', 'application/json');

		return this._http.get(this.url+'proyectos', {headers: headers});
	}

	getProject(id:any): Observable<any>{
		let headers = new HttpHeaders().set('Content-Type', 'application/json');

		return this._http.get(this.url+'proyecto/'+id, {headers: headers});
	}

	updateProject(project:any): Observable<any>{
		let params = JSON.stringify(project);
		let headers = new HttpHeaders().set('Content-Type', 'application/json');

		return this._http.put(this.url+'proyecto/'+project._id, params, {headers: headers});
	}

	deleteProject(id:any): Observable<any>{
		let headers = new HttpHeaders().set('Content-Type', 'application/json');

		return this._http.delete(this.url+'proyecto/'+id, {headers: headers});
	}



}
