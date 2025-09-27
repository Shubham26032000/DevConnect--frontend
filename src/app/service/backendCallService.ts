import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

export type userWithPost = { post: { id: number, title: string, content: string }, user: { id: number, email: string, username: string, password: string } }

@Injectable({
    providedIn: 'root'
})
export class backendCallService {
    constructor(private httpClient: HttpClient) { }


    url: string = "http://localhost:9999/ui/feeds";


    getRequest() {
        console.log(this.url)
        return this.httpClient.get<[userWithPost]>(this.url);
    }
}