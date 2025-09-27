import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Post } from "./post/post";
import { backendCallService, userWithPost } from './service/backendCallService';
import { Navbar } from './navbar/navbar';


export type userPost = { post: { id: number, title: string, content: string }, user: { id: string, email: string, username: string, password: string } }

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected readonly title = signal('dev-connect-frontend');

}
