import AWS from '@/components/technologies/AWS';
import Ansible from '@/components/technologies/Ansible';
import Docker from '@/components/technologies/Docker';
import GitLab from '@/components/technologies/GitLab';
import Github from '@/components/technologies/Github';
import Go from '@/components/technologies/Go';
import GoogleCloud from '@/components/technologies/GoogleCloud';
import Grafana from '@/components/technologies/Grafana';
import Kubernetes from '@/components/technologies/Kubernetes';
import NodeJs from '@/components/technologies/NodeJs';
import Python from '@/components/technologies/Python';
import Terraform from '@/components/technologies/Terraform';

export interface Technology {
  name: string;
  href: string;
  icon?: React.ReactNode;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: Technology[];
  highlights?: Highlight[];
  isCurrent: boolean;
  isBlur?: boolean;
}

// Shared technology entries reused across roles.
const aws = { name: 'AWS', href: 'https://aws.amazon.com/', icon: <AWS /> };
const python = {
  name: 'Python',
  href: 'https://www.python.org/',
  icon: <Python />,
};
const terraform = {
  name: 'Terraform',
  href: 'https://developer.hashicorp.com/terraform',
  icon: <Terraform />,
};
const ansible = {
  name: 'Ansible',
  href: 'https://www.ansible.com/',
  icon: <Ansible />,
};
const docker = {
  name: 'Docker',
  href: 'https://www.docker.com/',
  icon: <Docker />,
};
const kubernetes = {
  name: 'Kubernetes',
  href: 'https://kubernetes.io/',
  icon: <Kubernetes />,
};
const githubActions = {
  name: 'GitHub Actions',
  href: 'https://github.com/features/actions',
  icon: <Github />,
};
const git = { name: 'Git', href: 'https://git-scm.com/' };
const restApis = {
  name: 'REST APIs',
  href: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
};
const powershell = {
  name: 'PowerShell',
  href: 'https://learn.microsoft.com/powershell/',
};
const artifactory = {
  name: 'JFrog Artifactory',
  href: 'https://jfrog.com/artifactory/',
};
const cloudFormation = {
  name: 'CloudFormation',
  href: 'https://aws.amazon.com/cloudformation/',
};

