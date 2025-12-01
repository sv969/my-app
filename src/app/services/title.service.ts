import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TitleService {
  readonly title = signal('sampath sai varukolu');
}
