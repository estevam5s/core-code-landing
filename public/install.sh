#!/usr/bin/env bash
# CoreCode Installer
# Usage: curl -fsSL https://raw.githubusercontent.com/estevam5s/CoreCode/main/install.sh | sh
set -e

RESET='\033[0m'
BOLD='\033[1m'
ORANGE='\033[38;5;208m'
GREEN='\033[32m'
RED='\033[31m'
DIM='\033[2m'

print_logo() {
  echo ""
  echo -e "${ORANGE}${BOLD}  ██████╗ ██████╗ ██████╗ ███████╗${RESET}"
  echo -e "${ORANGE}${BOLD} ██╔════╝██╔═══██╗██╔══██╗██╔════╝${RESET}"
  echo -e "${ORANGE}${BOLD} ██║     ██║   ██║██████╔╝█████╗  ${RESET}"
  echo -e "${ORANGE}${BOLD} ██║     ██║   ██║██╔══██╗██╔══╝  ${RESET}"
  echo -e "${ORANGE}${BOLD} ╚██████╗╚██████╔╝██║  ██║███████╗${RESET}"
  echo -e "${ORANGE}${BOLD}  ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝${RESET}"
  echo ""
  echo -e "${DIM}  Any model. Every tool. Zero limits.${RESET}"
  echo ""
}

check_node() {
  if ! command -v node &>/dev/null; then
    echo -e "${RED}✗ Node.js not found.${RESET}"
    echo -e "${DIM}  Install Node.js 20+ from https://nodejs.org${RESET}"
    exit 1
  fi

  NODE_VERSION=$(node --version | sed 's/v//' | cut -d. -f1)
  if [ "$NODE_VERSION" -lt 20 ]; then
    echo -e "${RED}✗ Node.js 20+ required. Found: $(node --version)${RESET}"
    exit 1
  fi
  echo -e "${GREEN}✓${RESET} Node.js $(node --version) detected"
}

install_corecode() {
  echo -e "  ${DIM}Installing @corecode/cli...${RESET}"

  if command -v npm &>/dev/null; then
    npm install -g @corecode/cli 2>/dev/null && {
      echo -e "${GREEN}✓${RESET} CoreCode installed globally via npm"
      return 0
    }
  fi

  # Fallback to npx
  echo -e "${DIM}  Global install failed, setting up npx alias...${RESET}"
  echo 'alias corecode="npx @corecode/cli"' >> "$HOME/.bashrc" 2>/dev/null || true
  echo 'alias corecode="npx @corecode/cli"' >> "$HOME/.zshrc" 2>/dev/null || true
  echo -e "${GREEN}✓${RESET} CoreCode alias added (restart shell or run: npx @corecode/cli)"
}

print_next_steps() {
  echo ""
  echo -e "${ORANGE}${BOLD}  CoreCode is ready!${RESET}"
  echo ""
  echo -e "  ${DIM}Quick start:${RESET}"
  echo ""
  echo -e "  ${BOLD}1.${RESET} Get a free Groq API key: ${ORANGE}https://console.groq.com${RESET}"
  echo -e "  ${BOLD}2.${RESET} Add to your .env: ${DIM}GROQ_API_KEY=gsk_...${RESET}"
  echo -e "  ${BOLD}3.${RESET} Run: ${ORANGE}corecode${RESET}"
  echo ""
  echo -e "  ${DIM}Docs: https://corecode.dev/docs${RESET}"
  echo -e "  ${DIM}GitHub: https://github.com/estevam5s/CoreCode${RESET}"
  echo ""
}

main() {
  print_logo
  echo -e "  ${BOLD}Installing CoreCode...${RESET}"
  echo ""
  check_node
  install_corecode
  print_next_steps
}

main "$@"
