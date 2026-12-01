import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });
    auth = TestBed.inject(AuthService);
  });

  afterEach(() => localStorage.clear());

  it('authenticates Emily with a valid password', () => {
    let result: boolean | undefined;
    auth.enviar(' Emily ', '123456').subscribe(value => {
      result = value;
    });

    expect(result).toBe(true);
    expect(auth.autenticado).toBe(true);
  });

  it('rejects an incorrect name', () => {
    let error: Error | undefined;
    auth.enviar('Alex', '123456').subscribe({
      error: (value: Error) => {
        error = value;
      },
    });

    expect(error?.message).toBe('Nome ou senha incorretos');
    expect(auth.autenticado).toBe(false);
  });

  it('clears an existing session after invalid credentials', () => {
    auth.enviar('Emily', '123456').subscribe();
    auth.enviar('Emily', 'errada').subscribe({ error: () => undefined });

    expect(auth.autenticado).toBe(false);
  });
});
