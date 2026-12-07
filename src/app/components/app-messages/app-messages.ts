import { Component, inject } from '@angular/core';
import { AppMessageService } from '../../services/app-message';

@Component({
  selector: 'app-app-messages',
  imports: [],
  templateUrl: './app-messages.html',
  styleUrl: './app-messages.scss',
})
export class AppMessages {
  readonly appMessageService = inject(AppMessageService);
  
}
