import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AuthService, HasPermissionDirective, SystemRole } from '@gameofclues/shared-auth';

@Component({
  standalone: true,
  imports: [HasPermissionDirective],
  template: ` <div *hasPermission="requiredPermission()" data-testid="secret">Allowed</div> `,
})
class TestHostComponent {
  readonly requiredPermission = signal('games:create');
}

describe('SharedAuth (*hasPermission & AuthService)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();
  });

  it('renders content only when user holds required permission', () => {
    const auth = TestBed.inject(AuthService);
    auth.clearSession();

    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[data-testid="secret"]')).toBeNull();

    auth.setSession('mock-jwt', {
      id: 'user-1',
      email: 'creator@gameofclues.bg',
      fullName: 'Creator',
      loyaltyPoints: 0,
      roles: [SystemRole.CONTENT_CREATOR],
      permissions: ['games:create'],
    });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[data-testid="secret"]')?.textContent).toContain(
      'Allowed',
    );
  });
});
