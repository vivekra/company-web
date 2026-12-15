import { AI } from "@/lib/assistant";
// Seed content for the website. The same records are loaded into Supabase by supabase/seed.sql
// (generated with `npm run seed:sql`); once Supabase is configured, the CMS becomes the source of truth.
//
// Every curriculum below is a PROPOSAL awaiting approval by Talentegra and the assigned trainer
// (see `curriculumStatus`). Fees, durations, formats and batch dates are deliberately not stated
// until they are confirmed.

export type Status = "draft" | "published" | "archived";

export type Category = {
  slug: string;
  name: string;
  parent?: string;
  summary: string;
};

export type Module = {
  position: 1 | 2 | 3 | 4;
  stage: "Foundations" | "Professional Skills" | "Advanced Practice" | "Capstone";
  title: string;
  topics: string;
  practical: string;
  tools: string;
};

export type Programme = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  status: Status;
  curriculumStatus: "proposed" | "approved";
  flagship?: boolean;
  level: string;
  audience: string;
  summary: string;
  description: string;
  certification: string;
  outcomes: string[];
  modules: [Module, Module, Module, Module];
  careerRoles: string[];
  labNote?: string;
  /** Configurable per programme in the CMS. Null means "Fee on request". */
  feeInr: number | null;
  duration: string | null;
  formats: string[];
  keywords: string[];
};

export const STAGES = ["Foundations", "Professional Skills", "Advanced Practice", "Capstone"] as const;

export const CATEGORIES: Category[] = [
  { slug: "cloud-computing", name: "Cloud Computing", summary: "Design, build and operate workloads on the major public clouds." },
  { slug: "aws", name: "AWS", parent: "cloud-computing", summary: "Amazon Web Services architecture, operations and security." },
  { slug: "microsoft-azure", name: "Microsoft Azure", parent: "cloud-computing", summary: "Azure administration, governance and landing zones." },
  { slug: "devops", name: "DevOps Engineering", summary: "CI/CD, containers, infrastructure as code and observability." },
  { slug: "kubernetes-containers", name: "Kubernetes and Container Technologies", summary: "Container platforms, cluster administration and GitOps." },
  { slug: "artificial-intelligence", name: "Artificial Intelligence", summary: "Open-weight models, fine-tuning and high-performance inference." },
  { slug: "data-centre-infrastructure", name: "Data Centre and Infrastructure", summary: "Linux administration, automation and data centre operations." },
  { slug: "virtualisation", name: "Virtualisation", summary: "VMware vSphere, KVM, Proxmox and OpenStack private clouds." },
  { slug: "software-development", name: "Software Development", summary: "Modern full-stack web development with TypeScript and PostgreSQL." },
];

const m = (position: Module["position"], title: string, topics: string, practical: string, tools: string): Module => ({
  position,
  stage: STAGES[position - 1],
  title,
  topics,
  practical,
  tools,
});

