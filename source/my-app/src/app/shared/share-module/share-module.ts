import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Uam } from '../../directive/uam';
import { LowercasePipe } from '../../pipes/lowercase-pipe';
import { Comment } from '../../comment/comment';

@NgModule({
  imports: [CommonModule, FormsModule, Uam, Comment, LowercasePipe],
  exports: [CommonModule, FormsModule, Uam, Comment, LowercasePipe],
})
export class SharedModule {}
