#!/bin/bash
set -e

echo "=== 1. Setting up 1GB Swap Space ==="
if [ ! -f /swapfile ]; then
    sudo fallocate -l 1G /swapfile || sudo dd if=/dev/zero of=/swapfile bs=1M count=1024
    sudo chmod 600 /swapfile
    sudo mkswap /swapfile
    sudo swapon /swapfile
    echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi

echo "=== 2. Updating Packages & Installing Prerequisites ==="
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y ca-certificates curl gnupg lsb-release git htop ufw net-tools nginx nagios4 monitoring-plugins apache2-utils

echo "=== 3. Installing Node.js 20.x & PM2 ==="
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y nodejs
fi
sudo npm install -g pm2

echo "=== 4. Setting up Project Directories ==="
sudo mkdir -p /home/ubuntu/pr-tracker /var/www/pr-tracker
sudo chown -R ubuntu:ubuntu /home/ubuntu/pr-tracker /var/www/pr-tracker

echo "=== 5. Verifying Installation ==="
node -v
npm -v
pm2 -v
nginx -v
free -m
echo "=== Bootstrap Completed Successfully ==="
