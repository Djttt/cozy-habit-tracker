#!/bin/bash

# Start the application in the background using nohup
# Redirects stdout and stderr to app.log
nohup npm run dev > app.log 2>&1 &

# Store the Process ID
PID=$!

echo "Application started in background with PID: $PID"
echo "Logs are being written to app.log"
