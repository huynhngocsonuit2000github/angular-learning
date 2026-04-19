import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { PostsService } from '../services/posts-service';

@Directive({
  selector: '[appUam]',
})
export class Uam {
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private postsService: PostsService,
  ) {}

  @Input() set appUam(requiredRole: string) {
    this.postsService.getRoles().subscribe((roles) => {
      if (roles.some((e: any) => e.name === requiredRole)) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainer.clear();
      }
    });
  }
}
