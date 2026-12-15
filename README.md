# 🚀 PR Tracker — AI-Powered Pull Request Tracking & DevOps Automation

> A cloud-hosted, microservices-based platform for GitHub pull request management, integrating AI capabilities with automated infrastructure provisioning, continuous deployment, configuration management and centralized monitoring.

[![Live Project Demo](https://img.shields.io/badge/🚀_LIVE_PROJECT-Launch_Application-2EA44F?style=for-the-badge)](http://13.233.158.150/)

[![Nagios Dashboard](https://img.shields.io/badge/📊_LIVE_MONITORING-Nagios_Dashboard-FF6600?style=for-the-badge)](http://13.233.158.150/nagios4/)

[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/Tanvi67/pr_tracker/actions)

---

## 🌐 Live Project & Monitoring Dashboard

| Resource | Access Link |
|---|---|
| 🚀 Live Project Demo | [Launch PR Tracker](http://13.233.158.150/) |
| 🔐 Application Login | [Open Login Page](http://13.233.158.150/login) |
| 🩺 API Health Check | [Verify API Health](http://13.233.158.150/api/health) |
| 📊 Live Monitoring Dashboard | [Open Nagios Dashboard](http://13.233.158.150/nagios4/) |
| ⚙️ CI/CD Pipeline | [View GitHub Actions](https://github.com/Tanvi67/pr_tracker/actions) |
| 📖 Implementation Guide | [Complete DevOps Guide](./DEVOPS_GUIDE.md) |
| 💻 Source Code | [GitHub Repository](https://github.com/Tanvi67/pr_tracker) |

### Nagios Dashboard Access

- **Username:** nagiosadmin
- **Password:** Provided separately to the evaluator for secure access.

---

## 📌 Project Overview

PR Tracker is an AI-powered application designed to simplify GitHub pull request tracking and improve software development workflows.

The project combines modern application development with DevOps practices to establish an automated software delivery lifecycle. It follows a microservices-based architecture in which authentication, application logic, AI processing, database operations and API routing are handled by separate services.

The application is hosted on AWS EC2 and integrates Terraform, Ansible, GitHub Actions, PM2, Nginx and Nagios to demonstrate a complete DevOps lifecycle, from infrastructure provisioning to application deployment and operational monitoring.

Rather than focusing only on application development, this project demonstrates how a software system can be deployed, managed, maintained and monitored in a cloud environment.

---

## 🎯 Project Objectives

- Develop a centralized platform for GitHub pull request tracking.
- Integrate GitHub authentication and AI-assisted processing.
- Implement a modular microservices architecture.
- Automate cloud infrastructure provisioning using Terraform.
- Automate server configuration using Ansible.
- Establish a CI/CD pipeline using GitHub Actions.
- Deploy and manage application services on AWS EC2.
- Implement centralized infrastructure and application monitoring using Nagios.
- Reduce manual deployment effort and improve operational reliability.

---

## ✨ Key Features

### Application Features

- GitHub-based authentication.
- Centralized pull request tracking.
- AI agent integration for intelligent processing.
- Modular backend services.
- MongoDB-based data management.
- Centralized API gateway and service routing.
- React-based web interface.

### DevOps Features

- Cloud-based application hosting.
- Infrastructure as Code (IaC).
- Automated server configuration.
- Continuous Integration and Continuous Deployment.
- Automated application builds and deployment.
- Background process management and service restart support.
- Reverse proxy configuration.
- Centralized service health monitoring.
- Configurable failure detection and alerting.
- Secure management of deployment credentials using GitHub Secrets.

---

## 🛠️ Technology Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![AWS](https://img.shields.io/badge/AWS_EC2-FF9900?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-844FBA?style=for-the-badge&logo=terraform&logoColor=white)
![Ansible](https://img.shields.io/badge/Ansible-EE0000?style=for-the-badge&logo=ansible&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![PM2](https://img.shields.io/badge/PM2-2B037A?style=for-the-badge&logo=pm2&logoColor=white)
![Nagios](https://img.shields.io/badge/Nagios-Monitoring-FF6600?style=for-the-badge)
![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

| Category | Technology | Purpose |
|---|---|---|
| Frontend | React, Vite | User interface and production build |
| Backend | Node.js | Server-side application processing |
| Database | MongoDB | Persistent data management |
| Authentication | GitHub Authentication | User identity and access |
| Artificial Intelligence | AI Agent | AI-assisted application processing |
| Cloud Computing | AWS EC2 | Application hosting |
| Infrastructure as Code | Terraform | Automated infrastructure creation |
| Configuration Management | Ansible | Automated server setup |
| CI/CD | GitHub Actions | Build validation and deployment |
| Web Server | Nginx | Frontend hosting and reverse proxy |
| Process Management | PM2 | Application process lifecycle |
| Monitoring | Nagios4 | Host and service health monitoring |
| Operating System | Ubuntu | Cloud server environment |
| Version Control | Git and GitHub | Source code management |

---

## 🏗️ System Architecture

The application follows a microservices-based architecture that separates individual responsibilities into independent service modules.

```mermaid
flowchart TD
    U[User / Browser] --> N[Nginx Web Server]
    N --> F[React Frontend]
    N --> G[API Service Router - Port 5000]
    G --> B[Main Backend - Port 5002]
    G --> A[AI Agent - Port 5003]
    G --> M[MongoDB Service - Port 5004]
    G --> H[Authentication Backend - Port 5005]
    M --> DB[(MongoDB Database)]
    H --> GH[GitHub Authentication]
    P[PM2 Process Manager] -. Manages .-> G
    P -. Manages .-> B
    P -. Manages .-> A
    P -. Manages .-> M
    P -. Manages .-> H
    NG[Nagios Monitoring] -. Monitors .-> N
    NG -. Monitors .-> G
    NG -. Monitors .-> B
    NG -. Monitors .-> A
    NG -. Monitors .-> M
```

### Microservices Description

| Service | Port | Responsibility |
|---|---:|---|
| Nginx / Frontend | 80 | Web interface and request forwarding |
| Service Router | 5000 | Central API gateway |
| Main Backend | 5002 | Core application logic |
| AI Agent | 5003 | AI-related processing |
| MongoDB Service | 5004 | Database operations |
| Authentication Backend | 5005 | Authentication-related operations |

This architecture improves separation of concerns and makes individual services easier to maintain, monitor and extend.

---

## 🔄 End-to-End DevOps Lifecycle

```mermaid
flowchart LR
    A[Plan] --> B[Develop]
    B --> C[GitHub Commit]
    C --> D[CI Validation]
    D --> E[Build]
    E --> F[Deploy to AWS]
    F --> G[PM2 Runtime]
    G --> H[Nagios Monitoring]
    H --> I[Feedback]
    I --> A
```

The project integrates development and operations through an automated delivery workflow.

| Lifecycle Stage | Tool Used |
|---|---|
| Development | React and Node.js |
| Version Control | Git and GitHub |
| Continuous Integration | GitHub Actions |
| Build | Vite and npm |
| Infrastructure Provisioning | Terraform |
| Configuration Management | Ansible |
| Continuous Deployment | GitHub Actions and SSH |
| Application Hosting | AWS EC2 and Nginx |
| Process Management | PM2 |
| Continuous Monitoring | Nagios |

---

## ⚙️ DevOps Tools Implementation

### 1. Git & GitHub — Version Control

GitHub serves as the centralized source code repository for the application and its infrastructure configuration.

**Implementation:**

- Maintains application source code.
- Tracks modifications through commits.
- Stores infrastructure and deployment configurations.
- Integrates with GitHub Actions for automated deployment.

**Benefit:** Provides traceability, maintainability and a structured development workflow.

### 2. Terraform — Infrastructure as Code

Terraform defines AWS infrastructure through reusable configuration files instead of relying entirely on manual AWS Console operations.

**Implementation:**

- AWS EC2 instance provisioning.
- Security group configuration.
- Infrastructure parameterization using variables.
- Public IP and deployment endpoint outputs.

**Execution:**

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars

terraform init
terraform plan
terraform apply
```

**Benefit:** Enables repeatable, consistent and automated infrastructure provisioning.

### 3. Ansible — Configuration Management

Ansible automates the configuration of the Ubuntu EC2 server and prepares it for application deployment.

**Implementation:**

- Installation of required system packages.
- Node.js runtime configuration.
- PM2 installation and service configuration.
- Nginx setup.
- Nagios4 installation and configuration.
- Automated application service startup.

**Execution:**

```bash
cd ansible
cp inventory.ini.example inventory.ini
```

Configure the EC2 host and SSH credentials in the inventory file.

```bash
ansible-playbook -i inventory.ini playbook.yml
```

**Benefit:** Reduces manual server configuration and improves deployment consistency.

### 4. GitHub Actions — CI/CD Pipeline

GitHub Actions automates application validation, building and deployment to AWS EC2.

```mermaid
flowchart TD
    A[Developer Pushes Code] --> B[GitHub Repository]
    B --> C[GitHub Actions Trigger]
    C --> D[Install Dependencies]
    D --> E[Lint and Validate]
    E --> F[Build React Application]
    F --> G[Deploy Through SSH]
    G --> H[Update Nginx and PM2 Services]
    H --> I[API Health Verification]
    I --> J[Deployment Result]
```

**Continuous Integration:**

- Validates frontend code.
- Performs linting.
- Generates a production frontend build.
- Validates PM2 configuration.

**Continuous Deployment:**

- Establishes an SSH connection with EC2.
- Transfers application files and configurations.
- Installs required production dependencies.
- Updates application hosting configuration.
- Reloads application processes.
- Verifies the API health endpoint.

**Workflow Files:**

- `.github/workflows/deploy.yml`
- `.github/workflows/terraform.yml`

**Benefit:** Reduces repetitive deployment work and enables faster software delivery.

### 5. AWS EC2 — Cloud Hosting

AWS EC2 provides the virtual server environment for hosting the application and its monitoring infrastructure.

**Implementation:**

- Ubuntu-based cloud server.
- Publicly accessible web application.
- Hosting of multiple backend services.
- Security group-based network access.
- Integration with automated deployment tools.

**Benefit:** Provides a centralized and remotely accessible cloud deployment environment.

### 6. Nginx — Web Server & Reverse Proxy

Nginx serves the frontend application and forwards API requests to the appropriate backend gateway.

**Implementation:**

- Serves the React production build.
- Accepts incoming web requests.
- Forwards API traffic to the service router.
- Provides a unified entry point for the application.

**Benefit:** Simplifies access to the application and separates public web traffic from backend processing.

### 7. PM2 — Process Management

PM2 manages the Node.js application services running on the EC2 instance.

**Implementation:**

- Centralized process configuration.
- Background execution of backend services.
- Service restart support.
- Process status and log inspection.

**Configuration File:** `ecosystem.config.cjs`

**Useful Commands:**

```bash
pm2 status
pm2 logs
pm2 restart all
pm2 monit
```

**Benefit:** Improves application process management and service availability.

### 8. Nagios — Continuous Monitoring

Nagios4 provides centralized monitoring of the cloud server and application services.

**Live Dashboard:** [View Nagios Monitoring](http://13.233.158.150/nagios4/)

Nagios is configured to monitor server resources, frontend availability, backend connectivity and API health.

| Monitoring Parameter | Purpose |
|---|---|
| Host Availability | Detect server connectivity issues |
| CPU Load | Identify excessive system load |
| Disk Usage | Detect storage capacity problems |
| Total Processes | Monitor system process count |
| Frontend HTTP | Verify website availability |
| API Gateway Health | Verify API responsiveness |
| Core Backend | Check backend connectivity |
| AI Agent | Check AI service availability |
| MongoDB Service | Check database service connectivity |

**Monitoring Statuses:**

- 🟢 **OK:** Service is functioning normally.
- 🟡 **WARNING:** A configured warning threshold has been reached.
- 🔴 **CRITICAL:** Service failure or critical threshold detected.
- ⚪ **UNKNOWN:** Service status could not be determined.

**Benefit:** Supports proactive fault detection and helps reduce troubleshooting time.

---

## 📂 Repository Structure

```text
pr_tracker/
│
├── .github/
│   └── workflows/
│       ├── deploy.yml
│       └── terraform.yml
│
├── ansible/
│   ├── ansible.cfg
│   ├── inventory.ini.example
│   └── playbook.yml
│
├── terraform/
│   ├── provider.tf
│   ├── variables.tf
│   ├── main.tf
│   ├── outputs.tf
│   └── terraform.tfvars.example
│
├── nagios/
│   └── conf.d/
│       ├── hosts.cfg
│       ├── services.cfg
│       ├── commands.cfg
│       └── contacts.cfg
│
├── pr-tracker-client/
├── pr-tracker-backend/
├── pr-tracker-main-backend/
├── pr-tracker-ai-agent/
├── pr-tracker-mongodb/
├── pr-tracker-service-router/
│
├── .env.example
├── .gitignore
├── ecosystem.config.cjs
├── setup-ec2.sh
├── DEVOPS_GUIDE.md
└── README.md
```

---

## 🚀 Installation & Deployment

### Prerequisites

- Git
- Node.js 20
- npm
- AWS Account
- AWS CLI credentials
- Terraform
- Ansible
- GitHub account and application credentials
- SSH key for EC2 access

### Step 1: Clone the Repository

```bash
git clone https://github.com/Tanvi67/pr_tracker.git
cd pr_tracker
```

### Step 2: Configure Environment Variables

Use the provided `.env.example` file as a reference and configure the required application credentials.

Sensitive credentials should not be committed to GitHub.

### Step 3: Provision AWS Infrastructure

Use Terraform to create the required cloud infrastructure.

### Step 4: Configure the Server

Update the Ansible inventory with the EC2 host information and execute the playbook.

### Step 5: Configure CI/CD

Navigate to:

**GitHub Repository → Settings → Secrets and variables → Actions**

Configure the following deployment secrets:

| Secret | Description |
|---|---|
| EC2_HOST | EC2 public IP address |
| EC2_USERNAME | EC2 SSH username |
| EC2_PRIVATE_KEY | Private SSH key |
| VITE_SERVER_ENDPOINT | Application server endpoint (optional; defaults to current browser origin on non-local hosts, or set to `http://13.233.158.150`) |

### Step 6: Deploy the Application

Push the application changes to the main branch to trigger the configured deployment workflow.

```bash
git add .
git commit -m "Update PR Tracker application"
git push origin main
```

### Step 7: Verify Deployment

- Open the live application.
- Inspect the GitHub Actions workflow result.
- Verify PM2 process status.
- Check the API health endpoint.
- Inspect the Nagios monitoring dashboard.

For detailed execution instructions, refer to the [Complete DevOps Implementation Guide](./DEVOPS_GUIDE.md).

---

## 🔍 Deployment Verification

| Component | Verification Method |
|---|---|
| Cloud Infrastructure | AWS EC2 instance status |
| Terraform | Terraform execution and outputs |
| Ansible | Playbook execution summary |
| CI/CD | GitHub Actions workflow logs |
| Frontend | Live application URL |
| Backend | API health endpoint |
| PM2 | Process status and logs |
| Nginx | HTTP response and service status |
| Nagios | Host and service monitoring dashboard |

**API Health Endpoint:**

[http://13.233.158.150/api/health](http://13.233.158.150/api/health)

---

## 🔐 Security Considerations

The project incorporates credential management and network configuration practices through:

- GitHub Secrets for deployment credentials.
- SSH-based server access.
- Environment variables for sensitive application configuration.
- AWS security groups for network access management.
- Authentication-protected monitoring dashboard.
- Separation of frontend and backend services.

For production deployment, HTTPS, restricted monitoring access, strong credential policies and least-privilege network rules are recommended.

---

## 📈 Project Outcomes

### Outcome 1: Automated Infrastructure & Deployment

Implemented an infrastructure provisioning and configuration management workflow using Terraform and Ansible, integrated with GitHub Actions for automated application deployment.

### Outcome 2: Cloud-Based Microservices Architecture

Designed a modular application architecture with dedicated services for authentication, core application logic, AI processing, database operations and API routing, hosted on AWS EC2.

### Outcome 3: Continuous Monitoring & Operational Management

Integrated Nagios for centralized infrastructure and application monitoring, along with PM2 for service lifecycle management and operational troubleshooting.

---

## 💡 Advantages of the Proposed System

| Traditional Deployment | PR Tracker DevOps Approach |
|---|---|
| Manual infrastructure creation | Terraform-based provisioning |
| Repetitive server configuration | Ansible automation |
| Manual application deployment | Automated CI/CD workflow |
| Manual service management | PM2 process management |
| Reactive fault identification | Nagios continuous monitoring |
| Tightly coupled components | Modular microservices |
| Limited deployment visibility | Workflow logs and health checks |

---

## 🔮 Future Enhancements

- HTTPS integration using SSL/TLS certificates.
- Containerized deployment using Docker.
- Kubernetes-based orchestration.
- Automated rollback mechanisms.
- Load balancing and horizontal scaling.
- Advanced monitoring using Prometheus and Grafana.
- Automated integration and security testing.
- Enhanced AI-assisted pull request analysis.

---

## 🎓 Learning Outcomes

Through this project, practical knowledge was gained in:

- Cloud computing and AWS infrastructure.
- Infrastructure as Code.
- Configuration management and automation.
- CI/CD pipeline development.
- Microservices architecture.
- API routing and backend integration.
- Linux server administration.
- Application deployment and process management.
- Continuous monitoring and troubleshooting.
- End-to-end DevOps lifecycle implementation.

---

## 📝 Conclusion

PR Tracker demonstrates the integration of modern software development, artificial intelligence and DevOps automation within a unified cloud-hosted application.

By combining Terraform, Ansible, GitHub Actions, AWS EC2, Nginx, PM2 and Nagios, the project establishes a structured workflow covering infrastructure provisioning, server configuration, application deployment and continuous monitoring.

The project bridges the gap between theoretical DevOps concepts and practical implementation, demonstrating how automated tools can improve software delivery, maintainability and operational reliability.

---

## 👩‍💻 Developer

**Tanvi**

B.Tech — Computer Science and Engineering

**Faculty Guide:** Priyanka Gupta

**GitHub:** [Tanvi67](https://github.com/Tanvi67)

---

### ⭐ Explore the Project

[![Launch Application](https://img.shields.io/badge/🚀_EXPLORE_NOW-Live_Application-2EA44F?style=for-the-badge)](http://13.233.158.150/)

[![View Monitoring](https://img.shields.io/badge/📊_EXPLORE_NOW-Live_Nagios_Dashboard-FF6600?style=for-the-badge)](http://13.233.158.150/nagios4/)

**Developed as an academic project demonstrating practical, end-to-end DevOps implementation.**

*From Code to Cloud — Automated, Managed and Monitored.*
