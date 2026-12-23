// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-23 01:51",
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
              "pos52": 69.9,
              "drawdown": -5.8,
              "m1": 2.5,
              "m3": -5.1
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 60.3,
              "drawdown": -10.6,
              "m1": 5.3,
              "m3": -9.1
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 54.9,
              "drawdown": -7.7,
              "m1": 1.7,
              "m3": -3.6
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 45.9,
              "drawdown": -11.7,
              "m1": 1.7,
              "m3": -6.5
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
              "pos52": 34.7,
              "drawdown": -30.2,
              "m1": 4.4,
              "m3": -23.1
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 55.7,
              "drawdown": -16.4,
              "m1": 5.1,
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
              "pos52": 18.6,
              "drawdown": -40.8,
              "m1": -3.0,
              "m3": -38.1
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 85.3,
              "drawdown": -4.6,
              "m1": -2.1,
              "m3": 0.7
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 52.8,
              "drawdown": -17.3,
              "m1": -7.9,
              "m3": -7.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -27.8,
              "m1": 6.5,
              "m3": -17.3
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 83.1,
              "drawdown": -5.1,
              "m1": 4.8,
              "m3": 5.7
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 78.4,
              "drawdown": -7.0,
              "m1": 21.3,
              "m3": -1.8
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 49.8,
              "drawdown": -19.4,
              "m1": 4.6,
              "m3": 3.3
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
              "pos52": 18.6,
              "drawdown": -40.8,
              "m1": -3.0,
              "m3": -38.1
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 68.5,
              "drawdown": -22.2,
              "m1": 3.2,
              "m3": -19.1
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 57.9,
              "drawdown": -16.5,
              "m1": 15.5,
              "m3": 9.9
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
              "pos52": 33.8,
              "drawdown": -26.1,
              "m1": 2.0,
              "m3": -20.5
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 22.0,
              "drawdown": -58.0,
              "m1": 6.2,
              "m3": -52.2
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
              "pos52": 27.0,
              "drawdown": -58.4,
              "m1": 4.8,
              "m3": -35.1
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 55.9,
              "drawdown": -34.1,
              "m1": 15.9,
              "m3": -27.0
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 30.0,
              "drawdown": -48.7,
              "m1": -3.6,
              "m3": -32.2
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 6.4,
              "drawdown": -92.7,
              "m1": 6.9,
              "m3": -68.9
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 27.0,
              "drawdown": -47.9,
              "m1": 9.4,
              "m3": -33.9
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
              "pos52": 18.4,
              "drawdown": -74.2,
              "m1": 16.3,
              "m3": -43.7
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 16.6,
              "drawdown": -75.7,
              "m1": 18.0,
              "m3": -56.8
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 23.7,
              "drawdown": -68.5,
              "m1": -2.7,
              "m3": -61.1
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
              "pos52": 41.2,
              "drawdown": -44.0,
              "m1": 17.3,
              "m3": -33.4
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 33.9,
              "drawdown": -50.9,
              "m1": 23.5,
              "m3": -21.1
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
              "pos52": 0.8,
              "drawdown": -74.4,
              "m1": -4.1,
              "m3": -44.8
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
              "pos52": 44.6,
              "drawdown": -33.3,
              "m1": 32.4,
              "m3": -8.3
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 45.1,
              "drawdown": -39.2,
              "m1": 28.7,
              "m3": -27.2
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 19.5,
              "drawdown": -49.8,
              "m1": 20.3,
              "m3": -7.1
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 17.0,
              "drawdown": -53.2,
              "m1": 11.8,
              "m3": -20.3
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
              "pos52": 0.3,
              "drawdown": -71.3,
              "m1": -5.0,
              "m3": -55.7
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 2.9,
              "drawdown": -71.9,
              "m1": -4.8,
              "m3": -59.6
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 13.0,
              "drawdown": -61.9,
              "m1": 10.9,
              "m3": -51.4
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
              "pos52": 52.8,
              "drawdown": -17.3,
              "m1": -7.9,
              "m3": -7.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -27.8,
              "m1": 6.5,
              "m3": -17.3
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 83.1,
              "drawdown": -5.1,
              "m1": 4.8,
              "m3": 5.7
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 17.3,
              "drawdown": -50.9,
              "m1": 9.4,
              "m3": -18.6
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
              "pos52": 15.6,
              "drawdown": -60.2,
              "m1": 22.2,
              "m3": -36.8
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 16.0,
              "drawdown": -48.1,
              "m1": 5.5,
              "m3": -23.0
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.4,
              "drawdown": -39.5,
              "m1": 13.8,
              "m3": -35.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 20.0,
              "drawdown": -47.3,
              "m1": 10.9,
              "m3": -36.3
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
