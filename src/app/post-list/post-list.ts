import { Component, signal } from '@angular/core';
import { Post } from '../post';
import { PostService } from '../post-service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-post-list',
  imports: [RouterLink],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {
  posts = signal<Array<Post>>([]);

  constructor(private servico: PostService) {}
 

  buscarPosts() {
    this.servico.buscarPosts().subscribe((data) => {
      this.posts.set(data);
    });
  }
}
