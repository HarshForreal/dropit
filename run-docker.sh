#!/bin/bash
docker run -p 3000:3000 \
  --add-host=host.docker.internal:host-gateway \
  --dns=8.8.8.8 \
  --dns=8.8.4.4 \
  -e DATABASE_URL="${DATABASE_URL}" \
  -e NEXT_PUBLIC_APP_URL="${NEXT_PUBLIC_APP_URL:-http://localhost:3000}" \
  dropit:latest
