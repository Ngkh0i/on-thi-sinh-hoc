"""Collect the illustrations and target links for quick study. Run next to cap-nhat-hoc-lieu.py."""
import re
import json
from pathlib import Path
from lxml import html
root=Path(__file__).resolve().parents[1]
assets=root/'web-assets'
animated={'vn03':4,'vn05':6,'vn08':6,'vsv-ch-02-03':2,'vsv-ch-07':6,'vsv-ch-08':1,'shpt-ch-03':5,'shpt-ch-05':3,'shpt-ch-07':1}
art, targets={},{}
for f in sorted(root.glob('*/chuong/*.html')):
    if '-luyen' in f.name:
        continue
    text=f.read_text(encoding='utf-8')
    dom=html.fromstring(text)
    code=f.stem
    chapter=dom.xpath('//*[@data-story]/ancestor::section[@class="chapter-subsection"][1]')[0]
    anchor=code+'-muc-'+str(animated[code]) if code in animated else chapter.get('id')
    assert dom.get_element_by_id(anchor) is not None
    assert dom.get_element_by_id(anchor+'-trac-nghiem') is not None
    targets[code]=anchor
    if code in animated:
        continue
    frames=re.findall(r'<div class="story-image">(.+?)</div>',text,flags=re.S)
    assert len(frames)==3 and all(f.startswith('<svg') and '<script' not in f and '<foreignObject' not in f for f in frames)
    art[code]=frames
assert len(art)==25 and len(targets)==34
def dump(o):
    return json.dumps(o,ensure_ascii=False,separators=(',',':'))
(assets/'cac-khung.js').write_bytes(('window.SinhAnh='+dump(art)+';\n').encode())
(assets/'moc-canh.js').write_bytes(('window.SinhMoc='+dump(targets)+';\n').encode())
print(len(art), len(targets))

