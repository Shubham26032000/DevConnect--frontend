import { Component, Input, input } from '@angular/core';
import { userPost } from '../app';
import { userWithPost } from '../service/backendCallService';
import { Router, RouterModule } from '@angular/router';



@Component({
  selector: 'app-post',
  imports: [RouterModule],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class Post {


  constructor(private router: Router) { }

  @Input({ required: true }) post: userWithPost = {
    post: {
      id: 1,
      title: "string",
      content: "string",
    },
    user: {
      id: 1,
      email: "string",
      username: "string",
      password: "string"
    }
  };


  onClickFn(userId: number) {
    console.log('clicked')
    this.router.navigate(['profile',userId]);
  }
}
