import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
        profile = {
    name: 'Jenny Smith',
    role: 'Lifestyle Vlogger',
    handle: '@yourname',
    portraitUrl:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    about:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur in amet quam et tortor pellentesque semper et dapibus lacus. Pellentesque finibus bibendum metus at imperdiet.',
  };

  contacts = [
    { label: 'Email', short: '@', value: 'jenny@company.com' },
    { label: 'Phone', short: 'TEL', value: '+1 123 456 789 0' },
    { label: 'Web', short: 'WWW', value: 'yourweb.com' },
  ];

  education = [
    {
      title: 'Bachelor Of Fashion Design',
      meta: 'University / Location / 2001-2003',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas id risus tincidunt.',
    },
    {
      title: 'Master Of Art',
      meta: 'University / Location / 2003-2007',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
  ];

  services = [
    {
      platform: 'Instagram',
      deliverables: ['Story', 'Reels', 'Photo Post', 'Video Post'],
      rateLabel: 'LOREM IPSUM',
      rateRange: '$125 - $1200',
    },
    {
      platform: 'Youtube',
      deliverables: ['Product Review', 'Short Video', 'Live Stream'],
      rateLabel: 'LOREM IPSUM',
      rateRange: '$125 - $1200',
    },
    {
      platform: 'Tiktok',
      deliverables: ['Product Review', 'Giveaway', 'Live Stream', 'Video Post'],
      rateLabel: 'LOREM IPSUM',
      rateRange: '$125 - $1200',
    },
  ];

  insights = [
    { platform: 'IG', badge: 'IG', metric: '4.1M +', label: 'FOLLOWERS' },
    { platform: 'YT', badge: 'YT', metric: '836k +', label: 'SUBSCRIBERS' },
    { platform: 'TT', badge: 'TT', metric: '1.6M +', label: 'FOLLOWERS' },
  ];

  clients = [
    { id: 1, name: 'The Brand' },
    { id: 2, name: 'The Brand' },
    { id: 3, name: 'The Brand' },
  ];
}
