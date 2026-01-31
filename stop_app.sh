#!/bin/bash

# Find the Process ID (PID) of the vite server running for this specific project
# We match against the full command line containing the project path
PIDS=$(pgrep -f "cozy-habit-tracker/node_modules/.bin/vite")

if [ -z "$PIDS" ]; then
    echo "No running Vite process found for cozy-habit-tracker."
    echo "Please check manually using: ps aux | grep vite"
    exit 1
fi

for PID in $PIDS; do
    echo "Found application running with PID: $PID"
    echo "Stopping application..."
    kill $PID
    if [ $? -eq 0 ]; then
        echo "Successfully stopped process $PID"
    else
        echo "Failed to stop process $PID"
    fi
done
