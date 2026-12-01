// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-01 10:16",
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
              "pos52": 69.3,
              "drawdown": -5.9,
              "m1": -4.7,
              "m3": -4.2
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 49.9,
              "drawdown": -13.4,
              "m1": -8.0,
              "m3": -8.1
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 64.5,
              "drawdown": -6.1,
              "m1": -2.8,
              "m3": -4.2
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 53.4,
              "drawdown": -10.1,
              "m1": -3.7,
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
              "pos52": 33.6,
              "drawdown": -32.8,
              "m1": -20.0,
              "m3": -19.3
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 46.3,
              "drawdown": -19.9,
              "m1": -14.2,
              "m3": -13.1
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
              "pos52": 23.8,
              "drawdown": -36.2,
              "m1": -28.6,
              "m3": -30.8
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 96.0,
              "drawdown": -1.3,
              "m1": 1.5,
              "m3": 11.8
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 66.8,
              "drawdown": -12.2,
              "m1": -7.9,
              "m3": -3.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 21.8,
              "drawdown": -26.6,
              "m1": 4.0,
              "m3": -13.0
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 70.3,
              "drawdown": -8.9,
              "m1": 6.1,
              "m3": -0.4
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 43.0,
              "drawdown": -18.5,
              "m1": 1.4,
              "m3": 10.8
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 60.2,
              "drawdown": -15.5,
              "m1": 2.6,
              "m3": 12.4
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
              "pos52": 23.8,
              "drawdown": -36.2,
              "m1": -28.6,
              "m3": -30.8
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 51.7,
              "drawdown": -34.1,
              "m1": -24.5,
              "m3": -9.1
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 17.4,
              "drawdown": -32.4,
              "m1": -6.0,
              "m3": -12.3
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
              "pos52": 42.9,
              "drawdown": -24.8,
              "m1": -15.4,
              "m3": -11.8
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 22.1,
              "drawdown": -58.0,
              "m1": -35.7,
              "m3": -33.9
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
              "pos52": 31.6,
              "drawdown": -56.0,
              "m1": -12.7,
              "m3": -22.3
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 47.1,
              "drawdown": -43.1,
              "m1": -26.1,
              "m3": -28.0
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 36.8,
              "drawdown": -45.7,
              "m1": -15.6,
              "m3": -23.5
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 3.2,
              "drawdown": -91.2,
              "m1": -32.6,
              "m3": -55.7
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 24.9,
              "drawdown": -49.3,
              "m1": -20.9,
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
              "pos52": 19.8,
              "drawdown": -73.8,
              "m1": -34.6,
              "m3": -43.0
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 19.0,
              "drawdown": -74.5,
              "m1": -34.1,
              "m3": -42.7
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
              "pos52": 36.7,
              "drawdown": -48.4,
              "m1": -19.5,
              "m3": -31.9
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 28.2,
              "drawdown": -56.9,
              "m1": -18.7,
              "m3": -28.6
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
              "pos52": 7.5,
              "drawdown": -69.4,
              "m1": 3.1,
              "m3": -39.2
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
              "pos52": 30.0,
              "drawdown": -43.2,
              "m1": 2.3,
              "m3": -12.7
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 29.8,
              "drawdown": -51.4,
              "m1": -40.1,
              "m3": -39.8
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 8.9,
              "drawdown": -56.3,
              "m1": -6.5,
              "m3": -21.0
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 19.2,
              "drawdown": -55.9,
              "m1": -20.9,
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
              "pos52": 10.3,
              "drawdown": -64.1,
              "m1": -10.0,
              "m3": -41.8
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 13.9,
              "drawdown": -63.8,
              "m1": 15.4,
              "m3": -44.6
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 20.2,
              "drawdown": -56.8,
              "m1": 7.9,
              "m3": -39.5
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
              "pos52": 66.8,
              "drawdown": -12.2,
              "m1": -7.9,
              "m3": -3.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 21.8,
              "drawdown": -26.6,
              "m1": 4.0,
              "m3": -13.0
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 70.3,
              "drawdown": -8.9,
              "m1": 6.1,
              "m3": -0.4
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 6.4,
              "drawdown": -55.2,
              "m1": -20.9,
              "m3": -25.7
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
              "drawdown": -65.2,
              "m1": -21.0,
              "m3": -43.5
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 16.8,
              "drawdown": -50.1,
              "m1": -23.6,
              "m3": -27.4
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 45.7,
              "drawdown": -44.1,
              "m1": -30.9,
              "m3": -27.9
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 11.0,
              "drawdown": -52.6,
              "m1": -30.9,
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
