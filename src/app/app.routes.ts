import { Routes } from '@angular/router';
import { UserProfile } from './user-profile/user-profile';
import { Feed } from './feed/feed';

export const routes: Routes = [
    {path:'feed',component:Feed},
    {path:'profile',component:UserProfile},
    {path:'profile/:userId',component:UserProfile},
    {path:'',redirectTo:'feed',pathMatch:'full'} //dafault to feed
];
