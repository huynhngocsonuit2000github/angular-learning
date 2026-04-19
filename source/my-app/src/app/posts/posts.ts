import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { PostsService } from '../services/posts-service';
import { SharedModule } from '../shared/share-module/share-module';
import { NewPost } from '../new-post/new-post';

@Component({
  selector: 'app-posts',
  imports: [SharedModule, NewPost],
  templateUrl: './posts.html',
  styleUrl: './posts.scss',
})
export class Posts {
  userPosts: any[] = [];
  likePosts: Set<number> = new Set();
  newComment: string = '';

  constructor(
    private postsService: PostsService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadData();
  }

  private loadData() {
    this.postsService.getPosts().subscribe((posts) => {
      this.ngZone.run(() => {
        this.userPosts = posts;
        console.log(this.userPosts);
        this.cdr.detectChanges();
      });
    });
  }

  toggleLike(postId: number): void {
    if (this.likePosts.has(postId)) {
      this.likePosts.delete(postId);
    } else {
      this.likePosts.add(postId);
    }
  }

  addComment(postId: number): void {
    const post = this.userPosts.find((p) => p.id === postId);
    if (post && this.newComment.trim()) {
      post.comments.push(this.newComment.trim());
      this.newComment = '';
    }
  }

  handleUnlike(postId: number): void {
    const post = this.userPosts.find((p) => p.id === postId);
    console.log('from child component', post);
  }

  onPostCreated(newPost: any): void {
    console.log('parent ', newPost);

    this.postsService.createPost(newPost).subscribe((createdPost) => {
      this.loadData();
    });
  }
}
