import mimetypes
import os
import re

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.realpath(os.path.join(BASE_DIR, 'static'))
CURRENT_EDITION = '2027'

LEGACY_2026_PAGES = (
    'about|speakers|sponsor|sponsors|grants|attend|venue|privacy|terms|health-safety|'
    'code-of-conduct|ubucon|financial-aid|tourist-sites|agenda|report|sessions'
)

REDIRECTS = [
    (re.compile(r'^/$'), lambda m: f'/{CURRENT_EDITION}', '302 Found'),
    (re.compile(r'^/(en|fr)/?$'), lambda m: f'/{CURRENT_EDITION}/{m.group(1)}', '302 Found'),
    (re.compile(r'^/reports/(.+)$'), lambda m: f'/2026/reports/{m.group(1)}', '301 Moved Permanently'),
    (re.compile(r'^/((en|fr)/.+)$'), lambda m: f'/2026/{m.group(1)}', '301 Moved Permanently'),
    (re.compile(rf'^/(({LEGACY_2026_PAGES})(/.*)?)$'), lambda m: f'/2026/en/{m.group(1)}', '301 Moved Permanently'),
]

mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/css', '.css')
mimetypes.add_type('image/webp', '.webp')


def static_file(path):
    full = os.path.realpath(os.path.join(STATIC_DIR, path.lstrip('/')))
    if full != STATIC_DIR and not full.startswith(STATIC_DIR + os.sep):
        return None
    for candidate in (full, f'{full}.html', os.path.join(full, 'index.html')):
        if os.path.isfile(candidate):
            return candidate
    return None


def send(start_response, status, file_path, content_type=None):
    if content_type is None:
        content_type = mimetypes.guess_type(file_path)[0] or 'application/octet-stream'
        if file_path.endswith('opengraph-image'):
            content_type = 'image/png'
    with open(file_path, 'rb') as f:
        content = f.read()
    start_response(status, [('Content-Type', content_type), ('Content-Length', str(len(content)))])
    return [content]


def application(environ, start_response):
    path = environ.get('PATH_INFO', '/') or '/'
    query = environ.get('QUERY_STRING', '')

    if path != '/' and path.endswith('/'):
        location = path.rstrip('/') + (f'?{query}' if query else '')
        start_response('301 Moved Permanently', [('Location', location), ('Content-Length', '0')])
        return [b'']

    for pattern, target, status in REDIRECTS:
        match = pattern.match(path)
        if match:
            location = target(match) + (f'?{query}' if query else '')
            start_response(status, [('Location', location), ('Content-Length', '0')])
            return [b'']

    file_path = static_file(path)
    if file_path:
        return send(start_response, '200 OK', file_path)

    if path == '/2026' or path.startswith('/2026/'):
        return send(start_response, '200 OK', os.path.join(STATIC_DIR, '2026', 'index.html'), 'text/html; charset=utf-8')

    return send(start_response, '404 Not Found', os.path.join(STATIC_DIR, '404.html'), 'text/html; charset=utf-8')
