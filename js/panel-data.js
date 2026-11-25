// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-11-25 04:40",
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
              "pos52": 59.9,
              "drawdown": -7.7,
              "m1": -6.1,
              "m3": -5.9
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 40.0,
              "drawdown": -16.0,
              "m1": -10.4,
              "m3": -10.2
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 56.2,
              "drawdown": -7.5,
              "m1": -4.3,
              "m3": -6.1
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 43.6,
              "drawdown": -12.2,
              "m1": -3.6,
              "m3": -10.4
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
              "pos52": 26.8,
              "drawdown": -36.2,
              "m1": -21.2,
              "m3": -23.2
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 40.0,
              "drawdown": -22.2,
              "m1": -15.7,
              "m3": -14.0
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
              "pos52": 26.3,
              "drawdown": -35.1,
              "m1": -28.1,
              "m3": -25.8
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 98.0,
              "drawdown": -0.6,
              "m1": 3.0,
              "m3": 13.0
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 71.2,
              "drawdown": -10.6,
              "m1": -6.7,
              "m3": 0.1
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 10.1,
              "drawdown": -30.6,
              "m1": -11.9,
              "m3": -18.4
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 62.8,
              "drawdown": -11.2,
              "m1": 1.3,
              "m3": -3.1
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 25.7,
              "drawdown": -24.1,
              "m1": -6.5,
              "m3": 2.5
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 45.1,
              "drawdown": -21.5,
              "m1": -1.8,
              "m3": 11.2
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
              "pos52": 26.3,
              "drawdown": -35.1,
              "m1": -28.1,
              "m3": -25.8
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 48.5,
              "drawdown": -36.4,
              "m1": -22.2,
              "m3": -14.1
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 5.1,
              "drawdown": -37.3,
              "m1": -8.5,
              "m3": -15.2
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
              "pos52": 35.3,
              "drawdown": -28.1,
              "m1": -17.7,
              "m3": -16.2
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 18.0,
              "drawdown": -61.1,
              "m1": -39.4,
              "m3": -37.9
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
              "pos52": 22.3,
              "drawdown": -63.9,
              "m1": -21.5,
              "m3": -37.0
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 41.0,
              "drawdown": -48.1,
              "m1": -30.3,
              "m3": -32.9
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 29.2,
              "drawdown": -51.5,
              "m1": -22.3,
              "m3": -31.7
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 0.5,
              "drawdown": -93.9,
              "m1": -39.7,
              "m3": -69.4
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 15.4,
              "drawdown": -55.5,
              "m1": -25.7,
              "m3": -36.3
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
              "pos52": 12.4,
              "drawdown": -80.9,
              "m1": -45.7,
              "m3": -60.7
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 12.5,
              "drawdown": -80.8,
              "m1": -44.6,
              "m3": -57.3
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 26.2,
              "drawdown": -67.7,
              "m1": -45.2,
              "m3": -52.7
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
              "pos52": 27.0,
              "drawdown": -55.8,
              "m1": -25.1,
              "m3": -42.9
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 20.1,
              "drawdown": -63.3,
              "m1": -23.1,
              "m3": -41.6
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
              "pos52": 0.0,
              "drawdown": -74.0,
              "m1": -17.4,
              "m3": -50.3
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
              "pos52": 17.0,
              "drawdown": -54.0,
              "m1": -11.4,
              "m3": -33.3
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 23.3,
              "drawdown": -57.0,
              "m1": -40.5,
              "m3": -48.1
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 1.1,
              "drawdown": -61.1,
              "m1": -10.8,
              "m3": -33.7
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 10.6,
              "drawdown": -61.8,
              "m1": -28.8,
              "m3": -40.8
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
              "pos52": 2.6,
              "drawdown": -69.7,
              "m1": -27.4,
              "m3": -53.6
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 5.6,
              "drawdown": -69.9,
              "m1": -22.7,
              "m3": -55.6
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 12.6,
              "drawdown": -62.2,
              "m1": -29.0,
              "m3": -51.5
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
              "pos52": 71.2,
              "drawdown": -10.6,
              "m1": -6.7,
              "m3": 0.1
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 10.1,
              "drawdown": -30.6,
              "m1": -11.9,
              "m3": -18.4
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 62.8,
              "drawdown": -11.2,
              "m1": 1.3,
              "m3": -3.1
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 5.7,
              "drawdown": -55.6,
              "m1": -13.1,
              "m3": -26.2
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
              "pos52": 3.1,
              "drawdown": -69.1,
              "m1": -22.8,
              "m3": -51.6
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 10.7,
              "drawdown": -53.8,
              "m1": -12.9,
              "m3": -34.1
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 38.7,
              "drawdown": -49.7,
              "m1": -36.8,
              "m3": -36.2
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 7.1,
              "drawdown": -54.9,
              "m1": -30.8,
              "m3": -39.5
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
