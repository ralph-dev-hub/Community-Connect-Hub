from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor

OUTPUT = r"C:\Users\user 5529\Videos\web-apps\Angular_Development\Isilo-Web-PHP\frontend\frontend-developer-guide-6pages.pdf"

WIDTH, HEIGHT = A4
MARGIN = 18 * mm
PAGE_WIDTH = WIDTH - (2 * MARGIN)


def add_page_header(c, title, page_no, total_pages):
    c.setFillColor(HexColor('#0F172A'))
    c.setFont('Helvetica-Bold', 16)
    c.drawString(MARGIN, HEIGHT - 18 * mm, title)
    c.setStrokeColor(HexColor('#E2E8F0'))
    c.line(MARGIN, HEIGHT - 22 * mm, WIDTH - MARGIN, HEIGHT - 22 * mm)
    c.setFillColor(HexColor('#475569'))
    c.setFont('Helvetica', 9)
    c.drawRightString(WIDTH - MARGIN, HEIGHT - 18 * mm, f"Page {page_no}/{total_pages}")


def wrap_paragraph(c, text, x, y, width, line_height=14, font_size=11, font='Helvetica', color='#1F2937'):
    c.setFont(font, font_size)
    c.setFillColor(HexColor(color))
    paragraphs = text.split('\n')
    for paragraph in paragraphs:
        words = paragraph.split()
        line = ''
        for word in words:
            test_line = f"{line} {word}".strip()
            if c.stringWidth(test_line, font, font_size) < width:
                line = test_line
            else:
                c.drawString(x, y, line)
                y -= line_height
                line = word
        if line:
            c.drawString(x, y, line)
            y -= line_height
    return y


def draw_section(c, title, bullets, y_start):
    c.setFillColor(HexColor('#0F172A'))
    c.setFont('Helvetica-Bold', 13)
    c.drawString(MARGIN, y_start, title)
    y = y_start - 16
    for bullet in bullets:
        c.setFillColor(HexColor('#1F2937'))
        c.setFont('Helvetica', 10.5)
        c.drawString(MARGIN + 8, y, '•')
        lines = []
        current = ''
        for word in bullet.split():
            candidate = f"{current} {word}".strip()
            if c.stringWidth(candidate, 'Helvetica', 10.5) <= PAGE_WIDTH - 35:
                current = candidate
            else:
                lines.append(current)
                current = word
        if current:
            lines.append(current)
        for line in lines:
            c.drawString(MARGIN + 18, y, line)
            y -= 12
        y -= 2
    return y


