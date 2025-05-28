export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  benefits: string[];
}

export const services: Service[] = [
  {
    id: 'managed-it',
    title: 'Managed IT Services',
    shortDescription: 'Comprehensive IT management to optimize your operations',
    description: 'Our managed IT services provide comprehensive support for your entire technology infrastructure. From proactive monitoring and maintenance to help desk support and strategic planning, we ensure your technology works reliably while you focus on your business.',
    icon: 'server',
    features: [
      '24/7 infrastructure monitoring',
      'Proactive maintenance and updates',
      'Help desk and technical support',
      'Network management and optimization',
      'Software deployment and management',
      'Asset management and lifecycle planning'
    ],
    benefits: [
      'Reduced downtime and technical issues',
      'Predictable monthly IT costs',
      'Improved employee productivity',
      'Strategic technology guidance',
      'Enhanced security posture',
      'Streamlined technology operations'
    ]
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Solutions',
    shortDescription: 'Enterprise-grade security for businesses of all sizes',
    description: 'Our cybersecurity solutions provide multi-layered protection against modern threats. We combine advanced technology, expert monitoring, and proven processes to protect your critical assets, detect threats early, and respond effectively to security incidents.',
    icon: 'shield',
    features: [
      'Next-generation firewall protection',
      'Endpoint detection and response (EDR)',
      'Security information and event management (SIEM)',
      'Email security and phishing protection',
      'Vulnerability assessment and management',
      'Security awareness training'
    ],
    benefits: [
      'Comprehensive protection against cyber threats',
      'Early detection of security incidents',
      'Reduced risk of data breaches',
      'Regulatory compliance support',
      'Peace of mind for leadership and stakeholders',
      'Security expertise without hiring in-house'
    ]
  },
  {
    id: 'cloud-services',
    title: 'Cloud Services',
    shortDescription: 'Secure and scalable cloud solutions for modern businesses',
    description: 'Our cloud services help you leverage the power, flexibility, and cost advantages of cloud computing. We manage migrations, optimize cloud resources, and ensure your cloud environment is secure, compliant, and aligned with your business objectives.',
    icon: 'cloud',
    features: [
      'Cloud migration and implementation',
      'Multi-cloud and hybrid cloud management',
      'Cloud security and compliance',
      'Backup and disaster recovery',
      'Cloud cost optimization',
      'Cloud application management'
    ],
    benefits: [
      'Increased business agility and scalability',
      'Improved collaboration and accessibility',
      'Reduced capital expenditure on IT',
      'Enhanced business continuity',
      'Access to advanced technologies',
      'Optimized cloud spending'
    ]
  },
  {
    id: 'monitoring',
    title: '24/7 Monitoring',
    shortDescription: 'Around-the-clock vigilance for your critical systems',
    description: 'Our 24/7 monitoring services provide continuous oversight of your IT infrastructure and security systems. With real-time alerts, rapid response capabilities, and detailed reporting, we ensure issues are identified and addressed before they impact your business.',
    icon: 'activity',
    features: [
      'Real-time infrastructure monitoring',
      'Security event monitoring and correlation',
      'Performance and availability tracking',
      'Automated alerting and escalation',
      'Threshold-based monitoring',
      'Comprehensive monitoring dashboards'
    ],
    benefits: [
      'Immediate detection of issues and anomalies',
      'Reduced mean time to resolution (MTTR)',
      'Minimized business disruptions',
      'Improved system performance and reliability',
      'Proactive issue resolution',
      'Comprehensive visibility into IT operations'
    ]
  },
  {
    id: 'incident-response',
    title: 'Incident Response',
    shortDescription: 'Swift, effective response when security incidents occur',
    description: 'Our incident response services provide expert handling of security incidents from detection through containment, eradication, and recovery. With established procedures, specialized tools, and experienced security professionals, we minimize the impact of security incidents on your business.',
    icon: 'alert-triangle',
    features: [
      'Incident detection and analysis',
      'Threat containment and eradication',
      'Forensic investigation',
      'System recovery and remediation',
      'Post-incident analysis and reporting',
      'Incident response planning and tabletop exercises'
    ],
    benefits: [
      'Minimized damage from security incidents',
      'Faster recovery and return to operations',
      'Expert guidance during security crises',
      'Evidence preservation for potential legal action',
      'Continuous security improvement',
      'Regulatory compliance support'
    ]
  }
];