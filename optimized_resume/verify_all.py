import pypdf, docx

# 1. PDF Verification
pdf = pypdf.PdfReader('optimized_resume/Varun_Karanda_Resume_Optimized.pdf')
assert len(pdf.pages) == 2, f'Expected 2 pages, got {len(pdf.pages)}'

p1 = pdf.pages[0].extract_text()
p2 = pdf.pages[1].extract_text()

# Check Headline
expected_head_seq = 'Senior Frontend Engineer | AI-Native Engineering | React.js | JavaScript | TypeScript | Redux | Scalable Web Applications'
assert expected_head_seq in p1.replace('\n', ' '), f'Expected "{expected_head_seq}" in PDF Page 1 headline'
print('[PASS] PDF Headline matches updated Senior Frontend Engineer | AI-Native Engineering | React.js | JavaScript | TypeScript | Redux | Scalable Web Applications')

# Check Experience lead sentence
expected_se2_lead = 'Delivered end-to-end frontend solutions powering both citizen services and government employee workflows'
assert expected_se2_lead in p1, f'Expected "{expected_se2_lead}" in PDF Page 1'
assert 'Architected and delivered' not in p1, 'Old phrase "Architected and delivered" still found in p1'
print('[PASS] PDF SE2 bullet starts with Option 1B text and does not use "Architected"')

# Check Global Skills retains TypeScript and includes Google Antigravity (CLI) and AI & Emerging Technologies
skills_p1 = p1[p1.find('TECHNICAL SKILLS'):p1.find('PROFESSIONAL EXPERIENCE')]
assert 'TypeScript' in skills_p1, 'TypeScript missing from global Technical Skills'
assert 'Google Antigravity (CLI)' in skills_p1, 'Google Antigravity (CLI) missing from PDF Technical Skills'
emerging_skills = [
    'AI & Emerging Technologies',
    'Claude (Anthropic)',
    'Generative AI',
    'Prompt Engineering',
    'Context Management',
    'Model Context Protocol (MCP)',
    'Tool Use',
    'Agentic AI Workflows',
    'AI Application Evaluation',
    'AI Security',
    'Responsible AI Development',
]
for sk in emerging_skills:
    assert sk in skills_p1.replace('\n', ' '), f'{sk} missing from PDF Technical Skills'
print('[PASS] PDF Global Technical Skills retains TypeScript, Google Antigravity (CLI), and includes AI & Emerging Technologies')

# Check Projects on Page 2 use JavaScript instead of TypeScript and include departmental employees
projects_text = p2[:p2.find('CERTIFICATIONS')]
assert 'React.js, JavaScript, Redux-Saga' in projects_text, 'Project 1 does not list JavaScript'
assert 'React.js, JavaScript, Data Visualization' in projects_text, 'Project 4 does not list JavaScript'
assert '35M+ citizens and departmental employees' in projects_text, 'Project 1 missing departmental employees'
assert 'Implemented high-throughput, multi-step application workflows' in projects_text, 'Project 1 missing Implemented'
assert 'Delivered a multi-category marketplace platform' in projects_text, 'RecSperts missing bullet 1'
assert 'Constructed reusable UI components and analytics dashboards for provider insights' in projects_text, 'RecSperts missing bullet 2'
assert 'TypeScript' not in projects_text, 'TypeScript should not appear in Key Projects'
assert 'Architected' not in (p1 + p2), 'Architected found in PDF'
print('[PASS] PDF Key Projects verified: Implemented used, departmental employees included, RecSperts Option 2 verified, zero occurrences of "Architected"')

# Check Certifications on Page 2 include Claude Certified Developer - Foundations
certs_text = p2[p2.find('CERTIFICATIONS'):p2.find('EDUCATION')]
assert 'Claude Certified Developer - Foundations' in certs_text, 'Claude Certified Developer - Foundations missing from PDF Page 2'
assert 'Implemented hash-based Redis caching and AWS S3 storage strategies, eliminating redundant document generation' in projects_text, 'Updated PDF & Certificate project text missing from PDF Page 2'
print('[PASS] PDF Certifications include Claude Certified Developer - Foundations')

