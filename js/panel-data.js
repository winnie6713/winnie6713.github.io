// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-11-27 03:51",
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
              "pos52": 58.5,
              "drawdown": -8.0,
              "m1": -6.9,
              "m3": -6.8
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 37.9,
              "drawdown": -16.6,
              "m1": -12.1,
              "m3": -12.0
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 57.8,
              "drawdown": -7.2,
              "m1": -4.1,
              "m3": -6.0
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 46.2,
              "drawdown": -11.6,
              "m1": -4.0,
              "m3": -10.1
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
              "pos52": 25.5,
              "drawdown": -36.8,
              "m1": -24.3,
              "m3": -26.3
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 38.2,
              "drawdown": -22.9,
              "m1": -17.8,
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
              "pos52": 20.9,
              "drawdown": -37.6,
              "m1": -31.5,
              "m3": -34.4
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 99.4,
              "drawdown": -0.2,
              "m1": 2.5,
              "m3": 13.1
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 68.1,
              "drawdown": -11.7,
              "m1": -7.6,
              "m3": -2.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 5.7,
              "drawdown": -32.1,
              "m1": -14.8,
              "m3": -19.8
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 53.5,
              "drawdown": -13.9,
              "m1": -3.4,
              "m3": -4.6
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 33.7,
              "drawdown": -21.6,
              "m1": -1.7,
              "m3": 6.9
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 42.7,
              "drawdown": -22.4,
              "m1": -6.7,
              "m3": 7.1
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
              "pos52": 20.9,
              "drawdown": -37.6,
              "m1": -31.5,
              "m3": -34.4
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 46.9,
              "drawdown": -37.5,
              "m1": -27.5,
              "m3": -14.8
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 5.0,
              "drawdown": -37.3,
              "m1": -12.1,
              "m3": -18.9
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
              "pos52": 32.0,
              "drawdown": -29.5,
              "m1": -21.6,
              "m3": -19.7
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 17.6,
              "drawdown": -61.4,
              "m1": -41.9,
              "m3": -40.9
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
              "pos52": 24.8,
              "drawdown": -61.6,
              "m1": -26.5,
              "m3": -33.6
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 38.1,
              "drawdown": -50.4,
              "m1": -35.3,
              "m3": -35.7
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 31.1,
              "drawdown": -50.0,
              "m1": -23.2,
              "m3": -30.7
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 1.0,
              "drawdown": -93.3,
              "m1": -50.3,
              "m3": -68.4
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 13.3,
              "drawdown": -56.9,
              "m1": -31.1,
              "m3": -38.7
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
              "pos52": 16.6,
              "drawdown": -76.7,
              "m1": -33.3,
              "m3": -50.4
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 11.9,
              "drawdown": -81.3,
              "m1": -46.9,
              "m3": -59.3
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
              "pos52": 25.8,
              "drawdown": -56.8,
              "m1": -29.3,
              "m3": -44.2
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -63.5,
              "m1": -28.5,
              "m3": -41.0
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
              "pos52": 1.4,
              "drawdown": -74.0,
              "m1": -15.0,
              "m3": -48.4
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
              "pos52": 15.5,
              "drawdown": -54.0,
              "m1": -16.8,
              "m3": -33.6
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 20.9,
              "drawdown": -58.0,
              "m1": -45.0,
              "m3": -50.2
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 1.0,
              "drawdown": -61.2,
              "m1": -15.6,
              "m3": -33.0
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 11.4,
              "drawdown": -61.3,
              "m1": -30.9,
              "m3": -39.3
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
              "pos52": 7.5,
              "drawdown": -66.2,
              "m1": -19.8,
              "m3": -46.3
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 10.7,
              "drawdown": -66.1,
              "m1": -9.5,
              "m3": -49.8
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 15.2,
              "drawdown": -60.3,
              "m1": -13.1,
              "m3": -43.6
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
              "pos52": 68.1,
              "drawdown": -11.7,
              "m1": -7.6,
              "m3": -2.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 5.7,
              "drawdown": -32.1,
              "m1": -14.8,
              "m3": -19.8
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 53.5,
              "drawdown": -13.9,
              "m1": -3.4,
              "m3": -4.6
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 1.9,
              "drawdown": -57.8,
              "m1": -20.4,
              "m3": -31.4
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
              "m1": -28.5,
              "m3": -51.0
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 10.5,
              "drawdown": -53.9,
              "m1": -16.8,
              "m3": -35.6
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 39.1,
              "drawdown": -49.4,
              "m1": -40.8,
              "m3": -37.0
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 9.4,
              "drawdown": -53.5,
              "m1": -33.6,
              "m3": -39.4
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
