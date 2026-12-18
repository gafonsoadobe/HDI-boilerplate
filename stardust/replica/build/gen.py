# Builds stardust/prototypes/index-proposed.html — clean re-authored markup, content verbatim from the capture.
import html, csv, re, sys
R = 'stardust/replica/build/'
A = 'assets/hdi'
def up(p): return A + p if p.startswith('/uploads') else p
banners = [l.rstrip('\n').split('\t') for l in open('stardust/.work/banners.tsv', encoding='utf-8')]
products = [
 ('https://www.hdiseguros.com.br/produtos/automovel','Automóvel','Seguro ideal para seu carro.','/uploads/produtos/categorias/auto-color-19-07-2018-15-56.svg','Automóvel'),
 ('https://www.hdiseguros.com.br/produtos/residencia','Residência','Segurança para o seu lar!','/uploads/produtos/categorias/icone-03-08-2018-13-00.svg','Ícone: Residência'),
 ('https://www.hdiseguros.com.br/produtos/vida','Vida','Proteção para o seu time!','/uploads/produtos/categorias/seguro-vida-20-11-2020-13-57.svg','Vida'),
 ('https://www.hdiseguros.com.br/produtos/moto','Moto','Proteção contra imprevistos.','/uploads/produtos/categorias/icone-03-08-2018-14-27.svg','Ícone: Moto'),
 ('https://www.hdiseguros.com.br/produtos/marine','Marine','Cargas e meio ambiente protegidos.','/uploads/produtos/categorias/marine-28-11-2022-11-37.svg','Marine'),
 ('https://www.hdiseguros.com.br/produtos/empresarial','Empresarial','Soluções para o seu negócio.','/uploads/produtos/categorias/icone-24-07-2018-18-38.svg','Ícone: Empresa'),
 ('https://www.hdiseguros.com.br/produtos/imobiliario-empresarial','Imobiliário Empresarial','O seguro perfeito para proteger o imóvel','/uploads/produtos/categorias/hdi-imobiliario-empresarial-23-04-2024-11-09-15-07-2024-18-05.svg','Imobiliário Empresarial'),
 ('https://www.hdiseguros.com.br/produtos/imobiliario-residencial','Imobiliário Residencial','O seguro perfeito para proteger o imóvel','/uploads/produtos/categorias/hdi-imobiliario-residencial-23-04-2024-11-19-15-07-2024-18-30.svg','Imobiliário Residencial'),
 ('https://www.hdiseguros.com.br/produtos/frota','Frota','Ideal para veículos de empresa.','/uploads/produtos/categorias/seguro-frota-01-08-03-2021-11-32-12-03-2021-14-37.svg','Frota'),
 ('https://www.hdiseguros.com.br/produtos/condominio','Condomínio','Seu patrimônio protegido.','/uploads/produtos/categorias/icone-condominio-19-10-2020-17-03.svg','Condomínio'),
 ('https://www.hdiseguros.com.br/produtos/rural','Rural','Proteção agrícola.','/uploads/produtos/categorias/penhor-rural-09-11-2021-10-25.svg','Rural'),
 ('https://www.hdiseguros.com.br/produtos/rd-equipamentos','RD Equipamentos','Seguro ideal para os seus aparelhos.','/uploads/produtos/categorias/rd-icone-modelo-1-24-03-2023-15-59.svg','ícone de casa com painel solar'),
 ('https://www.hdiseguros.com.br/produtos/canal-afinidades','Canal Afinidades','Proteção na medida certa para você e seu patrimônio.','/uploads/produtos/categorias/grupo-21558-26-02-2025-09-53.png','Canal Afinidades'),
 ('https://www.hdiseguros.com.br/produtos/habitacional','Habitacional','Proteção para sua Vida e seu Imóvel.','/uploads/produtos/categorias/habitacional-26-02-2025-09-10.png','Habitacional'),
]
e = html.escape
CUR = ' aria-current="true"'
ACT = ' class="slick-active"'
slides = '\n'.join(
 f'''      <li class="hero__slide{' slick-current slick-active' if i == 0 else ''}"><a href="{e(h)}"{f' class="{c}"' if c else ''} title="{e(t)}"><picture><source media="(max-width: 768px)" srcset="{up(m)}"><img src="{up(d)}" alt="{e(alt)}"{'' if i == 0 else ' loading="lazy"'}></picture></a></li>'''
 for i, (h, c, t, m, d, alt) in enumerate(banners))
dots = '\n'.join(f'      <li{ACT if i == 0 else ""}><button type="button" aria-label="{i+1} of {len(banners)}"{CUR if i == 0 else ""}>{i+1}</button></li>' for i in range(len(banners)))
prods = '\n'.join(f'''        <li class="product">
          <a class="product__icon" href="{h}"><img src="{up(src)}" alt="{e(alt)}"></a>
          <h4><a href="{h}">{e(t)}</a></h4>
          <p><a href="{h}">{e(d)}</a></p>
          <a class="product__link" href="{h}">Saiba mais</a>
        </li>''' for h, t, d, src, alt in products)
nav = open(R + 'navbox.html', encoding='utf-8').read().strip()
tpl = open(R + 'index.tpl.html', encoding='utf-8').read()
out = tpl.replace('{{SLIDES}}', slides).replace('{{DOTS}}', dots).replace('{{PRODUCTS}}', prods).replace('{{NAVBOX}}', nav)
open('stardust/prototypes/index-proposed.html', 'w', encoding='utf-8').write(out)
print('ok', len(out))
