// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-30 02:19",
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
              "pos52": 74.7,
              "drawdown": -4.9,
              "m1": 3.4,
              "m3": -3.2
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 60.6,
              "drawdown": -10.5,
              "m1": 7.2,
              "m3": -7.7
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 62.1,
              "drawdown": -6.5,
              "m1": 0.8,
              "m3": -1.6
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 45.3,
              "drawdown": -11.8,
              "m1": -0.2,
              "m3": -4.2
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
              "pos52": 30.1,
              "drawdown": -32.3,
              "m1": 7.2,
              "m3": -24.5
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 54.0,
              "drawdown": -17.0,
              "m1": 7.6,
              "m3": -13.8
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
              "pos52": 18.9,
              "drawdown": -40.6,
              "m1": -4.8,
              "m3": -37.9
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 86.9,
              "drawdown": -4.1,
              "m1": -3.3,
              "m3": 1.7
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 55.2,
              "drawdown": -16.4,
              "m1": -5.3,
              "m3": -8.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -27.8,
              "m1": 6.3,
              "m3": -15.3
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 88.3,
              "drawdown": -3.5,
              "m1": 12.1,
              "m3": 11.3
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 81.0,
              "drawdown": -6.2,
              "m1": 19.6,
              "m3": 2.0
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 56.1,
              "drawdown": -15.1,
              "m1": 1.5,
              "m3": 7.9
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
              "pos52": 18.9,
              "drawdown": -40.6,
              "m1": -4.8,
              "m3": -37.9
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 63.9,
              "drawdown": -25.5,
              "m1": 19.2,
              "m3": -20.4
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 60.2,
              "drawdown": -15.6,
              "m1": 34.6,
              "m3": 15.8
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
              "pos52": 27.5,
              "drawdown": -28.1,
              "m1": 2.0,
              "m3": -22.9
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 20.7,
              "drawdown": -58.5,
              "m1": 7.3,
              "m3": -49.6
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
              "pos52": 21.6,
              "drawdown": -61.0,
              "m1": -9.7,
              "m3": -35.5
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 49.7,
              "drawdown": -38.5,
              "m1": 24.1,
              "m3": -29.2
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
              "pos52": 5.5,
              "drawdown": -93.5,
              "m1": -5.7,
              "m3": -69.3
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 23.1,
              "drawdown": -50.5,
              "m1": 14.8,
              "m3": -33.0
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
              "pos52": 16.0,
              "drawdown": -75.9,
              "m1": -8.1,
              "m3": -51.3
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 14.8,
              "drawdown": -77.2,
              "m1": 21.9,
              "m3": -52.7
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 22.1,
              "drawdown": -70.0,
              "m1": 19.1,
              "m3": -59.0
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
              "pos52": 40.7,
              "drawdown": -44.4,
              "m1": 28.6,
              "m3": -34.1
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 32.5,
              "drawdown": -51.9,
              "m1": 31.6,
              "m3": -20.9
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
              "drawdown": -76.9,
              "m1": -24.6,
              "m3": -49.7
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
              "pos52": 32.0,
              "drawdown": -41.0,
              "m1": 28.4,
              "m3": -10.8
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 38.2,
              "drawdown": -44.1,
              "m1": 32.9,
              "m3": -31.2
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 13.8,
              "drawdown": -53.3,
              "m1": 20.4,
              "m3": -14.9
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 10.2,
              "drawdown": -57.5,
              "m1": 9.7,
              "m3": -22.6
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
              "pos52": 0.8,
              "drawdown": -73.2,
              "m1": -25.3,
              "m3": -58.7
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 0.0,
              "drawdown": -74.4,
              "m1": -29.4,
              "m3": -64.1
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 10.3,
              "drawdown": -63.8,
              "m1": -16.3,
              "m3": -52.2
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
              "pos52": 55.2,
              "drawdown": -16.4,
              "m1": -5.3,
              "m3": -8.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -27.8,
              "m1": 6.3,
              "m3": -15.3
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 88.3,
              "drawdown": -3.5,
              "m1": 12.1,
              "m3": 11.3
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 15.1,
              "drawdown": -52.2,
              "m1": 13.3,
              "m3": -10.9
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
              "pos52": 18.6,
              "drawdown": -58.1,
              "m1": 35.8,
              "m3": -32.1
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 12.5,
              "drawdown": -50.1,
              "m1": 8.2,
              "m3": -23.1
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.8,
              "drawdown": -39.1,
              "m1": 20.4,
              "m3": -34.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 20.9,
              "drawdown": -46.7,
              "m1": 14.7,
              "m3": -36.0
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
