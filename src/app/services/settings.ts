
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ManagedUser } from '../models/managed-user';
import { environment } from '../../environments/environment';

interface ProfileUpdateResponse {
  message: string;
  user: ManagedUser;
}

@Service()
export class SettingsService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/users`;

  updateMyProfile(data: {
    name: string;
    email: string;
    phone: string;
  }): Observable<ProfileUpdateResponse> {
    return this.http.put<ProfileUpdateResponse>(
      `${this.apiUrl}/profile`,
      data
    );
  }

  getMyProfile(): Observable<{ user: ManagedUser }> {
    return this.http.get<{ user: ManagedUser }>(
      `${this.apiUrl}/loggedin-user`
    );
  }
}
