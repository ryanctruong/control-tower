# Control Tower

Control Tower is a private dashboard for tracking website traffic, Ghostbuster email processing, Google Cloud spending, AI usage, and service health. It brings data from Neon and Google Cloud into one view, uses Google sign-in to control access, and deploys automatically to Cloud Run through GitHub Actions.

## Tech Stack

- **React, TypeScript, and Vite** — dashboard interface and frontend build.
- **Tailwind CSS, Lucide, and @ryanctruong/ui** — styling, icons, and shared UI components.
- **Node.js and Express** — frontend hosting and authenticated API proxy.
- **Python, FastAPI, and Uvicorn** — concurrent data queries and streamed overview responses.
- **Neon Postgres and Psycopg** — website analytics and Ghostbuster processing records.
- **GCP BigQuery and Cloud Logging** — billing data and model request counts.
- **Cloud Run Admin API** — service readiness and deployment metadata.
- **GCP Cloud Run** — separate client and API containers.
- **Google IAP and OAuth** — Google sign-in and restricted dashboard access.
- **GCP IAM and Workload Identity Federation** — service permissions and GitHub deployment authentication.
- **GCP Secret Manager** — database connection storage.
- **Docker, Artifact Registry, and GitHub Actions** — image builds, storage, and deployment on updates to `main`.
- **Terraform in `tf-gcp-infra`** — Cloud Run services, service accounts, permissions, and secret references.

## Application Workflow

```mermaid
flowchart TB
    subgraph sources[Data sources]
        Website[("Neon PostgreSQL<br/>Website visitors, page views,<br/>sessions, and contact submissions")]
        Emails[("Neon PostgreSQL<br/>Ghostbuster email counts,<br/>classifications, and recent senders")]
        Billing[("BigQuery billing exports<br/>GCP and Vertex AI costs")]
        Logs["Cloud Logging<br/>Vertex AI inference requests"]
        Inference[("Linked BigQuery dataset<br/>Model request counts")]
        Health["Cloud Run Admin API<br/>Service readiness and metadata"]
        Logs --> Inference
    end

    subgraph application[Application on Cloud Run]
        Browser["Approved user's browser<br/>React dashboard"]
        IAP["Identity-Aware Proxy<br/>Google sign-in and access policy"]
        Client["Client service<br/>Node server and built React app"]
        API["API service<br/>FastAPI and concurrent queries"]
        Secret["Secret Manager<br/>Shared database connection URL"]
        Browser <-->|HTTPS| IAP
        IAP <-->|Protected requests and responses| Client
        Client -->|Service-account ID token| API
        API -->|Server-sent events through the proxy| Client
        Secret -->|Runtime secret reference| API
    end

    Website -->|SQL results| API
    Emails -->|SQL results| API
    Billing -->|BigQuery results| API
    Inference -->|BigQuery results| API
    Health -->|Service status| API

    subgraph deployment[Deployment and infrastructure]
        Main["Update to main<br/>Merge or direct push"]
        Actions["GitHub Actions<br/>Build client and API containers"]
        Identity["Workload Identity Federation<br/>Authenticate as the deployment account"]
        Registry["Artifact Registry<br/>Linux AMD64 container images"]
        Terraform["tf-gcp-infra<br/>Services, accounts, IAM,<br/>IAP access, and secret references"]
        Main --> Actions
        Actions --> Identity
        Identity -->|Push images| Registry
    end

    Registry -->|Actions deploys latest image and routes traffic| Client
    Registry -->|Actions deploys latest image and routes traffic| API
    Terraform -.->|Provision and configure| Client
    Terraform -.->|Provision and configure| API
    Terraform -.->|Approved accounts| IAP
    Terraform -.->|Secret access permission| Secret
```
