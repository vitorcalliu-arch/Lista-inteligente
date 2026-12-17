from playwright.sync_api import sync_playwright
K='lista-inteligente:v1';GOOD='{"lists":[{"id":"a","name":"Antiga","budget":0,"items":[]}],"quotes":[]}'
with sync_playwright() as p:
    b=p.chromium.launch()
    def open_with(raw,init=None):
        c=b.new_context();g=c.new_page();g.goto('http://localhost:4173/');g.evaluate("([k,v])=>localStorage.setItem(k,v)",[K,raw])
        if init:g.add_init_script(init)
        g.reload();g.wait_for_timeout(400);return g
    get=lambda g:g.evaluate("k=>localStorage.getItem(k)",K)
    assert get(open_with('{quebrado'))=='{quebrado';print('corrompido preservado')
    g=open_with(GOOD,"const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.includes('antes'))throw 1;s.call(this,k,v)}")
    assert 'Antiga' in get(g);print('cota: dados preservados');b.close()
