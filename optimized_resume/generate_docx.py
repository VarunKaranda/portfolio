import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml

def create_resume_docx(output_path):
    doc = docx.Document()
    
    # Page setup - A4
    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.43)
        section.bottom_margin = Inches(0.43)
        section.left_margin = Inches(0.55)
        section.right_margin = Inches(0.55)
        
    # Color palette matching design tokens
    COLOR_INK = RGBColor(15, 23, 42)       # #0F172A
    COLOR_NAVY = RGBColor(30, 41, 59)      # #1E293B
    COLOR_ACCENT = RGBColor(29, 78, 216)   # #1D4ED8
    COLOR_ROLE = RGBColor(3, 105, 161)     # #0369A1
    COLOR_BODY = RGBColor(51, 65, 85)      # #334155
    COLOR_MUTED = RGBColor(100, 116, 139)  # #64748B
    COLOR_TAG = RGBColor(71, 85, 105)      # #475569

    # Helper: Set paragraph spacing
    def set_spacing(p, before=0, after=2, line_spacing=1.12):
        p.paragraph_format.space_before = Pt(before)
        p.paragraph_format.space_after = Pt(after)
        p.paragraph_format.line_spacing = line_spacing

    # Helper: Add Section Header
    def add_section_header(title, before=6, after=2.5):
        p = doc.add_paragraph()
        set_spacing(p, before=before, after=after)
        run = p.add_run(title.upper())
        run.bold = True
        run.font.name = 'Arial'
        run.font.size = Pt(10.5)
        run.font.color.rgb = COLOR_ACCENT
        
        # Add bottom border in XML
        pPr = p._p.get_or_add_pPr()
        pBdr = parse_xml(r'<w:pBdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                         r'<w:bottom w:val="single" w:sz="8" w:space="2" w:color="93C5FD"/>'
                         r'</w:pBdr>')
        pPr.append(pBdr)
        return p

    # Helper: Two-column header line (Title Left, Date/Location Right)
    def add_two_column_line(left_text, right_text, is_bold=True, left_color=COLOR_NAVY, right_color=COLOR_MUTED, font_size=10.2, before=2.5, after=1):
        tbl = doc.add_table(rows=1, cols=2)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        tbl.columns[0].width = Inches(5.1)
        tbl.columns[1].width = Inches(2.07)
        
        # Remove borders
        tblPr = tbl._tbl.tblPr
        borders = parse_xml(r'<w:tblBorders xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                            r'<w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>'
                            r'<w:insideH w:val="none"/><w:insideV w:val="none"/>'
                            r'</w:tblBorders>')
        tblPr.append(borders)
        
        row = tbl.rows[0]
        # Left
        p_left = row.cells[0].paragraphs[0]
        set_spacing(p_left, before=0, after=0)
        r_l = p_left.add_run(left_text)
        r_l.bold = is_bold
        r_l.font.name = 'Arial'
        r_l.font.size = Pt(font_size)
        r_l.font.color.rgb = left_color
        
        # Right
        p_right = row.cells[1].paragraphs[0]
        p_right.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        set_spacing(p_right, before=0, after=0)
        r_r = p_right.add_run(right_text)
        r_r.font.name = 'Arial'
        r_r.font.size = Pt(8.6)
        r_r.font.color.rgb = right_color
        
        # Spacer
        spacer = doc.add_paragraph()
        set_spacing(spacer, before=0, after=after)
        spacer.paragraph_format.line_spacing = 0.5
        return tbl

    # ══════════════════════════════════════════
    #                 PAGE 1
    # ══════════════════════════════════════════

    # 1. HEADER
    p_name = doc.add_paragraph()
    set_spacing(p_name, before=0, after=1)
    run_name = p_name.add_run("Varun Karanda")
    run_name.bold = True
    run_name.font.name = 'Arial'
    run_name.font.size = Pt(23)
    run_name.font.color.rgb = COLOR_INK

    p_head = doc.add_paragraph()
    set_spacing(p_head, before=1, after=2.5)
    run_head = p_head.add_run("Senior Frontend Engineer | AI-Native Engineering | React.js | JavaScript | TypeScript | Redux | Scalable Web Applications")
    run_head.bold = True
    run_head.font.name = 'Arial'
    run_head.font.size = Pt(10.2)
    run_head.font.color.rgb = COLOR_ACCENT

    p_contact = doc.add_paragraph()
    set_spacing(p_contact, before=0, after=5)
    contact_text = "+91 80759 72279  |  Kannur, Kerala, India  |  varunkaranda@gmail.com  |  linkedin.com/in/varunkaranda/  |  portfolio-tau-inky-33.vercel.app"
    run_contact = p_contact.add_run(contact_text)
    run_contact.font.name = 'Arial'
    run_contact.font.size = Pt(8.5)
    run_contact.font.color.rgb = COLOR_MUTED

    # Header bottom border line
    pPr = p_contact._p.get_or_add_pPr()
    pBdr = parse_xml(r'<w:pBdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                     r'<w:bottom w:val="single" w:sz="12" w:space="3" w:color="0F172A"/>'
                     r'</w:pBdr>')
    pPr.append(pBdr)

    # 2. PROFESSIONAL SUMMARY
    add_section_header("Professional Summary", before=5, after=2.5)
    p_sum = doc.add_paragraph()
    set_spacing(p_sum, before=0, after=3.5, line_spacing=1.12)
    p_sum.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    summary_runs = [
        ("Senior Frontend Engineer", True),
        (" with ", False),
        ("5+ years of experience", True),
        (" building high-performance, accessible web applications using ", False),
        ("React.js, JavaScript (ES6+), and TypeScript", True),
        (". Core contributor to a ", False),
        ("state-scale e-governance platform serving 35M+ citizens", True),
        (", contributing to ", False),
        ("150+ REST API integrations", True),
        (", complex multi-step form workflows, and production debugging. Experienced in ", False),
        ("leading feature delivery, mentoring frontend developers", True),
        (", developing shared component libraries, and ", False),
        ("optimizing application performance", True),
        (". Embraces ", False),
        ("AI-native engineering practices", True),
        (" using tools such as ", False),
        ("Claude Code, OpenAI Codex, and Google Antigravity", True),
        (" to accelerate development, refactoring, testing, and debugging while maintaining code quality and engineering standards.", False)
    ]
    for text, is_bold in summary_runs:
        r = p_sum.add_run(text)
        r.bold = is_bold
        r.font.name = 'Arial'
        r.font.size = Pt(9.0)
        r.font.color.rgb = COLOR_NAVY if is_bold else COLOR_BODY

    # 3. TECHNICAL SKILLS
    add_section_header("Technical Skills", before=5, after=2.5)
    skills = [
        ("Frontend", "React.js, JavaScript (ES6+), TypeScript, React Hooks, Redux Toolkit, Redux-Saga, React Hook Form, Next.js"),
        ("UI & Styling", "Tailwind CSS, Chakra UI, Styled Components, HTML5, CSS3"),
        ("Backend & APIs", "Node.js, Python (Flask, Django), SQL, REST APIs, API Integration"),
        ("Tools & Infrastructure", "Git, GitHub, Redis, AWS S3, Puppeteer, K9s"),
        ("Testing & Quality", "Vitest, Unit Testing, Component Testing, Test-Driven Debugging"),
        ("AI & AI-Assisted Dev", "Claude Code (CLI), OpenAI Codex (CLI), Google Antigravity (CLI), LangChain, LLM Concepts, Agentic AI"),
        ("AI & Emerging Technologies", "Claude (Anthropic), Generative AI, Prompt Engineering, Context Management, Model Context Protocol (MCP), Tool Use, Agentic AI Workflows, AI Application Evaluation, AI Security, Responsible AI Development"),
        ("Engineering Practices", "Agile, Code Review, Responsive Design, Accessibility, Debugging, Problem Solving")
    ]
    
    sk_tbl = doc.add_table(rows=len(skills), cols=2)
    sk_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    sk_tbl.autofit = False
    sk_tbl.columns[0].width = Inches(1.85)
    sk_tbl.columns[1].width = Inches(5.32)
    
    skBrd = parse_xml(r'<w:tblBorders xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                      r'<w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>'
                      r'<w:insideH w:val="none"/><w:insideV w:val="none"/>'
                      r'</w:tblBorders>')
    sk_tbl._tbl.tblPr.append(skBrd)
    
    for idx, (label, val) in enumerate(skills):
        r = sk_tbl.rows[idx]
        p_l = r.cells[0].paragraphs[0]
        set_spacing(p_l, before=0, after=1, line_spacing=1.05)
        run_l = p_l.add_run(label)
        run_l.bold = True
        run_l.font.name = 'Arial'
        run_l.font.size = Pt(8.8)
        run_l.font.color.rgb = COLOR_NAVY
        
        p_r = r.cells[1].paragraphs[0]
        set_spacing(p_r, before=0, after=1, line_spacing=1.05)
        run_r = p_r.add_run(val)
        run_r.font.name = 'Arial'
        run_r.font.size = Pt(8.8)
        run_r.font.color.rgb = COLOR_BODY

    # 4. PROFESSIONAL EXPERIENCE (COMPLETE CAREER PROGRESSION ON PAGE 1)
    add_section_header("Professional Experience", before=5, after=2.5)
    
    # Edstem Header
    add_two_column_line("Edstem Technologies Pvt. Ltd.", "Kochi, Kerala, India", is_bold=True, font_size=10.6, before=2, after=0.5)
    
    # Role 1: Software Engineer 2
    add_two_column_line("Software Engineer 2", "May 2024 – Present", is_bold=True, left_color=COLOR_NAVY, font_size=10.0, before=1.5, after=0.5)
    bullets_se2 = [
        "Delivered end-to-end frontend solutions powering both citizen services and government employee workflows on a state-scale e-governance platform, establishing scalable state architecture and reusable UI patterns.",
        "Owned frontend integration and optimization of core citizen record registration workflows, ensuring robust data validation, accessibility, and high availability for 35M+ users.",
        "Integrated 150+ REST APIs across distributed service modules, implementing resilient centralized error handling and diagnosing production anomalies using K9s and Kubernetes cluster logs.",
        "Partnered in building an asynchronous document generation microservice utilizing Puppeteer, Redis, and AWS S3; implemented Redis job deduplication and S3 caching strategies that cut certificate retrieval times from multi-second rendering to sub-second responses under peak traffic.",
        "Led and mentored a frontend team of 8 engineers, conducting structured code reviews with a 24–48 hour turnaround, and collaborating with backend and QA teams to maintain rigorous release quality.",
        "Leveraged AI-assisted development tools including Claude Code, OpenAI Codex, and Google Antigravity to accelerate component scaffolding, complex refactoring, test creation, and edge-case debugging."
    ]
    for text in bullets_se2:
        bp = doc.add_paragraph(style='List Bullet')
        set_spacing(bp, before=0, after=1.8, line_spacing=1.08)
        r = bp.add_run(text)
        r.font.name = 'Arial'
        r.font.size = Pt(8.8)
        r.font.color.rgb = COLOR_BODY

    # Role 2: Software Engineer
    add_two_column_line("Software Engineer", "Jun 2022 – Apr 2024", is_bold=True, left_color=COLOR_NAVY, font_size=10.0, before=2.5, after=0.5)
    bullets_se = [
        "Engineered and maintained a centralized React component library adopted across multiple platform modules, standardizing design tokens and UI consistency while reducing code duplication.",
        "Engineered dynamic multi-step registration forms with complex validation rules and role-based access controls using React Hook Form and Redux-Saga, decreasing user validation errors by ~20%.",
        "Integrated RESTful APIs across core service modules, managing complex asynchronous side effects via Redux-Saga and contributing to platform-wide error-handling patterns."
    ]
    for text in bullets_se:
        bp = doc.add_paragraph(style='List Bullet')
        set_spacing(bp, before=0, after=1.8, line_spacing=1.08)
        r = bp.add_run(text)
        r.font.name = 'Arial'
        r.font.size = Pt(8.8)
        r.font.color.rgb = COLOR_BODY

    # Role 3: Junior Software Engineer
    add_two_column_line("Junior Software Engineer", "Jun 2021 – May 2022", is_bold=True, left_color=COLOR_NAVY, font_size=10.0, before=2.5, after=0.5)
    bullets_jse = [
        "Developed interactive client-facing features for an expert consultation marketplace (RecSperts – USA) using React.js, implementing multi-criteria search filters, real-time booking flows, and provider analytics dashboards.",
        "Constructed compliance and risk visualization dashboards for an Australian enterprise cybersecurity platform (Crown Jewel), rendering complex asset-protection metrics into responsive, digestible visual panels."
    ]
    for text in bullets_jse:
        bp = doc.add_paragraph(style='List Bullet')
        set_spacing(bp, before=0, after=1.8, line_spacing=1.08)
        r = bp.add_run(text)
        r.font.name = 'Arial'
        r.font.size = Pt(8.8)
        r.font.color.rgb = COLOR_BODY

    # Company 2: My Softnet
    add_two_column_line("My Softnet", "Kerala, India", is_bold=True, font_size=10.6, before=3, after=0.5)
    add_two_column_line("Frontend Intern", "Nov 2020 – May 2021", is_bold=True, left_color=COLOR_NAVY, font_size=10.0, before=1.5, after=0.5)
    bullets_ms = [
        "Developed responsive, accessible UI components using React.js, HTML5, and CSS3, translating design mockups into pixel-perfect interfaces with cross-browser compatibility.",
        "Collaborated with senior engineers to identify and resolve REST API integration discrepancies in a production environment and assisted in agile feature release cycles."
    ]
    for text in bullets_ms:
        bp = doc.add_paragraph(style='List Bullet')
        set_spacing(bp, before=0, after=1.8, line_spacing=1.08)
        r = bp.add_run(text)
        r.font.name = 'Arial'
        r.font.size = Pt(8.8)
        r.font.color.rgb = COLOR_BODY

    # ══════════════════════════════════════════
    #                 PAGE 2
    # ══════════════════════════════════════════
    doc.add_page_break()

    # 5. KEY PROJECTS (EXPANDED ARCHITECTURAL DEPTH)
    add_section_header("Key Projects", before=2, after=4)
    projects = [
        ("State-Scale E-Governance Platform", "Public Sector",
         "React.js, JavaScript, Redux-Saga, React Hook Form, Tailwind CSS, REST APIs",
         [
             "Implemented high-throughput, multi-step application workflows with dynamic role-based permissions and real-time status tracking, supporting 35M+ citizens and departmental employees across 15+ local governance modules.",
             "Engineered accessible, reusable form components adhering to government digital design standards, reducing user input errors and submission latency."
         ]),
        ("PDF & Certificate Generation Service", "Infrastructure",
         "Node.js, Puppeteer, Redis, AWS S3, Docker, Kubernetes",
         [
             "Designed an asynchronous document rendering pipeline utilizing Puppeteer cluster workers, handling high-volume certificate processing under peak state traffic.",
             "Implemented hash-based Redis caching and AWS S3 storage strategies, eliminating redundant document generation and reducing retrieval latency from multiple seconds to sub-second responses."
         ]),
        ("RecSperts – Expert Marketplace", "USA Client",
         "React.js, JavaScript, Redux, REST APIs, Tailwind CSS",
         [
             "Delivered a multi-category marketplace platform connecting service providers with users, implementing authentication, real-time booking workflows, and client review systems.",
             "Constructed reusable UI components and analytics dashboards for provider insights, delivering scalable marketplace functionality with a consistent, responsive design."
         ]),
        ("Crown Jewel – Cyber Resilience System", "Australia Client",
         "React.js, JavaScript, Data Visualization, REST APIs",
         [
             "Built interactive compliance monitoring and security posture dashboards, rendering complex multi-dimensional asset risk metrics into digestible panels for stakeholders.",
             "Developed responsive telemetry views and automated compliance report generation for enterprise executive reviews."
         ])
    ]
    
    for p_title, p_tag, p_tech, p_bullets in projects:
        p_hdr = doc.add_paragraph()
        set_spacing(p_hdr, before=3, after=1)
        r_t = p_hdr.add_run(p_title)
        r_t.bold = True
        r_t.font.name = 'Arial'
        r_t.font.size = Pt(9.8)
        r_t.font.color.rgb = COLOR_NAVY
        
        r_sep = p_hdr.add_run("  —  ")
        r_sep.font.name = 'Arial'
        r_sep.font.size = Pt(8.8)
        r_sep.font.color.rgb = COLOR_MUTED
        
        r_tag = p_hdr.add_run(p_tag)
        r_tag.italic = True
        r_tag.font.name = 'Arial'
        r_tag.font.size = Pt(8.8)
        r_tag.font.color.rgb = COLOR_TAG

        # Tech stack
        p_tch = doc.add_paragraph()
        set_spacing(p_tch, before=0, after=2)
        r_lbl = p_tch.add_run("Technologies: ")
        r_lbl.bold = True
        r_lbl.font.name = 'Arial'
        r_lbl.font.size = Pt(8.6)
        r_lbl.font.color.rgb = COLOR_NAVY
        
        r_tc = p_tch.add_run(p_tech)
        r_tc.font.name = 'Arial'
        r_tc.font.size = Pt(8.6)
        r_tc.font.color.rgb = COLOR_ROLE

        # Bullets
        for b_text in p_bullets:
            bp = doc.add_paragraph(style='List Bullet')
            set_spacing(bp, before=0, after=2, line_spacing=1.1)
            r = bp.add_run(b_text)
            r.font.name = 'Arial'
            r.font.size = Pt(8.9)
            r.font.color.rgb = COLOR_BODY

    # 6. CERTIFICATIONS & PROFESSIONAL TRAINING
    add_section_header("Certifications & Professional Training", before=8, after=4)
    certs = [
        ("Claude Certified Developer - Foundations", "Anthropic", "https://www.credly.com/badges/1af45c2a-1a04-4671-bb79-3fc4fa32a8d0"),
        ("Microsoft Azure AI Fundamentals (AI-900)", "Microsoft", "https://learn.microsoft.com/api/credentials/share/en-us/varunkaranda/34BE79F88F323A65?sharingId=8ABD49D609BE9A1B"),
        ("Claude Code in Action", "Anthropic", "https://verify.skilljar.com/c/58wqspn5esze"),
        ("Gemini CLI: Code & Create with an Open-Source Agent", "Google", None),
        ("Agent Skills with Anthropic", "Anthropic", None),
        ("Agentic AI", "DeepLearning.AI", "https://learn.deeplearning.ai/certificates/70d5085a-8f64-4675-9151-9f87d6aab875?usp=sharing"),
        ("LangChain for LLM Application Development", "DeepLearning.AI / Andrew Ng", None)
    ]
    for c_name, c_issuer, c_url in certs:
        p_c = doc.add_paragraph(style='List Bullet')
        set_spacing(p_c, before=0, after=3, line_spacing=1.1)
        r_cn = p_c.add_run(c_name)
        r_cn.bold = True
        r_cn.font.name = 'Arial'
        r_cn.font.size = Pt(9.0)
        r_cn.font.color.rgb = COLOR_NAVY
        
        r_iss = p_c.add_run(f" — {c_issuer}")
        r_iss.font.name = 'Arial'
        r_iss.font.size = Pt(9.0)
        r_iss.font.color.rgb = COLOR_MUTED
        
        if c_url:
            r_v = p_c.add_run("  [Verify Credential]")
            r_v.font.name = 'Arial'
            r_v.font.size = Pt(8.5)
            r_v.font.color.rgb = COLOR_ACCENT

    # 7. EDUCATION (MANDATORY FORMATTING STRICTLY PRESERVED)
    add_section_header("Education", before=8, after=4)
    
    edu_tbl = doc.add_table(rows=1, cols=2)
    edu_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    edu_tbl.autofit = False
    edu_tbl.columns[0].width = Inches(5.1)
    edu_tbl.columns[1].width = Inches(2.07)
    
    eduBrd = parse_xml(r'<w:tblBorders xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                       r'<w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>'
                       r'<w:insideH w:val="none"/><w:insideV w:val="none"/>'
                       r'</w:tblBorders>')
    edu_tbl._tbl.tblPr.append(eduBrd)
    
    cell_left = edu_tbl.rows[0].cells[0]
    p_deg = cell_left.paragraphs[0]
    set_spacing(p_deg, before=0, after=1)
    r_deg = p_deg.add_run("Bachelor of Technology (B.Tech)")
    r_deg.bold = True  # MANDATORY BOLD
    r_deg.font.name = 'Arial'
    r_deg.font.size = Pt(10.5)
    r_deg.font.color.rgb = COLOR_NAVY
    
    p_uni = cell_left.add_paragraph()
    set_spacing(p_uni, before=1, after=1)
    r_uni = p_uni.add_run("Cochin University of Science and Technology")
    r_uni.bold = True  # MANDATORY BOLD
    r_uni.font.name = 'Arial'
    r_uni.font.size = Pt(10.2)
    r_uni.font.color.rgb = COLOR_NAVY
    
    p_col = cell_left.add_paragraph()
    set_spacing(p_col, before=1, after=0)
    r_col = p_col.add_run("College of Engineering Trikaripur, Kerala, India")
    r_col.bold = False  # MANDATORY REGULAR FONT WEIGHT
    r_col.font.name = 'Arial'
    r_col.font.size = Pt(9.2)
    r_col.font.color.rgb = COLOR_BODY
    
    cell_right = edu_tbl.rows[0].cells[1]
    p_yr = cell_right.paragraphs[0]
    p_yr.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    set_spacing(p_yr, before=0, after=0)
    r_yr = p_yr.add_run("2010 – 2014")
    r_yr.font.name = 'Arial'
    r_yr.font.size = Pt(9.0)
    r_yr.font.color.rgb = COLOR_MUTED

    doc.save(output_path)
    print(f"Successfully generated editable DOCX: {output_path}")

if __name__ == "__main__":
    create_resume_docx("optimized_resume/Varun_Karanda_Resume_Optimized.docx")
