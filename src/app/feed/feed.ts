import { Component, OnInit } from '@angular/core';
import { backendCallService, userWithPost } from '../service/backendCallService';
import { Post } from '../post/post';

@Component({
  selector: 'app-feed',
  imports: [Post],
  templateUrl: './feed.html',
  styleUrl: './feed.css'
})
export class Feed implements OnInit{

  constructor(private backendService: backendCallService){}
  userPost: [userWithPost] = [{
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
}];
  ngOnInit(): void {
    console.log("Working...!")
   this.backendService.getRequest().subscribe(t =>{
    this.userPost = t;
    console.log(t)});
  }

}
