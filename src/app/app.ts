import { Component, inject, OnInit, } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AuthActions from './store/auth.actions';
// import { ThemeService } from './services/theme';
import { TranslateService } from '@ngx-translate/core';
import { AppMessages } from './components/app-messages/app-messages';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppMessages],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private store = inject(Store);
  // private themeService = inject(ThemeService);
  private translate = inject(TranslateService);

  ngOnInit() {
    this.store.dispatch(AuthActions.restoreAuth());

    const savedLanguage = localStorage.getItem('language');

    const supportedLanguages = ['en', 'hi', 'te'];

    const initialLanguage =
      savedLanguage && supportedLanguages.includes(savedLanguage)
        ? savedLanguage
        : 'en';

    this.translate.use(initialLanguage);
  }

}
