// 零依赖 CatVod / FongMi TV 原生 QuickJS 演示源
const CATALOG_URL = 'https://raw.githubusercontent.com/yangxiaoge/tvbox_cust/master/tvbox/drpy/catalog.json';

let cache = null;

async function loadCatalog() {
  if (cache) return cache;
  const resp = await req(CATALOG_URL, { method: 'get' });
  cache = JSON.parse(resp.content);
  return cache;
}

function toBrief(it) {
  return {
    vod_id: it.vod_id,
    vod_name: it.vod_name,
    vod_pic: it.vod_pic,
    vod_remarks: it.vod_remarks
  };
}

async function init(cfg) {
  if (cfg && typeof cfg === 'string' && cfg.startsWith('http')) {
    cache = null;
  }
}

async function home(filter) {
  const data = await loadCatalog();
  return JSON.stringify({
    class: data.classes || [],
    list: (data.items || []).map(toBrief)
  });
}

async function homeVod() {
  const data = await loadCatalog();
  return JSON.stringify({
    list: (data.items || []).map(toBrief)
  });
}

async function category(tid, pg, filter, extend) {
  const data = await loadCatalog();
  const page = Number(pg) || 1;
  const list = (data.items || []).filter((it) => !tid || it.type_id === tid).map(toBrief);
  return JSON.stringify({
    page,
    pagecount: 1,
    limit: list.length || 20,
    total: list.length,
    list
  });
}

async function detail(id) {
  const data = await loadCatalog();
  const it = (data.items || []).find((x) => x.vod_id === id);
  return JSON.stringify({
    list: it ? [it] : []
  });
}

async function search(wd, quick, pg) {
  const data = await loadCatalog();
  const kw = (wd || '').toLowerCase();
  const list = (data.items || [])
    .filter((it) =>
      !kw ||
      (it.vod_name || '').toLowerCase().includes(kw) ||
      (it.vod_content || '').toLowerCase().includes(kw)
    )
    .map(toBrief);
  return JSON.stringify({
    page: Number(pg) || 1,
    pagecount: 1,
    limit: list.length || 20,
    total: list.length,
    list
  });
}

async function play(flag, id, flags) {
  return JSON.stringify({
    parse: 0,
    jx: 0,
    url: id
  });
}

export function __jsEvalReturn() {
  return {
    init,
    home,
    homeVod,
    category,
    detail,
    search,
    play
  };
}
