from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740});errs=[];g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('http://localhost:4173');nav=lambda n:g.locator('nav button').nth(n).click();btn=lambda n:g.get_by_role('button',name=n,exact=True).click()
    nav(1);g.get_by_label('Nome da lista').fill('Feira');g.get_by_label('Orçamento (opcional)').fill('10,00');btn('Criar lista')
    g.get_by_label('Produto').fill('Arroz');g.get_by_label('Preço por unidade (R$)').fill('8,50');btn('Adicionar');g.get_by_role('checkbox').check()
    assert g.get_by_text('80% ou mais').is_visible();g.reload();nav(1);g.get_by_role('button',name='Feira').click();assert g.get_by_role('checkbox').is_checked()
    btn('Finalizar compra');btn('Confirmar');nav(3);assert g.get_by_text('Feira').is_visible()
    nav(2);btn('Comparar')
    for s,v in(('A','5,00'),('B','6,50')):
        g.get_by_label('Produto').fill('Leite');g.get_by_label('Mercado ou marca').fill(s);g.get_by_label('Preço por unidade (R$)').fill(v);btn('Registrar preço')
    assert g.get_by_text('a mais (30%)').is_visible()
    for i in range(5):
        nav(i);assert g.evaluate('document.documentElement.scrollWidth')<=360,i
    nav(0);g.screenshot(path='/tmp/s.png');print('fluxos OK',errs);b.close()