export const experiences: Experience[] = [
  {
    isCurrent: true,
    company: 'SOTI',
    position: 'DevOps Engineer',
    location: 'Mississauga, Ontario',
    image: '/company/soti.jpeg',
    description: [],
    startDate: 'September 2026',
    endDate: 'Present',
    website: 'https://www.soti.net',
    technologies: [
      aws,
      { name: 'Jenkins', href: 'https://www.jenkins.io/' },
      artifactory,
      ansible,
      powershell,
      cloudFormation,
      { name: 'CloudWatch', href: 'https://aws.amazon.com/cloudwatch/' },
      { name: 'Packer', href: 'https://developer.hashicorp.com/packer' },
      { name: 'JFrog Xray', href: 'https://jfrog.com/xray/' },
    ],
  },
  {
    isCurrent: false,
    company: 'General Dynamics Mission Systems–Canada',
    position: 'DevSecOps Engineer',
    location: 'Ottawa, Ontario',
    image: '/company/gdms.jpeg',
    highlights: [
      { value: '173', label: 'Projects evaluated' },
      { value: '100+', label: 'Repositories monitored' },
      { value: '267', label: 'Diagnostic rules' },
      { value: '4.3×', label: 'Classification speedup' },
      { value: '50+', label: 'Repos with merge queues & gates' },
      { value: '96', label: 'Daily telemetry executions' },
    ],
    description: [
      'Architected an AI/ML-driven CI/CD intelligence engine evaluated across 173 enterprise projects, combining predictive failure analysis, anomaly detection and automated root cause diagnostics through 267 diagnostic rules across 11 failure categories.',
      'Optimized pipeline intelligence using Random Forest, Isolation Forest, TF-IDF and deterministic log analysis, achieving 4.3× faster failure classification and delivering actionable diagnostics directly within GitLab merge requests.',
      'Engineered a centralized observability platform spanning 100+ GitLab repositories using Grafana, Loki, Prometheus and Python, collecting pipeline telemetry through approximately 96 automated executions per day.',
      'Implemented GitLab merge queues, reusable CI/CD components and automated quality gates across 50+ repositories, strengthening integration reliability and enterprise release orchestration.',
      'Re-engineered enterprise release validation pipelines integrating 50+ software products, replacing legacy SCCM-based imaging workflows with automated VM provisioning and integration testing using Terraform, Ansible and VMware vSphere.',
      'Developed Infrastructure as Code and platform automation solutions using Go, Python, Terraform and Ansible, automating infrastructure provisioning, resource allocation policies and virtual environment lifecycle management.',
      'Enhanced enterprise DevSecOps workflows through RBAC, OIDC authentication, VMware NSX-T, secrets remediation, network segmentation and secure artifact promotion within regulated defence environments.',
      'Diagnosed and resolved build, packaging and deployment defects across 10+ software products, improving release integrity, dependency management and automated software distribution.',
    ],
    startDate: 'September 2025',
    endDate: 'August 2026',
    website: 'https://gdmissionsystems.com/canada',
    technologies: [
      {
        name: 'GitLab CI/CD',
        href: 'https://docs.gitlab.com/ci/',
        icon: <GitLab />,
      },
      python,
      { name: 'Go', href: 'https://go.dev/', icon: <Go /> },
      terraform,
      ansible,
      { name: 'Grafana', href: 'https://grafana.com/', icon: <Grafana /> },
      { name: 'Prometheus', href: 'https://prometheus.io/' },
      { name: 'Loki', href: 'https://grafana.com/oss/loki/' },
      {
        name: 'VMware vSphere',
        href: 'https://www.vmware.com/products/vsphere.html',
      },
      {
        name: 'VMware NSX-T',
        href: 'https://www.vmware.com/products/nsx.html',
      },
      docker,
      kubernetes,
      { name: 'Helm', href: 'https://helm.sh/' },
      powershell,
      artifactory,
      { name: 'scikit-learn', href: 'https://scikit-learn.org/' },
      { name: 'Bash', href: 'https://www.gnu.org/software/bash/' },
      { name: 'SCCM', href: 'https://learn.microsoft.com/mem/configmgr/' },
    ],
  },
  {
    isCurrent: false,
    company: 'AthenaGuard',
    position: 'DevOps Engineer',
    location: 'Toronto, Ontario',
    image: '/company/athenaguard.jpeg',
    description: [
      'Engineered GitHub Actions CI/CD pipelines to automate application builds, testing, validation and deployment workflows.',
      'Implemented automated dependency auditing and security validation workflows to strengthen software supply chain security and reduce vulnerability exposure.',
      'Containerized applications using Docker, establishing consistent and reproducible environments across development and production.',
      'Developed secure application and infrastructure solutions using Python, Node.js, REST APIs and OWASP security practices.',
    ],
    startDate: 'May 2025',
    endDate: 'September 2025',
    website: '',
    technologies: [
      githubActions,
      docker,
      python,
      { name: 'Node.js', href: 'https://nodejs.org/', icon: <NodeJs /> },
      git,
      restApis,
      { name: 'OWASP', href: 'https://owasp.org/' },
    ],
  },
  {
    isCurrent: false,
    company: 'Vosyn',
    position: 'Cloud Engineer',
    location: 'Toronto, Ontario',
    image: '/company/vosyn.jpeg',
    description: [
      'Engineered scalable Google Cloud infrastructure for production and AI-driven workloads, improving system reliability and reducing application latency by 25%.',
      'Optimized cloud resource provisioning and workload orchestration using Terraform and Kubernetes, improving deployment efficiency and infrastructure cost management.',
      'Evaluated cloud architecture, infrastructure scalability and resource allocation strategies, influencing three executive-level infrastructure decisions.',
    ],
    startDate: 'April 2025',
    endDate: 'June 2025',
    website: 'https://vosyn.ai',
    technologies: [
      {
        name: 'Google Cloud Platform',
        href: 'https://cloud.google.com/',
        icon: <GoogleCloud />,
      },
      terraform,
      kubernetes,
      {
        name: 'Infrastructure as Code',
        href: 'https://en.wikipedia.org/wiki/Infrastructure_as_code',
      },
    ],
  },
  {
    isCurrent: false,
    company: 'Wouessi Digital',
    position: 'DevOps Engineer',
    location: 'Remote',
    image: '/company/wouessi.jpeg',
    description: [
      'Engineered AWS infrastructure using Terraform and CloudFormation, standardizing cloud provisioning and minimizing configuration drift across development and staging environments.',
      'Implemented automated CI/CD pipelines using GitHub Actions, streamlining software testing, release management and application deployment.',
      'Optimized backend API architecture and application performance, achieving a 45% reduction in system response time for 200+ users.',
    ],
    startDate: 'January 2025',
    endDate: 'April 2025',
    website: 'https://wouessi.com',
    technologies: [
      aws,
      terraform,
      cloudFormation,
      githubActions,
      git,
      restApis,
    ],
  },
  {
    isCurrent: false,
    company: 'Santek Micro Solutions',
    position: 'DevOps Engineer',
    location: 'Ajax, Ontario',
    image: '/company/santek.jpeg',
    description: [
      'Developed and deployed an AI-powered recruitment chatbot using Django and natural language processing, improving candidate success rates by 40% through intelligent automation.',
      'Engineered AWS-based machine learning pipelines processing 10,000+ emails, contributing to a 20% improvement in customer satisfaction.',
      'Automated cloud security and infrastructure governance through AWS IAM, WAF and access-control policies, strengthening security and deployment consistency.',
      'Implemented CI/CD workflows to automate application builds, testing and cloud deployments.',
    ],
    startDate: 'January 2024',
    endDate: 'December 2024',
    website: '',
    technologies: [
      aws,
      python,
      { name: 'Django', href: 'https://www.djangoproject.com/' },
      {
        name: 'Machine Learning',
        href: 'https://en.wikipedia.org/wiki/Machine_learning',
      },
      {
        name: 'NLP',
        href: 'https://en.wikipedia.org/wiki/Natural_language_processing',
      },
      { name: 'AWS IAM', href: 'https://aws.amazon.com/iam/' },
      { name: 'AWS WAF', href: 'https://aws.amazon.com/waf/' },
      { name: 'CI/CD', href: 'https://en.wikipedia.org/wiki/CI/CD' },
    ],
  },
];
