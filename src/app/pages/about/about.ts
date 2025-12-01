import { Component, inject } from '@angular/core';
import { TitleService } from '../../services/title.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
})
export class About {
  titleService = inject(TitleService);
  title = this.titleService.title;
}
