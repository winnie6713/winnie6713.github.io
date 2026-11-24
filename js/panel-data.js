// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-11-24 05:40",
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
              "pos52": 62.2,
              "drawdown": -7.3,
              "m1": -5.0,
              "m3": -5.5
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 46.4,
              "drawdown": -14.3,
              "m1": -7.6,
              "m3": -8.3
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 51.9,
              "drawdown": -8.3,
              "m1": -4.8,
              "m3": -7.0
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 42.3,
              "drawdown": -12.7,
              "m1": -3.6,
              "m3": -11.0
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
              "pos52": 36.9,
              "drawdown": -31.2,
              "m1": -12.7,
              "m3": -17.2
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 47.0,
              "drawdown": -19.6,
              "m1": -11.4,
              "m3": -10.5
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
              "pos52": 34.8,
              "drawdown": -31.0,
              "m1": -21.8,
              "m3": -22.4
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 93.5,
              "drawdown": -2.0,
              "m1": 0.5,
              "m3": 12.7
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 69.4,
              "drawdown": -11.2,
              "m1": -5.9,
              "m3": 0.4
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 12.3,
              "drawdown": -29.8,
              "m1": -11.9,
              "m3": -18.6
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 66.4,
              "drawdown": -10.1,
              "m1": 3.0,
              "m3": -2.2
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 28.8,
              "drawdown": -23.1,
              "m1": -7.0,
              "m3": 4.9
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 45.5,
              "drawdown": -21.3,
              "m1": 3.6,
              "m3": 10.1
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
              "pos52": 34.8,
              "drawdown": -31.0,
              "m1": -21.8,
              "m3": -22.4
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 57.3,
              "drawdown": -30.2,
              "m1": -12.3,
              "m3": -5.4
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 11.7,
              "drawdown": -34.7,
              "m1": -2.5,
              "m3": -11.9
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
              "pos52": 42.1,
              "drawdown": -25.2,
              "m1": -13.1,
              "m3": -12.7
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 22.7,
              "drawdown": -57.7,
              "m1": -31.4,
              "m3": -31.8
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
              "pos52": 27.4,
              "drawdown": -59.7,
              "m1": -7.8,
              "m3": -32.0
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 48.9,
              "drawdown": -41.7,
              "m1": -19.4,
              "m3": -24.1
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 37.2,
              "drawdown": -46.1,
              "m1": -10.0,
              "m3": -30.7
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 2.1,
              "drawdown": -92.4,
              "m1": -23.6,
              "m3": -61.2
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 22.3,
              "drawdown": -51.0,
              "m1": -15.9,
              "m3": -29.6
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
              "pos52": 15.7,
              "drawdown": -77.8,
              "m1": -36.3,
              "m3": -51.7
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 15.0,
              "drawdown": -78.4,
              "m1": -36.8,
              "m3": -52.6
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
              "pos52": 31.9,
              "drawdown": -52.4,
              "m1": -17.5,
              "m3": -36.7
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 24.6,
              "drawdown": -60.2,
              "m1": -13.5,
              "m3": -34.0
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
              "pos52": 1.7,
              "drawdown": -72.7,
              "m1": -15.3,
              "m3": -48.0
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
              "pos52": 24.1,
              "drawdown": -49.4,
              "m1": 3.1,
              "m3": -25.1
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 30.1,
              "drawdown": -52.0,
              "m1": -28.0,
              "m3": -38.5
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 9.6,
              "drawdown": -55.9,
              "m1": 4.5,
              "m3": -23.7
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 16.5,
              "drawdown": -57.8,
              "m1": -17.3,
              "m3": -31.7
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
              "pos52": 3.5,
              "drawdown": -69.0,
              "m1": -28.0,
              "m3": -52.1
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 6.4,
              "drawdown": -69.3,
              "m1": -25.6,
              "m3": -54.5
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 8.8,
              "drawdown": -64.9,
              "m1": -36.9,
              "m3": -55.1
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
              "pos52": 69.4,
              "drawdown": -11.2,
              "m1": -5.9,
              "m3": 0.4
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 12.3,
              "drawdown": -29.8,
              "m1": -11.9,
              "m3": -18.6
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 66.4,
              "drawdown": -10.1,
              "m1": 3.0,
              "m3": -2.2
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 8.6,
              "drawdown": -53.9,
              "m1": -9.9,
              "m3": -21.2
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
              "pos52": 9.0,
              "drawdown": -65.0,
              "m1": -10.9,
              "m3": -45.1
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 16.2,
              "drawdown": -50.4,
              "m1": -4.1,
              "m3": -27.1
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 47.0,
              "drawdown": -43.0,
              "m1": -26.6,
              "m3": -25.7
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 13.5,
              "drawdown": -51.1,
              "m1": -25.5,
              "m3": -36.2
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
