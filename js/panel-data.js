// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-17 01:57",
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
              "pos52": 39.8,
              "drawdown": -11.6,
              "m1": -8.7,
              "m3": -8.5
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 34.3,
              "drawdown": -17.5,
              "m1": -7.8,
              "m3": -11.0
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 32.3,
              "drawdown": -11.6,
              "m1": -8.6,
              "m3": -7.0
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 29.1,
              "drawdown": -15.3,
              "m1": -7.2,
              "m3": -9.3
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
              "pos52": 21.6,
              "drawdown": -38.8,
              "m1": -15.9,
              "m3": -24.9
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 33.2,
              "drawdown": -24.8,
              "m1": -10.7,
              "m3": -17.3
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
              "pos52": 0.0,
              "drawdown": -50.1,
              "m1": -26.7,
              "m3": -44.2
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 72.6,
              "drawdown": -8.6,
              "m1": -8.0,
              "m3": -1.3
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 34.8,
              "drawdown": -23.9,
              "m1": -19.2,
              "m3": -13.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 0.0,
              "drawdown": -34.7,
              "m1": -11.2,
              "m3": -23.4
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 61.1,
              "drawdown": -11.7,
              "m1": -5.9,
              "m3": 2.0
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 52.8,
              "drawdown": -15.4,
              "m1": 2.6,
              "m3": -2.2
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 35.6,
              "drawdown": -25.1,
              "m1": -6.2,
              "m3": 2.3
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
              "pos52": 0.0,
              "drawdown": -50.1,
              "m1": -26.7,
              "m3": -44.2
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 49.0,
              "drawdown": -36.0,
              "m1": -22.1,
              "m3": -18.9
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 31.0,
              "drawdown": -27.1,
              "m1": 0.8,
              "m3": 3.3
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
              "pos52": 20.7,
              "drawdown": -34.5,
              "m1": -20.1,
              "m3": -23.8
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 14.6,
              "drawdown": -63.6,
              "m1": -14.0,
              "m3": -49.2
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
              "pos52": 29.5,
              "drawdown": -57.3,
              "m1": 9.0,
              "m3": -26.2
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 52.4,
              "drawdown": -38.7,
              "m1": -4.5,
              "m3": -19.8
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 29.4,
              "drawdown": -50.1,
              "m1": -8.7,
              "m3": -27.3
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 2.2,
              "drawdown": -92.2,
              "m1": 12.7,
              "m3": -62.4
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 20.3,
              "drawdown": -52.3,
              "m1": -9.2,
              "m3": -30.4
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
              "pos52": 19.3,
              "drawdown": -73.8,
              "m1": 19.2,
              "m3": -47.2
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 15.4,
              "drawdown": -77.7,
              "m1": -5.8,
              "m3": -51.7
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 21.2,
              "drawdown": -71.8,
              "m1": -25.7,
              "m3": -56.7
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
              "pos52": 28.9,
              "drawdown": -53.2,
              "m1": -3.3,
              "m3": -34.7
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 25.4,
              "drawdown": -58.0,
              "m1": 6.0,
              "m3": -24.9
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
              "m1": -0.4,
              "m3": -40.0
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
              "pos52": 31.7,
              "drawdown": -41.2,
              "m1": 15.1,
              "m3": -13.4
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 32.6,
              "drawdown": -48.4,
              "m1": -1.9,
              "m3": -36.3
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 9.0,
              "drawdown": -56.2,
              "m1": -0.4,
              "m3": -16.8
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 9.9,
              "drawdown": -60.8,
              "m1": -12.4,
              "m3": -27.8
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
              "pos52": 6.3,
              "drawdown": -67.0,
              "m1": 14.9,
              "m3": -50.7
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 9.7,
              "drawdown": -66.9,
              "m1": 27.6,
              "m3": -52.3
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 20.3,
              "drawdown": -56.7,
              "m1": 40.2,
              "m3": -41.3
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
              "pos52": 34.8,
              "drawdown": -23.9,
              "m1": -19.2,
              "m3": -13.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 0.0,
              "drawdown": -34.7,
              "m1": -11.2,
              "m3": -23.4
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 61.1,
              "drawdown": -11.7,
              "m1": -5.9,
              "m3": 2.0
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 8.9,
              "drawdown": -56.0,
              "m1": -13.6,
              "m3": -24.1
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
              "pos52": 1.8,
              "drawdown": -70.1,
              "m1": -22.4,
              "m3": -50.5
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 8.2,
              "drawdown": -55.2,
              "m1": -16.7,
              "m3": -29.7
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 39.4,
              "drawdown": -49.2,
              "m1": -13.4,
              "m3": -47.0
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 1.9,
              "drawdown": -58.0,
              "m1": -21.5,
              "m3": -42.8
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
