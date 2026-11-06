"""Create original SVG workflow diagrams, not application screenshots."""
from pathlib import Path
from html import escape

ROOT = Path(__file__).resolve().parents[1]
PROJECTS = [
    ('cheque-printing', '01', 'From sign-in to print.', 'BUSINESS APPLICATION', ['Authenticated access', 'Cheque application', 'Local print integration'], ['Entra ID / MSAL or local sign-in', 'FastAPI + Vue 3', '.NET / ESC-P + dot-matrix printer']),
    ('asset-management', '02', 'Working with asset data.', 'FEATURE CONTRIBUTIONS', ['Bulk imports', 'Asset workflows', 'Batch views'], ['Feature contribution', 'FastAPI + SQLAlchemy', 'Next.js interface']),
    ('appointment-tracking', '03', 'Keeping clients informed.', 'ACADEMIC APPLICATION', ['Appointments', 'Document status', 'Email notifications'], ['Client and admin roles', 'Node.js + Express + MySQL', 'Gmail API + scheduled jobs']),
]
for slug, number, title, label, stages, subtitles in PROJECTS:
    rows = ''
    for i, (stage, subtitle) in enumerate(zip(stages, subtitles)):
        y = 265 + i * 135
        rows += f'<rect x="100" y="{y}" width="1000" height="105" rx="12" fill="white" stroke="#cbd7f2"/><circle cx="150" cy="{y+52}" r="21" fill="#1d4ed8"/><text x="150" y="{y+60}" text-anchor="middle" fill="white" font-size="21">{i+1}</text><text x="198" y="{y+45}" font-size="26" font-weight="600" fill="#111827">{escape(stage)}</text><text x="198" y="{y+77}" font-size="20" fill="#556174">{escape(subtitle)}</text>'
        if i < 2:
            rows += f'<path d="M150 {y+108}v22m-6-6 6 6 6-6" stroke="#1d4ed8" stroke-width="3" fill="none"/>'
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-labelledby="title desc">
<title id="title">{escape(title)}</title><desc id="desc">Conceptual workflow diagram. Not an application screenshot.</desc>
<rect width="1200" height="800" fill="#e8eefc"/><path d="M0 0H1200V8H0Z" fill="#1d4ed8"/>
<g font-family="Arial, sans-serif"><text x="100" y="100" font-family="monospace" font-size="19" letter-spacing="3" fill="#1d4ed8">{label}</text><text x="1100" y="100" text-anchor="end" font-family="monospace" font-size="23" fill="#1d4ed8">{number}</text><text x="100" y="180" font-size="49" font-weight="600" letter-spacing="-1.8" fill="#111827">{escape(title)}</text>{rows}<rect x="100" y="708" width="10" height="10" fill="#b91c1c"/><text x="127" y="723" font-family="monospace" font-size="18" fill="#556174">CONCEPTUAL DIAGRAM · NOT A SCREENSHOT</text></g></svg>'''
    folder = ROOT / 'public/images/projects' / slug
    folder.mkdir(parents=True, exist_ok=True)
    (folder / 'overview.svg').write_text(svg, encoding='utf-8')
    (ROOT / 'github-profile/assets' / f'{slug}.svg').write_text(svg, encoding='utf-8')

banner = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" role="img" aria-labelledby="title desc"><title id="title">Rance Kayron Rios</title><desc id="desc">Full-Stack Developer · Exploring DevOps. Python, FastAPI, TypeScript, SQL, Docker and Podman.</desc><rect width="1200" height="360" rx="14" fill="#111827"/><rect width="10" height="360" fill="#1d4ed8"/><g fill="none" stroke="#28364c" stroke-width="1"><path d="M920 0v360M1000 0v360M1080 0v360M1160 0v360M860 80h340M860 160h340M860 240h340M860 320h340"/></g><g font-family="Arial, sans-serif"><text x="65" y="80" font-family="monospace" font-size="17" letter-spacing="3" fill="#93b4ff">RANCE / RXNCEEEE</text><text x="65" y="160" font-size="59" font-weight="600" letter-spacing="-2" fill="white">Rance Kayron Rios<tspan fill="#f87171">.</tspan></text><text x="65" y="216" font-size="28" fill="#c6d7ff">Full-Stack Developer · Exploring DevOps</text><text x="65" y="289" font-family="monospace" font-size="18" fill="#bbc7da">PYTHON / FASTAPI / TYPESCRIPT / SQL / DOCKER / PODMAN</text></g><rect x="1050" y="100" width="65" height="65" rx="10" fill="#1d4ed8"/><rect x="1092" y="146" width="32" height="32" rx="4" fill="#b91c1c"/></svg>'''
(ROOT / 'github-profile/assets/banner.svg').write_text(banner, encoding='utf-8')
(ROOT / 'public/images/profile-banner.svg').write_text(banner, encoding='utf-8')
(ROOT / 'public/favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#111827"/><text x="13" y="47" font-family="Arial,sans-serif" font-size="47" font-weight="bold" fill="white">r</text><circle cx="48" cy="46" r="6" fill="#b91c1c"/></svg>', encoding='utf-8')
print('Created three conceptual project diagrams, profile banner, and favicon.')
