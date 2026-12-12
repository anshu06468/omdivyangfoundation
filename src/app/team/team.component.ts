import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { environment } from '../../environments/environment';

interface TeamMember {
  name: string;
  designation: string;
  qualification?: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent {
  private readonly assetBase = environment.assetsPath;

  readonly members: TeamMember[] = [
    {
      name: 'Dr Bhanu Shukla',
      designation: 'Audiology Specialist',
      qualification: 'PhD in Audiology · Postdoctoral studies, USA',
      image: `${this.assetBase}/dr-bhanu-shukla.webp`,
      imageAlt: 'Portrait of Dr Bhanu Shukla'
    },
    {
      name: 'Dr Jyoti Kumari',
      designation: 'Consultant Speech Language Therapist',
      qualification: 'BASLP · Diploma in CBT and Therapeutic Counselling · Diploma in Sensory Integration and Neurodevelopment Therapy',
      image: `${this.assetBase}/jyoti-kumari.webp`,
      imageAlt: 'Portrait of Dr Jyoti Kumari'
    },
    {
      name: 'Dr Bhanu Bhardwaj',
      designation: 'Designation to be confirmed',
      image: `${this.assetBase}/dr-bhanu-bhardwaj.webp`,
      imageAlt: 'Portrait of Dr Bhanu Bhardwaj'
    },
    {
      name: 'Dr Ravi Shankar Kumar',
      designation: 'Consultant Audiologist',
      qualification: 'MASLP · BBA · Paediatric Cochlear Implant Audiologist',
      image: `${this.assetBase}/ravi-shankar-kumar.webp`,
      imageAlt: 'Portrait of Dr Ravi Shankar Kumar'
    }
  ];
}
