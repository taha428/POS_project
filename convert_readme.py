#!/usr/bin/env python3
"""Convert README.md to Word document (.docx)"""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
import re

# Read README.md
with open('README.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Create a Document
doc = Document()

# Parse markdown and add to document
lines = content.split('\n')
i = 0
while i < len(lines):
    line = lines[i].strip()
    
    # Headings
    if line.startswith('# '):
        heading = line[2:].strip()
        p = doc.add_heading(heading, level=1)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    elif line.startswith('## '):
        heading = line[3:].strip()
        doc.add_heading(heading, level=2)
    elif line.startswith('### '):
        heading = line[4:].strip()
        doc.add_heading(heading, level=3)
    elif line.startswith('#### '):
        heading = line[5:].strip()
        doc.add_heading(heading, level=4)
    
    # Bullet points
    elif line.startswith('- '):
        text = line[2:].strip()
        p = doc.add_paragraph(text, style='List Bullet')
    
    # Code blocks
    elif line.startswith('```'):
        # Collect code block
        code_lines = []
        i += 1
        while i < len(lines) and not lines[i].strip().startswith('```'):
            code_lines.append(lines[i])
            i += 1
        code = '\n'.join(code_lines)
        p = doc.add_paragraph(code, style='List Number')
        p.style = 'Normal'
        for run in p.runs:
            run.font.name = 'Courier New'
            run.font.size = Pt(10)
    
    # Bold text patterns
    elif '**' in line:
        p = doc.add_paragraph()
        parts = re.split(r'\*\*(.*?)\*\*', line)
        for j, part in enumerate(parts):
            if j % 2 == 1:  # Bold part
                run = p.add_run(part)
                run.bold = True
            else:
                p.add_run(part)
    
    # Regular paragraphs
    elif line and not line.startswith('```'):
        doc.add_paragraph(line)
    
    # Empty line
    elif not line:
        doc.add_paragraph()
    
    i += 1

# Save document
doc.save('README.docx')
print("✓ README.md converted to README.docx successfully!")
