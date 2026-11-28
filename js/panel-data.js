// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-11-28 03:38",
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
              "pos52": 66.2,
              "drawdown": -6.5,
              "m1": -5.7,
              "m3": -5.1
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 46.4,
              "drawdown": -14.3,
              "m1": -10.3,
              "m3": -9.0
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 64.7,
              "drawdown": -6.1,
              "m1": -3.1,
              "m3": -4.8
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 53.7,
              "drawdown": -10.0,
              "m1": -2.7,
              "m3": -7.2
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
              "pos52": 30.8,
              "drawdown": -34.2,
              "m1": -22.5,
              "m3": -20.4
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 44.1,
              "drawdown": -20.7,
              "m1": -16.2,
              "m3": -13.7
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
              "pos52": 22.0,
              "drawdown": -37.1,
              "m1": -30.1,
              "m3": -30.7
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 100.0,
              "drawdown": 0.0,
              "m1": 4.4,
              "m3": 12.2
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 69.6,
              "drawdown": -11.2,
              "m1": -7.0,
              "m3": -3.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 7.1,
              "drawdown": -31.6,
              "m1": -15.4,
              "m3": -20.6
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 64.9,
              "drawdown": -10.5,
              "m1": -0.2,
              "m3": -4.6
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 41.2,
              "drawdown": -19.1,
              "m1": 2.7,
              "m3": 8.9
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 53.1,
              "drawdown": -18.3,
              "m1": -1.0,
              "m3": 14.7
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
              "pos52": 22.0,
              "drawdown": -37.1,
              "m1": -30.1,
              "m3": -30.7
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 50.9,
              "drawdown": -34.6,
              "m1": -26.6,
              "m3": -8.8
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 11.0,
              "drawdown": -34.9,
              "m1": -11.2,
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
              "pos52": 37.2,
              "drawdown": -27.3,
              "m1": -19.6,
              "m3": -15.1
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 20.4,
              "drawdown": -59.3,
              "m1": -39.9,
              "m3": -35.8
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
              "pos52": 25.2,
              "drawdown": -61.2,
              "m1": -25.9,
              "m3": -33.0
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 42.7,
              "drawdown": -46.7,
              "m1": -34.2,
              "m3": -30.6
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 31.4,
              "drawdown": -49.7,
              "m1": -22.8,
              "m3": -30.3
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 0.3,
              "drawdown": -93.9,
              "m1": -55.2,
              "m3": -71.5
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 18.5,
              "drawdown": -53.5,
              "m1": -30.6,
              "m3": -32.7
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
              "pos52": 16.7,
              "drawdown": -76.6,
              "m1": -33.0,
              "m3": -50.1
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 15.4,
              "drawdown": -78.1,
              "m1": -45.4,
              "m3": -48.4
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
              "pos52": 30.2,
              "drawdown": -53.3,
              "m1": -27.0,
              "m3": -38.5
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 23.2,
              "drawdown": -60.8,
              "m1": -26.3,
              "m3": -36.4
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
              "pos52": 4.6,
              "drawdown": -71.6,
              "m1": -7.2,
              "m3": -43.7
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
              "pos52": 22.9,
              "drawdown": -47.6,
              "m1": -6.6,
              "m3": -19.8
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 25.5,
              "drawdown": -54.6,
              "m1": -43.7,
              "m3": -42.5
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 4.9,
              "drawdown": -58.8,
              "m1": -16.3,
              "m3": -25.8
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 14.6,
              "drawdown": -59.1,
              "m1": -29.4,
              "m3": -32.2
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
              "pos52": 12.5,
              "drawdown": -62.6,
              "m1": -11.3,
              "m3": -40.6
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 15.2,
              "drawdown": -62.8,
              "m1": -0.7,
              "m3": -44.9
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 23.2,
              "drawdown": -54.7,
              "m1": -0.7,
              "m3": -35.5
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
              "pos52": 69.6,
              "drawdown": -11.2,
              "m1": -7.0,
              "m3": -3.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 7.1,
              "drawdown": -31.6,
              "m1": -15.4,
              "m3": -20.6
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 64.9,
              "drawdown": -10.5,
              "m1": -0.2,
              "m3": -4.6
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 4.1,
              "drawdown": -56.5,
              "m1": -25.9,
              "m3": -28.7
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
              "pos52": 4.7,
              "drawdown": -68.0,
              "m1": -30.9,
              "m3": -47.6
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 12.8,
              "drawdown": -52.5,
              "m1": -26.4,
              "m3": -30.4
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 43.3,
              "drawdown": -46.1,
              "m1": -35.8,
              "m3": -30.4
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 10.9,
              "drawdown": -52.6,
              "m1": -33.6,
              "m3": -35.9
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
