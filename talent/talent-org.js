// ================= 人才盘点系统 · 组织与账号配置 =================
// 数据来源：《全门店通讯录（12.26）.xlsx》（105 家门店）+ 郑州27店（金水百花里，划归郜一鸣小区）
// 结构：大区 (regions) → 小区 (areas) → 门店 (stores)
// 账号规则：大区/小区沿用带训系统编号（密码=账号）；门店账号=4 位数字顺序号（0001 起），密码 123456
// 角色 role：region = 大区负责人 / area = 小区负责人 / store = 门店店长
window.TALENT_ORG = {
  "demoMode": false,
  "regions": [
    {
      "id": "666",
      "name": "白高朋大区",
      "manager": "白高朋",
      "regionCode": "10000058"
    }
  ],
  "areas": [
    {
      "id": "000",
      "name": "郭士龙小区",
      "regionId": "666",
      "manager": "郭士龙",
      "storeCount": 10
    },
    {
      "id": "001",
      "name": "任建光小区",
      "regionId": "666",
      "manager": "任建光",
      "storeCount": 15
    },
    {
      "id": "002",
      "name": "韩福亮小区",
      "regionId": "666",
      "manager": "韩福亮",
      "storeCount": 15
    },
    {
      "id": "003",
      "name": "王萌小区",
      "regionId": "666",
      "manager": "王萌",
      "storeCount": 11
    },
    {
      "id": "004",
      "name": "徐誌良小区",
      "regionId": "666",
      "manager": "徐誌良",
      "storeCount": 15
    },
    {
      "id": "005",
      "name": "郜一鸣小区",
      "regionId": "666",
      "manager": "郜一鸣",
      "storeCount": 14
    },
    {
      "id": "006",
      "name": "李万玲小区",
      "regionId": "666",
      "manager": "李万玲",
      "storeCount": 13
    },
    {
      "id": "007",
      "name": "江秀丽小区",
      "regionId": "666",
      "manager": "江秀丽",
      "storeCount": 12
    }
  ],
  "stores": [
    {
      "id": "11610003",
      "name": "太原3店（北美新天地购物中心）",
      "short": "太原3店",
      "areaId": "000",
      "manager": "张宇航",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2023-10-16",
      "account": "0001"
    },
    {
      "id": "11610007",
      "name": "太原7店（康达时光里）",
      "short": "太原7店",
      "areaId": "000",
      "manager": "葛婷",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-05-13",
      "account": "0002"
    },
    {
      "id": "11610014",
      "name": "太原14店（铜锣湾国际购物中心）",
      "short": "太原14店",
      "areaId": "000",
      "manager": "杨远",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2025-07-05",
      "account": "0003"
    },
    {
      "id": "11610015",
      "name": "太原15店（钟楼街）",
      "short": "太原15店",
      "areaId": "000",
      "manager": "赵瑞",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2025-10-31",
      "account": "0004"
    },
    {
      "id": "11610016",
      "name": "太原16店（万象城）",
      "short": "太原16店",
      "areaId": "000",
      "manager": "徐丹丹",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2025-12-14",
      "account": "0005"
    },
    {
      "id": "11610017",
      "name": "太原17店（昌盛万达广场）",
      "short": "太原17店",
      "areaId": "000",
      "manager": "盛文",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2025-12-14",
      "account": "0006"
    },
    {
      "id": "11610019",
      "name": "太原19店（泰享里）",
      "short": "太原19店",
      "areaId": "000",
      "manager": "赵小晶",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2026-10-14",
      "account": "0007"
    },
    {
      "id": "11640007",
      "name": "长治7店（壶关五八八广场）",
      "short": "长治7店",
      "areaId": "000",
      "manager": "吴东",
      "status": "已开业",
      "city": "长治市",
      "openDate": "2025-07-16",
      "account": "0008"
    },
    {
      "id": "11640008",
      "name": "长治8店（金威超市世纪城店）",
      "short": "长治8店",
      "areaId": "000",
      "manager": "郝淼",
      "status": "已开业",
      "city": "长治市",
      "openDate": "2025-11-05",
      "account": "0009"
    },
    {
      "id": "11750005",
      "name": "晋中5店（太谷家家利店）",
      "short": "晋中5店",
      "areaId": "000",
      "manager": "白车力格尔",
      "status": "已开业",
      "city": "晋中市",
      "openDate": "2026-12-24",
      "account": "0010"
    },
    {
      "id": "14910037",
      "name": "郑州37店（济源宝龙广场）",
      "short": "郑州37店",
      "areaId": "001",
      "manager": "赵迎浩",
      "status": "已开业",
      "city": "济源市",
      "openDate": "2024-12-20",
      "account": "0011"
    },
    {
      "id": "14930001",
      "name": "洛阳1店（偃师万达）",
      "short": "洛阳1店",
      "areaId": "001",
      "manager": "石勇博",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2023-08-15",
      "account": "0012"
    },
    {
      "id": "14930002",
      "name": "洛阳2店（丹尼斯大卫天地）",
      "short": "洛阳2店",
      "areaId": "001",
      "manager": "张圣洁",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2023-06-22",
      "account": "0013"
    },
    {
      "id": "14930003",
      "name": "洛阳3店（涧西万达广场）",
      "short": "洛阳3店",
      "areaId": "001",
      "manager": "张佳光",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2023-04-04",
      "account": "0014"
    },
    {
      "id": "14930004",
      "name": "洛阳4店（泉舜购物中心）",
      "short": "洛阳4店",
      "areaId": "001",
      "manager": "张海波",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2023-04-22",
      "account": "0015"
    },
    {
      "id": "14930005",
      "name": "洛阳5店（王府井购物）",
      "short": "洛阳5店",
      "areaId": "001",
      "manager": "周育国",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2023-05-10",
      "account": "0016"
    },
    {
      "id": "14930009",
      "name": "洛阳9店（宝龙城市广场）",
      "short": "洛阳9店",
      "areaId": "001",
      "manager": "王振铎",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2023-07-01",
      "account": "0017"
    },
    {
      "id": "14930010",
      "name": "洛阳10店（涧西区弘义易合仓）",
      "short": "洛阳10店",
      "areaId": "001",
      "manager": "吴永恒",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2024-05-21",
      "account": "0018"
    },
    {
      "id": "14930011",
      "name": "洛阳11店（丹尼斯天地吉庆店）",
      "short": "洛阳11店",
      "areaId": "001",
      "manager": "肖海龙",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2026-11-20",
      "account": "0019"
    },
    {
      "id": "14930012",
      "name": "洛阳12店（中州万达广场）",
      "short": "洛阳12店",
      "areaId": "001",
      "manager": "曲维凯",
      "status": "已开业",
      "city": "洛阳市",
      "openDate": "2024-04-26",
      "account": "0020"
    },
    {
      "id": "14930013",
      "name": "洛阳13店（丹尼斯九洲里店）",
      "short": "洛阳13店",
      "areaId": "001",
      "manager": "李士杰",
      "status": "未开业",
      "city": "洛阳市",
      "openDate": "未开业",
      "account": "0021"
    },
    {
      "id": "14930014",
      "name": "洛阳14店（郑辉广场店）",
      "short": "洛阳14店",
      "areaId": "001",
      "manager": "吕志超",
      "status": "未开业",
      "city": "洛阳市",
      "openDate": "未开业",
      "account": "0022"
    },
    {
      "id": "15050001",
      "name": "三门峡1店（三门峡万达）",
      "short": "三门峡1店",
      "areaId": "001",
      "manager": "王骏",
      "status": "已开业",
      "city": "三门峡市",
      "openDate": "2021-06-09",
      "account": "0023"
    },
    {
      "id": "15050002",
      "name": "三门峡2店（梦之城）",
      "short": "三门峡2店",
      "areaId": "001",
      "manager": "高慧慧",
      "status": "已开业",
      "city": "三门峡市",
      "openDate": "2023-04-05",
      "account": "0024"
    },
    {
      "id": "15050003",
      "name": "三门峡3店（灵宝市天基茂业店）",
      "short": "三门峡3店",
      "areaId": "001",
      "manager": "代永飞",
      "status": "已开业",
      "city": "三门峡市",
      "openDate": "2026-01-18",
      "account": "0025"
    },
    {
      "id": "11910001",
      "name": "呼和浩特1店（摩尔地下店）",
      "short": "呼和浩特1店",
      "areaId": "002",
      "manager": "孙金明",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2021-01-14",
      "account": "0026"
    },
    {
      "id": "11910002",
      "name": "呼和浩特2店（赛罕万达店）",
      "short": "呼和浩特2店",
      "areaId": "002",
      "manager": "田利",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2021-01-23",
      "account": "0027"
    },
    {
      "id": "11910003",
      "name": "呼和浩特3店（诺和木勒店）",
      "short": "呼和浩特3店",
      "areaId": "002",
      "manager": "杨新新",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2021-09-23",
      "account": "0028"
    },
    {
      "id": "11910004",
      "name": "呼和浩特4店（茂业摩尔城）",
      "short": "呼和浩特4店",
      "areaId": "002",
      "manager": "孙虎",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2023-04-09",
      "account": "0029"
    },
    {
      "id": "11910005",
      "name": "呼和浩特5店（新华广场店）",
      "short": "呼和浩特5店",
      "areaId": "002",
      "manager": "王欢",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2023-12-23",
      "account": "0030"
    },
    {
      "id": "11910006",
      "name": "呼和浩特6店（回民区万达店）",
      "short": "呼和浩特6店",
      "areaId": "002",
      "manager": "李旭东",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2023-11-01",
      "account": "0031"
    },
    {
      "id": "11910007",
      "name": "呼和浩特7店（海亮广场店）",
      "short": "呼和浩特7店",
      "areaId": "002",
      "manager": "李光辉",
      "status": "未开业",
      "city": "呼和浩特市",
      "openDate": "未开业",
      "account": "0032"
    },
    {
      "id": "11910008",
      "name": "呼和浩特8店（振华广场店）",
      "short": "呼和浩特8店",
      "areaId": "002",
      "manager": "海秋平",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2024-11-09",
      "account": "0033"
    },
    {
      "id": "11910009",
      "name": "呼和浩特9店（凯元广场店）",
      "short": "呼和浩特9店",
      "areaId": "002",
      "manager": "李健",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2024-11-14",
      "account": "0034"
    },
    {
      "id": "11910010",
      "name": "呼和浩特10店（东润豪景店）",
      "short": "呼和浩特10店",
      "areaId": "002",
      "manager": "张国政",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2024-12-07",
      "account": "0035"
    },
    {
      "id": "11910012",
      "name": "呼和浩特12店（中商世界里店）",
      "short": "呼和浩特12店",
      "areaId": "002",
      "manager": "周凌",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "2026-07-02",
      "account": "0036"
    },
    {
      "id": "11910016",
      "name": "呼和浩特16店（万象城）",
      "short": "呼和浩特16店",
      "areaId": "002",
      "manager": "谷云龙",
      "status": "已开业",
      "city": "呼和浩特市",
      "openDate": "",
      "account": "0037"
    },
    {
      "id": "12010001",
      "name": "锡林浩特1店（维多利广场店）",
      "short": "锡林浩特1店",
      "areaId": "002",
      "manager": "张义峰",
      "status": "已开业",
      "city": "锡林郭勒盟",
      "openDate": "2019-09-14",
      "account": "0038"
    },
    {
      "id": "12030001",
      "name": "乌兰察布1店（维多利店）",
      "short": "乌兰察布1店",
      "areaId": "002",
      "manager": "武春宝",
      "status": "已开业",
      "city": "乌兰察布市",
      "openDate": "2021-02-09",
      "account": "0039"
    },
    {
      "id": "12030002",
      "name": "乌兰察布2店（集宁区万达店）",
      "short": "乌兰察布2店",
      "areaId": "002",
      "manager": "赵百席",
      "status": "已开业",
      "city": "乌兰察布市",
      "openDate": "2023-11-01",
      "account": "0040"
    },
    {
      "id": "11380001",
      "name": "张家口1店（尚峰广场店）",
      "short": "张家口1店",
      "areaId": "003",
      "manager": "程杰",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2018-05-22",
      "account": "0041"
    },
    {
      "id": "11380002",
      "name": "张家口2店（桥东区乐享城购物中心）",
      "short": "张家口2店",
      "areaId": "003",
      "manager": "李鹤",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2024-06-10",
      "account": "0042"
    },
    {
      "id": "11380003",
      "name": "张家口3店（光大新天地）",
      "short": "张家口3店",
      "areaId": "003",
      "manager": "李哲铭",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2024-09-07",
      "account": "0043"
    },
    {
      "id": "11380004",
      "name": "张家口4店（宣化皇城大厦）",
      "short": "张家口4店",
      "areaId": "003",
      "manager": "王彩彩",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2024-09-17",
      "account": "0044"
    },
    {
      "id": "11380005",
      "name": "张家口5店（桥西金鼎购物广场）",
      "short": "张家口5店",
      "areaId": "003",
      "manager": "谷占涛",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2024-09-13",
      "account": "0045"
    },
    {
      "id": "11380006",
      "name": "张家口6店（张北县唯佰广场）",
      "short": "张家口6店",
      "areaId": "003",
      "manager": "薛兴辉",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2024-10-25",
      "account": "0046"
    },
    {
      "id": "11380007",
      "name": "张家口7店（怀来百货大楼）",
      "short": "张家口7店",
      "areaId": "003",
      "manager": "于子晨",
      "status": "已开业",
      "city": "张家口市",
      "openDate": "2025-01-13",
      "account": "0047"
    },
    {
      "id": "11620001",
      "name": "大同1店（万达广场）",
      "short": "大同1店",
      "areaId": "003",
      "manager": "董妍",
      "status": "已开业",
      "city": "大同市",
      "openDate": "2024-06-01",
      "account": "0048"
    },
    {
      "id": "11620002",
      "name": "大同2店（星茂汇）",
      "short": "大同2店",
      "areaId": "003",
      "manager": "曲俊澎",
      "status": "已开业",
      "city": "大同市",
      "openDate": "2024-06-01",
      "account": "0049"
    },
    {
      "id": "11620003",
      "name": "大同3店（百盛云中店）",
      "short": "大同3店",
      "areaId": "003",
      "manager": "李振旭",
      "status": "已开业",
      "city": "大同市",
      "openDate": "2024-07-02",
      "account": "0050"
    },
    {
      "id": "11620004",
      "name": "大同4店（云冈吾悦广场）",
      "short": "大同4店",
      "areaId": "003",
      "manager": "王文豪",
      "status": "已开业",
      "city": "大同市",
      "openDate": "2024-08-10",
      "account": "0051"
    },
    {
      "id": "11610006",
      "name": "太原6店（太原吾悦广场）",
      "short": "太原6店",
      "areaId": "004",
      "manager": "李广",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-04-26",
      "account": "0052"
    },
    {
      "id": "11610010",
      "name": "太原10店（望府广场多彩城）",
      "short": "太原10店",
      "areaId": "004",
      "manager": "沈彦冬",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-07-06",
      "account": "0053"
    },
    {
      "id": "11610018",
      "name": "太原18店（公元时代城）",
      "short": "太原18店",
      "areaId": "004",
      "manager": "李立群",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2026-07-14",
      "account": "0054"
    },
    {
      "id": "11750002",
      "name": "晋中2店（天美杉杉奥莱）",
      "short": "晋中2店",
      "areaId": "004",
      "manager": "韩志慧",
      "status": "已开业",
      "city": "晋中市",
      "openDate": "2023-10-16",
      "account": "0055"
    },
    {
      "id": "11750003",
      "name": "晋中3店（新建万达广场）",
      "short": "晋中3店",
      "areaId": "004",
      "manager": "徐丽君",
      "status": "已开业",
      "city": "晋中市",
      "openDate": "2024-06-21",
      "account": "0056"
    },
    {
      "id": "11750004",
      "name": "晋中4店（定阳万达广场）",
      "short": "晋中4店",
      "areaId": "004",
      "manager": "鲁金琳",
      "status": "已开业",
      "city": "晋中市",
      "openDate": "2024-09-28",
      "account": "0057"
    },
    {
      "id": "11750007",
      "name": "晋中7店（介休家家利店）",
      "short": "晋中7店",
      "areaId": "004",
      "manager": "杨俊明",
      "status": "未开业",
      "city": "晋中市",
      "openDate": "未开业",
      "account": "0058"
    },
    {
      "id": "11810001",
      "name": "运城1店（万达广场）",
      "short": "运城1店",
      "areaId": "004",
      "manager": "侯国龙",
      "status": "已开业",
      "city": "运城市",
      "openDate": "2024-05-23",
      "account": "0059"
    },
    {
      "id": "11810002",
      "name": "运城2店（吾悦广场）",
      "short": "运城2店",
      "areaId": "004",
      "manager": "张乃丰",
      "status": "已开业",
      "city": "运城市",
      "openDate": "2024-10-25",
      "account": "0060"
    },
    {
      "id": "11810003",
      "name": "运城3店（苏宁广场）",
      "short": "运城3店",
      "areaId": "004",
      "manager": "刘恒艺",
      "status": "已开业",
      "city": "运城市",
      "openDate": "2024-10-27",
      "account": "0061"
    },
    {
      "id": "11810004",
      "name": "运城4店（临猗县南风广场）",
      "short": "运城4店",
      "areaId": "004",
      "manager": "贺兵兵",
      "status": "已开业",
      "city": "运城市",
      "openDate": "2026-11-05",
      "account": "0062"
    },
    {
      "id": "11810005",
      "name": "运城5店（河津温州城）",
      "short": "运城5店",
      "areaId": "004",
      "manager": "孙浩",
      "status": "已开业",
      "city": "运城市",
      "openDate": "2026-12-15",
      "account": "0063"
    },
    {
      "id": "11810006",
      "name": "运城6店（国科欢乐港店）",
      "short": "运城6店",
      "areaId": "004",
      "manager": "姚樊",
      "status": "未开业",
      "city": "运城市",
      "openDate": "未开业",
      "account": "0064"
    },
    {
      "id": "11810007",
      "name": "运城7店（涑水小镇店）",
      "short": "运城7店",
      "areaId": "004",
      "manager": "武玮欣",
      "status": "未开业",
      "city": "运城市",
      "openDate": "未开业",
      "account": "0065"
    },
    {
      "id": "11810008",
      "name": "运城8店（华曦广场店）",
      "short": "运城8店",
      "areaId": "004",
      "manager": "武昭",
      "status": "未开业",
      "city": "运城市",
      "openDate": "未开业",
      "account": "0066"
    },
    {
      "id": "11640001",
      "name": "长治1店（高新万达）",
      "short": "长治1店",
      "areaId": "005",
      "manager": "柳垚",
      "status": "已开业",
      "city": "长治市",
      "openDate": "2024-07-01",
      "account": "0067"
    },
    {
      "id": "11640002",
      "name": "长治2店（潞鼎广场）",
      "short": "长治2店",
      "areaId": "005",
      "manager": "陈博",
      "status": "已开业",
      "city": "长治市",
      "openDate": "2024-06-30",
      "account": "0068"
    },
    {
      "id": "11640003",
      "name": "长治3店（城隍庙广场）",
      "short": "长治3店",
      "areaId": "005",
      "manager": "裴凤国",
      "status": "已开业",
      "city": "长治市",
      "openDate": "2024-08-17",
      "account": "0069"
    },
    {
      "id": "11640006",
      "name": "长治6店（襄垣华丽港店）",
      "short": "长治6店",
      "areaId": "005",
      "manager": "王晨江",
      "status": "未开业",
      "city": "长治市",
      "openDate": "未开业",
      "account": "0070"
    },
    {
      "id": "11640009",
      "name": "长治9店（富丽源购物广场）",
      "short": "长治9店",
      "areaId": "005",
      "manager": "刘孟怡",
      "status": "未开业",
      "city": "长治市",
      "openDate": "未开业",
      "account": "0071"
    },
    {
      "id": "11680002",
      "name": "晋城2店（兰花城）",
      "short": "晋城2店",
      "areaId": "005",
      "manager": "关家兴",
      "status": "已开业",
      "city": "晋城市",
      "openDate": "2024-11-26",
      "account": "0072"
    },
    {
      "id": "11680004",
      "name": "晋城4店（圣亚购物广场）",
      "short": "晋城4店",
      "areaId": "005",
      "manager": "牟毅",
      "status": "已开业",
      "city": "晋城市",
      "openDate": "2024-12-17",
      "account": "0073"
    },
    {
      "id": "11680005",
      "name": "晋城5店（万达广场）",
      "short": "晋城5店",
      "areaId": "005",
      "manager": "敖玲",
      "status": "已开业",
      "city": "晋城市",
      "openDate": "2024-05-17",
      "account": "0074"
    },
    {
      "id": "11680006",
      "name": "晋城6店（阳城爱琴海晶海广场）",
      "short": "晋城6店",
      "areaId": "005",
      "manager": "李臣",
      "status": "已开业",
      "city": "晋城市",
      "openDate": "2025-01-01",
      "account": "0075"
    },
    {
      "id": "14910027",
      "name": "郑州27店（金水百花里）",
      "short": "郑州27店",
      "areaId": "005",
      "manager": "李开配",
      "status": "已开业",
      "city": "郑州市",
      "openDate": "2023-12-02",
      "account": "0076"
    },
    {
      "id": "15010001",
      "name": "焦作1店（武陟新田360）",
      "short": "焦作1店",
      "areaId": "005",
      "manager": "徐进",
      "status": "已开业",
      "city": "焦作市",
      "openDate": "2024-09-27",
      "account": "0077"
    },
    {
      "id": "15010002",
      "name": "焦作2店（山阳丹尼斯）",
      "short": "焦作2店",
      "areaId": "005",
      "manager": "毛奥冲",
      "status": "已开业",
      "city": "焦作市",
      "openDate": "2024-11-10",
      "account": "0078"
    },
    {
      "id": "15010004",
      "name": "焦作4店（万达广场）",
      "short": "焦作4店",
      "areaId": "005",
      "manager": "栗广",
      "status": "已开业",
      "city": "焦作市",
      "openDate": "2024-12-23",
      "account": "0079"
    },
    {
      "id": "15010005",
      "name": "焦作5店（千千百货）",
      "short": "焦作5店",
      "areaId": "005",
      "manager": "安梦沙",
      "status": "已开业",
      "city": "焦作市",
      "openDate": "2024-12-26",
      "account": "0080"
    },
    {
      "id": "11610004",
      "name": "太原4店（北美N1新奥莱）",
      "short": "太原4店",
      "areaId": "006",
      "manager": "郭春雨",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2023-11-11",
      "account": "0081"
    },
    {
      "id": "11610005",
      "name": "太原5店（茂业天地）",
      "short": "太原5店",
      "areaId": "006",
      "manager": "张福来",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2023-10-16",
      "account": "0082"
    },
    {
      "id": "11610009",
      "name": "太原9店（华宇百花谷）",
      "short": "太原9店",
      "areaId": "006",
      "manager": "高嘉泽",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-07-25",
      "account": "0083"
    },
    {
      "id": "11610012",
      "name": "太原12店（印象城）",
      "short": "太原12店",
      "areaId": "006",
      "manager": "肖春艳",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-11-10",
      "account": "0084"
    },
    {
      "id": "11730001",
      "name": "吕梁1店（宏泰广场）",
      "short": "吕梁1店",
      "areaId": "006",
      "manager": "刘久阳",
      "status": "已开业",
      "city": "吕梁市",
      "openDate": "2024-06-01",
      "account": "0085"
    },
    {
      "id": "11730002",
      "name": "吕梁2店（孝义万达广场）",
      "short": "吕梁2店",
      "areaId": "006",
      "manager": "路冬一",
      "status": "已开业",
      "city": "吕梁市",
      "openDate": "2024-09-03",
      "account": "0086"
    },
    {
      "id": "11730003",
      "name": "吕梁3店（同达森客时代广场）",
      "short": "吕梁3店",
      "areaId": "006",
      "manager": "王跃峰",
      "status": "已开业",
      "city": "吕梁市",
      "openDate": "2024-10-01",
      "account": "0087"
    },
    {
      "id": "11730004",
      "name": "吕梁4店（离石万达店）",
      "short": "吕梁4店",
      "areaId": "006",
      "manager": "孙瑞",
      "status": "已开业",
      "city": "吕梁市",
      "openDate": "2026-12-25",
      "account": "0088"
    },
    {
      "id": "11730005",
      "name": "吕梁5店（恒利源广场店）",
      "short": "吕梁5店",
      "areaId": "006",
      "manager": "李雅汝",
      "status": "未开业",
      "city": "吕梁市",
      "openDate": "未开业",
      "account": "0089"
    },
    {
      "id": "11770001",
      "name": "临汾1店（万达广场）",
      "short": "临汾1店",
      "areaId": "006",
      "manager": "李嘉伟",
      "status": "已开业",
      "city": "临汾市",
      "openDate": "2024-06-08",
      "account": "0090"
    },
    {
      "id": "11770002",
      "name": "临汾2店（生龙国际）",
      "short": "临汾2店",
      "areaId": "006",
      "manager": "夏子惠",
      "status": "已开业",
      "city": "临汾市",
      "openDate": "2024-11-19",
      "account": "0091"
    },
    {
      "id": "11770003",
      "name": "临汾3店（侯马锦都商业广场）",
      "short": "临汾3店",
      "areaId": "006",
      "manager": "黄岩岩",
      "status": "已开业",
      "city": "临汾市",
      "openDate": "2024-12-04",
      "account": "0092"
    },
    {
      "id": "11770004",
      "name": "临汾4店（东城万达店）",
      "short": "临汾4店",
      "areaId": "006",
      "manager": "丁杰",
      "status": "已开业",
      "city": "临汾市",
      "openDate": "2026-12-18",
      "account": "0093"
    },
    {
      "id": "11610001",
      "name": "太原1店（龙城万达）",
      "short": "太原1店",
      "areaId": "007",
      "manager": "焦潇钏",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2023-11-10",
      "account": "0094"
    },
    {
      "id": "11610008",
      "name": "太原8店（同至人购物中心）",
      "short": "太原8店",
      "areaId": "007",
      "manager": "张庆望",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-06-01",
      "account": "0095"
    },
    {
      "id": "11610011",
      "name": "太原11店（中正天街）",
      "short": "太原11店",
      "areaId": "007",
      "manager": "刘富佳",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2024-07-16",
      "account": "0096"
    },
    {
      "id": "11610013",
      "name": "太原13店（龙湖万达广场）",
      "short": "太原13店",
      "areaId": "007",
      "manager": "常迪绯",
      "status": "已开业",
      "city": "太原市",
      "openDate": "2025-01-18",
      "account": "0097"
    },
    {
      "id": "11610020",
      "name": "太原20店（下元商贸店）",
      "short": "太原20店",
      "areaId": "007",
      "manager": "齐中鹏",
      "status": "未开业",
      "city": "太原市",
      "openDate": "未开业",
      "account": "0098"
    },
    {
      "id": "11630001",
      "name": "阳泉1店（万达广场）",
      "short": "阳泉1店",
      "areaId": "007",
      "manager": "李阿颖",
      "status": "已开业",
      "city": "阳泉市",
      "openDate": "2023-04-29",
      "account": "0099"
    },
    {
      "id": "11630003",
      "name": "阳泉3店（天利购物广场）",
      "short": "阳泉3店",
      "areaId": "007",
      "manager": "张岩松",
      "status": "已开业",
      "city": "阳泉市",
      "openDate": "2025-01-01",
      "account": "0100"
    },
    {
      "id": "11690001",
      "name": "朔州1店（万达广场）",
      "short": "朔州1店",
      "areaId": "007",
      "manager": "王鹏鹏",
      "status": "已开业",
      "city": "朔州市",
      "openDate": "2024-12-01",
      "account": "0101"
    },
    {
      "id": "11710001",
      "name": "忻州1店（雁门时尚广场）",
      "short": "忻州1店",
      "areaId": "007",
      "manager": "周彬",
      "status": "已开业",
      "city": "忻州市",
      "openDate": "2024-05-19",
      "account": "0102"
    },
    {
      "id": "11710002",
      "name": "忻州2店（君华新天地）",
      "short": "忻州2店",
      "areaId": "007",
      "manager": "杨丽丽",
      "status": "已开业",
      "city": "忻州市",
      "openDate": "2024-09-17",
      "account": "0103"
    },
    {
      "id": "11710003",
      "name": "忻州3店（原平中央时代广场）",
      "short": "忻州3店",
      "areaId": "007",
      "manager": "赵吉明",
      "status": "已开业",
      "city": "忻州市",
      "openDate": "2024-10-02",
      "account": "0104"
    },
    {
      "id": "11750006",
      "name": "晋中6店（怡然青年广场店）",
      "short": "晋中6店",
      "areaId": "007",
      "manager": "刘旗",
      "status": "未开业",
      "city": "晋中市",
      "openDate": "未开业",
      "account": "0105"
    }
  ]
};

