var rule = {
  title: '演示测试源(drpy2)',
  host: 'https://raw.githubusercontent.com/yangxiaoge/tvbox_cust/master/tvbox/drpy',
  url: '/catalog.json?t=fyclass&p=fypage',
  searchUrl: '/catalog.json?wd=**&p=fypage',
  searchable: 2,
  quickSearch: 1,
  filterable: 0,
  headers: {
    'User-Agent': 'Mozilla/5.0'
  },
  timeout: 10000,
  class_name: 'HLS流媒体&MP4直链',
  class_url: 'hls&mp4',
  play_parse: true,
  // 所有条目均为已验证的公开直链（m3u8/mp4），直接透传给播放器
  lazy: `js:
    input = { parse: 0, jx: 0, url: input };
  `,
  推荐: `js:
    let data = JSON.parse(request(rule.host + '/catalog.json'));
    let d = (data.items || []).map(it => ({
      title: it.vod_name,
      img: it.vod_pic,
      desc: it.vod_remarks,
      url: it.vod_id
    }));
    setResult(d);
  `,
  一级: `js:
    let data = JSON.parse(request(rule.host + '/catalog.json'));
    let list = (data.items || []).filter(it => !MY_CATE || it.type_id === MY_CATE);
    let d = list.map(it => ({
      title: it.vod_name,
      img: it.vod_pic,
      desc: it.vod_remarks,
      url: it.vod_id
    }));
    setResult(d);
  `,
  二级: `js:
    let data = JSON.parse(request(rule.host + '/catalog.json'));
    let id = input.split('/').pop();
    let it = (data.items || []).find(x => x.vod_id === id) || data.items[0];
    VOD = {
      vod_id: it.vod_id,
      vod_name: it.vod_name,
      type_name: it.type_name,
      vod_pic: it.vod_pic,
      vod_year: it.vod_year,
      vod_area: it.vod_area,
      vod_remarks: it.vod_remarks,
      vod_actor: it.vod_actor,
      vod_director: it.vod_director,
      vod_content: it.vod_content,
      vod_play_from: it.vod_play_from,
      vod_play_url: it.vod_play_url
    };
  `,
  搜索: `js:
    let data = JSON.parse(request(rule.host + '/catalog.json'));
    let kw = (KEY || '').toLowerCase();
    let list = (data.items || []).filter(it =>
      !kw ||
      (it.vod_name || '').toLowerCase().includes(kw) ||
      (it.vod_content || '').toLowerCase().includes(kw)
    );
    let d = list.map(it => ({
      title: it.vod_name,
      img: it.vod_pic,
      desc: it.vod_remarks,
      url: it.vod_id
    }));
    setResult(d);
  `
};
