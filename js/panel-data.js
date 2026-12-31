// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-31 02:00",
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
              "pos52": 73.1,
              "drawdown": -5.2,
              "m1": 1.4,
              "m3": -3.3
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 58.7,
              "drawdown": -11.0,
              "m1": 3.8,
              "m3": -8.4
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 61.8,
              "drawdown": -6.6,
              "m1": -0.5,
              "m3": -1.4
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 44.4,
              "drawdown": -12.0,
              "m1": -2.2,
              "m3": -4.1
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
              "pos52": 27.6,
              "drawdown": -33.4,
              "m1": 1.2,
              "m3": -26.6
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 52.6,
              "drawdown": -17.5,
              "m1": 4.0,
              "m3": -14.4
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
              "pos52": 17.5,
              "drawdown": -41.3,
              "m1": -6.7,
              "m3": -38.2
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 86.6,
              "drawdown": -4.2,
              "m1": -4.2,
              "m3": 4.3
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 54.3,
              "drawdown": -16.7,
              "m1": -6.3,
              "m3": -9.1
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 16.5,
              "drawdown": -28.9,
              "m1": 3.9,
              "m3": -16.2
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 88.2,
              "drawdown": -3.5,
              "m1": 7.8,
              "m3": 11.1
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 78.3,
              "drawdown": -7.1,
              "m1": 14.9,
              "m3": -2.2
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 56.0,
              "drawdown": -14.9,
              "m1": -3.9,
              "m3": 8.9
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
              "pos52": 17.5,
              "drawdown": -41.3,
              "m1": -6.7,
              "m3": -38.2
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 62.4,
              "drawdown": -26.6,
              "m1": 12.3,
              "m3": -21.5
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 56.9,
              "drawdown": -16.9,
              "m1": 27.7,
              "m3": 12.3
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
              "pos52": 22.9,
              "drawdown": -29.3,
              "m1": -2.7,
              "m3": -24.8
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -59.2,
              "m1": 0.2,
              "m3": -50.4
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
              "pos52": 21.9,
              "drawdown": -60.7,
              "m1": -9.1,
              "m3": -35.1
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 46.0,
              "drawdown": -41.3,
              "m1": 10.1,
              "m3": -33.1
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 24.6,
              "drawdown": -50.5,
              "m1": -8.1,
              "m3": -35.4
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 5.4,
              "drawdown": -93.7,
              "m1": -24.8,
              "m3": -70.3
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 21.2,
              "drawdown": -51.7,
              "m1": 3.7,
              "m3": -36.4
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
              "pos52": 17.2,
              "drawdown": -74.9,
              "m1": -4.2,
              "m3": -49.2
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 15.0,
              "drawdown": -76.9,
              "m1": -9.5,
              "m3": -52.7
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 21.7,
              "drawdown": -70.4,
              "m1": 1.4,
              "m3": -60.0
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
              "pos52": 40.2,
              "drawdown": -44.8,
              "m1": 18.4,
              "m3": -33.9
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 31.2,
              "drawdown": -52.9,
              "m1": 20.2,
              "m3": -22.6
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
              "drawdown": -76.8,
              "m1": -25.5,
              "m3": -46.3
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
              "pos52": 30.5,
              "drawdown": -41.9,
              "m1": 10.9,
              "m3": -15.1
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 37.4,
              "drawdown": -44.7,
              "m1": 21.8,
              "m3": -35.6
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 12.0,
              "drawdown": -54.4,
              "m1": 10.7,
              "m3": -19.7
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 9.9,
              "drawdown": -57.7,
              "m1": 3.3,
              "m3": -25.3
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
              "pos52": 0.0,
              "drawdown": -73.9,
              "m1": -27.2,
              "m3": -55.8
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 0.0,
              "drawdown": -75.0,
              "m1": -31.2,
              "m3": -61.8
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 9.2,
              "drawdown": -64.6,
              "m1": -19.5,
              "m3": -48.8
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
              "pos52": 54.3,
              "drawdown": -16.7,
              "m1": -6.3,
              "m3": -9.1
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 16.5,
              "drawdown": -28.9,
              "m1": 3.9,
              "m3": -16.2
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 88.2,
              "drawdown": -3.5,
              "m1": 7.8,
              "m3": 11.1
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 13.5,
              "drawdown": -53.2,
              "m1": 7.6,
              "m3": -16.0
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
              "pos52": 17.2,
              "drawdown": -59.1,
              "m1": 27.9,
              "m3": -34.3
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 10.6,
              "drawdown": -51.2,
              "m1": 2.7,
              "m3": -26.1
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.7,
              "drawdown": -39.2,
              "m1": 12.7,
              "m3": -33.7
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 19.6,
              "drawdown": -47.5,
              "m1": 10.9,
              "m3": -35.8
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
