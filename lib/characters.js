'use strict';

// ═════════════════════════════════════════════════════════════
// 蓝色星原：旅谣 — 角色表与 Mod 角色归类
// ═════════════════════════════════════════════════════════════
//
// 目标：Mod 库按「角色」组织（角色头像墙 + 单个角色的 Mod 页），
// 而不是把几十个 Mod 平铺在一起。
//
// 角色表：公测 1.0 全部 24 名角色（5★ 13 名 + 4★ 11 名，含主角星临者、
// 以及已公布未实装的限定角色洛卿）。数据来源：BWIKI 角色图鉴 / 星原档案室。
//
// 归类完全离线、确定性：
//   1. mod.ini 里显式写了 character = 阿比（或英文名 / id）→ 直接采用
//   2. 否则在「目录名 / mod id / 上级目录名 / Mod 名 / 描述 / mod.ini 头部提示」
//      里找角色名或别名（中英文、简繁体、常用异写都认，忽略大小写与分隔符）
//   3. 都没命中：`_` 开头的目录（如 _AzurAPMITTL）算「通用组件」，其余「未分类」
//
// 新增角色：往 CHARACTERS 里加一条即可；accent 是两个渐变色（头像底色）。
// 角色头像：ui/assets/characters/<id>.png|webp|jpg|svg 存在就用真图，
//           否则渲染层自动生成首字渐变字标，无需任何图片也能用。

