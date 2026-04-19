import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comment',
  imports: [CommonModule, FormsModule],
  templateUrl: './comment.html',
  styleUrl: './comment.scss',
})
export class Comment {
  @Input() content: string = '';
  @Input() post: any = null;
  @Output() unlikeEvent = new EventEmitter<number>();

  addComment() {
    this.post.comments.push(this.content);
    this.content = '';
  }

  unlikeComment() {
    this.unlikeEvent.emit(this.post.id);
  }
}
