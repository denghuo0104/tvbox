/*
 * 猫源接口配置文件
 *
 * 用途：Koreplay / 神秘壳等 Node 接口包在读取 index.js.md5 后，会到同一目录取 index.config.js。
 * 该文件缺失时部分壳会直接弹「index.config.js 下载失败（HTTP 404）」并中断加源。
 * 这里只放不影响功能的基础项；具体站点、数据都在 index.js 里。
 */
module.exports = {
  label: '猫源',
  startDelayMs: 0,
  threeSites: false
};
