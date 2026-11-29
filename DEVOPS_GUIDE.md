# PR Tracker — Complete DevOps Implementation Guide

This document describes the end-to-end DevOps implementation for **PR Tracker**, running natively on **Ubuntu EC2** with **Node.js + PM2**, **Nginx**, **GitHub Actions (CI/CD)**, **Terraform (IaC)**, **Ansible (Configuration Management)**, and **Nagios4 (Monitoring)**.

---

## 1. DevOps Architecture & Methodology

```mermaid
flowchart TD
    subgraph Developer_Workflow [1. Developer & Version Control]
        DEV[Developer] -->|git push main| GITHUB[GitHub Repository]
    end

    subgraph CI_CD [2. Continuous Integration & Delivery]
        GITHUB -->|Triggers| GHA[GitHub Actions CI/CD Pipeline]
        GHA -->|1. Validate & Build| BUILD[ESLint + Vite Build + PM2 Config Check]
        BUILD -->|2. Deploy over SSH| EC2[Ubuntu EC2 Host]
    end

    subgraph Infrastructure_as_Code [3. Infrastructure Provisioning]
        TF[Terraform] -->|Provisions| AWS[AWS Cloud]
        AWS -->|Creates| VPC[VPC & Security Groups\nPorts 22, 80, 5000, 8080]
        AWS -->|Launches| EC2
    end

    subgraph Configuration_Management [4. Server Configuration]
        ANSIBLE[Ansible Playbook] -->|SSH Connection| EC2
        ANSIBLE -->|Installs| RUNTIME[Node.js 20, PM2, Nginx, Nagios4]
        ANSIBLE -->|Deploys Stack| PM2_START[pm2 startOrReload ecosystem.config.cjs]
    end

    subgraph Microservices_Runtime [5. Native Runtime Services]
        NGINX[Nginx Reverse Proxy: Port 80] -->|Serves Static UI| CLIENT[React Client Bundle]
        NGINX -->|/api/* Proxy| ROUTER[Service Router Gateway: Port 5000]
        ROUTER --> MAIN_BACKEND[Main Backend: Port 5002]
        ROUTER --> AI_AGENT[AI Agent: Port 5003]
        ROUTER --> MONGO_SVC[MongoDB Service: Port 5004]
        ROUTER --> AUTH_SVC[Auth Backend: Port 5005]
    end

    subgraph Monitoring_Alerts [6. Centralized Monitoring]
        NAGIOS[Nagios4 Core via Apache2: Port 8080]
        NAGIOS -->|Check Ping/CPU/Disk/Load| EC2
        NAGIOS -->|Check HTTP 200| NGINX
        NAGIOS -->|Check /api/health| ROUTER
        NAGIOS -->|Alert on Failure| EMAIL[Email Notifications]
    end
```

---

## 2. Directory Structure of DevOps Components

```text
pr_tracker/
├── .github/
│   └── workflows/
│       ├── deploy.yml             # Main CI/CD Pipeline (Validate & Build -> Deploy via SSH/PM2)
│       └── terraform.yml          # On-demand AWS Infrastructure Provisioning
├── ansible/
│   ├── ansible.cfg                # Ansible defaults & privilege escalation
│   ├── inventory.ini.example      # EC2 target host connection definition
│   └── playbook.yml               # Automated host bootstrapping & native PM2/Nginx/Nagios setup
├── terraform/
│   ├── provider.tf                # AWS provider definition
│   ├── variables.tf               # Region, AMI, instance type, security group vars
│   ├── main.tf                    # AWS EC2, Security Group (22, 80, 5000, 8080)
│   ├── outputs.tf                 # EC2 Public IP, URLs, and SSH command output
│   └── terraform.tfvars.example   # Example variables file
├── nagios/
│   └── conf.d/
│       ├── hosts.cfg              # Monitored host definitions
│       ├── services.cfg           # Service checks (Client 80, Gateway /api/health, CPU, Disk)
│       ├── commands.cfg           # Custom check command definitions
│       └── contacts.cfg           # Alerting contacts & email notifications
├── ecosystem.config.cjs           # Unified PM2 configuration for all 5 Node.js microservices
├── setup-ec2.sh                   # Host bootstrap script (swap, Node.js, PM2, Nginx, Nagios4)
└── DEVOPS_GUIDE.md                # This comprehensive execution manual
```

---

## 3. Step-by-Step Implementation & Execution

### Stage 1: Infrastructure Provisioning with Terraform

