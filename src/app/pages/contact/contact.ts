import { Component, inject } from '@angular/core';
import { TitleService } from '../../services/title.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class Contact {
  titleService = inject(TitleService);
  title = this.titleService.title;
}
