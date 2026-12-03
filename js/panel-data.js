// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-03 21:15",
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
              "pos52": 73.5,
              "drawdown": -5.1,
              "m1": -2.0,
              "m3": -4.1
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 56.8,
              "drawdown": -11.5,
              "m1": -1.9,
              "m3": -6.2
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 69.1,
              "drawdown": -5.3,
              "m1": -0.9,
              "m3": -4.3
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 58.1,
              "drawdown": -9.1,
              "m1": -1.1,
              "m3": -6.0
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
              "pos52": 39.6,
              "drawdown": -29.9,
              "m1": -9.5,
              "m3": -15.1
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 53.3,
              "drawdown": -17.3,
              "m1": -5.3,
              "m3": -10.0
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
              "pos52": 22.2,
              "drawdown": -37.0,
              "m1": -27.0,
              "m3": -33.9
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 89.6,
              "drawdown": -3.3,
              "m1": 4.6,
              "m3": 5.8
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 56.9,
              "drawdown": -15.8,
              "m1": -10.2,
              "m3": -8.3
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.3,
              "drawdown": -27.5,
              "m1": 4.2,
              "m3": -14.8
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 70.4,
              "drawdown": -8.9,
              "m1": 3.2,
              "m3": -0.0
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 40.6,
              "drawdown": -19.3,
              "m1": 1.0,
              "m3": 2.8
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 66.0,
              "drawdown": -13.3,
              "m1": 6.6,
              "m3": 12.9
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
              "pos52": 22.2,
              "drawdown": -37.0,
              "m1": -27.0,
              "m3": -33.9
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 65.3,
              "drawdown": -24.5,
              "m1": 1.3,
              "m3": 7.5
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 27.9,
              "drawdown": -28.3,
              "m1": 3.6,
              "m3": -3.5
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
              "pos52": 47.8,
              "drawdown": -22.7,
              "m1": -7.2,
              "m3": -9.7
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 25.8,
              "drawdown": -55.3,
              "m1": 4.1,
              "m3": -31.2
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
              "pos52": 32.9,
              "drawdown": -54.9,
              "m1": -5.9,
              "m3": -21.4
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 54.2,
              "drawdown": -37.3,
              "m1": -11.0,
              "m3": -20.6
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 37.3,
              "drawdown": -45.1,
              "m1": -10.9,
              "m3": -23.5
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 3.6,
              "drawdown": -90.8,
              "m1": -21.8,
              "m3": -50.1
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 31.5,
              "drawdown": -45.0,
              "m1": -6.7,
              "m3": -20.6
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
              "pos52": 20.3,
              "drawdown": -73.3,
              "m1": -28.4,
              "m3": -44.8
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 22.2,
              "drawdown": -71.5,
              "m1": -2.2,
              "m3": -40.4
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 28.5,
              "drawdown": -65.4,
              "m1": -28.2,
              "m3": -48.0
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
              "pos52": 38.3,
              "drawdown": -46.8,
              "m1": -4.1,
              "m3": -27.1
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 28.9,
              "drawdown": -55.8,
              "m1": -5.1,
              "m3": -25.3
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
              "pos52": 8.2,
              "drawdown": -68.9,
              "m1": 11.2,
              "m3": -41.8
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
              "pos52": 39.0,
              "drawdown": -36.7,
              "m1": 30.2,
              "m3": 2.2
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 36.3,
              "drawdown": -45.9,
              "m1": -9.9,
              "m3": -27.7
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 16.4,
              "drawdown": -51.6,
              "m1": -0.7,
              "m3": -8.6
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 22.6,
              "drawdown": -53.2,
              "m1": -2.3,
              "m3": -7.6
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
              "drawdown": -64.2,
              "m1": 3.0,
              "m3": -42.8
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 14.1,
              "drawdown": -63.6,
              "m1": 28.0,
              "m3": -45.7
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 21.3,
              "drawdown": -56.0,
              "m1": 26.0,
              "m3": -41.6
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
              "pos52": 56.9,
              "drawdown": -15.8,
              "m1": -10.2,
              "m3": -8.3
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.3,
              "drawdown": -27.5,
              "m1": 4.2,
              "m3": -14.8
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 70.4,
              "drawdown": -8.9,
              "m1": 3.2,
              "m3": -0.0
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 4.5,
              "drawdown": -56.3,
              "m1": -14.7,
              "m3": -29.8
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
              "pos52": 15.3,
              "drawdown": -60.4,
              "m1": 1.6,
              "m3": -35.4
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 24.7,
              "drawdown": -45.3,
              "m1": -12.8,
              "m3": -23.5
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 55.7,
              "drawdown": -36.0,
              "m1": -7.9,
              "m3": -27.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 18.2,
              "drawdown": -48.3,
              "m1": -17.4,
              "m3": -31.5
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