1. Open a terminal in the `terraform/` directory:
   ```bash
   cd terraform
   cp terraform.tfvars.example terraform.tfvars
   ```
2. Configure your AWS credentials (`AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` via `aws configure` or environment variables).
3. Initialize and provision the AWS infrastructure:
   ```bash
   terraform init
   terraform plan
   terraform apply -auto-approve
   ```
4. Note down the outputs:
   - `public_ip`: EC2 Public IP
   - `ssh_command`: SSH command using your `.pem` key
   - `client_url`: Web interface URL (`http://<EC2_IP>`)
   - `nagios_dashboard_url`: Monitoring UI (`http://<EC2_IP>:8080/nagios4`)

---

### Stage 2: Server Configuration & Deployment with Ansible

1. Navigate to the `ansible/` directory:
   ```bash
   cd ../ansible
   cp inventory.ini.example inventory.ini
   ```
2. Edit `inventory.ini` and set `ansible_host` to your EC2 public IP.
3. Ensure your SSH private key `pr-tracker.pem` has strict permissions:
   ```bash
   chmod 400 ../pr-tracker.pem
   ```
4. Run the Ansible playbook to install Node.js, PM2, Nginx, and Nagios4, and start PR Tracker:
   ```bash
   ansible-playbook -i inventory.ini playbook.yml
   ```

---

### Stage 3: CI/CD Automation with GitHub Actions

The repository includes a 2-stage GitHub Actions pipeline configured in `.github/workflows/deploy.yml`:

1. **Stage 1 (`validate-and-build`)**: Lints client code, builds the Vite React production bundle, and validates `ecosystem.config.cjs`.
2. **Stage 2 (`deploy-to-ec2`)**: Copies the application, built frontend, PM2 ecosystem file, and Nagios configs to the AWS EC2 instance over SSH, installs production dependencies, updates Nginx, reloads PM2 services, and verifies `/api/health`.

#### GitHub Secrets Required:
Configure the following in **GitHub Repository -> Settings -> Secrets and variables -> Actions**:
- `EC2_HOST`: Public IP of your EC2 instance.
- `EC2_USERNAME`: `ubuntu`
- `EC2_PRIVATE_KEY`: Content of your `pr-tracker.pem` file.
- `VITE_SERVER_ENDPOINT`: `http://<EC2_HOST>`

---

### Stage 4: Operational Monitoring with Nagios4

Nagios4 runs natively on the EC2 host behind Apache2 on port `8080` and continuously monitors the application:

1. **Access Nagios Web Dashboard**:
   - URL: `http://<EC2_HOST>:8080/nagios4`
   - Default Username: `nagiosadmin`
   - Default Password: `admin123`

2. **Configured Service Checks**:
   | Check Name | Target / Port | Expected Result | Thresholds / Frequency |
   |---|---|---|---|
   | **Host Ping** | ICMP | 0% packet loss | Checked every 5 mins |
   | **Root Partition Disk** | `/` mount | Space usage < 80% | Warning: 80%, Critical: 90% |
   | **Current CPU Load** | Host CPU | Load average within limits | Warning: 5.0, Critical: 10.0 |
   | **Total Processes** | Kernel | < 250 processes | Warning: 250, Critical: 400 |
   | **Frontend Web Client** | Port 80 HTTP | HTTP 200 OK | Checked every 2 mins |
   | **API Gateway Health** | Port 5000 `/api/health` | HTTP 200 & `"status":"ok"` | Checked every 2 mins |
   | **Core Backend** | Port 5002 TCP | Port open & listening | Checked every 5 mins |
   | **AI Agent** | Port 5003 TCP | Port open & listening | Checked every 5 mins |
   | **MongoDB Service** | Port 5004 TCP | Port open & listening | Checked every 5 mins |

3. **Simulating a Failure & Testing Alerts**:
   To test Nagios alert detection, stop a service on the EC2 host via PM2:
   ```bash
   pm2 stop pr-tracker-service-router
   ```
   Within 2 minutes, Nagios will flag `API Gateway Service Router Health` as **CRITICAL (Connection refused)** and send an alert notification.

---

## 4. Verification Checklist

- [x] Native PM2 process definitions in `ecosystem.config.cjs`
- [x] Nginx reverse proxy & static UI serving on port `80`
- [x] AWS EC2 & Security Group provisioning via `terraform/`
- [x] Native Node.js, PM2, Nginx, and Nagios4 setup via `ansible/`
- [x] Automated CI/CD pipeline via `.github/workflows/deploy.yml`
- [x] Nagios4 monitoring & health checks via `nagios/conf.d/`
