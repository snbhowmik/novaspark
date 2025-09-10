#!/bin/bash
echo "Setting up NovaSpark development environment..."
npm install
git config core.hooksPath .githooks
echo "Setup complete! Run 'npm run dev' to start."
