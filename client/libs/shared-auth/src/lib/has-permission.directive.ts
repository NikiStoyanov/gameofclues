import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { AuthService } from './auth.service';

@Directive({
  selector: '[hasPermission]',
  standalone: true,
})
export class HasPermissionDirective {
  private readonly auth = inject(AuthService);
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);

  readonly hasPermission = input.required<string>();
  private hasRendered = false;

  constructor() {
    effect(() => {
      const allowed = this.auth.hasPermission(this.hasPermission());
      if (allowed && !this.hasRendered) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasRendered = true;
      } else if (!allowed && this.hasRendered) {
        this.viewContainer.clear();
        this.hasRendered = false;
      }
    });
  }
}
