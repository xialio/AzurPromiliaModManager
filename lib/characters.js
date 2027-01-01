'use strict';

// ═════════════════════════════════════════════════════════════
// 蓝色星原：旅谣 — 角色表与 Mod 角色归类
// ═════════════════════════════════════════════════════════════
//
// 目标：Mod 库按「角色」分区展示（角色头像 + 该角色的 Mod 卡片），
// 而不是把几十个 Mod 平铺在一起。
//
// 归类完全离线、确定性：
//   1. mod.ini 里显式写了 character = 阿比（或英文名 / id）→ 直接采用
//   2. 否则在「目录名 / mod id / 上级目录名 / Mod 名 / 描述 / mod.ini 头部提示」
//      里找角色名或别名（中英文都认，忽略大小写与空格/下划线/连字符）
//   3. 都没命中：`_` 开头的目录（如 _AzurAPMITTL）算「通用组件」，其余「未分类」
//
// 新增角色：往 CHARACTERS 里加一条即可；accent 是两个渐变色（头像底色）。
// 角色头像：ui/assets/characters/<id>.png|webp|jpg|svg 存在就用真图，
//           否则渲染层自动生成首字渐变字标，无需任何图片也能用。

const CHARACTERS = [
  {
    id: 'starborn', name: '星临者', en: 'Starborn',
    aliases: ['starborn', '星临者', '星临'],
    accent: ['#f6c76b', '#c98a2e'],
  },
  {
    id: 'tushanxiaoyu', name: '涂山小玉', en: 'Tushan Xiaoyu',
    aliases: ['tushanxiaoyu', 'tushan xiaoyu', 'xiaoyu', '涂山小玉', '涂山', '小玉'],
    accent: ['#f7a8c4', '#e05a8a'],
  },
  {
    id: 'lanxiangzi', name: '兰香子', en: 'Lan Xiangzi',
    aliases: ['lanxiangzi', 'lan xiangzi', '兰香子'],
    accent: ['#b79cf0', '#7256c9'],
  },
  {
    id: 'maple', name: '枫糖', en: 'Maple',
    aliases: ['maple', '枫糖'],
    accent: ['#f2b36b', '#c9742a'],
  },
  {
    id: 'abby', name: '阿比', en: 'Abby',
    aliases: ['abby', '阿比'],
    accent: ['#f29aa8', '#d9546e'],
  },
  {
    id: 'morwyn', name: '末音', en: 'Morwyn',
    aliases: ['morwyn', '末音'],
    accent: ['#9aa8f5', '#5c6fd6'],
  },
  {
    id: 'shalle', name: '夏儿', en: 'Shalle',
    aliases: ['shalle', '夏儿'],
    accent: ['#8cc9f2', '#3f8fd0'],
  },
  {
    id: 'luruka', name: '璐璐卡', en: 'Luruka',
    aliases: ['luruka', '璐璐卡'],
    accent: ['#7fd8cc', '#2fa79a'],
  },
  {
    id: 'misha', name: '米砂', en: 'Misha',
    aliases: ['misha', '米砂'],
    accent: ['#d9a8ef', '#9c5cc9'],
  },
  {
    id: 'miti', name: '米蒂', en: 'Miti',
    aliases: ['miti', '米蒂'],
    accent: ['#b8dd8f', '#6fa844'],
  },
  {
    id: 'gisebel', name: '姬瑟贝露', en: 'Gisebel',
    aliases: ['gisebel', 'giselle', '姬瑟贝露', '姬瑟'],
    accent: ['#f08a8a', '#c94a4a'],
  },
  {
    id: 'ruby', name: '红宝石', en: 'Ruby',
    aliases: ['ruby', '红宝石'],
    accent: ['#f2859a', '#cf3b5c'],
  },
  {
    id: 'chiyo', name: '源千代', en: 'Chiyo',
    aliases: ['chiyo', '源千代', '千代'],
    accent: ['#f7a37f', '#d96a3f'],
  },
  {
    id: 'thelala', name: '忒拉拉', en: 'Thelala',
    aliases: ['thelala', 'telala', '忒拉拉'],
    accent: ['#f5b97f', '#e0832f'],
  },
  {
    id: 'symphoria', name: '西芙莉雅', en: 'Symphoria',
    aliases: ['symphoria', '西芙莉雅', '芙莉雅'],
    accent: ['#8fdca8', '#3ba86a'],
  },
  {
    id: 'anais', name: '艾妮丝', en: 'Anais',
    aliases: ['anais', '艾妮丝'],
    accent: ['#f3d98c', '#cfa63f'],
  },
  {
    id: 'pepe', name: '佩佩', en: 'Pepe',
    aliases: ['pepe', '佩佩'],
    accent: ['#f7b7a8', '#e07a64'],
  },
  {
    id: 'falanta', name: '法兰塔', en: 'Falanta',
    aliases: ['falanta', '法兰塔'],
    accent: ['#c3a6f5', '#8460d6'],
  },
  {
    id: 'kataru', name: '卡塔露', en: 'Kataru',
    aliases: ['kataru', '卡塔露'],
    accent: ['#93c9ef', '#4f8fc9'],
  },
  {
    id: 'pengpeng', name: '芃芃', en: 'Pengpeng',
    aliases: ['pengpeng', '芃芃'],
    accent: ['#a8d9a0', '#5fa85a'],
  },
];

// 不属于任何角色的两个「伪分区」，渲染层也认这两个 id
const PSEUDO = [
  {
    id: 'unknown', name: '未分类', en: '', pseudo: true,
    aliases: [], accent: ['#a7adb8', '#6b7480'], glyph: '?',
  },
  {
    id: 'utility', name: '通用组件', en: '', pseudo: true,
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

/** 给渲染层的角色清单（含两个伪分区，按展示顺序） */
function list() {
  return [...CHARACTERS, ...PSEUDO].map(c => ({
    id: c.id,
    name: c.name,
    en: c.en || '',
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
