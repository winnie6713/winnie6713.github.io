// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-09 06:15",
  "note": "数据来自雅虎财经，每日自动更新，仅供学习参考",
  "sectors": [
    {
      "id": "01",
      "name": "指数与行业 ETF",
      "groups": [
        {
          "name": "宽基指数",
          "rows": [
            {
              "name": "标普500 ETF",
              "code": "SPY",
              "market": "美股",
              "pos52": 63.6,
              "drawdown": -7.0,
              "m1": -1.5,
              "m3": -4.8
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 45.7,
              "drawdown": -14.5,
              "m1": -1.0,
              "m3": -9.2
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 64.6,
              "drawdown": -6.1,
              "m1": -0.8,
              "m3": -2.8
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 48.7,
              "drawdown": -11.1,
              "m1": -1.2,
              "m3": -6.7
            }
          ]
        },
        {
          "name": "行业 ETF",
          "rows": [
            {
              "name": "半导体 ETF",
              "code": "SMH",
              "market": "美股",
              "pos52": 25.6,
              "drawdown": -36.8,
              "m1": -8.8,
              "m3": -26.4
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 43.2,
              "drawdown": -21.0,
              "m1": -3.2,
              "m3": -15.0
            }
          ]
        }
      ]
    },
    {
      "id": "02",
      "name": "美股七巨头",
      "groups": [
        {
          "name": "Magnificent 7",
          "rows": [
            {
              "name": "英伟达",
              "code": "NVDA",
              "market": "美股",
              "pos52": 4.0,
              "drawdown": -45.6,
              "m1": -30.3,
              "m3": -41.8
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 96.0,
              "drawdown": -1.3,
              "m1": 3.5,
              "m3": 12.4
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 61.7,
              "drawdown": -14.0,
              "m1": -10.0,
              "m3": -2.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 14.2,
              "drawdown": -29.2,
              "m1": -0.0,
              "m3": -13.9
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 71.1,
              "drawdown": -8.7,
              "m1": 0.1,
              "m3": 2.8
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 53.7,
              "drawdown": -15.0,
              "m1": 8.3,
              "m3": 1.1
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 34.7,
              "drawdown": -25.6,
              "m1": 1.8,
              "m3": -0.8
            }
          ]
        }
      ]
    },
    {
      "id": "03",
      "name": "半导体芯片（设计、制造与 IP）",
      "groups": [
        {
          "name": "设计与算力",
          "rows": [
            {
              "name": "英伟达",
              "code": "NVDA",
              "market": "美股",
              "pos52": 4.0,
              "drawdown": -45.6,
              "m1": -30.3,
              "m3": -41.8
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 49.7,
              "drawdown": -35.5,
              "m1": -6.7,
              "m3": -19.6
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 10.9,
              "drawdown": -35.0,
              "m1": 6.2,
              "m3": -14.2
            }
          ]
        },
        {
          "name": "制造与代工",
          "rows": [
            {
              "name": "台积电",
              "code": "TSM",
              "market": "美股",
              "pos52": 29.8,
              "drawdown": -30.5,
              "m1": -10.1,
              "m3": -22.2
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 18.4,
              "drawdown": -60.7,
              "m1": -1.7,
              "m3": -47.9
            }
          ]
        }
      ]
    },
    {
      "id": "04",
      "name": "存储、硬盘与存储 ETF",
      "groups": [
        {
          "name": "HBM/DRAM 三巨头",
          "rows": [
            {
              "name": "SK海力士",
              "code": "000660.KS",
              "market": "韩国",
              "pos52": 30.4,
              "drawdown": -57.0,
              "m1": 3.6,
              "m3": -29.6
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 44.5,
              "drawdown": -45.2,
              "m1": -3.6,
              "m3": -35.3
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 31.7,
              "drawdown": -49.1,
              "m1": -8.8,
              "m3": -31.7
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 2.6,
              "drawdown": -91.8,
              "m1": 16.0,
              "m3": -62.9
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 22.8,
              "drawdown": -50.7,
              "m1": 1.3,
              "m3": -35.3
            }
          ]
        },
        {
          "name": "NAND 与闪存",
          "rows": [
            {
              "name": "铠侠",
              "code": "285A",
              "market": "日股",
              "pos52": 19.5,
              "drawdown": -74.1,
              "m1": 12.9,
              "m3": -45.5
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 19.2,
              "drawdown": -74.3,
              "m1": 19.2,
              "m3": -51.8
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 24.1,
              "drawdown": -69.3,
              "m1": -14.2,
              "m3": -59.4
            }
          ]
        },
        {
          "name": "HDD 近线存储",
          "rows": [
            {
              "name": "希捷科技",
              "code": "STX",
              "market": "美股",
              "pos52": 29.3,
              "drawdown": -53.0,
              "m1": 11.5,
              "m3": -42.0
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 22.9,
              "drawdown": -60.0,
              "m1": 13.2,
              "m3": -38.1
            }
          ]
        },
        {
          "name": "存储模组",
          "rows": [
            {
              "name": "江波龙",
              "code": "301308",
              "market": "A股",
              "pos52": 4.3,
              "drawdown": -71.8,
              "m1": -7.6,
              "m3": -43.3
            }
          ]
        }
      ]
    },
    {
      "id": "05",
      "name": "光连接与光模块（衬底→芯片→模块→CPO）",
      "groups": [
        {
          "name": "海外光模块/光器件",
          "rows": [
            {
              "name": "Coherent",
              "code": "COHR",
              "market": "美股",
              "pos52": 23.6,
              "drawdown": -46.0,
              "m1": 19.5,
              "m3": -24.0
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 29.5,
              "drawdown": -50.8,
              "m1": 3.5,
              "m3": -43.7
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 5.7,
              "drawdown": -58.3,
              "m1": -4.8,
              "m3": -25.5
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 14.1,
              "drawdown": -57.9,
              "m1": 8.4,
              "m3": -22.0
            }
          ]
        },
        {
          "name": "国内光模块（A股）",
          "rows": [
            {
              "name": "中际旭创",
              "code": "300308",
              "market": "A股",
              "pos52": 1.0,
              "drawdown": -70.8,
              "m1": -14.4,
              "m3": -50.3
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 4.4,
              "drawdown": -70.8,
              "m1": -3.1,
              "m3": -53.7
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 13.6,
              "drawdown": -61.4,
              "m1": 8.0,
              "m3": -45.0
            }
          ]
        }
      ]
    },
    {
      "id": "06",
      "name": "云与 AI 算力数据中心",
      "groups": [
        {
          "name": "超大规模云厂",
          "rows": [
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 61.7,
              "drawdown": -14.0,
              "m1": -10.0,
              "m3": -2.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 14.2,
              "drawdown": -29.2,
              "m1": -0.0,
              "m3": -13.9
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 71.1,
              "drawdown": -8.7,
              "m1": 0.1,
              "m3": 2.8
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 1.6,
              "drawdown": -60.6,
              "m1": -16.3,
              "m3": -39.7
            }
          ]
        },
        {
          "name": "AI 云新势力与算力配套",
          "rows": [
            {
              "name": "CoreWeave",
              "code": "CRWV",
              "market": "美股",
              "pos52": 5.4,
              "drawdown": -67.5,
              "m1": -3.3,
              "m3": -52.7
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 12.9,
              "drawdown": -52.4,
              "m1": -2.1,
              "m3": -31.9
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 48.5,
              "drawdown": -41.8,
              "m1": 4.1,
              "m3": -36.0
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 6.1,
              "drawdown": -55.5,
              "m1": -22.3,
              "m3": -42.6
            }
          ]
        }
      ]
    },
    {
      "id": "07",
      "name": "半导体设备",
      "groups": []
    },
    {
      "id": "08",
      "name": "半导体材料",
      "groups": []
    },
    {
      "id": "09",
      "name": "封装测试（OSAT 与先进封装）",
      "groups": []
    }
  ]
};
