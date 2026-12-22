#!/bin/sh
cd "$(dirname "$0")" && python3 build.py && python3 tests/scenarios.py "$@"
