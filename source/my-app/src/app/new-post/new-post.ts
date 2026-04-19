import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SharedModule } from '../shared/share-module/share-module';

@Component({
  selector: 'app-new-post',
  imports: [SharedModule, ReactiveFormsModule],
  templateUrl: './new-post.html',
  styleUrl: './new-post.scss',
})
export class NewPost {
  @Output() postCreated = new EventEmitter<any>();

  postForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.postForm = this.fb.group({
      user: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      content: ['', [Validators.required]],
    });
  }

  submitPost(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    this.postCreated.emit(this.postForm.value);
    this.postForm.reset();
  }
}
