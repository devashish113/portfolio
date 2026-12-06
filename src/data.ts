export const PORTFOLIO_DATA = {
  name: "Devashish Kumar",
  role: "Cloud, DevOps & Full-Stack Engineer",
  email: "devashishufraul@gmail.com",
  phone: "+91 6200280508",
  github: "https://github.com/devashish113",
  linkedin: "https://www.linkedin.com/in/devashish-kumar-155663255/",
  resumePath: "/Devashish_Kumar_Resume.pdf",
  summary:
    "Cloud, DevOps & Full-Stack Engineer operating production client applications on AWS (Amazon EKS, Aurora, EC2, S3) and Linux servers using Docker, Kubernetes, and Jenkins CI/CD while building full-stack web platforms with React.js, Django, FastAPI, PostgreSQL, Redis, and Celery.",
  education: [
    {
      degree: "B.Tech in Electronics and Communication Engineering",
      institution: "GIET University, Gunupur",
    },
  ],
  projects: [
    {
      title: "GitOps Platform & MCP Incident Triage on AWS EKS",
      category: "Platform & AIOps",
      description:
        "Production-style AWS EKS platform provisioned with modular Terraform and Ansible, reconciled via ArgoCD GitOps, and paired with a read-only Python MCP agent that triages Prometheus alerts.",
      details: [
        "Provisioned an AWS VPC (public/private subnets, IGW, NAT Gateway, ALB) and Amazon EKS cluster using modular Terraform with S3/DynamoDB remote state locking and isolated dev/prod workspaces.",
        "Configured the bastion and self-hosted CI runner using Ansible roles, Jinja2 templates, and systemd hardening.",
        "Built a GitHub Actions pipeline running unit tests, Checkov IaC checks, and Trivy scans before pushing multi-stage Docker images to ECR and bumping Helm chart tags for ArgoCD sync.",
        "Deployed Prometheus, Alertmanager, Grafana, and Fluent Bit via Helm, plus a FastAPI webhook backed by a read-only Python MCP server (get_pod_logs, get_k8s_events, query_promql) that redacts secrets and posts Slack RCA summaries under a strict tool-call budget.",
      ],
      tags: ["Terraform", "Ansible", "AWS EKS", "Helm", "ArgoCD", "GitHub Actions", "Prometheus", "Grafana", "FastAPI", "MCP"],
      github: "https://github.com/devashish113",
    },
    {
      title: "DevSecOps Pipeline & Async RAG Service on GCP",
      category: "DevSecOps & AI",
      description:
        "Containerized FastAPI and Celery/Redis RAG backend deployed to GCP Cloud Run through a shift-left GitLab CI/CD supply-chain pipeline with automated AI merge-request security reviews.",
      details: [
        "Built an async document indexing and RAG query service using FastAPI, Celery, Redis, and PostgreSQL (pgvector), deployed on GCP Cloud Run with Terraform-managed Artifact Registry and keyless OIDC Workload Identity.",
        "Configured a multi-stage GitLab CI/CD pipeline executing pytest, Bandit SAST, Checkov IaC validation, Trivy image scans, Syft SBOM generation, and Cosign image signing.",
        "Added an automated merge-request review job in GitLab CI that passes Terraform/Dockerfile diffs and Checkov findings to an LLM to flag misconfigurations and overly broad IAM rules directly on MRs.",
        "Configured Cloud Run canary revisions with a 10% traffic split and automated HTTP smoke checks before full promotion or rollback.",
      ],
      tags: ["GitLab CI/CD", "GCP Cloud Run", "Terraform", "Docker", "Bandit", "Checkov", "Trivy", "Syft", "Cosign", "FastAPI", "Celery", "Redis"],
      github: "https://github.com/devashish113",
    },
    {
      title: "Ansible Fleet Hardening, ELK Observability & AWS FinOps Engine",
      category: "Automation & SRE",
      description:
        "Multi-node Ubuntu server automation and centralized ELK logging pipeline paired with a Python/boto3 FinOps scanner that surfaces idle AWS resources and estimated cost savings.",
      details: [
        "Wrote modular Ansible playbooks, roles, Jinja2 templates, and Vault-encrypted variables to harden Ubuntu servers (SSH, UFW firewall, fail2ban, systemd) and schedule Bash health and backup jobs.",
        "Deployed a centralized ELK stack (Elasticsearch, Logstash, Kibana) with Ansible-managed Filebeat shippers and Grok filters to aggregate Nginx, auth, and system logs into security and 5xx error dashboards.",
        "Built a Python and boto3 FinOps scanner in dry-run mode to detect unattached EBS volumes, idle EC2/RDS instances, unassociated Elastic IPs, and stale snapshots.",
        "Indexed daily waste reports into Elasticsearch to visualize savings opportunities in Kibana and post Slack cleanup summaries.",
      ],
      tags: ["Ansible", "Ubuntu Linux", "Bash", "ELK Stack", "Filebeat", "Python", "boto3", "AWS EC2/EBS/RDS"],
      github: "https://github.com/devashish113",
    },
    {
      title: "Serverless RAG Pipeline with Amazon Bedrock & S3",
      category: "Serverless AI & AWS",
      description:
        "Zero-ETL, serverless Retrieval-Augmented Generation architecture built with Amazon Bedrock Knowledge Bases and Amazon S3, delivering grounded answers with traceable source citations.",
      details: [
        "Configured Amazon S3 as the single document source of truth (PDF, DOCX, TXT, CSV, Markdown) with an auto-provisioned least-privilege IAM service role for Bedrock ingestion.",
        "Built a managed ingestion and chunking workflow using Amazon Titan Text Embeddings V2 paired with a serverless vector store (Amazon S3 Vectors / OpenSearch Serverless) without custom ETL scripts.",
        "Integrated Claude and Amazon Nova foundation models for Retrieve & Generate queries, enforcing grounded responses backed by expandable S3 chunk citations.",
        "Designed for rapid validation in the AWS Console with a clean Knowledge Base ID boundary ready to wire into production REST APIs.",
      ],
      tags: ["Amazon Bedrock", "Knowledge Bases", "Amazon S3", "Titan Embeddings V2", "S3 Vectors", "OpenSearch Serverless", "AWS IAM"],
      github: "https://github.com/devashish113",
    },
    {
      title: "Company CRM & Operations Platform (In Production)",
      category: "Full-Stack & CI/CD",
      description:
        "End-to-end production CRM built and operated for internal business workflows, combining a React.js interface with a Django REST API, PostgreSQL, Docker, and Jenkins CI/CD on AWS.",
      details: [
        "Engineered full-stack lead tracking, client management, and operational reporting modules using React.js and Django REST Framework backed by PostgreSQL.",
        "Containerized frontend and backend services with Docker and automated testing, SonarQube quality gates, and deployment to AWS via Jenkins CI/CD.",
        "Own ongoing full-stack feature delivery, database migrations, bug fixes, and production support.",
      ],
      tags: ["React.js", "Django", "Django REST Framework", "PostgreSQL", "Docker", "AWS", "Jenkins"],
    },
  ],
  skills: {
    "Cloud Platforms (AWS & GCP)": [
      "AWS VPC", "EC2", "Amazon EKS", "ECR", "IAM", "S3", "EBS", "RDS", "Aurora", "DynamoDB", "ALB", "Lambda", "API Gateway", "SNS / SES", "GCP Cloud Run", "Artifact Registry", "GKE Basics",
    ],
    "IaC & Config Management": [
      "Terraform", "HCL & Modules", "Remote State & Workspaces", "Ansible", "Playbooks & Roles", "Jinja2 Templates", "Ansible Vault",
    ],
    "Containers & Orchestration": [
      "Docker", "Multi-stage Builds", "BuildKit", "Docker Compose", "Kubernetes", "Amazon EKS", "Helm Charts",
    ],
    "CI/CD, GitOps & DevSecOps": [
      "Jenkins", "GitHub Actions", "GitLab CI/CD", "ArgoCD", "SonarQube", "Trivy", "Checkov", "Bandit", "Syft SBOM", "Cosign", "Git & GitHub",
    ],
    "Observability & Linux": [
      "Prometheus", "Alertmanager", "Grafana", "ELK Stack", "Filebeat", "Fluent Bit", "Ubuntu / Linux", "Bash Scripting", "Systemd & Cron", "UFW & fail2ban",
    ],
    "Full-Stack, Databases & AI": [
      "Python", "Django", "Django REST Framework", "FastAPI", "React.js", "TypeScript / JavaScript", "PostgreSQL (pgvector)", "Redis", "Celery", "MySQL", "MongoDB", "boto3", "Model Context Protocol (MCP)", "RAG Workflows",
    ],
  },
  experience: [
    {
      role: "DevOps & Full-Stack Engineer",
      company: "Dreamwave Innovation — Bhubaneswar",
      label: "Current Role",
      highlights: [
        "Deploy and operate production client applications on AWS using Docker (multi-stage builds, BuildKit, Compose) and Amazon EKS.",
        "Own end-to-end Jenkins CI/CD pipelines from developer push through DB migrations, SonarQube quality gates, unit tests, registry push, and live Kubernetes rollout.",
        "Build and maintain full-stack production software including a multi-tenant School Management LMS and internal Company CRM using React.js, Django REST Framework, PostgreSQL, Redis, and Celery.",
        "Serve as client technical point of contact during deployments, debugging production issues across containers, Kubernetes, and Linux servers.",
      ],
      stack: ["AWS", "Amazon EKS", "Docker", "Jenkins", "SonarQube", "React.js", "Django", "PostgreSQL", "Redis", "Celery", "Linux"],
    },
    {
      role: "DevOps Engineering Intern",
      company: "GIET University — Gunupur",
      label: "Internship",
      highlights: [
        "Configured Jenkins CI/CD pipelines for automated build and deployment of internal applications, reducing manual release effort by ~60%.",
        "Dockerized development and staging environments across 3 project teams, eliminating environment drift between local and server setups.",
        "Administered Ubuntu Linux servers using CLI tools and shell scripts for permissions, cron jobs, and host health monitoring.",
      ],
      stack: ["Jenkins", "Docker", "Ubuntu Linux", "Shell Scripting", "Git"],
    },
  ],
  certificates: [
    "Introduction to Model Context Protocol — Anthropic",
    "Oracle Certified AI Foundations Associate (OCI AI Foundations) — Oracle",
  ],
};
