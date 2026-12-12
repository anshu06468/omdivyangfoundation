import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TeamComponent } from '../team/team.component';

interface PageContent {
  eyebrow: string; title: string; intro: string; paragraphs?: string[];
  sections?: { title: string; description?: string; items?: string[] }[];
  note?: string; cta?: string;
  buttonText?: string; buttonLink?: string;
}

const PAGES: Record<string, PageContent> = {
  about: {
    eyebrow: 'WHO WE ARE', title: 'Care, Support and Opportunities for Every Individual.',
    intro: 'Divyang Care Rainbow Foundation works towards the care, rehabilitation, education and empowerment of children and individuals with disabilities and developmental needs.',
    paragraphs: ['We believe that timely identification, appropriate intervention, consistent rehabilitation and family participation can help individuals make meaningful progress.', 'Our work brings together hearing healthcare, speech and language services, developmental therapies, behavioural support, special education and cochlear implant-related rehabilitation services. We aim to guide families through assessment, intervention and follow-up, while promoting awareness and inclusion in the community.'],
    sections: [{ title: 'Our approach', items: ["Understand each person's strengths, needs and goals.", "Encourage early identification and timely professional assessment.", "Plan individualized therapy and rehabilitation programmes.", "Involve parents and caregivers in the intervention process.", "Promote communication, learning, participation and independence.", "Encourage dignity, equal opportunity and inclusion."] }]
  },
  team: {
    eyebrow: 'OUR PEOPLE', title: 'Leadership with a Commitment to Care.',
    intro: 'Divyang Care Rainbow Foundation is led by its Directors, Ravi Shankar Kumar and Jyoti Kumari. Together with its professional and support team, the foundation aims to promote accessible hearing care, rehabilitation, education and support for individuals with special needs.',
    sections: [
      { title: 'Our Directors', items: ['Ravi Shankar Kumar – Director', 'Jyoti Kumari – Director'] },
      { title: 'Our multidisciplinary team may include', items: ['Audiologists and hearing-care professionals', 'Speech-Language Therapists', 'Occupational Therapists', 'ABA and Behavioural Therapists', 'Special Educators', 'Medical and developmental professionals', 'Psychologists and counsellors, where available', 'Administrative and community-support staff'] }
    ],
    buttonText: 'Meet Our Team', buttonLink: '/team',
    // note:"Individual profiles should be added only after confirming each person's name, qualification, designation, experience and relevant professional registration."
  },
  donors: {
    eyebrow: 'DONORS, SPONSORS & SUPPORTERS', title: 'Your Support Can Open Doors to New Possibilities.',
    intro: 'We welcome individuals, organizations and institutions who share our commitment to inclusion and rehabilitation. Contributions and partnerships can help expand awareness, assessment, therapy access, learning opportunities and support for families facing financial difficulties.',
    sections: [{ title: 'Ways to support', items: ['Sponsor assessment or therapy support for an eligible child.', 'Contribute towards hearing-care and rehabilitation resources.', 'Support awareness and screening programmes.', 'Donate educational and therapy materials.', 'Partner with the foundation for community initiatives.', 'Volunteer professional skills or time.'] }],
    note: "Donor acknowledgement and reporting should be carried out transparently and with the donor's consent. Verified donation methods and applicable tax information should be added only after confirmation."
  },
  vision: {
    eyebrow: 'OUR AIM, MISSION & VISION', title: 'A future built on dignity, opportunity and inclusion.',
    intro: 'A society where children and individuals with disabilities are respected, included and supported with opportunities to learn, communicate, participate and reach their potential.',
    sections: [
      { title: 'Our Vision', description: 'A society where children and individuals with disabilities are respected, included and supported with opportunities to learn, communicate, participate and reach their potential.' },
      { title: 'Our Mission', items: ['Promote early identification of hearing and developmental difficulties.', 'Improve access to hearing assessment and appropriate hearing-care services.', 'Support speech, language, communication and developmental progress.', 'Provide rehabilitation and educational support based on individual needs.', 'Guide families through cochlear implant rehabilitation and follow-up care.', 'Build awareness about disability, early intervention and inclusion.', 'Work towards making support services accessible to families who need them.'] },
      { title: 'Our Aim', description: 'To help individuals develop functional communication, learning, social participation and daily living skills through coordinated assessment, therapy, rehabilitation and family support.' }
    ]
  },
  activity: {
    eyebrow: 'ACTIVITIES & ACHIEVEMENTS', title: 'Every Step Forward Matters.',
    intro: "We aim to create opportunities for awareness, early identification, rehabilitation and community participation. This section can share the foundation's programmes, events and verified stories of progress.",
    sections: [{ title: 'Activities to feature', items: ['Newborn and childhood hearing-awareness programmes.', 'Hearing screening and assessment camps.', 'Speech, language and developmental awareness sessions.', 'Parent education and caregiver workshops.', 'Cochlear implant awareness and rehabilitation guidance.', 'Inclusive celebrations and community outreach.', 'Educational and rehabilitation support initiatives.'] }, { title: 'Achievements gallery', description: 'Showcase dated photographs, programme summaries, verified beneficiary stories shared with consent, partnerships, certificates and measurable outcomes.' }],
    note: 'Do not publish personal health information or identifiable child photographs without appropriate consent.'
  },
  donate: {
    eyebrow: 'DONATE US', title: 'Give Support. Share Hope. Help Build Possibilities.',
    intro: 'Your contribution can help make hearing care, therapy, rehabilitation and learning support more accessible to children and families who need assistance. Every donation, whether large or small, can contribute towards a more inclusive community.',
    sections: [{ title: 'Your contribution may support', items: ['Hearing screening and assessment assistance', 'Speech and language therapy support', 'Occupational therapy and developmental activities', 'ABA, behavioural and special education support', 'Cochlear implant rehabilitation assistance', 'Therapy and educational materials', 'Community awareness and outreach programmes'] }],
    note: 'Before publishing, insert verified bank or UPI details, legal registration information, donation receipt process and applicable tax-exemption details. Do not claim 80G tax benefits unless valid approval has been obtained.',
    cta: 'Contact us to learn how you can support a programme.'
  },
  contact: {
    eyebrow: 'CONTACT US', title: 'Connect With Us – We Are Here to Help.',
    intro: 'For information about hearing tests, speech and language services, occupational therapy, behavioural support, special education or cochlear implant rehabilitation, please contact us.',
    sections: [{ title: 'Divyang Care Rainbow Foundation', items: ['Address: Near Football Chowk, Opposite Ganga Hospital, Jalandhar – 144001, Punjab, India', 'Contact Number: 7989573668'] }],
    cta: 'Please call us or use the enquiry form below.'
  },
  volunteer: {
    eyebrow: 'VOLUNTEER & PARTNER WITH US', title: 'Be Part of a More Inclusive Tomorrow.',
    intro: 'We welcome volunteers, students, professionals, institutions and community partners who wish to contribute to awareness, inclusion and support for children and individuals with disabilities.',
    sections: [{ title: 'Ways to get involved', items: ['Assist with awareness and community outreach activities.', 'Support the organization of screening and educational programmes.', 'Contribute learning materials or relevant professional skills.', 'Partner with us on inclusive community initiatives.', 'Support fundraising and approved charitable programmes.'] }]
  },
  hearing: {
    eyebrow: 'OUR SERVICES · AUDIOLOGY', title: 'Hearing Tests & Audiology Services',
    intro: 'Hearing assessment and screening can help support early identification of possible hearing difficulties. The appropriate test is selected according to individual needs and professional advice.',
    sections: [{ title: 'Our hearing-care services', items: ['Newborn Hearing Screening: Hearing screening for newborn babies to support early identification of possible hearing difficulties.', 'OAE Test: Otoacoustic Emissions testing as part of hearing screening and assessment.', 'BERA / ABR Test: Brainstem Evoked Response Audiometry / Auditory Brainstem Response testing when clinically indicated.', 'PTA: Pure Tone Audiometry to assess hearing sensitivity.', 'Impedance / Tympanometry: Assessment of middle-ear function.', 'Hearing assessment guidance and referral for further evaluation when required.'] }],
    note: 'Publish only services that are actually available and delivered by appropriately qualified personnel.'
  },
  speech: {
    eyebrow: 'OUR SERVICES · COMMUNICATION', title: 'Speech, Language & Communication Services',
    intro: 'Communication support is shaped around each individual’s needs and goals, with a focus on developing functional communication and participation.',
    sections: [{ title: 'Areas of support', items: ['Speech Therapy', 'Receptive and Expressive Language Therapy', 'Speech Sound and Articulation Therapy', 'Communication Skills Development', 'Fluency / Stammering Support', 'Voice Therapy', 'Adult Speech and Language Rehabilitation, where appropriate'] }],
    note: 'Services are provided according to individual assessment, clinical indication and professional advice.'
  },
  occupational: {
    eyebrow: 'OUR SERVICES · DEVELOPMENT', title: 'Occupational Therapy',
    intro: 'Occupational therapy support may focus on developing functional skills that help individuals participate more confidently in everyday activities.',
    sections: [{ title: 'Areas of support', items: ['Fine motor and gross motor skill development', 'Sensory processing and sensory integration-based activities', 'Attention, coordination and functional skill development', 'Self-care and activities of daily living', 'Pre-writing and handwriting readiness'] }],
    note: 'Services are provided according to individual assessment and professional advice.'
  },
  aba: {
    eyebrow: 'OUR SERVICES · BEHAVIOURAL SUPPORT', title: 'ABA & Behavioural Support',
    intro: 'Behavioural support aims to build useful skills, participation and positive routines in ways that are appropriate to individual needs.',
    sections: [{ title: 'Areas of support', items: ['Applied Behaviour Analysis (ABA)-based intervention, where appropriate', 'Positive behaviour support', 'Functional communication and social interaction goals', 'Attention, participation and daily routine skills', 'Parent and caregiver guidance'] }],
    note: 'Intervention should be individualized and guided by appropriately qualified professionals.'
  },
  education: {
    eyebrow: 'OUR SERVICES · LEARNING', title: 'Special Education',
    intro: 'Individualized educational support can help learners build foundational skills, prepare for school and participate in learning activities.',
    sections: [{ title: 'Areas of support', items: ['Individualized learning support', 'Pre-academic and school-readiness skills', 'Cognitive and foundational learning activities', 'Support for classroom participation and learning goals', 'Parent guidance and coordination with schools'] }]
  },
  cochlear: {
    eyebrow: 'OUR SERVICES · HEARING REHABILITATION', title: 'Cochlear Implant Support & Rehabilitation',
    intro: 'We aim to help families understand the cochlear implant pathway and access appropriate rehabilitation and follow-up guidance.',
    sections: [{ title: 'Support may include', items: ['Cochlear Implant Surgical Support: Information, counselling and coordination to help families understand the cochlear implant pathway and connect with appropriate implant teams.', 'Cochlear Implant Mapping: Mapping services and programming support, subject to qualified personnel, device compatibility and clinical protocols.', 'Post-Implant Rehabilitation: Auditory training, listening skill development, speech and language rehabilitation, and follow-up support after implantation.', 'Post-Implant Care: Guidance on device use, routine care, troubleshooting and follow-up referrals.', 'Cochlear Implant Accessories: Information and assistance regarding compatible accessories and device-related supplies.'] }],
    note: 'Surgical procedures are performed by authorized medical teams at appropriate hospitals; the foundation may describe its role as support or coordination.'
  },
  hearingAids: {
    eyebrow: 'OUR SERVICES · HEARING CARE', title: 'Hearing Aids & Hearing-care Support',
    intro: 'Hearing-care guidance can help individuals and families understand device options, use and ongoing care.',
    sections: [{ title: 'Areas of support', items: ['Hearing aid counselling and selection guidance', 'Hearing aid trial, fitting and adjustment, as appropriate', 'Hearing aid accessories and maintenance guidance', 'User and family counselling on device care and use', 'Follow-up support and referral when required'] }],
    note: 'Publish only services that are actually available and delivered by appropriately qualified personnel.'
  }
};

