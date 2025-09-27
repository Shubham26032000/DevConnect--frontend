import { Component, OnInit } from '@angular/core';
import { Post } from '../post/post';
import { backendCallService, userWithPost } from '../service/backendCallService'
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-user-profile',
  imports: [Post],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {
  userId: number = 1;

  user: {userId:number,username:string,email:string} = {userId :0,username:'username',email:'email@.com'};
  constructor(private backendService: backendCallService , private activatedRoute:ActivatedRoute) { }

  userPosts: userWithPost[] = [{
    post: {
      id: 1,
      title: "string",
      content: "string",
    },
    user: {
      id: 0,
      email: "string",
      username: "string",
      password: "string"
    }
  }]

  ngOnInit(): void {
    this.backendService.getRequest().subscribe(posts => {
      this.userPosts = posts.filter(p => p.user.id == this.userId);
      this.user.username = this.userPosts[0].user.username;
      this.user.email = this.userPosts[0].user.email;
    });

    this.userId = Number(this.activatedRoute.snapshot.paramMap.get('userId'));
    
  }

}