def create_pdf():
    c = canvas.Canvas(OUTPUT, pagesize=A4)
    total_pages = 6

    # Page 1
    add_page_header(c, 'Isilo Frontend Developer Guide', 1, total_pages)
    y = HEIGHT - 42 * mm
    c.setFillColor(HexColor('#1F2937'))
    c.setFont('Helvetica-Bold', 22)
    c.drawString(MARGIN, y, 'Frontend Overview')
    y -= 20
    paragraphs = [
        'This document focuses on the Angular frontend for the Isilo web application. It covers the customer-facing website, routing, key components, features, and the patterns used for styling and local state management.',
        'The frontend is built with Angular 21, TypeScript, Bootstrap-based styling, Angular Router, and HttpClient. The app exposes landing, service, marketplace, link-hub, contact, and about experiences.',
        'The codebase is organized around routed pages and reusable UI sections. The main concerns are navigation, page composition, local component state, and service-based API calls.'
    ]
    for p in paragraphs:
        y = wrap_paragraph(c, p, MARGIN, y, PAGE_WIDTH, line_height=14, font_size=11)
        y -= 8

    page1_bullets = [
        'Frontend stack: Angular 21, TypeScript, Bootstrap, Angular Router, RxJS, HttpClient',
        'Primary user journeys: marketing, discovery, marketplace browsing, service contact, appointment booking',
        'Main root files: app.routes.ts, app.ts, app.html, app.css, services/appointments.service.ts',
        'Development run command: cd frontend && npm install && npm start'
    ]
    y = draw_section(c, 'Key Points', page1_bullets, y - 8)
    c.showPage()

    # Page 2
    add_page_header(c, 'Component-by-Component Guide', 2, total_pages)
    y = HEIGHT - 42 * mm
    c.setFont('Helvetica-Bold', 20)
    c.drawString(MARGIN, y, 'App shell and route layer')
    y -= 18
    sections = [
        ('app.ts', 'Root application component. Acts as the application bootstrap and high-level shell for the Angular app.'),
        ('app.html', 'Contains the top-level layout and shared shell content that wraps routed content.'),
        ('app.css', 'Stores global styling and base theme rules for colors, structure, spacing, and shared visual behavior.'),
        ('app.routes.ts', 'Defines route configuration for home, welcome, marketplace, link-hub, about-us, contact-us, and the fallback redirect.')
    ]
    for title, text in sections:
        c.setFillColor(HexColor('#0F172A'))
        c.setFont('Helvetica-Bold', 11)
        c.drawString(MARGIN, y, title)
        y -= 12
        y = wrap_paragraph(c, text, MARGIN + 8, y, PAGE_WIDTH - 8, line_height=12, font_size=10)
        y -= 10

    c.setFont('Helvetica-Bold', 16)
    c.drawString(MARGIN, y - 4, 'Navigation and home shell')
    y -= 18
    nav_bullets = [
        'nav-bar-component.html defines the sticky site header and card-style navigation links.',
        'The top navigation includes the brand block, mobile toggler, and quick path links to Home and Contact Us.',
        'home-component.ts acts as the container for the routed home experience and nested page views.',
        'This layout keeps page content modular and reduces duplication in the site shell.'
    ]
    y = draw_section(c, 'Notes', nav_bullets, y - 6)
    c.showPage()

    # Page 3
    add_page_header(c, 'Component-by-Component Guide', 3, total_pages)
    y = HEIGHT - 42 * mm
    c.setFont('Helvetica-Bold', 20)
    c.drawString(MARGIN, y, 'Feature pages and business flows')
    y -= 18

    feature_blocks = [
        ('welcome-component.ts', 'Default landing page with carousel, automatic slide transitions, business area cards, and navigation to the contact page.'),
        ('market-place-component.ts', 'List board with product-like entries, search query, category filtering, and WhatsApp inquiry URLs.'),
        ('link-hub-component.ts', 'Networking and opportunity page with tabs for members and jobs, list/grid switch, and filtered search results.'),
        ('appointment-component.ts', 'Booking form logic for capturing identity, preference, name, phone, email, date, time, and message, then submitting them to the API.'),
        ('about-us-component.ts', 'Simple content page centered on company identity and mission presentation.'),
        ('footer-component.ts', 'Secondary navigation to service or business category routes, positioned at the bottom of the layout.'),
    ]
    for title, text in feature_blocks:
        c.setFillColor(HexColor('#0F172A'))
        c.setFont('Helvetica-Bold', 11)
        c.drawString(MARGIN, y, title)
        y -= 12
        y = wrap_paragraph(c, text, MARGIN + 8, y, PAGE_WIDTH - 8, line_height=12, font_size=10)
        y -= 8

    c.showPage()

    # Page 4
    add_page_header(c, 'Feature Map by Page', 4, total_pages)
    y = HEIGHT - 42 * mm
    c.setFont('Helvetica-Bold', 20)
    c.drawString(MARGIN, y, 'Page feature map')
    y -= 18

    pages = [
        ('/home', 'Primary landing shell with nested child routes and main section navigation.'),
        ('/home/welcome', 'Marketing landing experience, rotating carousel, trust messaging, and business area highlight cards.'),
        ('/home/marketplace', 'Searchable marketplace with category filters, listings, pricing metadata, and inquiry links.'),
        ('/home/link-hub', 'Networking and opportunity board with member cards, job cards, search filters, and WhatsApp action buttons.'),
        ('/contact-us', 'Appointment booking page for collecting customer requests and submitting them to the backend service.'),
        ('/about-us', 'Corporate information page focused on brand, company story, and values.')
    ]
    for route, desc in pages:
        c.setFillColor(HexColor('#0F172A'))
        c.setFont('Helvetica-Bold', 11)
        c.drawString(MARGIN, y, route)
        y -= 12
        y = wrap_paragraph(c, desc, MARGIN + 8, y, PAGE_WIDTH - 8, line_height=12, font_size=10)
        y -= 10

    c.showPage()

    # Page 5
    add_page_header(c, 'Developer Notes', 5, total_pages)
    y = HEIGHT - 42 * mm
    c.setFont('Helvetica-Bold', 20)
    c.drawString(MARGIN, y, 'Styling and state management')
    y -= 18

    style_notes = [
        'The app uses Bootstrap utility classes for layout, spacing, sizing, and responsiveness, while component CSS files supply custom visual polish.',
        'Common patterns include sticky navigation, card-based layout, hover states, and glass-like effects such as transform-based mouse motion on the appointment card.',
        'The design is component-scoped, which keeps page styling relevant to the features being used. This is helpful for small-to-medium projects and reduces global CSS complexity.',
        'State is managed primarily in class properties and local component objects; the app does not currently use a global store like NgRx or Redux.',
        'Examples include carousel state in welcome-component.ts, search and category state in market-place-component.ts, tab and layout state in link-hub-component.ts, and form state in appointment-component.ts.',
        'For future growth, it is sensible to keep page-scoped state local, keep service calls in the service layer, and centralize shared state only when multiple components need it.'
    ]
    for note in style_notes:
        y = wrap_paragraph(c, note, MARGIN, y, PAGE_WIDTH, line_height=14, font_size=10.5)
        y -= 8

    c.showPage()

    # Page 6
    add_page_header(c, 'Maintenance and Workflow', 6, total_pages)
    y = HEIGHT - 42 * mm
    c.setFont('Helvetica-Bold', 20)
    c.drawString(MARGIN, y, 'Local workflow and key files')
    y -= 18

    workflow = [
        'Install dependencies: cd frontend && npm install',
        'Run the app: npm start',
        'Build the project: npm run build',
        'Test the app: npm test',
        'Main files to know: src/app/app.routes.ts, src/app/appointment-component/appointment-component.ts, src/app/services/appointments.service.ts, src/app/home/welcome-component/welcome-component.ts, src/app/home/market-place-component/market-place-component.ts, src/app/home/link-hub-component/link-hub-component.ts',
        'Notes: the appointment service currently points to a production API URL. For local development, update the base URL if the backend is running on a local server.'
    ]
    for item in workflow:
        y = wrap_paragraph(c, item, MARGIN, y, PAGE_WIDTH, line_height=14, font_size=11)
        y -= 10

    c.setFont('Helvetica-Bold', 16)
    c.drawString(MARGIN, y - 16, 'Summary')
    y -= 34
    summary = [
        'The frontend is modular, route-driven, and organized around business pages and service calls.',
        'The most important actions are route navigation, local component state updates, and appointment submission through the service layer.',
        'This structure is stable for the current scope and easy to extend as the project grows.'
    ]
    for item in summary:
        y = wrap_paragraph(c, item, MARGIN, y, PAGE_WIDTH, line_height=14, font_size=11)
        y -= 10

    c.save()


create_pdf()
print(f"PDF generated: {OUTPUT}")