@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [CommonModule, RouterLink, TeamComponent],
  template: `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumbs"><a routerLink="/">Home</a><i class="bi bi-chevron-right"></i><span>{{ page?.eyebrow }}</span></div>
        <span class="eyebrow">{{ page?.eyebrow }}</span>
        <h1>{{ page?.title }}</h1>
        <p>{{ page?.intro }}</p>
      </div>
    </section>
    <section class="container page-content" *ngIf="page">
      <div class="content-main">
        <p class="lead" *ngFor="let paragraph of page.paragraphs">{{ paragraph }}</p>
        <article class="content-section" *ngFor="let section of page.sections">
          <h2><span></span>{{ section.title }}</h2>
          <p *ngIf="section.description">{{ section.description }}</p>
          <ul *ngIf="section.items?.length">
            <li *ngFor="let item of section.items"><i class="bi bi-check-circle-fill"></i><span>{{ item }}</span></li>
          </ul>
        </article>
        <div class="notice" *ngIf="page.note"><i class="bi bi-info-circle-fill"></i><p>{{ page.note }}</p></div>
        <div class="contact-panel" *ngIf="page.cta || page.eyebrow === 'CONTACT US'">
          <h2>{{ page.cta || 'Send us an enquiry' }}</h2>
          <p>Call <a href="tel:7989573668">7989573668</a> or share your details and our team can get back to you.</p>
          <form (submit)="submitEnquiry($event)">
            <div class="form-grid">
              <label>Your name<input name="name" required placeholder="Enter your name"></label>
              <label>Phone number<input name="phone" required type="tel" placeholder="Enter phone number"></label>
              <label>Email address<input name="email" type="email" placeholder="Enter email address"></label>
              <label>Service required<select name="service"><option value="">Select a service</option><option>Hearing tests & audiology</option><option>Speech & language</option><option>Occupational therapy</option><option>ABA & behavioural support</option><option>Special education</option><option>Cochlear implant support</option><option>Hearing aids</option><option>Other enquiry</option></select></label>
              <label class="full">Message<textarea name="message" rows="4" placeholder="How can we help?"></textarea></label>
            </div>
            <button class="submit-btn" type="submit">Prepare Enquiry <i class="bi bi-arrow-right"></i></button>
            <small class="form-help">This starter form opens your email application; connect it to a backend or form service before launch.</small>
          </form>
        </div>
          <div class="page-actions" *ngIf="page.buttonText"><a [routerLink]="page.buttonLink" class="action-btn">{{ page.buttonText }}<i class="bi bi-arrow-right"></i></a></div>
        </div>
      <aside class="sidebar-card">
        <div class="sidebar-icon"><i class="bi bi-heart-pulse-fill"></i></div>
        <h3>Here to support your journey</h3>
        <p>Connect with us for information about our services and family support.</p>
        <a href="tel:7989573668"><i class="bi bi-telephone-fill"></i> 7989573668</a>
        <a routerLink="/contact" class="sidebar-link">Contact Us <i class="bi bi-arrow-right"></i></a>
      </aside>
    </section>
  `,
  styleUrl: './content-page.component.css'
})
export class ContentPageComponent implements OnInit {
  page?: PageContent;
  constructor(private route: ActivatedRoute) { }
  ngOnInit(): void {
    this.route.data.subscribe(data => {
      const key = data['page'] as string;
      this.page = PAGES[key];
      if (this.page) document.title = `${this.page.title} | Divyang Care Rainbow Foundation`;
    });
  }
  submitEnquiry(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    const subject = encodeURIComponent('Website enquiry - Divyang Care Rainbow Foundation');
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\\nPhone: ${data.get('phone')}\\nEmail: ${data.get('email')}\\nService: ${data.get('service')}\\nMessage: ${data.get('message')}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }
}
