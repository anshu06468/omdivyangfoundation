import { Routes } from '@angular/router';
import { ContentPageComponent } from './content-page/content-page.component';
import { HomeComponent } from './home/home.component';
import { TeamComponent } from './team/team.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | Divyang Care Rainbow Foundation' },
  { path: 'about', component: ContentPageComponent, data: { page: 'about' } },
  { path: 'team', component: TeamComponent, title: 'Our Team | Divyang Care Rainbow Foundation' },
  { path: 'team-members', component: ContentPageComponent, data: { page: 'team' } },
  { path: 'donors', component: ContentPageComponent, data: { page: 'donors' } },
  { path: 'vision', component: ContentPageComponent, data: { page: 'vision' } },
  { path: 'activity', component: ContentPageComponent, data: { page: 'activity' } },
  { path: 'contact', component: ContentPageComponent, data: { page: 'contact' } },
  { path: 'donate', component: ContentPageComponent, data: { page: 'donate' } },
  { path: 'volunteer', component: ContentPageComponent, data: { page: 'volunteer' } },
  { path: 'services/hearing-audiology', component: ContentPageComponent, data: { page: 'hearing' } },
  { path: 'services/speech-language', component: ContentPageComponent, data: { page: 'speech' } },
  { path: 'services/occupational-therapy', component: ContentPageComponent, data: { page: 'occupational' } },
  { path: 'services/aba-behavioural', component: ContentPageComponent, data: { page: 'aba' } },
  { path: 'services/special-education', component: ContentPageComponent, data: { page: 'education' } },
  { path: 'services/cochlear-implant', component: ContentPageComponent, data: { page: 'cochlear' } },
  { path: 'services/hearing-aids', component: ContentPageComponent, data: { page: 'hearingAids' } },
  { path: '**', redirectTo: '' }
];
