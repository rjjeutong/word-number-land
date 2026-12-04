"""List the recordings in voice/clips inside index.html (CLIPS) and sw.js (the offline cache).
Run after adding or removing a clip:  python voice/build.py"""
import io
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
keys = sorted(f[:-4] for f in os.listdir(os.path.join(HERE, 'clips')) if f.endswith('.m4a'))


def patch(name, start, end, text):
    path = os.path.join(ROOT, name)
    s = io.open(path, encoding='utf-8', newline='').read()
    a, b = s.index(start) + len(start), s.index(end)
    io.open(path, 'w', encoding='utf-8', newline='').write(s[:a] + text + s[b:])


patch('index.html', '/*CLIPS-START*/', '/*CLIPS-END*/', "\nvar CLIPS = '" + '|'.join(keys) + "';\n")
patch('sw.js', '/*VOICE-START*/', '/*VOICE-END*/', ''.join(",\n  './voice/clips/%s.m4a'" % k for k in keys))
print(len(keys), 'clips listed')
