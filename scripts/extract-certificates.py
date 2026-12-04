"""Render certificate PDFs/PNG to web previews and dump their text for metadata."""
import pathlib
import pymupdf

SRC = pathlib.Path('/tmp/arena-coding-uploads')
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'certificates'
OUT.mkdir(parents=True, exist_ok=True)

MAP = {
    'learnvern _C_language_certificate.png': 'learnvern-c-language',
    'NVIDIA_Structured Cabling for AI Factories.pdf': 'nvidia-structured-cabling',
    'Back_end_Web_Development_Training_Certificate_of_Completion_from_Internshala.pdf': 'internshala-backend',
    'Mentorship_Program_form _Launched_Global.pdf': 'launched-global-mentorship',
    'Front_end_Web_Development_Training_Certificate_of_Completion_From_Internshala.pdf': 'internshala-frontend',
    'Devops_Partition_certificate_From_Amrita_University.pdf': 'amrita-devops',
    'node js certificatefrom_infosys.pdf': 'infosys-nodejs',
    'react js certificate_from_infosys.pdf': 'infosys-reactjs',
}

for fname, slug in MAP.items():
    path = SRC / fname
    if not path.exists():
        print('MISSING', fname)
        continue
    if path.suffix.lower() == '.png':
        doc = pymupdf.open(path)  # pymupdf opens images as 1-page docs
        page = doc[0]
        text = page.get_text() or '(image-only certificate)'
        zoom = 1600 / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        pix.save(OUT / f'{slug}.png')
        print(f'===== {slug} (png) =====')
        print(text.strip()[:600])
    else:
        doc = pymupdf.open(path)
        page = doc[0]
        text = page.get_text()
        zoom = 1400 / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        pix.save(OUT / f'{slug}.png')
        # keep the original PDF for "open original"
        (OUT / f'{slug}.pdf').write_bytes(path.read_bytes())
        print(f'===== {slug} (pdf, {len(doc)} pages) =====')
        print(text.strip()[:900])
    doc.close()
print('DONE')
