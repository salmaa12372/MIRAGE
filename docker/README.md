# Docker deployment

This optional Docker setup serves the existing static frontend through Nginx. It does not containerize a physical robot, AI model or backend.

From the repository root:

```bash
docker build -f docker/Dockerfile -t mirage-frontend .
docker run --rm -p 8080:80 mirage-frontend
```

Open `http://localhost:8080`.