const CHARACTERS = [
  // ── 5★ ──────────────────────────────────────────────
  {
    id: 'tushanxiaoyu', name: '涂山小玉', en: 'Tushan Xiaoyu', rarity: 5, element: '风·光',
    aliases: ['涂山小玉', '塗山小玉', 'tushanxiaoyu', 'tushan xiaoyu', 'xiaoyu', '涂山', '小玉', '塗山'],
    accent: ['#f7a8c4', '#e05a8a'],
  },
  {
    id: 'chiyo', name: '源千代', en: 'Minamoto Chiyo', rarity: 5, element: '暗',
    aliases: ['源千代', '源 千代', '千代', 'chiyo', 'minamoto chiyo', 'minamoto'],
    accent: ['#e07070', '#8f2a3a'],
  },
  {
    id: 'luoqing', name: '洛卿', en: 'Luo Qing', rarity: 5, element: '水',
    aliases: ['洛卿', 'luoqing', 'luo qing', 'luoqing'],
    accent: ['#8f9be0', '#3f4ba8'],
  },
  {
    id: 'ruby', name: '红宝石', en: 'Ruby', rarity: 5, element: '火·雷',
    aliases: ['红宝石', '紅寶石', 'ruby', 'rubina', 'ルビーナ'],
    accent: ['#f2859a', '#cf3b5c'],
  },
  {
    id: 'shalle', name: '夏儿', en: 'Shalle', rarity: 5, element: '水·光',
    aliases: ['夏儿', '夏兒', '恩希丝', 'shalle', 'shal', 'シャル'],
    accent: ['#8cc9f2', '#3f8fd0'],
  },
  {
    id: 'abby', name: '阿比', en: 'Abby', rarity: 5, element: '水·木',
    aliases: ['阿比', '阿比露耶', '法艾德菈', 'abby', 'abyy', 'アビィ'],
    accent: ['#cfd8ee', '#8e9cc8'],
  },
  {
    id: 'luruka', name: '璐璐卡', en: 'Luruka', rarity: 5, element: '水·冰',
    aliases: ['璐璐卡', 'luruka', 'ルルカ'],
    accent: ['#f5a3c8', '#d45a94'],
  },
  {
    id: 'falanta', name: '法兰塔', en: 'Faridah', rarity: 5, element: '风·雷',
    aliases: ['法兰塔', '法蘭塔', 'falanta', 'faridah', 'faranta', 'ファランタ'],
    accent: ['#c3a6f5', '#8460d6'],
  },
  {
    id: 'gisebel', name: '姬瑟贝露', en: 'Cathbelle', rarity: 5, element: '雷·暗',
    aliases: ['姬瑟贝露', '姬瑟貝露', '姬瑟', 'gisebel', 'giselle', 'cathbelle', 'キャスベル'],
    accent: ['#b79cf0', '#7256c9'],
  },
  {
    id: 'morwyn', name: '末音', en: 'Morwyn', rarity: 5, element: '雷·风',
    aliases: ['末音', '聆剑之心', '哈库茵', 'morwyn', 'moren', 'halkon', 'モーレン'],
    accent: ['#a58ce8', '#6647c0'],
  },
  {
    id: 'lanxiangzi', name: '兰香子', en: 'Lan Xiangzi', rarity: 5, element: '冰·暗',
    aliases: ['兰香子', '蘭香子', 'lanxiangzi', 'lan xiangzi', 'lanxiang'],
    accent: ['#8f8be8', '#4f46b8'],
  },
  {
    id: 'misha', name: '米砂', en: 'Metsa', rarity: 5, element: '木·风',
    aliases: ['米砂', 'misha', 'metsa', 'メーツァ'],
    accent: ['#eddcae', '#bfa25e'],
  },
  {
    id: 'pepe', name: '佩佩', en: 'Pei Pei', rarity: 5, element: '地·光',
    aliases: ['佩佩', 'pepe', 'peipei', 'pei pei', 'ペイペイ'],
    accent: ['#f0d9a8', '#a87f4a'],
  },
  // ── 4★ ──────────────────────────────────────────────
  {
    id: 'starborn', name: '星临者', en: 'Starborn', rarity: 4, element: '无',
    aliases: ['星临者', '星臨者', '主角', 'starborn', '星临'],
    accent: ['#8fb8f0', '#3f6fc9'],
  },
  {
    id: 'hanyouyou', name: '寒悠悠', en: 'Han Youyou', rarity: 4, element: '火·木',
    aliases: ['寒悠悠', 'hanyouyou', 'han youyou', 'youyou'],
    accent: ['#d9b36c', '#8f5a2a'],
  },
  {
    id: 'thelala', name: '忒拉拉', en: 'Terara', rarity: 4, element: '火·风',
    aliases: ['忒拉拉', 'thelala', 'telala', 'terara', 'テララ'],
    accent: ['#f5b97f', '#e0832f'],
  },
  {
    id: 'pengpeng', name: '芃芃', en: 'Pengpeng', rarity: 4, element: '火·地',
    aliases: ['芃芃', 'pengpeng', 'ポンポン'],
    accent: ['#f7b07a', '#d0582e'],
  },
  {
    id: 'lily', name: '莉莉', en: 'Lily', rarity: 4, element: '风',
    aliases: ['莉莉', 'lily', 'リリィ'],
    accent: ['#f6d98a', '#d0a032'],
  },
  {
    id: 'symphoria', name: '西芙莉雅', en: 'Symphoria', rarity: 4, element: '风·木',
    aliases: ['西芙莉雅', '晨风', '塔兰黛林', 'symphoria', 'tarandelion', 'シンフォーリア'],
    accent: ['#8fdca8', '#3ba86a'],
  },
  {
    id: 'miti', name: '米蒂', en: 'Mitty', rarity: 4, element: '雷',
    aliases: ['米蒂', 'miti', 'mitty', 'mity', 'ミィティ'],
    accent: ['#f2a6c9', '#cf5b93'],
  },
  {
    id: 'kataru', name: '卡塔露', en: 'Kataru', rarity: 4, element: '地·火',
    aliases: ['卡塔露', 'kataru', 'katalua', 'カタル'],
    accent: ['#e3b48a', '#a86a3f'],
  },
  {
    id: 'nono', name: '诺诺', en: 'Nono', rarity: 4, element: '地',
    aliases: ['诺诺', '諾諾', 'nono', 'ノノ'],
    accent: ['#f0a0a0', '#c04848'],
  },
  {
    id: 'maple', name: '枫糖', en: 'Maple', rarity: 4, element: '光·木',
    aliases: ['枫糖', '楓糖', 'maple', 'メイプル'],
    accent: ['#f3c97a', '#cf8a2e'],
  },
  {
    id: 'anais', name: '艾妮丝', en: 'Anais', rarity: 4, element: '光·地',
    aliases: ['艾妮丝', '艾妮絲', 'anais', 'アニス'],
    accent: ['#e9d9b8', '#b89a68'],
  },
];

