#!/bin/bash
# =============================================================================
# docker-entrypoint.sh — Playwright test suite selector
# =============================================================================
# Maps a human-readable suite name to the corresponding npm script defined in
# package.json.  Any additional arguments are forwarded to Playwright.
#
# Usage:  docker-entrypoint.sh [suite] [playwright-args...]
#
# Examples:
#   docker-entrypoint.sh                  → run all tests
#   docker-entrypoint.sh all              → run all tests
#   docker-entrypoint.sh sanity           → npm run test:sanity
#   docker-entrypoint.sh web --headed     → npm run test:web -- --headed
#   docker-entrypoint.sh api --workers 2  → npm run test:api -- --workers 2
# =============================================================================

set -e # Tells the shell to exit when a command fails, subject to certain exceptions.

# Reads the first command-line argument ($1).
# Uses "all" if that argument is missing or empty.
# SUITE	Variable you're creating
# $1	First argument passed to the script
# :-	Use a default if the value is missing or empty
# all	Default value

SUITE="${1:-all}"

case "$SUITE" in # This is similar to a switch statement in TypeScript.
  all)
  # shift: Removes the first positional argument and shifts the remaining arguments left.
  # 2>/dev/null: Redirects error messages to /dev/null, discarding them.
  # || true: Prevents a failure in shift from terminating the script.
  # $@ represents all remaining positional arguments.
  # Part	Meaning
  # exec	Replace the shell process
  # npm run	Execute a script from package.json
  # test:${SUITE}	Dynamically choose the test script
  # --	Pass following options to the npm script
  # "$@"	Forward remaining arguments
  # *) This acts like the default case in a TypeScript switch.
  # $0 Represents the script name or the path used to invoke it.
    shift 2>/dev/null || true
    echo "==> Running ALL tests (args: $@)"
    exec npx playwright test "$@"
    ;;
  sanity|regression|web|api|master|e2e|datadriven)
    shift
    echo "==> Running '$SUITE' tests (args: $@)"
    exec npm run "test:${SUITE}" -- "$@"
    ;;
  *)
    echo "Error: Unknown test suite '$SUITE'"
    echo ""
    echo "Usage: $0 {all|sanity|regression|web|api|master|e2e|datadriven} [playwright-args...]"
    echo ""
    echo "Available test suites:"
    echo "  all         Run all tests (default)"
    echo "  sanity      Run sanity tests  (@sanity)"
    echo "  regression  Run regression tests (@regression)"
    echo "  web         Run web tests     (@web)"
    echo "  api         Run API tests     (@api)"
    echo "  master      Run master tests  (@master)"
    echo "  e2e         Run e2e tests     (@e2e)"
    echo "  datadriven  Run data-driven tests (@datadriven)"
    exit 1
    ;;
esac # esac means the end of a case statement in Bash or sh.