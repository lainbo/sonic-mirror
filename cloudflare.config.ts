// cf 使用全局安装版本，项目内不安装 cf 依赖，因此直接导出配置对象。
export default {
  worker: {
    name: 'sonic-mirror',
    compatibilityDate: '2026-11-22',
    workersDev: true,
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
}
