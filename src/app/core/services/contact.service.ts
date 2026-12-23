import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ContactPayload } from '../models/portfolio.model';

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly targetEmail = 'mohamedrazk54@gmail.com';
  private readonly web3FormsKey = '055b5cfa-9435-41da-9dd3-40cd413af050';

  constructor(private readonly http: HttpClient) {}

  sendMessage(payload: ContactPayload): Observable<boolean> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });

    if (this.web3FormsKey) {
      return this.http
        .post<Web3FormsResponse>(
          'https://api.web3forms.com/submit',
          {
            access_key: this.web3FormsKey,
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            message: payload.message,
            subject: `New Portfolio Message from ${payload.name}`,
          },
          { headers }
        )
        .pipe(
          map((res) => {
            if (!res?.success) {
              throw new Error(res?.message || 'Web3Forms request failed');
            }
            return true;
          })
        );
    }

    return this.http
      .post<{ success: boolean | string; message?: string }>(
        `https://formsubmit.co/ajax/${this.targetEmail}`,
        {
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          _replyto: payload.email,
          message: payload.message,
          _subject: `New Portfolio Message from ${payload.name}`,
          _template: 'table',
          _captcha: 'false',
        },
        { headers }
      )
      .pipe(
        map((res) => {
          if (res?.success !== true && res?.success !== 'true') {
            throw new Error(res?.message || 'FormSubmit request failed');
          }
          return true;
        })
      );
  }
}
