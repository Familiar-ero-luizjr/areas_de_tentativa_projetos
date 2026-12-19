from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os, webbrowser
os.chdir(Path(__file__).resolve().parent)
server=ThreadingHTTPServer(('127.0.0.1',8765),SimpleHTTPRequestHandler)
print('Abra http://127.0.0.1:8765/ — Ctrl+C para encerrar')
webbrowser.open('http://127.0.0.1:8765/')
server.serve_forever()
