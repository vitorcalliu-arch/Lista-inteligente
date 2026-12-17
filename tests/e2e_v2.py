import json
from playwright.sync_api import sync_playwright
old={"quotes":[],"lists":[{"id":"a","name":"Antiga","budget":2000,"done":"2026-11-10T12:00:00Z","items":[{"id":"i","name":"Café","q":1000,"unit":"un","price":1500,"cat":"Mercearia","bought":True}]}]}
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':740});g=c.new_page();errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
    U='http://localhost:4173/';g.goto(U);g.evaluate("d=>localStorage.setItem('lista-inteligente:v1',d)",json.dumps(old));g.reload()
    btn=lambda n:g.get_by_role('button',name=n,exact=True).click();nav=lambda n:g.locator('nav button').nth(n).click();data=lambda:json.loads(g.evaluate("localStorage.getItem('lista-inteligente:v1')"))
    assert data()['lists'][0]['name']=='Antiga' and data()['log'][0]['price']==1500;print('migração ok')
    nav(1);g.get_by_label('Nome da lista').fill('Semana');g.get_by_label('Orçamento (opcional)').fill('50');btn('Criar lista')
    g.get_by_label('Produto').fill('Café');g.get_by_label('Preço por unidade (R$)').fill('17');btn('Adicionar');btn('Favoritar Café');btn('+ Café');assert len(data()['lists'][0]['items'])==2;print('favoritos ok')
    btn('Salvar como modelo');btn('Voltar');btn('Usar');assert len(data()['lists'])==3;print('modelos ok')
    btn('Modo mercado');g.locator('button[aria-pressed=false]').first.click();assert g.locator('footer').inner_text().count('17,00')==1 and '33,00' in g.locator('footer').inner_text()
    assert g.evaluate('document.documentElement.scrollWidth')<=360;g.screenshot(path='/tmp/m.png');btn('Sair');print('mercado ok')
    btn('Compartilhar') if False else None
    g.evaluate("navigator.share=undefined");g.get_by_role('button',name='Compartilhar').click();link=g.get_by_label('Link da lista').input_value()
    o=b.new_page();o.goto(link);o.get_by_role('button',name='Confirmar').click();d=json.loads(o.evaluate("localStorage.getItem('lista-inteligente:v1')"));assert len(d['lists'])==1 and len(d['lists'][0]['items'])==2
    o.goto(U+'#l=lixo');o.get_by_text('inválido').wait_for();print('compartilhar ok')
    nav(2);btn('Preços');g.locator('summary').click();assert g.get_by_text('+R$').is_visible();print('histórico ok')
    g.set_viewport_size({'width':1280,'height':800})
    for i in range(5):
        nav(i);assert g.evaluate('document.documentElement.scrollWidth')<=1280
    print('erros',errs);b.close()