window.TALENT_ACCOUNTS = [
  {
    "id": "666",
    "password": "666",
    "role": "region",
    "name": "白高朋",
    "refId": "666"
  },
  {
    "id": "000",
    "password": "000",
    "role": "area",
    "name": "郭士龙",
    "refId": "000"
  },
  {
    "id": "001",
    "password": "001",
    "role": "area",
    "name": "任建光",
    "refId": "001"
  },
  {
    "id": "002",
    "password": "002",
    "role": "area",
    "name": "韩福亮",
    "refId": "002"
  },
  {
    "id": "003",
    "password": "003",
    "role": "area",
    "name": "王萌",
    "refId": "003"
  },
  {
    "id": "004",
    "password": "004",
    "role": "area",
    "name": "徐誌良",
    "refId": "004"
  },
  {
    "id": "005",
    "password": "005",
    "role": "area",
    "name": "郜一鸣",
    "refId": "005"
  },
  {
    "id": "006",
    "password": "006",
    "role": "area",
    "name": "李万玲",
    "refId": "006"
  },
  {
    "id": "007",
    "password": "007",
    "role": "area",
    "name": "江秀丽",
    "refId": "007"
  },
  {
    "id": "0001",
    "password": "123456",
    "role": "store",
    "name": "张宇航",
    "refId": "11610003"
  },
  {
    "id": "0002",
    "password": "123456",
    "role": "store",
    "name": "葛婷",
    "refId": "11610007"
  },
  {
    "id": "0003",
    "password": "123456",
    "role": "store",
    "name": "杨远",
    "refId": "11610014"
  },
  {
    "id": "0004",
    "password": "123456",
    "role": "store",
    "name": "赵瑞",
    "refId": "11610015"
  },
  {
    "id": "0005",
    "password": "123456",
    "role": "store",
    "name": "徐丹丹",
    "refId": "11610016"
  },
  {
    "id": "0006",
    "password": "123456",
    "role": "store",
    "name": "盛文",
    "refId": "11610017"
  },
  {
    "id": "0007",
    "password": "123456",
    "role": "store",
    "name": "赵小晶",
    "refId": "11610019"
  },
  {
    "id": "0008",
    "password": "123456",
    "role": "store",
    "name": "吴东",
    "refId": "11640007"
  },
  {
    "id": "0009",
    "password": "123456",
    "role": "store",
    "name": "郝淼",
    "refId": "11640008"
  },
  {
    "id": "0010",
    "password": "123456",
    "role": "store",
    "name": "白车力格尔",
    "refId": "11750005"
  },
  {
    "id": "0011",
    "password": "123456",
    "role": "store",
    "name": "赵迎浩",
    "refId": "14910037"
  },
  {
    "id": "0012",
    "password": "123456",
    "role": "store",
    "name": "石勇博",
    "refId": "14930001"
  },
  {
    "id": "0013",
    "password": "123456",
    "role": "store",
    "name": "张圣洁",
    "refId": "14930002"
  },
  {
    "id": "0014",
    "password": "123456",
    "role": "store",
    "name": "张佳光",
    "refId": "14930003"
  },
  {
    "id": "0015",
    "password": "123456",
    "role": "store",
    "name": "张海波",
    "refId": "14930004"
  },
  {
    "id": "0016",
    "password": "123456",
    "role": "store",
    "name": "周育国",
    "refId": "14930005"
  },
  {
    "id": "0017",
    "password": "123456",
    "role": "store",
    "name": "王振铎",
    "refId": "14930009"
  },
  {
    "id": "0018",
    "password": "123456",
    "role": "store",
    "name": "吴永恒",
    "refId": "14930010"
  },
  {
    "id": "0019",
    "password": "123456",
    "role": "store",
    "name": "肖海龙",
    "refId": "14930011"
  },
  {
    "id": "0020",
    "password": "123456",
    "role": "store",
    "name": "曲维凯",
    "refId": "14930012"
  },
  {
    "id": "0021",
    "password": "123456",
    "role": "store",
    "name": "李士杰",
    "refId": "14930013"
  },
  {
    "id": "0022",
    "password": "123456",
    "role": "store",
    "name": "吕志超",
    "refId": "14930014"
  },
  {
    "id": "0023",
    "password": "123456",
    "role": "store",
    "name": "王骏",
    "refId": "15050001"
  },
  {
    "id": "0024",
    "password": "123456",
    "role": "store",
    "name": "高慧慧",
    "refId": "15050002"
  },
  {
    "id": "0025",
    "password": "123456",
    "role": "store",
    "name": "代永飞",
    "refId": "15050003"
  },
  {
    "id": "0026",
    "password": "123456",
    "role": "store",
    "name": "孙金明",
    "refId": "11910001"
  },
  {
    "id": "0027",
    "password": "123456",
    "role": "store",
    "name": "田利",
    "refId": "11910002"
  },
  {
    "id": "0028",
    "password": "123456",
    "role": "store",
    "name": "杨新新",
    "refId": "11910003"
  },
  {
    "id": "0029",
    "password": "123456",
    "role": "store",
    "name": "孙虎",
    "refId": "11910004"
  },
  {
    "id": "0030",
    "password": "123456",
    "role": "store",
    "name": "王欢",
    "refId": "11910005"
  },
  {
    "id": "0031",
    "password": "123456",
    "role": "store",
    "name": "李旭东",
    "refId": "11910006"
  },
  {
    "id": "0032",
    "password": "123456",
    "role": "store",
    "name": "李光辉",
    "refId": "11910007"
  },
  {
    "id": "0033",
    "password": "123456",
    "role": "store",
    "name": "海秋平",
    "refId": "11910008"
  },
  {
    "id": "0034",
    "password": "123456",
    "role": "store",
    "name": "李健",
    "refId": "11910009"
  },
  {
    "id": "0035",
    "password": "123456",
    "role": "store",
    "name": "张国政",
    "refId": "11910010"
  },
  {
    "id": "0036",
    "password": "123456",
    "role": "store",
    "name": "周凌",
    "refId": "11910012"
  },
  {
    "id": "0037",
    "password": "123456",
    "role": "store",
    "name": "谷云龙",
    "refId": "11910016"
  },
  {
    "id": "0038",
    "password": "123456",
    "role": "store",
    "name": "张义峰",
    "refId": "12010001"
  },
  {
    "id": "0039",
    "password": "123456",
    "role": "store",
    "name": "武春宝",
    "refId": "12030001"
  },
  {
    "id": "0040",
    "password": "123456",
    "role": "store",
    "name": "赵百席",
    "refId": "12030002"
  },
  {
    "id": "0041",
    "password": "123456",
    "role": "store",
    "name": "程杰",
    "refId": "11380001"
  },
  {
    "id": "0042",
    "password": "123456",
    "role": "store",
    "name": "李鹤",
    "refId": "11380002"
  },
  {
    "id": "0043",
    "password": "123456",
    "role": "store",
    "name": "李哲铭",
    "refId": "11380003"
  },
  {
    "id": "0044",
    "password": "123456",
    "role": "store",
    "name": "王彩彩",
    "refId": "11380004"
  },
  {
    "id": "0045",
    "password": "123456",
    "role": "store",
    "name": "谷占涛",
    "refId": "11380005"
  },
  {
    "id": "0046",
    "password": "123456",
    "role": "store",
    "name": "薛兴辉",
    "refId": "11380006"
  },
  {
    "id": "0047",
    "password": "123456",
    "role": "store",
    "name": "于子晨",
    "refId": "11380007"
  },
  {
    "id": "0048",
    "password": "123456",
    "role": "store",
    "name": "董妍",
    "refId": "11620001"
  },
  {
    "id": "0049",
    "password": "123456",
    "role": "store",
    "name": "曲俊澎",
    "refId": "11620002"
  },
  {
    "id": "0050",
    "password": "123456",
    "role": "store",
    "name": "李振旭",
    "refId": "11620003"
  },
  {
    "id": "0051",
    "password": "123456",
    "role": "store",
    "name": "王文豪",
    "refId": "11620004"
  },
  {
    "id": "0052",
    "password": "123456",
    "role": "store",
    "name": "李广",
    "refId": "11610006"
  },
  {
    "id": "0053",
    "password": "123456",
    "role": "store",
    "name": "沈彦冬",
    "refId": "11610010"
  },
  {
    "id": "0054",
    "password": "123456",
    "role": "store",
    "name": "李立群",
    "refId": "11610018"
  },
  {
    "id": "0055",
    "password": "123456",
    "role": "store",
    "name": "韩志慧",
    "refId": "11750002"
  },
  {
    "id": "0056",
    "password": "123456",
    "role": "store",
    "name": "徐丽君",
    "refId": "11750003"
  },
  {
    "id": "0057",
    "password": "123456",
    "role": "store",
    "name": "鲁金琳",
    "refId": "11750004"
  },
  {
    "id": "0058",
    "password": "123456",
    "role": "store",
    "name": "杨俊明",
    "refId": "11750007"
  },
  {
    "id": "0059",
    "password": "123456",
    "role": "store",
    "name": "侯国龙",
    "refId": "11810001"
  },
  {
    "id": "0060",
    "password": "123456",
    "role": "store",
    "name": "张乃丰",
    "refId": "11810002"
  },
  {
    "id": "0061",
    "password": "123456",
    "role": "store",
    "name": "刘恒艺",
    "refId": "11810003"
  },
  {
    "id": "0062",
    "password": "123456",
    "role": "store",
    "name": "贺兵兵",
    "refId": "11810004"
  },
  {
    "id": "0063",
    "password": "123456",
    "role": "store",
    "name": "孙浩",
    "refId": "11810005"
  },
  {
    "id": "0064",
    "password": "123456",
    "role": "store",
    "name": "姚樊",
    "refId": "11810006"
  },
  {
    "id": "0065",
    "password": "123456",
    "role": "store",
    "name": "武玮欣",
    "refId": "11810007"
  },
  {
    "id": "0066",
    "password": "123456",
    "role": "store",
    "name": "武昭",
    "refId": "11810008"
  },
  {
    "id": "0067",
    "password": "123456",
    "role": "store",
    "name": "柳垚",
    "refId": "11640001"
  },
  {
    "id": "0068",
    "password": "123456",
    "role": "store",
    "name": "陈博",
    "refId": "11640002"
  },
  {
    "id": "0069",
    "password": "123456",
    "role": "store",
    "name": "裴凤国",
    "refId": "11640003"
  },
  {
    "id": "0070",
    "password": "123456",
    "role": "store",
    "name": "王晨江",
    "refId": "11640006"
  },
  {
    "id": "0071",
    "password": "123456",
    "role": "store",
    "name": "刘孟怡",
    "refId": "11640009"
  },
  {
    "id": "0072",
    "password": "123456",
    "role": "store",
    "name": "关家兴",
    "refId": "11680002"
  },
  {
    "id": "0073",
    "password": "123456",
    "role": "store",
    "name": "牟毅",
    "refId": "11680004"
  },
  {
    "id": "0074",
    "password": "123456",
    "role": "store",
    "name": "敖玲",
    "refId": "11680005"
  },
  {
    "id": "0075",
    "password": "123456",
    "role": "store",
    "name": "李臣",
    "refId": "11680006"
  },
  {
    "id": "0076",
    "password": "123456",
    "role": "store",
    "name": "李开配",
    "refId": "14910027"
  },
  {
    "id": "0077",
    "password": "123456",
    "role": "store",
    "name": "徐进",
    "refId": "15010001"
  },
  {
    "id": "0078",
    "password": "123456",
    "role": "store",
    "name": "毛奥冲",
    "refId": "15010002"
  },
  {
    "id": "0079",
    "password": "123456",
    "role": "store",
    "name": "栗广",
    "refId": "15010004"
  },
  {
    "id": "0080",
    "password": "123456",
    "role": "store",
    "name": "安梦沙",
    "refId": "15010005"
  },
  {
    "id": "0081",
    "password": "123456",
    "role": "store",
    "name": "郭春雨",
    "refId": "11610004"
  },
  {
    "id": "0082",
    "password": "123456",
    "role": "store",
    "name": "张福来",
    "refId": "11610005"
  },
  {
    "id": "0083",
    "password": "123456",
    "role": "store",
    "name": "高嘉泽",
    "refId": "11610009"
  },
  {
    "id": "0084",
    "password": "123456",
    "role": "store",
    "name": "肖春艳",
    "refId": "11610012"
  },
  {
    "id": "0085",
    "password": "123456",
    "role": "store",
    "name": "刘久阳",
    "refId": "11730001"
  },
  {
    "id": "0086",
    "password": "123456",
    "role": "store",
    "name": "路冬一",
    "refId": "11730002"
  },
  {
    "id": "0087",
    "password": "123456",
    "role": "store",
    "name": "王跃峰",
    "refId": "11730003"
  },
  {
    "id": "0088",
    "password": "123456",
    "role": "store",
    "name": "孙瑞",
    "refId": "11730004"
  },
  {
    "id": "0089",
    "password": "123456",
    "role": "store",
    "name": "李雅汝",
    "refId": "11730005"
  },
  {
    "id": "0090",
    "password": "123456",
    "role": "store",
    "name": "李嘉伟",
    "refId": "11770001"
  },
  {
    "id": "0091",
    "password": "123456",
    "role": "store",
    "name": "夏子惠",
    "refId": "11770002"
  },
  {
    "id": "0092",
    "password": "123456",
    "role": "store",
    "name": "黄岩岩",
    "refId": "11770003"
  },
  {
    "id": "0093",
    "password": "123456",
    "role": "store",
    "name": "丁杰",
    "refId": "11770004"
  },
  {
    "id": "0094",
    "password": "123456",
    "role": "store",
    "name": "焦潇钏",
    "refId": "11610001"
  },
  {
    "id": "0095",
    "password": "123456",
    "role": "store",
    "name": "张庆望",
    "refId": "11610008"
  },
  {
    "id": "0096",
    "password": "123456",
    "role": "store",
    "name": "刘富佳",
    "refId": "11610011"
  },
  {
    "id": "0097",
    "password": "123456",
    "role": "store",
    "name": "常迪绯",
    "refId": "11610013"
  },
  {
    "id": "0098",
    "password": "123456",
    "role": "store",
    "name": "齐中鹏",
    "refId": "11610020"
  },
  {
    "id": "0099",
    "password": "123456",
    "role": "store",
    "name": "李阿颖",
    "refId": "11630001"
  },
  {
    "id": "0100",
    "password": "123456",
    "role": "store",
    "name": "张岩松",
    "refId": "11630003"
  },
  {
    "id": "0101",
    "password": "123456",
    "role": "store",
    "name": "王鹏鹏",
    "refId": "11690001"
  },
  {
    "id": "0102",
    "password": "123456",
    "role": "store",
    "name": "周彬",
    "refId": "11710001"
  },
  {
    "id": "0103",
    "password": "123456",
    "role": "store",
    "name": "杨丽丽",
    "refId": "11710002"
  },
  {
    "id": "0104",
    "password": "123456",
    "role": "store",
    "name": "赵吉明",
    "refId": "11710003"
  },
  {
    "id": "0105",
    "password": "123456",
    "role": "store",
    "name": "刘旗",
    "refId": "11750006"
  }
];
