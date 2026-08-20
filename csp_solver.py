import json
import subprocess
import os

# Let's write the complete CSP generator in Python
# It will define each class's schedule systematically according to 20 rules
# and then run the TypeScript validator `test-full-eval.ts` until 0 errors are reached!

print("Starting systematic schedule solver...")
