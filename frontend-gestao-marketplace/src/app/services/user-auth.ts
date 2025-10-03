import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {
  getUserToken() {
    // TODO: Recuperar token do localStorage

    return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsImVtYWlsIjoibW9pc2VzMkBleGFtcGxlLmNvbSIsImlhdCI6MTc1OTQ1MzA4NiwiZXhwIjoxNzU5NTM5NDg2fQ.WUQ2rVSci4MAEQPH7e0taTGP7ZFolXctvt9bBa9jCMg'
  }

}
