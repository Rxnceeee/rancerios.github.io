"""Build both editable resumes. Run with python-docx, then render using render_docx.py.
The PDFs must be exported from these DOCX files and visually reviewed before delivery.
"""
from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE

OUT = Path(__file__).resolve().parents[1] / 'public/resumes'

VARIANTS = {
 'Backend': {
  'target': 'Junior Backend Developer',
  'summary': 'Fourth-year Information Technology student with hands-on software development experience at FMC Research Solutions Inc., initially as an intern and currently as a volunteer IT contributor. Contributed to REST APIs, authentication, access control, database workflows, and full-stack business applications using Python, FastAPI, TypeScript, and SQL. Seeking a junior backend development role, bringing practical experience in integration, containerized setup, and application troubleshooting.',
  'bullets': [
   'Developed an internal cheque-printing system using FastAPI and Vue 3, integrating Microsoft Entra ID SSO, bcrypt-based local authentication, and JWT sessions.',
   'Integrated a .NET/ESC-P print agent for dot-matrix cheque printing and deployed the application on a local server over LAN.',
   'Extended an IT Asset Management System with bulk imports and batch views using FastAPI, Next.js, and SQLAlchemy.',
   'Contributed to account approvals, notifications, role-based access, and backend organization across API routing, business logic, and database access.',
   'Contributed to audit logging and observability using OpenTelemetry, Elasticsearch, and Kibana; participated in manual testing of internal systems.',
   'Supported Docker, Podman, and Makefile workflows; investigated authentication, email delivery, database migration, and frontend/backend integration issues.',
  ],
  'skills': [
   ('Backend', 'Python, FastAPI, Node.js, Express.js, REST APIs, JWT, MSAL, role-based access control'),
   ('Data', 'SQL, MySQL, Microsoft SQL Server; SQLAlchemy (ORM)'),
   ('Frontend and integration', 'TypeScript, JavaScript, Vue 3, React, Next.js, VB.NET, .NET 4.8'),
   ('Tools', 'Docker, Podman, Git, GitHub, Makefile workflows, Postman, SSMS, XAMPP'),
   ('Observability exposure', 'OpenTelemetry, Elasticsearch, Kibana'),
   ('Basic familiarity', 'Linux, Apache Airflow'),
  ],
 },
 'DevOps': {
  'target': 'Entry-Level DevOps',
  'summary': 'Fourth-year Information Technology student and volunteer IT contributor at FMC Research Solutions Inc., following a completed software development internship. Hands-on experience supporting containerized application setup and troubleshooting with Docker, Podman, and Makefile workflows. Contributed to application monitoring and audit logging, with a foundation in Python, REST APIs, and relational databases. Seeking an entry-level DevOps role while developing basic familiarity with Linux and Apache Airflow.',
  'bullets': [
   'Supported containerized application setup and troubleshooting using Docker, Podman, and Makefile workflows.',
   'Deployed an internal cheque-printing application on a local server over LAN and integrated a .NET/ESC-P agent for dot-matrix printing.',
   'Contributed to application observability and audit logging using OpenTelemetry, Elasticsearch, and Kibana.',
   'Investigated authentication, email delivery, database migration, and frontend/backend integration issues; participated in manual testing of internal systems.',
   'Developed cheque-printing workflows with FastAPI, Vue 3, Microsoft Entra ID SSO, local authentication, and JWT sessions.',
   'Extended asset-management bulk imports and batch views using FastAPI, Next.js, and SQLAlchemy; contributed to account approvals and access-control workflows.',
  ],
  'skills': [
   ('Containers and tooling', 'Docker, Podman, Makefile workflows, Git, GitHub, Postman, Railway'),
   ('Observability exposure', 'OpenTelemetry, Elasticsearch, Kibana; audit logging'),
   ('Development', 'Python, FastAPI, Node.js, Express.js, TypeScript, JavaScript, REST APIs'),
   ('Data and access', 'SQL, MySQL, Microsoft SQL Server, SQLAlchemy, JWT, Microsoft Entra ID / MSAL'),
   ('Supporting frontend', 'Vue 3, React, Next.js'),
   ('Basic familiarity', 'Linux, Apache Airflow'),
  ],
 },
}

