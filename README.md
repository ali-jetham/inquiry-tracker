# How to run it locally

The image has been published to Docker Hub. Use the following `compose.yaml`

```yaml
services:
  app:
    image: jetham/inquiry-tracker:latest
    restart: unless-stopped
    ports:
      - "8000:8000"
    env_file:
      - .env   # add .env file based on the .env.example from the backend/ folder
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:18
    restart: unless-stopped
    shm_size: 256mb
    volumes:
      - pgdata:/var/lib/postgresql
    environment:
      POSTGRES_USER: postgres     # change as needed
      POSTGRES_PASSWORD: example  # change as needed
      POSTGRES_DB: vesta
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -h 127.0.0.1 -U postgres -d vesta"]
      interval: 5s
      retries: 10
volumes:
  pgdata:
```

# The architecture and data model

1. React + React Router + Vite + Mantine Component library for the frontend.
1. FastAPI + SQLModel + PostgreSQL for the backend and storage.
2. For each enquiry, an LLM tags the intent and drafts a short reply.
3. Each enquiry record holds the enquiry, its intent tag and the drafted reply.

# The main decisions and trade-offs you made

1. I decided to use a set of predefined ***tags*** (eg. pricing, booking, complaint, etc.) this keeps filtering consistent at the cost of flexibility.


# What you would do with more time

1. I would spend more time on AI step.
2. Move the AI call to a background task queue (e.g. Taskiq/ARQ), so the enquiry is saved and returned immediately, with failed AI calls retried automatically.
3. I kept routing/auth deliberately simple, this was an intentional decision and I would harden them if I had the time.


# Where your AI tools got something wrong, and how you fixed it

1. For query params and filtering, the AI tools kept values in component state. I fixed this by storing them in the URL.
2. Apart from that most of the AI generated code was good.