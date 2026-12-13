"""Compatibility entry point for regenerating the foundation lessons."""
import subprocess, sys
script='tools/library/voice.py'
subprocess.run([sys.executable,script,'us',*sys.argv[1:],'--starters'],check=True)
subprocess.run([sys.executable,script,'--join'],check=True)
