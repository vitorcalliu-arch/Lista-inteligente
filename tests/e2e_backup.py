import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();K='lista-inteligente:v1';U='http://localhost:4173/'
    btn=lambda n:g.get_by_role('button',name=n,exact=True).click();data=lambda:json.loads(g.evaluate("k=>localStorage.getItem(k)",K))
    g.goto(U);g.locator('nav button').nth(1).click();g.get_by_label('Nome da lista').fill('Backup');btn('Criar lista');btn('Ajustes e backup')
    with g.expect_download() as d:btn('Exportar backup')
    f=d.value.path();g.evaluate("k=>localStorage.removeItem(k)",K);g.reload();btn('Ajustes e backup')
    g.locator('input[type=file]').set_input_files(f);btn('Confirmar');g.wait_for_timeout(200);assert data()['lists'][0]['name']=='Backup'
    btn('Desfazer restauração');g.wait_for_timeout(200);assert data()['lists']==[];print('backup e desfazer ok')
    g.locator('input[type=file]').set_input_files({'name':'x.json','mimeType':'application/json','buffer':b'{"a":1}'});g.get_by_role('alert').wait_for();print('arquivo inválido recusado')
    g.evaluate("k=>localStorage.setItem(k,'{quebrado')",K);g.reload();g.on('dialog',lambda x:x.accept())
    g.locator('input[type=file]').set_input_files(f);g.get_by_label('Ajustes e backup').wait_for();assert data()['lists'][0]['name']=='Backup';print('recuperação ok');b.close()
