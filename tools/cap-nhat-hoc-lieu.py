"""Rebuild the browser's offline reference from the four public learning pages."""
from pathlib import Path
import base64, json, gzip, re
from lxml import html
from collections import Counter


root = Path(__file__).resolve().parents[1]
slugs=['vi-sinh-vat','sinh-hoc-te-bao','sinh-hoc-phan-tu-di-truyen']
def parse(name):
    return html.fromstring((root/name).read_text(encoding='utf8'))
def txt(node):
    return ' '.join(' '.join(node.itertext()).split())
def markup(node):
    return html.tostring(node,encoding='unicode',with_tail=False).replace('viewbox=', 'viewBox=')

atlas=parse('kho-nen.html')
concepts={e.get('id'):e for e in atlas.xpath('//article[@class="atlas-card"]')}
data={'lessons':{},'rows':[]}
counts=Counter()
links={}
def fix(dom,slug):
    for e in dom.iter():
        assert not any(attr.lower().startswith('on') for attr in e.attrib)
        assert e.tag not in ('script','object','iframe','style','embed')
        if e.get('id'):del e.attrib['id']
    for link in dom.xpath('.//a[@href]'):
        h=link.get('href')
        if h.startswith(('#','../kho-nen.html')):
            key=h.split('#')[-1]; assert key in concepts,key
            link.set('data-tn-key',key)
            link.set('href','#'+key)
        elif h.startswith('chuong/'):
            assert slug and re.fullmatch('chuong/[a-z0-9-]+[.]html#[a-zA-Z0-9_-]+',h),h
            url,hash=(slug+'/'+h).split('#')
            links.setdefault(url,set()).add(hash)
            link.set('href',slug+'/'+h)
        else:
            assert h.startswith('https://')
            link.set('target','_blank');link.set('rel','noopener noreferrer')
def add(kind,slug,chapter,title,body,**more):
    counts[kind]+=1
    data['rows'].append({'kind':kind,'slug':slug,'chapter':chapter,'title':title,'body':body,**more})

for slug in slugs:
    doc=parse(slug+'/so-tay.html')
    for sec in doc.xpath('//section[@class="lookup-chapter"]'):
        key=sec.get('id')
        data['lessons'][key]=dict(title=sec[0].text_content(),intro=sec[1].text_content(),slug=slug,url=slug+'/chuong/'+key[4:]+'.html')
        for item in sec.xpath('.//li[@class="lookup-entry"]'):
            fix(item,slug)
            counts['terms']+=len(item.xpath('.//details[@class="notebook-term"]'))
            counts['formulas']+=len(item.xpath('.//details[@class="formula-card"]'))
            item.tag='div';item.set('class','tn-entry')
            title=item[0].text_content()
            add('bai',slug,key,title,markup(item),calc=item.get('data-formula')=='1')
    for table in doc.xpath('//div[@class="notebook-tables"]/section'):
        fix(table,slug)
        add('bang',slug,'',table[0].text_content(),markup(table))
    for word in doc.xpath('//*[@class="vocab-index"]//li'):
        add('tu',slug,'',word[0].text_content(),word[1].text_content())
for key,card in concepts.items():
    fix(card,'')
    add('nen','','',card.xpath('.//h2')[0].text_content(),markup(card),key=key,group=card[0][0].text_content())
for key,cls in [('sources','atlas-sources'),('paths','atlas-paths')]:
    block=atlas.xpath('//*[@class="'+cls+'"]')[0];fix(block,'')
    data[key]=markup(block)
missing=[]
for url,hashes in links.items():
    ids=set(re.findall(r'\bid="([^"]+)"',(root/url).read_text(encoding='utf8')))
    missing.extend([(url,h) for h in hashes-ids])
print(counts,'lessons',len(data['lessons']),'links',sum(map(len,links.values())),'missing',len(missing),missing[:6])
assert not missing and counts['bai'] and counts['terms'] and counts['nen']
binary=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode('utf8')
compressed=base64.b64encode(gzip.compress(binary,mtime=0)).decode('ascii')
print(len(binary),len(compressed))
new_data=('/* Generated from kho-nen.html and three so-tay.html pages. */\nwindow.traNhanhData="'+compressed+'";\n')

from pathlib import Path
from lxml import html as h

catalog={}
for slug in ['sinh-hoc-te-bao','vi-sinh-vat','sinh-hoc-phan-tu-di-truyen']:
 items=[]
 for li in h.fromstring((root/slug/'theo-chuong.html').read_text(encoding='utf8')).xpath('//ol[@class="chapter-list"]/li'):
  a=li.find('a')
  f=root/slug/a.get('href').split('#')[0]
  x=h.fromstring(f.read_text(encoding='utf8'))
  name=a.text_content()
  def first(path):
   return next(iter(x.xpath(path)),None)
  subs=[[' '.join(i.find('h3').text_content().split()).split(' (')[0],i.get('id')] for i in x.xpath('//*[@class="chapter-subsection"]')]
  print(f.stem,len(subs),name,first('//*[@data-story]/@id'),first('//*[@class="chapter-overview"]/@id'),first('//*[@data-notebook]/@data-notebook'))
  items.append([f.stem,name,first('//*[@data-story]/@id'),subs,first('//*[@class="chapter-overview"]/@id')])
 catalog[slug]=items


assert sum(map(len, catalog.values())) == len(data['lessons'])
reference_text=' '.join(r['body'] for r in data['rows'] if r['kind']=='bai')
for chapters in catalog.values():
    for code, title, story, parts, overview in chapters:
        assert story and parts and overview, code
        assert all('#'+anchor+'-chot"' in reference_text for _, anchor in parts), code
desk = root / 'web-assets' / 'ban-hoc.js'
source = desk.read_text(encoding='utf8')
record = 'const catalog=' + json.dumps(catalog, ensure_ascii=False, separators=(',', ':')) + ';'
updated, count = re.subn(r'^const catalog=.*?;$',lambda m: record,source,flags=re.MULTILINE)
assert count == 1, 'Mục lục phải có duy nhất một khai báo.'
desk.write_bytes(updated.encode('utf-8'))

(root/'web-assets/tra-nhanh-data.js').write_bytes(new_data.replace('\n','\r\n').encode('utf8'))

from pathlib import Path
from lxml import html
import json,urllib.parse as u

# Maintain links between the three learning modes and the step-by-step activities.
dom=html.fromstring((root/'index.html').read_text(encoding='utf-8'))
rows=[]
for a in dom.xpath('//*[@data-lib-item]/a'):
 url=u.urlsplit(a.get('href'))
 path=root/url.path
 assert 'id="'+url.fragment+'"' in path.read_text(encoding='utf8')
 rows.append([path.stem,url.fragment,a.text_content().strip()])
assert len(rows)==73
(root/'web-assets/muc-qua-trinh.js').write_bytes(('window.MucQuaTrinh='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n').encode())

