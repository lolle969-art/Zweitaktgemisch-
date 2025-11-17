#!/bin/bash

# Zweitaktgemisch - Start Script für Mac/Linux

echo ""
echo "========================================"
echo "  Zweitaktgemisch - Entwicklungsserver"
echo "========================================"
echo ""

# Überprüfe ob pnpm installiert ist
if ! command -v pnpm &> /dev/null; then
    echo "FEHLER: pnpm ist nicht installiert!"
    echo ""
    echo "Installiere pnpm mit:"
    echo "  npm install -g pnpm"
    echo ""
    exit 1
fi

# Überprüfe ob node_modules existiert
if [ ! -d "node_modules" ]; then
    echo "Dependencies werden installiert..."
    echo ""
    pnpm install
    echo ""
fi

# Starte den Entwicklungsserver
echo "Starte Entwicklungsserver..."
echo ""
echo "Die App läuft unter: http://localhost:5173"
echo ""
echo "Drücke Ctrl+C um den Server zu beenden."
echo ""

pnpm dev
