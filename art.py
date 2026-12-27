import base64
from playwright.sync_api import sync_playwright
from fontTools.ttLib import TTCollection
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
c=TTCollection('/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc');f=[x for x in c.fonts if 'KR' in x['name'].getDebugName(1)][0]
gs=f.getGlyphSet();n=f.getBestCmap()[ord('템')];p=SVGPathPen(gs);gs[n].draw(p);b=BoundsPen(gs);gs[n].draw(b);x0,y0,x1,y1=b.bounds;k=44/max(x1-x0,y1-y0)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#d7000f"/><path fill="#ffffff" transform="translate({32-k*(x0+x1)/2:.2f} {32+k*(y0+y1)/2:.2f}) scale({k:.5f} {-k:.5f})" d="{p.getCommands()}"/></svg>'
open('assets/favicon.svg','w').write(svg)
num=base64.b64encode(open('num.woff2','rb').read()).decode()
og=f'''<style>@font-face{{font-family:Num;src:url(data:font/woff2;base64,{num})}}*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:#d7000f;color:#fff;font-family:"Noto Sans CJK KR";font-weight:900;padding:58px 64px;position:relative}}
.b{{display:inline-block;background:#161616;color:#ffc933;font-size:40px;line-height:1;padding:14px 18px 18px}}h1{{font-size:88px;letter-spacing:-.05em;line-height:1.2;margin-top:34px;white-space:nowrap;font-weight:900}}
.r{{position:absolute;left:0;right:0;bottom:0;background:#161616;color:#fff;height:270px;padding:0 64px;display:flex;justify-content:space-between;align-items:center;font-size:40px;font-weight:700}}
.r p{{line-height:1.45}}.r b{{color:#ffc933;font-weight:900}}.r strong{{font:200px/1 Num;color:#ffc933}}</style><span class="b">차이나템</span><h1>중국 여행하고 비행기값 벌기!</h1><div class="r"><p>DJI 카메라, 샤오미 폰·워치<br><b>오늘 환율로 비교해 드려요</b></p><p>최대 <strong>60</strong>만원대 이득</p></div>'''
with sync_playwright() as q:
    br=q.chromium.launch();g=br.new_page(viewport={'width':1200,'height':630});g.set_content(og);g.wait_for_timeout(500);g.screenshot(path='assets/og.png')
    g=br.new_page(viewport={'width':180,'height':180});g.set_content('<style>*{margin:0}svg{display:block;width:180px}</style>'+svg);g.screenshot(path='assets/apple-touch-icon.png');br.close()