// 不属于任何角色的两个「伪分区」，渲染层也认这两个 id
const PSEUDO = [
  {
    id: 'unknown', name: '未分类', en: 'Unfiled', pseudo: true,
    aliases: [], accent: ['#a7adb8', '#6b7480'], glyph: '?',
  },
  {
    id: 'utility', name: '通用组件', en: 'Utilities', pseudo: true,
    aliases: [], accent: ['#b3a2e8', '#6f5fc4'], glyph: '通',
  },
];

/** 归一化：小写、去掉空白与常见分隔符，中文原样保留 */
function norm(s) {
  return String(s || '').toLowerCase().replace(/[\s_\-·.()（）\[\]【】]+/g, '');
}

// 预计算每个角色的归一化匹配键（去重、去空）
for (const c of CHARACTERS) {
  const keys = new Set();
  for (const k of [c.id, c.name, c.en, ...(c.aliases || [])]) {
    const n = norm(k);
    if (n) keys.add(n);
  }
  c._keys = [...keys];
}

/** 从 mod.ini 头部提取「可能带角色名」的提示文本（注释、namespace、name 等） */
function extractIniHints(rawIni) {
  if (!rawIni) return '';
  const lines = String(rawIni).split(/\r?\n/).slice(0, 80);
  const picked = [];
  for (const line of lines) {
    if (/^\s*[;#]/.test(line) || /^\s*(namespace|name|description|title|character)\s*=/i.test(line)) {
      picked.push(line);
    }
    if (picked.length >= 40) break;
  }
  return picked.join(' ');
}

/** 显式指定时按「完全匹配」找角色 */
function findByExact(text) {
  const n = norm(text);
  if (!n) return null;
  return CHARACTERS.find(c => c._keys.includes(n)) || null;
}

/**
 * 判断一个 Mod 属于哪个角色。
 *
 * @param {object} info  readModMeta 已解析出的元数据（id / name / description / character）
 * @param {object} ctx   { dirName, parentName, rawIni }
 * @returns {string}     角色 id，或 'unknown' / 'utility'
 */
function classify(info, ctx = {}) {
  info = info || {};

  // 1) 显式字段：mod.ini 的 [mod] 段里写 character = 阿比
  const explicit = findByExact(info.character || ctx.explicit || '');
  if (explicit) return explicit.id;

  // 2) 别名匹配：不同来源给不同权重，命中越长/越靠前分越高
  const iniHints = ctx.iniHints !== undefined ? ctx.iniHints : extractIniHints(ctx.rawIni);
  const fields = [
    [ctx.dirName, 8],
    [info.id, 6],
    [ctx.parentName, 6],
    [info.name, 5],
    [iniHints, 4],
    [info.description, 3],
  ]
    .map(([t, w]) => [norm(t), w])
    .filter(([t]) => !!t);

  let best = null;
  let bestScore = 0;
  for (const c of CHARACTERS) {
    let score = 0;
    for (const key of c._keys) {
      for (const [text, weight] of fields) {
        if (text.includes(key)) score += weight + key.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  if (best) return best.id;

  // 3) 兜底：下划线开头 / APMITTL 这类跨角色共用组件
  const dn = String(ctx.dirName || '');
  if (/^_/.test(dn) || norm(dn).includes('apmittl')) return 'utility';
  return 'unknown';
}

/** 给渲染层的角色清单（含两个伪分区，按展示顺序：5★ → 4★ → 伪分区） */
function list() {
  return [...CHARACTERS, ...PSEUDO].map(c => ({
    id: c.id,
    name: c.name,
    en: c.en || '',
    rarity: c.rarity || 0,
    element: c.element || '',
    pseudo: !!c.pseudo,
    glyph: c.glyph || '',
    accent: c.accent ? [...c.accent] : ['#a7adb8', '#6b7480'],
  }));
}

module.exports = {
  CHARACTERS,
  PSEUDO,
  classify,
  list,
  extractIniHints,
};
