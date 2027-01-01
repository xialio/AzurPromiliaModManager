'use strict';

// ═════════════════════════════════════════════════════════════
// 角色「皮肤」分组（模组库多开）
// ═════════════════════════════════════════════════════════════
//
// 每个角色默认有一个内置皮肤「默认皮肤」，可以再新建任意多个皮肤。
//   - 同一皮肤内：同时只启用一个 Mod（启用新的会自动关掉本皮肤里其它已启用的）
//   - 不同皮肤之间：互不影响，可以各开一个 → 一个角色可同时多开几个 Mod
//   - 皮肤归属按 Mod 的仓库 key（见 core.readModMeta 的 info.key）记，
//     Mod 的 DISABLED_ 前缀或目录大小写变化都不影响归属
//
// 配置文件：%APPDATA%\AzurModManager\skins.json
//   { "version": 1,
//     "skins":  { "<charId>": [ { "id": "sxxx", "name": "皮肤 1" } ] },
//     "assign": { "<modKey>": { "char": "<charId>", "skin": "sxxx" } } }

const fs = require('fs');
const path = require('path');
const os = require('os');

const DEFAULT_ID = 'default';
const DEFAULT_NAME = '默认皮肤';
const PSEUDO_IDS = ['unknown', 'utility'];

function configPath() {
  const base = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
  return path.join(base, 'AzurModManager', 'skins.json');
}

function normalize(cfg) {
  const c = cfg && typeof cfg === 'object' ? cfg : {};
  return {
    version: 1,
    skins: c.skins && typeof c.skins === 'object' && !Array.isArray(c.skins) ? c.skins : {},
    assign: c.assign && typeof c.assign === 'object' && !Array.isArray(c.assign) ? c.assign : {},
  };
}

function getConfig() {
  try {
    const p = configPath();
    if (!fs.existsSync(p)) return normalize({});
    return normalize(JSON.parse(fs.readFileSync(p, 'utf8')));
  } catch {
    return normalize({});
  }
}

function saveConfig(cfg) {
  const p = configPath();
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(normalize(cfg), null, 2), 'utf8');
}

/** 某个角色的皮肤列表：[内置默认皮肤, ...自定义皮肤] */
function listSkins(cfg, charId) {
  const custom = (cfg.skins[charId] || []).filter(s => s && typeof s.id === 'string' && s.id !== DEFAULT_ID);
  return [{ id: DEFAULT_ID, name: DEFAULT_NAME, builtin: true }, ...custom];
}

function customSkins(cfg, charId) {
  return (cfg.skins[charId] || []).filter(s => s && typeof s.id === 'string' && s.id !== DEFAULT_ID);
}

/** 该 Mod 属于哪个皮肤（没分配 / 皮肤已被删 → 默认皮肤） */
function skinOf(cfg, charId, modKey) {
  const a = modKey ? cfg.assign[modKey] : null;
  if (!a || a.char !== charId) return DEFAULT_ID;
  return customSkins(cfg, charId).some(s => s.id === a.skin) ? a.skin : DEFAULT_ID;
}

function newId() {
  return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function cleanName(name, fallback) {
  const n = String(name == null ? '' : name).replace(/[\r\n\t]+/g, ' ').trim().slice(0, 16);
  return n || fallback;
}

function assertChar(charId) {
  if (!charId || PSEUDO_IDS.includes(charId)) {
    throw new Error('只有真实角色才能建皮肤');
  }
}

function addSkin(charId, name) {
  assertChar(charId);
  const cfg = getConfig();
  const list = cfg.skins[charId] = Array.isArray(cfg.skins[charId]) ? cfg.skins[charId] : [];
  let base = cleanName(name, null);
  if (!base) {
    let i = customSkins(cfg, charId).length + 1;
    while (list.some(s => s.name === `皮肤 ${i}`)) i++;
    base = `皮肤 ${i}`;
  }
  let nm = base;
  let k = 2;
  while (list.some(s => s.name === nm)) nm = `${base} (${k++})`;
  const skin = { id: newId(), name: nm };
  list.push(skin);
  // 清掉同一 id 的脏数据（几乎不可能）
  saveConfig(cfg);
  return { ok: true, skin, config: cfg };
}

function renameSkin(charId, skinId, name) {
  assertChar(charId);
  const cfg = getConfig();
  const skin = (cfg.skins[charId] || []).find(s => s && s.id === skinId);
  if (!skin) throw new Error('皮肤不存在');
  const nm = cleanName(name, skin.name);
  skin.name = nm;
  saveConfig(cfg);
  return { ok: true, skin, config: cfg };
}

function removeSkin(charId, skinId) {
  assertChar(charId);
  if (skinId === DEFAULT_ID) throw new Error('默认皮肤不能删除');
  const cfg = getConfig();
  const list = cfg.skins[charId] || [];
  const idx = list.findIndex(s => s && s.id === skinId);
  if (idx === -1) return { ok: false, config: cfg };
  list.splice(idx, 1);
  if (!list.length) delete cfg.skins[charId];
  // 这个皮肤里的 Mod 回到默认皮肤
  for (const key of Object.keys(cfg.assign)) {
    const a = cfg.assign[key];
    if (a && a.char === charId && a.skin === skinId) delete cfg.assign[key];
  }
  saveConfig(cfg);
  return { ok: true, config: cfg };
}

function assignMod(charId, modKey, skinId) {
  assertChar(charId);
  if (!modKey) throw new Error('缺少 Mod 标识');
  const cfg = getConfig();
  const toDefault = !skinId || skinId === DEFAULT_ID;
  if (!toDefault && !customSkins(cfg, charId).some(s => s.id === skinId)) {
    throw new Error('目标皮肤不存在');
  }
  if (toDefault) delete cfg.assign[modKey];
  else cfg.assign[modKey] = { char: charId, skin: skinId };
  saveConfig(cfg);
  return { ok: true, config: cfg };
}

module.exports = {
  DEFAULT_ID,
  DEFAULT_NAME,
  configPath,
  getConfig,
  saveConfig,
  listSkins,
  skinOf,
  addSkin,
  renameSkin,
  removeSkin,
  assignMod,
};
