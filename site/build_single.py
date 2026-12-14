import re, pathlib
S = pathlib.Path(__file__).resolve().parent
R = lambda p: (S / p).read_text()

def prefix_css(css, pre):
    out, i, n = [], 0, len(css)
    def parse(block):
        res, j = [], 0
        while j < len(block):
            k = block.find('{', j)
            if k < 0: res.append(block[j:]); break
            sel = block[j:k]
            depth, m = 1, k + 1
            while depth:
                if block[m] == '{': depth += 1
                elif block[m] == '}': depth -= 1
                m += 1
            body = block[k + 1:m - 1]
            s = sel.strip()
            if s.startswith('@media') or s.startswith('@supports'):
                res.append(sel + '{' + parse(body) + '}')
            elif s.startswith('@'):
                res.append(sel + '{' + body + '}')
            else:
                lead = sel[:len(sel) - len(sel.lstrip())]
                parts = [p.strip() for p in s.split(',')]
                res.append(lead + ', '.join(pre + ' ' + p for p in parts) + ' {' + body + '}')
            j = m
        return ''.join(res)
    return parse(css)

def parts(html):
    style = re.search(r'<style>(.*?)</style>', html, re.S).group(1)
    main = re.search(r'(<main.*?</main>)', html, re.S).group(1)
    foot = re.search(r'(<footer.*?</footer>)', html, re.S).group(1)
    header = re.search(r'(<header.*?</header>)', html, re.S).group(1)
    head = html[:html.index('<style>')]
    return head, style, header, main, foot

ih, istyle, iheader, imain, ifoot = parts(R('index.html'))
lh, lstyle, lheader, lmain, lfoot = parts(R('learn.html'))

def links(s):
    s = s.replace('href="learn.html#"', 'href="#mavzular"')
    s = re.sub(r'href="learn\.html#', 'href="#', s)
    s = s.replace('href="learn.html"', 'href="#mavzular"')
    s = s.replace('href="index.html#', 'href="#').replace('href="index.html"', 'href="#"')
    return s

imain = links(imain).replace('<main id="main">', '<main id="main-home">')
ifoot = links(ifoot)
lmain = links(lmain).replace('id="toc"', 'id="l-toc"').replace('<main id="main" class="page wrap">', '<main id="main-dars" class="page wrap">')
iheader = links(iheader).replace('href="#mavzular">Darsni boshlash', 'href="#mavzular">Darsni boshlash')

js = lambda p: R('assets/js/' + p)
core = links(js('core.js')).replace('\'<li><a href="learn.html#\' + t.id', '\'<li><a href="#\' + t.id')
core = core.replace('"<li><a href=\\"learn.html#\\" + t.id', '')
learn = js('learn.js')
learn = learn.replace('  window.addEventListener("hashchange", function () { location.reload(); });\n', '')
learn = learn.replace('$("toc")', '$("l-toc")').replace('"learn.html#" + topic.id', '"#" + topic.id')
learn = learn.replace('var want = location.hash.slice(1) || new URLSearchParams(location.search).get("mavzu");', 'var want = location.hash.slice(1);')
pen = js('pen3d.js').replace('const host = document.querySelector("[data-pen-host]");',
  'const host = [...document.querySelectorAll("[data-pen-host]")].find((h) => h.closest("[hidden]") === null);')
assert 'find((h)' in pen

head = ih.replace('<link rel="stylesheet" href="assets/css/daftar.css">', '')
head = head.replace('<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">',
  '<link rel="icon" href="data:image/svg+xml,' + R('assets/img/favicon.svg').strip().replace('#', '%23').replace('"', "'").replace('\n', '') + '">')
assert 'assets/' not in head, head

ids = [t['id'] for t in []]
router = r'''
/* One file, two views: the landing page (#sahifa) and the lessons (#dars).
   Topic ids and #mavzular open the lessons; every other hash stays on the landing page. */
var SZ_MODE = (function () {
  var lesson = ["mavzular", "food", "animals", "home", "school"];
  function mode(h) { return lesson.indexOf(h.replace("#", "")) > -1 ? "dars" : "home"; }
  var m = mode(location.hash);
  document.getElementById(m === "dars" ? "sahifa" : "dars").hidden = true;
  window.addEventListener("hashchange", function () {
    if (m === "dars" || mode(location.hash) === "dars") { location.reload(); }
  });
  return m;
})();
'''

css = R('assets/css/daftar.css') + '''
/* single-file shell */
#sahifa, #dars { flex: 1 0 auto; display: flex; flex-direction: column; }
#sahifa[hidden], #dars[hidden] { display: none; }
#sahifa > main, #dars > main { flex: 1 0 auto; }
@media (max-width: 640px) { .nav .opt { display: none; } }
''' + prefix_css(istyle, '#sahifa') + prefix_css(lstyle, '#dars')

out = head + '<style>\n' + css + '\n</style>\n</head>\n<body>\n<a class="skip" href="#mashq">Mashqqa oʻtish</a>\n' + iheader + \
  '\n<div id="sahifa">\n' + imain + '\n' + ifoot + '\n</div>\n<div id="dars">\n' + lmain + '\n' + lfoot + '\n</div>\n' + \
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>\n' + \
  '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>\n' + \
  '<script>\n' + router + '\n' + js('words.js') + '\n' + core + '\nif (SZ_MODE === "home") {\n' + js('home.js') + '\n} else {\n' + learn + '\n}\n</script>\n' + \
  '<script type="module">\n' + pen + '\n</script>\n</body>\n</html>\n'
# the home view's header nav goes to the lessons; give the lessons a link back
(S / 'sozdon.html').write_text(out)
print(len(out), 'bytes')
