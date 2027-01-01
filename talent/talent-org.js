// ================= 人才盘点系统 · 组织与账号配置 =================
// 结构：大区 (regions) → 小区 (areas) → 门店 (stores)
// 账号：accounts 每个账号对应一个负责人；默认密码 = 账号，可单独指定
// 角色 role：region = 大区负责人 / area = 小区负责人 / store = 门店店长
// demoMode = true 时登录页展示演示账号提示；正式数据到位后改为 false
window.TALENT_ORG = {
  demoMode: true,
  regions: [
    { id: 'D01', name: '示例大区', manager: '示例大区负责人' }
  ],
  areas: [
    { id: 'A01', name: '示例一区', regionId: 'D01', manager: '示例小区负责人' },
    { id: 'A02', name: '示例二区', regionId: 'D01', manager: '示例小区负责人' }
  ],
  stores: [
    { id: 'S001', name: '示例1店', areaId: 'A01', manager: '示例店长' },
    { id: 'S002', name: '示例2店', areaId: 'A01', manager: '示例店长' },
    { id: 'S003', name: '示例3店', areaId: 'A02', manager: '示例店长' }
  ]
};

window.TALENT_ACCOUNTS = [
  { id: 'D01', password: 'D01', role: 'region', name: '示例大区负责人', refId: 'D01' },
  { id: 'A01', password: 'A01', role: 'area', name: '示例小区负责人', refId: 'A01' },
  { id: 'A02', password: 'A02', role: 'area', name: '示例小区负责人', refId: 'A02' },
  { id: 'S001', password: 'S001', role: 'store', name: '示例店长', refId: 'S001' },
  { id: 'S002', password: 'S002', role: 'store', name: '示例店长', refId: 'S002' },
  { id: 'S003', password: 'S003', role: 'store', name: '示例店长', refId: 'S003' }
];
