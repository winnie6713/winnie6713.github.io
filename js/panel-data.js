// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-10 10:03",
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
              "pos52": 63.8,
              "drawdown": -7.0,
              "m1": -3.7,
              "m3": -4.1
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 47.7,
              "drawdown": -13.9,
              "m1": -3.8,
              "m3": -7.7
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 64.7,
              "drawdown": -6.1,
              "m1": -2.9,
              "m3": -2.2
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 51.6,
              "drawdown": -10.5,
              "m1": -3.6,
              "m3": -5.1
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
              "pos52": 29.5,
              "drawdown": -34.9,
              "m1": -10.6,
              "m3": -22.2
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 45.0,
              "drawdown": -20.4,
              "m1": -5.9,
              "m3": -13.0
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
              "pos52": 6.6,
              "drawdown": -44.4,
              "m1": -25.5,
              "m3": -39.1
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 94.4,
              "drawdown": -1.7,
              "m1": 0.5,
              "m3": 8.0
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 52.4,
              "drawdown": -17.5,
              "m1": -15.8,
              "m3": -6.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 12.8,
              "drawdown": -29.7,
              "m1": -1.9,
              "m3": -15.0
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 68.9,
              "drawdown": -9.3,
              "m1": -3.5,
              "m3": 2.2
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 50.0,
              "drawdown": -16.3,
              "m1": 1.5,
              "m3": 1.1
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 26.5,
              "drawdown": -28.8,
              "m1": -7.7,
              "m3": -4.0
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
              "pos52": 6.6,
              "drawdown": -44.4,
              "m1": -25.5,
              "m3": -39.1
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 53.9,
              "drawdown": -32.6,
              "m1": -13.9,
              "m3": -13.1
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 13.2,
              "drawdown": -34.1,
              "m1": -1.0,
              "m3": -12.2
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
              "pos52": 31.6,
              "drawdown": -29.7,
              "m1": -12.1,
              "m3": -20.0
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 20.5,
              "drawdown": -59.2,
              "m1": -3.1,
              "m3": -42.6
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
              "pos52": 32.0,
              "drawdown": -55.7,
              "m1": 1.2,
              "m3": -27.9
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 52.0,
              "drawdown": -39.1,
              "m1": 0.8,
              "m3": -24.4
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 33.9,
              "drawdown": -47.5,
              "m1": -9.3,
              "m3": -29.4
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 3.0,
              "drawdown": -91.5,
              "m1": 1.1,
              "m3": -64.0
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 27.0,
              "drawdown": -47.9,
              "m1": 0.7,
              "m3": -28.1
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
              "pos52": 19.9,
              "drawdown": -73.7,
              "m1": 5.1,
              "m3": -47.4
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -73.7,
              "m1": 7.5,
              "m3": -48.0
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 25.6,
              "drawdown": -68.0,
              "m1": -15.7,
              "m3": -55.8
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
              "pos52": 32.2,
              "drawdown": -50.8,
              "m1": 6.3,
              "m3": -37.6
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 25.7,
              "drawdown": -57.7,
              "m1": 8.8,
              "m3": -31.6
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
              "pos52": 5.3,
              "drawdown": -71.1,
              "m1": -9.6,
              "m3": -39.7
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
              "pos52": 27.6,
              "drawdown": -43.6,
              "m1": 6.9,
              "m3": -17.9
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 32.6,
              "drawdown": -48.6,
              "m1": -2.3,
              "m3": -37.7
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 11.2,
              "drawdown": -54.9,
              "m1": -8.0,
              "m3": -16.7
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 14.3,
              "drawdown": -57.9,
              "m1": -1.9,
              "m3": -21.0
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
              "pos52": 2.1,
              "drawdown": -70.0,
              "m1": -23.7,
              "m3": -49.1
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 5.6,
              "drawdown": -69.9,
              "m1": -14.6,
              "m3": -52.5
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 14.4,
              "drawdown": -60.9,
              "m1": -3.8,
              "m3": -44.2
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
              "pos52": 52.4,
              "drawdown": -17.5,
              "m1": -15.8,
              "m3": -6.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 12.8,
              "drawdown": -29.7,
              "m1": -1.9,
              "m3": -15.0
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 68.9,
              "drawdown": -9.3,
              "m1": -3.5,
              "m3": 2.2
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 3.0,
              "drawdown": -59.7,
              "m1": -17.1,
              "m3": -34.8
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
              "pos52": 7.5,
              "drawdown": -66.0,
              "m1": -4.2,
              "m3": -47.3
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 15.6,
              "drawdown": -50.8,
              "m1": -7.7,
              "m3": -25.4
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.1,
              "drawdown": -39.8,
              "m1": 2.2,
              "m3": -30.0
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 11.3,
              "drawdown": -52.4,
              "m1": -16.5,
              "m3": -36.1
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
