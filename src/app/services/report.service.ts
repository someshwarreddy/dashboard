
import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { UserReport } from '../models/user-report';
import { environment } from '../../environments/environment';

@Service()
export class ReportService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/reports`;

  getUserReports(): Observable<UserReport> {
    return this.http.get<UserReport>(
      `${this.apiUrl}/users`
    );
  }
}
