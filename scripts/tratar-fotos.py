# Rampas copiadas da DIRETRIZ-HelenoAr.md secao 5.3 (nao reescrever).
import numpy as np, sys, os
from PIL import Image, ImageOps, ImageFilter
def ramp(a, stops):
    out = np.zeros(a.shape + (3,)); xs = [s[0] for s in stops]
    for c in range(3): out[..., c] = np.interp(a, xs, [s[1][c] for s in stops])
    return out
GRAF = np.array([28, 28, 28.])
def PB(): return [(0,(16,16,16)), (0.5,(118,118,116)), (1,(240,238,234))]
def DUO(C): C=np.array(C,float); return [(0,tuple(C*0.08+6)), (0.45,tuple(C*0.37)), (0.8,tuple(C)), (1,tuple(C+(255-C)*0.75))]
def DUO_FINAL(L, C): return 0.5*ramp(L, DUO(C)) + 0.5*ramp(L, PB())  # intensidade 50%, obrigatoria
def MANCHA(C): C=np.array(C,float); return [(0,tuple(GRAF)), (0.45,tuple(C*0.34)), (0.8,tuple(C)), (1,tuple(C+(255-C)*0.72))]
MARCAS={'helenoar':(191,197,102),'corpo':(219,112,130),'lab':(113,156,220)}
rng=np.random.default_rng(7)
def grao(arr):
    h,w=arr.shape[:2]
    n=rng.normal(0,9,(h//2+1,w//2+1)).astype(np.float32)
    n=np.array(Image.fromarray(n).resize((w,h),Image.BILINEAR))
    return np.clip(arr+n[...,None],0,255)
def lum(path,maxw):
    im=Image.open(path).convert('L')
    if im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    im=ImageOps.autocontrast(im,cutoff=1)
    return np.asarray(im,dtype=np.float64)/255.0
def salvar(arr,out): Image.fromarray(grao(arr).astype(np.uint8)).save(out,quality=86)
def foto(path,outbase,marca='helenoar',maxw=1600):
    L=lum(path,maxw)
    salvar(ramp(L,PB()),outbase+'_pb.jpg')
    salvar(DUO_FINAL(L,MARCAS[marca]),outbase+'_duo.jpg')
def mancha(out,w,h,cx,cy,rx,ry,marca='helenoar',pico=0.86,blur=0.18):
    yy,xx=np.mgrid[0:h,0:w]
    f=np.exp(-(((xx-cx)/rx)**2+((yy-cy)/ry)**2))
    # forma organica: soma de dois blobs deslocados
    f=f+0.55*np.exp(-(((xx-cx-rx*0.6)/(rx*0.7))**2+((yy-cy+ry*0.5)/(ry*0.6))**2))
    f=f/f.max()
    img=Image.fromarray((f*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(min(w,h)*blur*0.2))
    f=np.asarray(img,dtype=np.float64)/255.0*pico
    salvar(ramp(f,MANCHA(MARCAS[marca])),out)
def grain_tile(out,size=256):
    n=rng.normal(0,9,(size//2,size//2)).astype(np.float32)
    n=np.array(Image.fromarray(n).resize((size,size),Image.BILINEAR))
    Image.fromarray(np.clip(128+n,0,255).astype(np.uint8)).save(out)
def figura(path, maskpath, out, modo='pb', marca='helenoar', maxw=1600):
    """Figura recortada (PNG com transparencia), com a mesma rampa e o mesmo grao da foto."""
    L=lum(path,maxw)
    arr = ramp(L,PB()) if modo=='pb' else DUO_FINAL(L,MARCAS[marca])
    arr = grao(arr).astype(np.uint8)
    m = Image.open(maskpath).convert('L').resize((arr.shape[1],arr.shape[0]),Image.BILINEAR)
    rgba = np.dstack([arr, np.asarray(m)])
    Image.fromarray(rgba,'RGBA').save(out)

def figura_com_rastro(path, maskpath, out, modo='duo', marca='helenoar', maxw=1600, limiar=0.10, faixa=0.30):
    """Figura recortada que mantem o borrao de movimento: soma a mascara da pessoa
    com uma chave de luminancia (o fundo e escuro, o rastro e claro)."""
    L=lum(path,maxw)
    arr = ramp(L,PB()) if modo=='pb' else DUO_FINAL(L,MARCAS[marca])
    arr = grao(arr).astype(np.uint8)
    m = np.asarray(Image.open(maskpath).convert('L').resize((arr.shape[1],arr.shape[0]),Image.BILINEAR),dtype=np.float64)/255
    chave = np.clip((L-limiar)/faixa,0,1)
    chave = np.asarray(Image.fromarray((chave*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)),dtype=np.float64)/255
    # a chave so vale perto do corpo (e um pouco para a esquerda, onde fica o rastro),
    # para nao pegar a marca d'agua do fotografo nem outras luzes do palco
    ys, xs = np.where(m > 0.5)
    h, w = m.shape
    x0 = max(0, int(xs.min() - 0.15 * w)); y0 = max(0, int(ys.min() - 0.05 * h))
    perto = np.zeros_like(chave); perto[y0:, x0:int(xs.max()) + 1] = 1
    perto = np.asarray(Image.fromarray((perto * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(20)), dtype=np.float64) / 255
    a = np.maximum(m, chave * perto)
    Image.fromarray(np.dstack([arr,(a*255).astype(np.uint8)]),'RGBA').save(out)

# ---------------------------------------------------------------------------
# Site: gera as fotos tratadas usadas pelos componentes.
# Rodar de dentro de scripts/:  python3 tratar-fotos.py
# Depende de numpy e Pillow. As rampas acima sao copia da DIRETRIZ-HelenoAr.md §5.3.
# ---------------------------------------------------------------------------
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PUB = RAIZ / 'public'
OUT = PUB / 'tratadas'
MARCA = PUB / 'marca'
ABERTURA = {'gerundio': '04.jpg'}  # foto da abertura da obra (aprovada na prancha); padrao: cover.jpg

def tratar(src, dst, modo, maxw=1600):
    L = lum(str(src), maxw)
    arr = ramp(L, PB()) if modo == 'pb' else DUO_FINAL(L, MARCAS['helenoar'])
    dst.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(grao(arr).astype(np.uint8)).save(dst, quality=82)

def main():
    obras = json.loads((RAIZ / 'data' / 'portfolio.json').read_text())
    for o in obras:
        pasta = PUB / 'portfolio' / o['slug']
        capa = pasta / 'cover.jpg'
        tratar(capa, OUT / o['slug'] / 'capa-pb.jpg', 'pb', 1200)
        tratar(capa, OUT / o['slug'] / 'capa-duo.jpg', 'duo', 1200)
        tratar(pasta / ABERTURA.get(o['slug'], 'cover.jpg'), OUT / o['slug'] / 'abertura.jpg', 'duo')
        for i, nome in enumerate(['cover.jpg'] + o['photos']):
            tratar(pasta / nome, OUT / o['slug'] / nome, 'pb' if i % 2 == 0 else 'duo')
        print('obra', o['slug'])
    tratar(PUB / 'cover-photo.jpg', OUT / 'retrato-pb.jpg', 'pb')
    tratar(PUB / 'portfolio' / 'gerundio' / '08.jpg', OUT / 'videos' / 'gerundio-terca-aberta.jpg', 'pb')
    fig = OUT / 'inicio-figura.png'
    figura_com_rastro(str(PUB / 'portfolio' / 'gerundio' / '09.jpg'), str(RAIZ / 'scripts' / 'mascaras' / 'gerundio-09.png'), str(fig), 'duo')
    Image.open(fig).save(OUT / 'inicio-figura.webp', quality=86); fig.unlink()
    MARCA.mkdir(parents=True, exist_ok=True)
    grain_tile(str(MARCA / 'grao.png'))
    mancha(str(MARCA / 'mancha-topo.jpg'), 1440, 900, 1050, -40, 760, 380)
    mancha(str(MARCA / 'mancha-baixo.jpg'), 1440, 900, 300, 960, 820, 420)
    mancha(str(MARCA / 'mancha-esq.jpg'), 1440, 900, -80, 420, 640, 520)
    mancha(str(MARCA / 'mancha-dir.jpg'), 1440, 900, 1380, 600, 700, 480)
    print('ok')

if __name__ == '__main__':
    main()