def hyperlink(p, label, url):
    rel = p.part.relate_to(url, RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    link = OxmlElement('w:hyperlink'); link.set(qn('r:id'), rel)
    r = OxmlElement('w:r'); props = OxmlElement('w:rPr')
    color = OxmlElement('w:color'); color.set(qn('w:val'), '000000'); props.append(color)
    size = OxmlElement('w:sz'); size.set(qn('w:val'), '18'); props.append(size)
    r.append(props); text = OxmlElement('w:t'); text.text = label; r.append(text); link.append(r); p._p.append(link)

for key, data in VARIANTS.items():
    doc = Document()
    for style in doc.styles:
        for border in list(style.element.iter(qn('w:pBdr'))):
            border.getparent().remove(border)
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Inches(8.27), Inches(11.69)
    sec.top_margin = sec.bottom_margin = Inches(.52)
    sec.left_margin = sec.right_margin = Inches(.65)
    normal = doc.styles['Normal']; normal.font.name = 'Arial'; normal.font.size = Pt(10)
    normal.font.color.rgb = RGBColor(0,0,0)
    normal.paragraph_format.space_after = Pt(3)
    normal.paragraph_format.line_spacing = 1.06
    for name in ['Title', 'Subtitle', 'Heading 1', 'Heading 2', 'List Bullet']:
        style = doc.styles[name]; style.font.name = 'Arial'; style.font.color.rgb = RGBColor(0,0,0)
    title = doc.styles['Title']; title.font.size = Pt(22); title.font.bold = True
    title.paragraph_format.space_after = Pt(4)
    title.paragraph_format.space_before = Pt(0)
    heading = doc.styles['Heading 1']; heading.font.size = Pt(10.5); heading.font.bold = True
    heading.paragraph_format.space_before = Pt(9); heading.paragraph_format.space_after = Pt(4)
    heading.paragraph_format.keep_with_next = True
    bullet = doc.styles['List Bullet']; bullet.font.size = Pt(10)
    bullet.paragraph_format.space_after = Pt(3)
    bullet.paragraph_format.left_indent = Inches(.13)
    bullet.paragraph_format.first_line_indent = Inches(-.13)
    doc.core_properties.author = 'Rance Kayron L. Rios'
    doc.core_properties.title = f'Rance Kayron Rios {data["target"]} Resume'
    doc.add_paragraph('RANCE KAYRON L. RIOS', 'Title')
    p=doc.add_paragraph(); r=p.add_run(data['target']); r.bold=True; r.font.size=Pt(11)
    p=doc.add_paragraph('Quezon City, Philippines  |  ')
    p.paragraph_format.space_after=Pt(2)
    for r in p.runs: r.font.size=Pt(9)
    hyperlink(p, '0963-621-3463', 'tel:+639636213463'); p.add_run('  |  ')
    hyperlink(p, 'rancekayronrios@gmail.com', 'mailto:rancekayronrios@gmail.com')
    p=doc.add_paragraph(); hyperlink(p, 'github.com/Rxnceeee', 'https://github.com/Rxnceeee')
    p.add_run('  |  '); hyperlink(p, 'rxnceeee.github.io', 'https://rxnceeee.github.io')
    doc.add_heading('PROFESSIONAL SUMMARY', 1)
    doc.add_paragraph(data['summary'])
    doc.add_heading('EXPERIENCE', 1)
    p=doc.add_paragraph(); p.add_run('Software Developer Intern / Volunteer IT Contributor').bold=True
    p.paragraph_format.keep_with_next=True
    p=doc.add_paragraph('FMC Research Solutions Inc. | Mandaluyong City | May 2026 - Present')
    p.paragraph_format.keep_with_next=True
    p=doc.add_paragraph('OJT: May - August 2026; continued as a volunteer IT contributor afterward.')
    p.paragraph_format.keep_with_next=True
    for r in p.runs: r.italic=True; r.font.size=Pt(9)
    for text in data['bullets']: doc.add_paragraph(text, 'List Bullet')
    doc.add_heading('TECHNICAL SKILLS', 1)
    for label, text in data['skills']:
        p=doc.add_paragraph(); p.add_run(label + ': ').bold=True; p.add_run(text)
        p.paragraph_format.space_after=Pt(2)
    doc.add_heading('SELECTED ACADEMIC PROJECTS', 1)
    p=doc.add_paragraph(); p.add_run('Appointment and Document Status Tracking System').bold=True
    p.paragraph_format.keep_with_next=True
    doc.add_paragraph('Built a Node.js/Express and MySQL portal with authentication, role-based access, Gmail notifications, and scheduled jobs; deployed on Railway.', 'List Bullet')
    p=doc.add_paragraph(); p.add_run('Dental Clinic Management System').bold=True
    p.paragraph_format.keep_with_next=True
    doc.add_paragraph('Developed a VB.NET and Microsoft SQL Server desktop application covering patient records, billing, pharmacy sales, inventory, and QR/barcode scanning.', 'List Bullet')
    doc.add_heading('EDUCATION', 1)
    p=doc.add_paragraph(); p.add_run('BS Information Technology').bold=True; p.add_run(' | Expected June 2027')
    doc.add_paragraph('Datamex College of Saint Adeline, Valenzuela Branch, Metro Manila')
    p=doc.add_paragraph(); p.add_run('TVL Programming Strand, With High Honors').bold=True; p.add_run(' | Panghulo National High School')
    doc.add_heading('AWARDS', 1)
    doc.add_paragraph('Champion (Gold), C++ Structured Programming League | March 2025')
    doc.add_paragraph('2nd Place, Database using MySQL CLI | March 2025')
    OUT.mkdir(parents=True,exist_ok=True)
    target=OUT/f'Rance_Rios_{key}_Resume.docx'; doc.save(target)
    print(target)
