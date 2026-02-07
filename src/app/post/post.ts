import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostService } from '../post-service';
import { Post } from '../post';
@Component({
  selector: 'app-post',
  imports: [RouterLink],
  templateUrl: './post.html',
  styleUrl  : './post.css',
})
export class Posts {
  post = signal<Post>({userId: 0, id: 0, title: '', body: ''});
  constructor( 
    private servico: PostService, 
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = params['id'];
      this.servico.buscarPostporId(id).subscribe((data) => this.post.set(data));
    });
  }

}
