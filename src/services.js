export const allServices = [
  {
    id: 1,
    num: '01',
    artwork: 'software',
    title: 'Custom Software Development',
    subtitle: 'Software Built Around Your Business',
    description: 'We build software specifically for your business needs, helping you manage daily operations, reduce manual work, and solve complex challenges. Our solutions are designed to fit the way your team works and support your business as it grows over time.',
    highlights: ['Daily Operations', 'Workflow Automation', 'Business Growth']
  },
  {
    id: 2,
    num: '02',
    artwork: 'website',
    title: 'Website Design & Development',
    subtitle: 'Build a Powerful Online Presence',
    description: 'We create modern, professional websites that help your business stand out online. From company websites to online stores, we focus on attractive designs, fast loading, easy navigation, and a smooth experience across computers, tablets, and mobile devices for your visitors.',
    highlights: ['Responsive Design', 'Online Stores', 'Fast Loading']
  },
  {
    id: 3,
    num: '03',
    artwork: 'mobile',
    title: 'Mobile Application Development',
    subtitle: 'Bring Your Business Closer to Customers',
    description: 'We develop easy-to-use mobile applications for iOS and Android that help you connect with customers, improve services, and simplify everyday tasks. Our applications are designed to deliver enjoyable experiences and help your business stay accessible wherever your customers go.',
    highlights: ['iOS', 'Android', 'Customer Experience']
  },
  {
    id: 4,
    num: '04',
    artwork: 'ai',
    title: 'AI Integration & Automation',
    subtitle: 'Work Smarter, Achieve More',
    description: 'We help businesses use artificial intelligence to automate repetitive tasks, reduce manual effort, and make better decisions. By combining intelligent tools with your existing processes, we help your team save time, improve productivity, and focus on more valuable business activities.',
    highlights: ['AI Integration', 'Task Automation', 'Decision Support']
  },
  {
    id: 5,
    num: '05',
    artwork: 'cloud',
    title: 'Cloud-Based Solutions',
    subtitle: 'Access Anywhere, Grow Without Limits',
    description: 'We help you move your business applications and information to the cloud, making it easier for your team to work from anywhere. Our cloud solutions support flexible access, efficient collaboration, reliable operations, and the ability to grow with changing needs.',
    highlights: ['Cloud Access', 'Team Collaboration', 'Scalability']
  }
];

export function serviceDetail(service) {
  return { ...service, badge: `Service ${service.num}` };
}