export const PROGRAMMES: Programme[] = [
  {
    slug: "devops-engineering",
    title: "DevOps Engineering Professional Programme",
    shortTitle: "DevOps Engineering",
    category: "devops",
    status: "published",
    curriculumStatus: "proposed",
    flagship: true,
    level: "Intermediate",
    audience: "Graduates with Linux basics, developers and system administrators.",
    summary: "Go from version control to running an automated, observable delivery pipeline for a real application.",
    description:
      "This programme takes engineers from version control to running an automated, observable delivery pipeline for a real application. It covers Linux and Git, CI/CD and containers, infrastructure as code with Terraform and Ansible, monitoring with Prometheus and Grafana, and ends with an end-to-end capstone.",
    certification: "Aligned to DevOps Institute foundation credentials. Exam codes are confirmed by the trainer when each batch opens.",
    outcomes: [
      "Build and maintain CI/CD pipelines",
      "Containerise applications with Docker",
      "Manage infrastructure as code with Terraform and Ansible",
      "Set up monitoring and lead a basic incident response",
    ],
    modules: [
      m(1, "DevOps practice and Linux for engineers", "DevOps principles and DORA metrics, Linux command line and shell scripting, Git branching and pull-request workflow, networking basics for deployments", "Script a server setup; run a team Git workflow with code review", "Linux, Bash, Git, GitHub or GitLab"),
      m(2, "CI/CD and containers", "Build pipelines, automated testing gates, artifact management, Docker images and Compose, secrets handling", "Build a pipeline that tests, scans and publishes a container image", "GitHub Actions or Jenkins, Docker, a container registry, Trivy"),
      m(3, "Infrastructure as code and observability", "Terraform modules and state, Ansible configuration management, metrics, logs and alerting, incident response and rollbacks", "Provision a cloud environment with Terraform, configure it with Ansible, add dashboards and alerts, then run a failure drill", "Terraform, Ansible, Prometheus, Grafana, a cloud account"),
      m(4, "End-to-end delivery platform", "Design and deliver a full pipeline from commit to monitored production for a sample application", "Capstone project, written runbook and a live demo to the panel. Assessed on automation coverage, reliability, security practices and the quality of the explanation", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["DevOps Engineer", "Build and Release Engineer", "Site Reliability Engineer (entry)", "Platform Engineer (entry)"],
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["DevOps training Chennai", "CI/CD course", "Terraform Ansible training", "DevOps course"],
  },
  {
    slug: "aws-cloud-architecture",
    title: "AWS Cloud Architecture Programme",
    shortTitle: "AWS Cloud Architecture",
    category: "aws",
    status: "published",
    curriculumStatus: "proposed",
    flagship: true,
    level: "Intermediate",
    audience: "Infrastructure engineers, developers and graduates entering cloud roles.",
    summary: "Design, build and run secure, scalable and cost-aware workloads on Amazon Web Services.",
    description:
      "This programme teaches learners to design, build and run secure, scalable and cost-aware workloads on AWS, using real-world projects to deploy reliable and scalable web applications. It moves from core services to serverless, the Well-Architected Framework and a full architecture capstone.",
    certification: "Aligned to AWS Certified Solutions Architect – Associate. AWS revises exam codes regularly, so the trainer confirms the current code when each batch opens.",
    outcomes: [
      "Design multi-tier and serverless architectures",
      "Apply security and cost controls",
      "Operate and recover AWS workloads",
      "Present architecture decisions with trade-offs",
    ],
    modules: [
      m(1, "Cloud concepts and core AWS", "Global infrastructure, IAM and the shared responsibility model, EC2, S3, VPC basics, billing and the Free Tier", "Secure a new account with IAM roles and MFA; launch a web server in a custom VPC", "AWS Console, AWS CLI"),
      m(2, "Building on AWS", "Load balancing and Auto Scaling, RDS and DynamoDB, Route 53, CloudFront, serverless with Lambda and API Gateway", "Deploy a three-tier web application, then rebuild one tier as serverless", "EC2, ELB, RDS, Lambda, API Gateway"),
      m(3, "Well-architected operations", "The Well-Architected Framework, high availability and disaster recovery, security services (KMS, WAF, GuardDuty), monitoring with CloudWatch, cost optimisation, infrastructure as code with CloudFormation or CDK", "Run a multi-AZ failover test; review and reduce the cost of a sample architecture; define the stack as code", "CloudWatch, CloudFormation or CDK, Cost Explorer"),
      m(4, "Architecture design and delivery", "Take a business case from requirements to a deployed, documented architecture", "Architecture diagram, deployed solution and a design review defence. Assessed on Well-Architected alignment, security, cost and resilience", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["Cloud Engineer", "AWS Solutions Architect (associate)", "Cloud Operations Engineer", "Cloud Support Engineer"],
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["AWS training Chennai", "AWS Solutions Architect course", "AWS cloud course"],
  },
  {
    slug: "kubernetes-platform-engineering",
    title: "Kubernetes and Cloud-Native Platform Engineering",
    shortTitle: "Kubernetes Platform Engineering",
    category: "kubernetes-containers",
    status: "published",
    curriculumStatus: "proposed",
    level: "Intermediate to advanced",
    audience: "DevOps engineers, system administrators and developers with container basics.",
    summary: "Go from running containers to operating production Kubernetes clusters and an internal developer platform.",
    description:
      "This programme takes learners from running containers to operating production Kubernetes clusters and an internal platform for developers. It covers cluster administration, Helm, networking, security hardening, GitOps delivery with Argo CD and structured troubleshooting.",
    certification: "Aligned to the CNCF Certified Kubernetes Administrator (CKA), with optional CKAD preparation.",
    outcomes: [
      "Install, secure and upgrade clusters",
      "Run stateful and stateless workloads",
      "Deliver applications with GitOps",
      "Troubleshoot production issues methodically",
    ],
    modules: [
      m(1, "Containers and Kubernetes architecture", "Container runtimes, cluster components, Pods, Deployments, Services, namespaces, kubectl", "Build a local cluster; deploy and scale a multi-container app", "Docker or containerd, kind or minikube, kubectl"),
      m(2, "Cluster administration", "Cluster setup with kubeadm, upgrades, etcd backup and restore, RBAC, storage, networking and CNI, ConfigMaps and Secrets, Helm", "Install and upgrade a multi-node cluster; recover etcd from backup; package an app with Helm", "kubeadm, Helm, Calico or Cilium"),
      m(3, "Production platforms", "Ingress and Gateway API, autoscaling, observability, policy and security hardening, GitOps delivery, troubleshooting failed workloads and nodes", "Ship an app through a GitOps pipeline; diagnose and fix a set of broken-cluster scenarios", "Argo CD, Prometheus, Grafana, Kyverno, a managed Kubernetes service"),
      m(4, "Internal developer platform", "Design and run a small multi-team platform with security, delivery and monitoring", "Capstone project and a live operations demo with a fault injected by the panel. Assessed on reliability, security posture, automation and troubleshooting", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["Kubernetes Administrator", "Platform Engineer", "DevOps Engineer", "Site Reliability Engineer"],
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["Kubernetes training Chennai", "CKA course", "platform engineering course"],
  },
  {
    slug: "open-source-ai-inference",
    title: "Open-Source AI Models and Inference Engineering",
    shortTitle: "Open-Source AI and Inference",
    category: "artificial-intelligence",
    status: "published",
    curriculumStatus: "proposed",
    flagship: true,
    level: "Advanced",
    audience: "Software, DevOps and infrastructure engineers with Python and Linux basics.",
    summary: "Select, adapt, serve and operate open-weight language models on your own infrastructure, with fast and cost-efficient inference.",
    description:
      "This programme teaches engineers to select, adapt, serve and operate open-weight language models on their own infrastructure. The focus is fast, cost-efficient inference rather than calling hosted AI APIs: GPU sizing, RAG, LoRA fine-tuning, quantisation, continuous batching, KV caching and serving engines such as vLLM, SGLang and llama.cpp.",
    certification: "No vendor-neutral inference certification is widely recognised, so the capstone and its benchmark report serve as the proof of skill.",
    outcomes: [
      "Choose the right open model and licence for a use case",
      "Adapt a model with RAG or fine-tuning",
      "Serve models efficiently with quantisation and batching",
      "Operate inference in production with clear cost and performance numbers",
    ],
    modules: [
      m(1, "How open models work", "Transformer basics, tokens and context windows, model families and licences, model cards, GPU memory and compute arithmetic, the Hugging Face ecosystem", "Run and compare three open models locally; size the GPU memory a model needs from its parameter count and precision", "Python, PyTorch, Hugging Face Transformers, Ollama, llama.cpp"),
      m(2, "Adapting and evaluating models", "Prompting and structured output, retrieval-augmented generation, LoRA and QLoRA fine-tuning, building evaluation sets, safety and licence checks", "Build a RAG assistant on a document set; fine-tune a small model with LoRA and measure the gain against a baseline", "Hugging Face PEFT, a vector database (such as pgvector or Qdrant), an evaluation harness"),
      m(3, "High-performance inference", "Serving engines and when to use each, continuous batching, KV cache and prefix caching, quantisation (GGUF, AWQ, GPTQ, FP8), tensor parallelism, OpenAI-compatible APIs, latency and throughput benchmarking", "Serve one model on two engines, quantise it, and produce a benchmark report of cost per million tokens against latency", "vLLM, SGLang, llama.cpp server, TensorRT-LLM (where NVIDIA GPUs are available)"),
      m(4, "Production AI inference platform", "Deploy a model service with autoscaling, monitoring, rate limiting and guardrails, then justify its cost and performance", "Capstone project, benchmark report and a live demo. Assessed on serving performance, reliability, cost reasoning, evaluation quality and responsible-use controls", "Kubernetes with GPU nodes or a GPU cloud, Prometheus, Grafana"),
    ],
    careerRoles: ["AI Inference Engineer", "MLOps Engineer", "AI Platform Engineer", "Applied AI Engineer"],
    labNote: "Modules 3 and 4 need GPU access. The lab set-up is shared during counselling.",
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["open source LLM course", "AI inference training", "vLLM course", "LLM fine-tuning course Chennai"],
  },
  {
    slug: "azure-cloud-engineering",
    title: "Microsoft Azure Cloud Engineering Programme",
    shortTitle: "Microsoft Azure Cloud Engineering",
    category: "microsoft-azure",
    status: "published",
    curriculumStatus: "proposed",
    level: "Intermediate",
    audience: "System administrators, infrastructure engineers and Microsoft-stack professionals.",
    summary: "Administer and design Azure environments for organisations, from identity to an enterprise landing zone.",
    description:
      "This programme prepares engineers to administer and design Azure environments for organisations. It covers Microsoft Entra ID, networking, compute and storage, governance with Azure Policy, security with Defender for Cloud and Key Vault, automation with Bicep or Terraform, and an enterprise landing zone capstone.",
    certification: "Aligned to Microsoft Azure Administrator, with a path towards Azure Solutions Architect Expert. Microsoft revises exams regularly, so the trainer confirms current codes.",
    outcomes: [
      "Administer identities, networks and workloads",
      "Enforce governance and security",
      "Automate Azure deployments",
      "Design an enterprise landing zone",
    ],
    modules: [
      m(1, "Azure core services and identity", "Subscriptions, management groups, Microsoft Entra ID, RBAC, Azure Resource Manager, virtual machines, storage accounts", "Set up a governed subscription with Entra ID users, groups and role assignments", "Azure portal, Azure CLI, PowerShell"),
      m(2, "Networking, compute and storage administration", "Virtual networks, NSGs, VPN and peering, load balancers, App Service, containers in Azure, backup and Site Recovery", "Build a hub-and-spoke network; deploy and back up a web workload", "VNet, Azure Load Balancer, App Service, Azure Backup"),
      m(3, "Governance, security and automation", "Azure Policy, Defender for Cloud, Key Vault, Monitor and Log Analytics, Bicep or Terraform, cost management", "Enforce policies across subscriptions; automate a deployment with Bicep; build monitoring alerts", "Bicep, Terraform, Azure Monitor, Key Vault"),
      m(4, "Enterprise landing zone", "Design and deploy a secure landing zone for a fictional organisation", "Capstone project, architecture document and a design review. Assessed on security, governance, resilience and cost", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["Azure Administrator", "Cloud Engineer", "Azure Infrastructure Engineer", "Cloud Operations Engineer"],
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["Azure training Chennai", "Azure Administrator course", "Microsoft Azure course"],
  },
  {
    slug: "linux-data-centre",
    title: "Linux and Data Centre Infrastructure Programme",
    shortTitle: "Linux and Data Centre Infrastructure",
    category: "data-centre-infrastructure",
    status: "published",
    curriculumStatus: "proposed",
    level: "Foundation to intermediate",
    audience: "Graduates and support engineers moving into system administration.",
    summary: "One path into enterprise infrastructure: Linux administration, Bash and Ansible automation, and data centre operations.",
    description:
      "This programme brings Red Hat Linux administration, shell scripting, Ansible automation and data centre operations into one path for enterprise infrastructure engineers. It covers file systems, storage, SELinux, backup and restore, high availability clustering, patching at scale and an overview of enterprise UNIX.",
    certification: "Aligned to Red Hat RHCSA and RHCE. The trainer confirms which RHEL version each batch targets.",
    outcomes: [
      "Administer and secure Linux servers",
      "Automate with Bash and Ansible",
      "Run backup, patching and high availability",
      "Document and hand over an environment",
    ],
    modules: [
      m(1, "Linux system administration", "File systems, users and permissions, packages, services with systemd, storage and LVM, networking, SELinux", "Build and harden a server from a minimal install", "RHEL or a compatible distribution, systemd, LVM"),
      m(2, "Scripting and automation", "Bash scripting, scheduled jobs, log analysis, Ansible playbooks and roles", "Automate the build of a five-server environment with Ansible", "Bash, Ansible"),
      m(3, "Data centre operations", "Server hardware and RAID, backup and restore, high availability clustering, monitoring, patching at scale, an overview of enterprise UNIX (AIX)", "Run a patch cycle across a fleet; restore a failed server from backup; set up a highly available web service", "Pacemaker, a backup tool, Prometheus or Zabbix"),
      m(4, "Run a small data centre", "Design, build and hand over a documented multi-server environment", "Capstone project, runbooks and a live operations exercise. Assessed on automation, recoverability, security and documentation", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["Linux System Administrator", "Data Centre Engineer", "Infrastructure Support Engineer", "Automation Engineer (entry)"],
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["RHCSA training Chennai", "Linux administration course", "data centre training", "Ansible course"],
  },
  {
    slug: "virtualisation-private-cloud",
    title: "Enterprise Virtualisation and Private Cloud",
    shortTitle: "Virtualisation and Private Cloud",
    category: "virtualisation",
    status: "published",
    curriculumStatus: "proposed",
    level: "Intermediate",
    audience: "System administrators and data centre engineers.",
    summary: "Administer VMware vSphere and build open-source private clouds with KVM, Proxmox VE and OpenStack.",
    description:
      "This programme covers VMware vSphere alongside open-source alternatives, since many enterprises are re-evaluating their virtualisation platforms. Learners build vSphere clusters with HA and DRS, then Proxmox and OpenStack clouds, and plan a migration between them.",
    certification: "Optionally aligned to VMware VCP-DCV. The trainer confirms current availability when each batch opens.",
    outcomes: [
      "Administer vSphere clusters",
      "Build open-source private clouds",
      "Plan and run virtual machine migrations",
      "Justify platform choices on cost and risk",
    ],
    modules: [
      m(1, "Virtualisation concepts", "Hypervisors, virtual networking and storage, resource allocation, templates and snapshots", "Build a nested lab and run virtual machines on two hypervisors", "VMware ESXi, KVM"),
      m(2, "VMware vSphere administration", "vCenter, clusters, vMotion, HA and DRS, distributed switches, datastores, backup", "Build a vSphere cluster with HA; migrate live workloads", "vCenter Server, ESXi"),
      m(3, "Open-source private cloud", "KVM with Proxmox VE, OpenStack architecture and core services, migration from VMware", "Build a Proxmox cluster; deploy a small OpenStack cloud; migrate a virtual machine from vSphere", "Proxmox VE, OpenStack"),
      m(4, "Private cloud design", "Design and build a private cloud for a fictional company, with a migration plan", "Capstone project, design document and a live demo. Assessed on availability, capacity planning, cost reasoning and migration risk", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["Virtualisation Engineer", "VMware Administrator", "Private Cloud Engineer", "Data Centre Engineer"],
    labNote: "Labs run on dedicated lab servers or nested virtualisation hosts. Details are shared during counselling.",
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["VMware training Chennai", "OpenStack course", "Proxmox training", "virtualisation course"],
  },
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    shortTitle: "Full-Stack Web Development",
    category: "software-development",
    status: "published",
    curriculumStatus: "proposed",
    level: "Foundation to intermediate",
    audience: "Graduates and career changers with basic programming.",
    summary: "Build, test, secure and deploy full-stack TypeScript applications with React, Next.js, Node.js and PostgreSQL.",
    description:
      "This programme is a modern full-stack path using TypeScript, React, Next.js, Node.js and PostgreSQL. It covers accessible front ends, APIs and databases, authentication, testing, OWASP security, CI/CD and containers, and responsible use of AI coding assistants, ending with a team product build.",
    certification: "No certification exam. The portfolio of deployed projects is the outcome.",
    outcomes: [
      "Build and deploy full-stack TypeScript applications",
      "Design relational data models",
      "Test and secure web applications",
      "Leave with a portfolio of deployed projects",
    ],
    modules: [
      m(1, "The web and JavaScript", "HTML, CSS, accessibility basics, JavaScript and TypeScript fundamentals, Git", "Build and publish a responsive, accessible personal site", "VS Code, Git, TypeScript"),
      m(2, "Front end and back end", "React components and state, routing, REST APIs, Node.js, SQL and PostgreSQL, authentication", "Build a CRUD application with login and a database", "React, Next.js, Node.js, PostgreSQL"),
      m(3, "Production engineering", "Testing, performance, security (OWASP Top 10), CI/CD, containers, deployment, using AI coding assistants responsibly", "Add tests and a pipeline to the module 2 app; fix a set of planted security flaws", "Vitest or Jest, Playwright, GitHub Actions, Docker"),
      m(4, "Product build", "Build and launch a full-stack product to a brief, working in a team with code review", "Capstone project, live deployment and a demo. Assessed on code quality, testing, security, user experience and teamwork", "All tools from modules 1 to 3"),
    ],
    careerRoles: ["Full-Stack Developer", "Front-End Developer", "Back-End Developer (Node.js)", "Web Application Engineer"],
    feeInr: null,
    duration: null,
    formats: [],
    keywords: ["full stack course Chennai", "React Next.js course", "web development training"],
  },
];

/** AI mentors. Each one is an AI avatar, trained and supervised by a Talentegra human trainer. */
export type Mentor = { slug: string; name: string; focus: string; programmes: string[]; bio: string };

export const MENTORS: Mentor[] = [
  { slug: "devops-ai-mentor", name: "DevOps AI Mentor", focus: "CI/CD, containers, Terraform and observability", programmes: ["devops-engineering"], bio: "Explains pipeline failures, reviews Terraform and Ansible code and walks you through lab steps at any hour. Your human trainer reviews its guidance and runs every assessment." },
  { slug: "cloud-ai-mentor", name: "Cloud AI Mentor", focus: "AWS and Microsoft Azure architecture", programmes: ["aws-cloud-architecture", "azure-cloud-engineering"], bio: "Helps you reason about architecture trade-offs, cost and security on AWS and Azure, and quizzes you before design reviews. Supervised by a human cloud trainer." },
  { slug: "platform-ai-mentor", name: "Platform AI Mentor", focus: "Kubernetes, GitOps and cluster troubleshooting", programmes: ["kubernetes-platform-engineering"], bio: "Guides you through broken-cluster scenarios step by step without giving the answer away. Supervised by a human Kubernetes trainer." },
  { slug: "ai-inference-mentor", name: "AI Inference Mentor", focus: "Open models, fine-tuning and serving engines", programmes: ["open-source-ai-inference"], bio: "Helps with GPU sizing, evaluation design and benchmark analysis for open-weight models. Supervised by a human AI engineering trainer." },
  { slug: "infrastructure-ai-mentor", name: "Infrastructure AI Mentor", focus: "Linux, automation, virtualisation and private cloud", programmes: ["linux-data-centre", "virtualisation-private-cloud"], bio: "Supports Linux, Ansible, vSphere and OpenStack labs with explanations and practice questions. Supervised by a human infrastructure trainer." },
  { slug: "full-stack-ai-mentor", name: "Full-Stack AI Mentor", focus: "TypeScript, React, Node.js and PostgreSQL", programmes: ["full-stack-web-development"], bio: "Reviews your code, explains errors and suggests tests, while teaching you to use AI assistants responsibly. Supervised by a human software trainer." },
];

export type Faq = { q: string; a: string; group: "Programmes" | "Admissions" | "Fees and payments" | "AI mentors and assistant" | "Corporate" };

export const FAQS: Faq[] = [
  { group: "Programmes", q: "How is every Talentegra programme structured?", a: "Every programme has exactly four modules: Foundations, Professional Skills, Advanced Practice and a Capstone project. Each module combines topics, hands-on practical work and named tools, and the capstone is assessed by a panel." },
  { group: "Programmes", q: "Which programmes does Talentegra offer?", a: "Eight programmes: DevOps Engineering, AWS Cloud Architecture, Kubernetes and Cloud-Native Platform Engineering, Open-Source AI Models and Inference Engineering, Microsoft Azure Cloud Engineering, Linux and Data Centre Infrastructure, Enterprise Virtualisation and Private Cloud, and Full-Stack Web Development." },
  { group: "Programmes", q: "Are the curricula final?", a: "The curricula published on this site are proposals that the assigned trainer reviews before each batch, so tools and exam codes stay current. The four-module structure does not change." },
  { group: "Programmes", q: "Do the programmes prepare me for certification exams?", a: "Several programmes are aligned to industry certifications such as AWS Solutions Architect – Associate, CNCF CKA, Microsoft Azure Administrator and Red Hat RHCSA. Exam codes change often, so the trainer confirms the current code when your batch opens. Exam fees are paid to the exam provider." },
  { group: "Admissions", q: "How do I join a programme?", a: "Book a free consultation. An admissions counsellor discusses your background and goals, recommends a programme, and shares the fee, duration, format and next batch date." },
  { group: "Admissions", q: "Where is Talentegra located?", a: "Talentegra is at 23, Cholan Street, Mylarasu Nagar, Chrompet, Chennai - 600 044. You can also call +91 99011 00221 or email enquiry@talentegra.com." },
  { group: "Admissions", q: "Do you guarantee a job after the programme?", a: "No. Talentegra does not guarantee employment. Programmes are designed to build job-ready skills and a capstone portfolio, and the Career Pathways page explains the roles each programme prepares you for." },
  { group: "Fees and payments", q: "How much do the programmes cost?", a: "Programme fees range from ₹75,000 to ₹1,50,000 depending on the programme. The exact fee for each programme is shared during your consultation." },
  { group: "Fees and payments", q: "How do I pay the fee?", a: "After admission is confirmed, the admissions team sends you a secure payment link (Razorpay or Ippopay). Talentegra never asks for payment through a QR code on this website or through chat." },
  { group: "Fees and payments", q: "What is the refund policy?", a: "Refunds follow the published Refund Policy. Please read it before paying and ask your counsellor if anything is unclear." },
  { group: "AI mentors and assistant", q: "What is an AI mentor?", a: "An AI mentor is an AI avatar that supports you between sessions: it explains concepts, helps with labs and quizzes you. Every AI mentor is trained and supervised by a Talentegra human trainer, and humans lead teaching and assessment." },
  { group: "AI mentors and assistant", q: `Who is ${AI}?`, a: `${AI} is Talentegra's AI assistant, answering questions about programmes and admissions by chat or voice in English, Tamil and Hindi, and can request a callback from the admissions team. ${AI} always tells you it is an AI.` },
  { group: "Corporate", q: "Do you offer corporate training?", a: "Yes. Talentegra can adapt any programme for a team, with the same four-module structure. Use the corporate enquiry form to describe your team and goals." },
];

export type Article = {
  slug: string;
  title: string;
  summary: string;
  published: string;
  readingMinutes: number;
  tags: string[];
  body: { heading?: string; paragraphs: string[] }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "why-every-programme-has-four-modules",
    title: "Why every Talentegra programme has four modules",
    summary: "Foundations, Professional Skills, Advanced Practice and a Capstone: how the structure works and why we use it for every subject.",
    published: "2026-12-15",
    readingMinutes: 4,
    tags: ["Learning design"],
    body: [
      { paragraphs: ["Every Talentegra programme, whether it covers Kubernetes, AWS or open-source AI inference, follows the same four-module arc. The structure makes it easy to compare programmes and to know what is expected of you at each stage."] },
      { heading: "01 Foundations", paragraphs: ["The first module makes sure everyone shares the same base. It covers the core concepts and tools of the subject, with short practical tasks that check you can use them."] },
      { heading: "02 Professional Skills", paragraphs: ["The second module covers the everyday work of the role: the tasks a working engineer does every week, practised on realistic projects."] },
      { heading: "03 Advanced Practice", paragraphs: ["The third module deals with production concerns such as reliability, security, cost and troubleshooting. Practical work here often involves something breaking on purpose so you learn to diagnose it."] },
      { heading: "04 Capstone", paragraphs: ["The capstone brings everything together in one project that you design, build and present to a panel. It is assessed against published criteria, and it becomes the centrepiece of your portfolio."] },
    ],
  },
  {
    slug: "what-is-ai-inference-engineering",
    title: "What is AI inference engineering?",
    summary: "Running open-weight models fast and cheaply is becoming its own discipline. Here is what the work involves.",
    published: "2026-12-15",
    readingMinutes: 5,
    tags: ["Artificial Intelligence"],
    body: [
      { paragraphs: ["Training a large language model is done by a handful of organisations. Running one, which is called inference, is something almost every company that adopts AI has to do. Inference engineering is the work of serving models reliably, quickly and at a sensible cost."] },
      { heading: "Choosing a model", paragraphs: ["Open-weight models come in many sizes and licences. An inference engineer reads model cards, checks licence terms, and sizes the GPU memory a model needs from its parameter count and numeric precision."] },
      { heading: "Making it fast", paragraphs: ["Serving engines such as vLLM, SGLang and llama.cpp use techniques like continuous batching, KV caching and quantisation to serve more requests on the same hardware. Knowing when to use each technique is a core skill."] },
      { heading: "Running it in production", paragraphs: ["A production model service needs autoscaling, monitoring, rate limiting and guardrails, plus clear numbers on latency and cost per million tokens. Talentegra's Open-Source AI Models and Inference Engineering programme is built around exactly this work."] },
    ],
  },
  {
    slug: "choosing-between-aws-and-azure",
    title: "AWS or Microsoft Azure: how to choose your first cloud",
    summary: "Both clouds teach the same core ideas. The right first choice depends on the employers and systems around you.",
    published: "2026-12-15",
    readingMinutes: 4,
    tags: ["Cloud Computing"],
    body: [
      { paragraphs: ["Learners often ask which cloud to learn first. The honest answer is that the core ideas, such as identity, networking, compute, storage, security and cost, carry across both. What differs is the vocabulary, the tooling and the employers who use each."] },
      { heading: "Look at the roles you want", paragraphs: ["Read job listings for the roles and employers you are targeting. Organisations built on Microsoft products often run Azure; many product companies and start-ups run AWS."] },
      { heading: "Consider your background", paragraphs: ["If you already administer Windows Server, Active Directory or Microsoft 365, Azure's identity and management model will feel familiar. If you come from Linux or development, AWS is a common starting point."] },
      { heading: "Plan for both", paragraphs: ["Many engineers end up working with more than one cloud. Once you understand one well, the second is much quicker to learn. A Talentegra counsellor can help you decide during a free consultation."] },
    ],
  },
];

export function getProgramme(slug: string) {
  return PROGRAMMES.find((p) => p.slug === slug && p.status === "published");
}
export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function childCategories(slug: string) {
  return CATEGORIES.filter((c) => c.parent === slug);
}
/** Programmes in a category, including its child categories. */
export function programmesInCategory(slug: string) {
  const slugs = [slug, ...childCategories(slug).map((c) => c.slug)];
  return PROGRAMMES.filter((p) => p.status === "published" && slugs.includes(p.category));
}
export function categoryOf(p: Programme) {
  return CATEGORIES.find((c) => c.slug === p.category)!;
}
export function mentorsFor(programmeSlug: string) {
  return MENTORS.filter((x) => x.programmes.includes(programmeSlug));
}
export function feeLabel(p: Programme) {
  return p.feeInr ? `₹${p.feeInr.toLocaleString("en-IN")}` : "Fee on request";
}
export const publishedProgrammes = () => PROGRAMMES.filter((p) => p.status === "published");
