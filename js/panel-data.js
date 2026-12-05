// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-05 03:12",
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
              "pos52": 66.1,
              "drawdown": -6.5,
              "m1": -5.1,
              "m3": -5.2
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 48.0,
              "drawdown": -13.9,
              "m1": -5.4,
              "m3": -8.9
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 64.6,
              "drawdown": -6.1,
              "m1": -4.7,
              "m3": -4.6
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 56.7,
              "drawdown": -9.4,
              "m1": -2.9,
              "m3": -6.6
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
              "pos52": 31.0,
              "drawdown": -34.1,
              "m1": -12.6,
              "m3": -22.3
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 44.9,
              "drawdown": -20.4,
              "m1": -8.9,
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
              "pos52": 11.9,
              "drawdown": -41.9,
              "m1": -30.5,
              "m3": -39.6
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 88.8,
              "drawdown": -3.5,
              "m1": -1.0,
              "m3": 8.2
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 48.5,
              "drawdown": -18.9,
              "m1": -18.9,
              "m3": -9.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 14.7,
              "drawdown": -29.0,
              "m1": -1.2,
              "m3": -15.7
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 65.4,
              "drawdown": -10.4,
              "m1": -4.3,
              "m3": -1.5
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 39.9,
              "drawdown": -19.5,
              "m1": -0.7,
              "m3": 1.5
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 58.6,
              "drawdown": -16.2,
              "m1": 6.6,
              "m3": 16.0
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
              "pos52": 11.9,
              "drawdown": -41.9,
              "m1": -30.5,
              "m3": -39.6
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 56.8,
              "drawdown": -30.5,
              "m1": -7.7,
              "m3": -5.5
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 13.6,
              "drawdown": -33.9,
              "m1": -2.6,
              "m3": -11.2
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
              "pos52": 39.6,
              "drawdown": -26.2,
              "m1": -9.4,
              "m3": -16.2
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 21.4,
              "drawdown": -58.5,
              "m1": 0.4,
              "m3": -38.9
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
              "pos52": 31.3,
              "drawdown": -56.2,
              "m1": 1.0,
              "m3": -20.8
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 50.8,
              "drawdown": -40.1,
              "m1": -8.6,
              "m3": -28.5
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 34.6,
              "drawdown": -47.0,
              "m1": -6.3,
              "m3": -23.3
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 4.3,
              "drawdown": -90.1,
              "m1": -15.2,
              "m3": -44.6
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 27.3,
              "drawdown": -47.7,
              "m1": -6.4,
              "m3": -29.3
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
              "pos52": 20.6,
              "drawdown": -73.1,
              "m1": -9.2,
              "m3": -41.4
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 22.6,
              "drawdown": -71.1,
              "m1": 6.0,
              "m3": -45.3
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 29.0,
              "drawdown": -64.9,
              "m1": -21.0,
              "m3": -52.9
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
              "pos52": 32.8,
              "drawdown": -50.3,
              "m1": -2.5,
              "m3": -36.0
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 25.8,
              "drawdown": -57.7,
              "m1": -2.5,
              "m3": -32.4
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
              "m1": -7.4,
              "m3": -45.2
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
              "pos52": 29.0,
              "drawdown": -42.8,
              "m1": 25.2,
              "m3": -13.3
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 32.0,
              "drawdown": -49.0,
              "m1": -7.8,
              "m3": -34.4
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 8.3,
              "drawdown": -56.7,
              "m1": -5.4,
              "m3": -20.7
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 17.9,
              "drawdown": -55.7,
              "m1": 2.1,
              "m3": -13.4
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
              "pos52": 4.8,
              "drawdown": -68.1,
              "m1": -10.8,
              "m3": -48.3
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 8.5,
              "drawdown": -67.8,
              "m1": 5.9,
              "m3": -51.1
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 15.1,
              "drawdown": -60.4,
              "m1": 8.3,
              "m3": -46.6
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
              "pos52": 48.5,
              "drawdown": -18.9,
              "m1": -18.9,
              "m3": -9.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 14.7,
              "drawdown": -29.0,
              "m1": -1.2,
              "m3": -15.7
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 65.4,
              "drawdown": -10.4,
              "m1": -4.3,
              "m3": -1.5
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 0.0,
              "drawdown": -60.4,
              "m1": -21.2,
              "m3": -38.4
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
              "pos52": 8.6,
              "drawdown": -65.3,
              "m1": -1.0,
              "m3": -46.4
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 18.5,
              "drawdown": -49.0,
              "m1": -6.8,
              "m3": -31.7
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.3,
              "drawdown": -39.6,
              "m1": -4.6,
              "m3": -32.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 13.5,
              "drawdown": -51.1,
              "m1": -17.1,
              "m3": -38.0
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