# 2. DOCX Verification
doc = docx.Document('optimized_resume/Varun_Karanda_Resume_Optimized.docx')
docx_text = '\n'.join([p.text for p in doc.paragraphs])
docx_tables_text = '\n'.join([cell.text for tbl in doc.tables for row in tbl.rows for cell in row.cells])

assert expected_head_seq in docx_text, 'Headline in DOCX missing exact sequence'
assert expected_se2_lead in docx_text, 'SE2 bullet missing in DOCX'
assert '35M+ citizens and departmental employees' in docx_text, 'Project 1 in DOCX missing departmental employees'
assert 'Implemented high-throughput, multi-step application workflows' in docx_text, 'Project 1 in DOCX missing Implemented'
assert 'Delivered a multi-category marketplace platform' in docx_text, 'RecSperts in DOCX missing bullet 1'
assert 'Constructed reusable UI components and analytics dashboards for provider insights' in docx_text, 'RecSperts in DOCX missing bullet 2'
assert 'Implemented hash-based Redis caching and AWS S3 storage strategies, eliminating redundant document generation' in docx_text, 'Updated PDF & Certificate project text missing from DOCX'
assert 'Claude Certified Developer - Foundations' in docx_text, 'Claude Certified Developer - Foundations missing from DOCX'
assert 'Architected' not in (docx_text + docx_tables_text), 'Architected found in DOCX'
assert 'Google Antigravity (CLI)' in docx_tables_text, 'Google Antigravity (CLI) missing from DOCX skills'
for sk in emerging_skills:
    assert sk in docx_tables_text, f'{sk} missing from DOCX skills'
print('[PASS] DOCX verified: SE2 Option 1B, Implemented, departmental employees, AI & Emerging Technologies, zero "Architected"')

# DOCX Summary Bold Check
p_summary = [p for p in doc.paragraphs if 'Senior Frontend Engineer with' in p.text][0]
sum_bold_runs = [r.text for r in p_summary.runs if r.bold]
assert 'Senior Frontend Engineer' in sum_bold_runs, 'Senior Frontend Engineer not bolded in summary'
assert '5+ years of experience' in sum_bold_runs, '5+ years of experience not bolded in summary'
assert 'React.js, JavaScript (ES6+), and TypeScript' in sum_bold_runs, 'Stack not bolded in summary'
assert 'state-scale e-governance platform serving 35M+ citizens' in sum_bold_runs, 'Platform scale not bolded in summary'
assert '150+ REST API integrations' in sum_bold_runs, '150+ APIs not bolded in summary'
assert 'leading feature delivery, mentoring frontend developers' in sum_bold_runs, 'Leadership not bolded in summary'
assert 'optimizing application performance' in sum_bold_runs, 'Performance not bolded in summary'
assert 'AI-native engineering practices' in sum_bold_runs, 'AI-native engineering practices not bolded in summary'
assert 'Claude Code, OpenAI Codex, and Google Antigravity' in sum_bold_runs, 'AI tools not bolded in summary'
assert 'AI-native engineering practices' in p1.replace('\n', ' '), '"AI-native engineering practices" not found in PDF summary'
assert 'AI-native engineering practices' in docx_text, '"AI-native engineering practices" not found in DOCX summary'
print('[PASS] DOCX Summary user-specified bolding and updated summary verified')

# DOCX Education Bold Check
edu_tbl = doc.tables[-1]
deg_p = edu_tbl.rows[0].cells[0].paragraphs[0]
uni_p = edu_tbl.rows[0].cells[0].paragraphs[1]
col_p = edu_tbl.rows[0].cells[0].paragraphs[2]
assert deg_p.runs[0].bold == True, 'B.Tech must be bold'
assert uni_p.runs[0].bold == True, 'CUSAT must be bold'
assert col_p.runs[0].bold == False, 'College must be regular'
print('[PASS] DOCX Education bolding verified (B.Tech: Bold, CUSAT: Bold, College: Regular)')

print('\nALL VERIFICATION CHECKS PASSED SUCCESSFULLY!')
