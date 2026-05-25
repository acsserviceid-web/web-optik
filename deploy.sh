#!/bin/bash

# ==============================================================================
# Autoscript Node.js Backend Optik + HTML Terpisah (Fitur Custom Port)
# ==============================================================================

# 1. Meminta input dari pengguna untuk Port
read -p "Masukkan port VPS yang ingin digunakan (tekan Enter untuk default 8080): " CUSTOM_PORT
CUSTOM_PORT=${CUSTOM_PORT:-8080} # Jika kosong, gunakan 8080

echo "========================================"
echo "Memulai Instalasi..."
echo "Aplikasi akan bisa diakses di Port: $CUSTOM_PORT"
echo "========================================"

echo "Membersihkan container lama..."
docker stop optik-node-container 2>/dev/null
docker rm optik-node-container 2>/dev/null

echo "Membuat package.json..."
cat <<EOF > package.json
{
  "name": "optik-server",
  "main": "server.js",
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  }
}
EOF

echo "Membuat Dockerfile..."
cat <<EOF > Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY server.js .
COPY index.html .
# Port internal di dalam Docker tetap 8080
EXPOSE 8080
CMD ["node", "server.js"]
EOF

echo "Membangun sistem (Build)..."
docker build -t optik-node-image .

echo "Menjalankan aplikasi..."
# Di sini kita memetakan $CUSTOM_PORT dari VPS ke port 8080 di dalam Docker
docker run -d \
  -p $CUSTOM_PORT:8080 \
  -v optik-data:/app/data \
  --name optik-node-container \
  optik-node-image

echo "========================================"
echo "Sukses! Aplikasi Anda berhasil dijalankan."
echo "Silakan buka browser dan akses:"
echo "http://<IP-VPS-Anda>:$CUSTOM_PORT"
echo "========================================"
