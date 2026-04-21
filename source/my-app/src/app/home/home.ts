import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

export interface PostCardModel {
  authorName: string;
  authorUsername: string;
  avatarUrl: string;
  createdAt: string;
  visibility: 'public' | 'friends' | 'private';
  content: string;
  hashtags: string[];
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  @Input() post: PostCardModel = {
    authorName: 'Alex Rivera',
    authorUsername: '@alexrivera',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    createdAt: '4h',
    visibility: 'public',
    content:
      'Sunrise from the cabin. No notifications, no dashboards — just coffee and a really stubborn fire.',
    hashtags: ['weekend', 'outdoors'],
    imageUrl:
      'https://media.vov.vn/sites/default/files/styles/large/public/2023-09/rose-bi-quyet-so-huu-vong-eo-con-kien.jpg',
    likeCount: 1284,
    commentCount: 87,
    shareCount: 31,
  };

  get visibilityIcon(): string {
    switch (this.post?.visibility) {
      case 'friends':
        return 'group';
      case 'private':
        return 'lock';
      default:
        return 'public';
    }
  }

  formatNumber(value: number): string {
    return value.toLocaleString();
  }
}
