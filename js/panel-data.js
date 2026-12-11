// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-11 11:14",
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
              "pos52": 49.7,
              "drawdown": -9.7,
              "m1": -6.2,
              "m3": -7.7
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 37.3,
              "drawdown": -16.7,
              "m1": -6.2,
              "m3": -11.4
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 47.4,
              "drawdown": -9.0,
              "m1": -5.7,
              "m3": -6.2
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 39.0,
              "drawdown": -13.2,
              "m1": -5.9,
              "m3": -8.3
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
              "pos52": 22.8,
              "drawdown": -38.2,
              "m1": -14.5,
              "m3": -27.3
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 36.1,
              "drawdown": -23.7,
              "m1": -8.7,
              "m3": -17.7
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
              "pos52": 0.2,
              "drawdown": -47.4,
              "m1": -25.5,
              "m3": -42.4
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 84.8,
              "drawdown": -4.8,
              "m1": -2.0,
              "m3": 2.8
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 44.3,
              "drawdown": -20.4,
              "m1": -17.0,
              "m3": -10.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 5.0,
              "drawdown": -32.3,
              "m1": -5.3,
              "m3": -19.6
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 60.0,
              "drawdown": -12.0,
              "m1": -7.7,
              "m3": -2.7
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 49.3,
              "drawdown": -16.5,
              "m1": 1.2,
              "m3": 0.3
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 25.9,
              "drawdown": -29.0,
              "m1": -8.4,
              "m3": -4.8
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
              "pos52": 0.2,
              "drawdown": -47.4,
              "m1": -25.5,
              "m3": -42.4
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 47.2,
              "drawdown": -37.3,
              "m1": -20.9,
              "m3": -21.1
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 16.5,
              "drawdown": -32.8,
              "m1": -2.8,
              "m3": -10.7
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
              "pos52": 23.9,
              "drawdown": -33.0,
              "m1": -18.0,
              "m3": -24.7
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 16.4,
              "drawdown": -62.2,
              "m1": -8.3,
              "m3": -48.2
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
              "pos52": 27.6,
              "drawdown": -59.3,
              "m1": -5.3,
              "m3": -36.0
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 49.0,
              "drawdown": -41.5,
              "m1": -2.1,
              "m3": -27.2
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 29.6,
              "drawdown": -50.6,
              "m1": -15.4,
              "m3": -33.6
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 1.6,
              "drawdown": -92.7,
              "m1": -18.6,
              "m3": -68.2
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 22.4,
              "drawdown": -50.9,
              "m1": -2.5,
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
              "pos52": 17.6,
              "drawdown": -75.8,
              "m1": -8.6,
              "m3": -55.8
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 16.8,
              "drawdown": -76.5,
              "m1": 0.9,
              "m3": -53.4
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 22.6,
              "drawdown": -70.7,
              "m1": -20.5,
              "m3": -58.2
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
              "pos52": 28.1,
              "drawdown": -53.8,
              "m1": 0.6,
              "m3": -39.2
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 22.6,
              "drawdown": -60.2,
              "m1": 2.7,
              "m3": -33.6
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
              "pos52": 3.9,
              "drawdown": -72.1,
              "m1": -11.8,
              "m3": -43.8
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
              "pos52": 27.0,
              "drawdown": -44.0,
              "m1": 11.4,
              "m3": -21.7
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 28.9,
              "drawdown": -51.2,
              "m1": -5.6,
              "m3": -40.4
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 8.8,
              "drawdown": -56.4,
              "m1": -6.5,
              "m3": -21.4
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 7.0,
              "drawdown": -62.7,
              "m1": -14.2,
              "m3": -33.2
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
              "pos52": 2.4,
              "drawdown": -69.8,
              "m1": -18.1,
              "m3": -53.5
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 4.8,
              "drawdown": -70.5,
              "m1": -12.4,
              "m3": -56.9
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 12.9,
              "drawdown": -62.0,
              "m1": -4.0,
              "m3": -49.5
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
              "pos52": 44.3,
              "drawdown": -20.4,
              "m1": -17.0,
              "m3": -10.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 5.0,
              "drawdown": -32.3,
              "m1": -5.3,
              "m3": -19.6
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 60.0,
              "drawdown": -12.0,
              "m1": -7.7,
              "m3": -2.7
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 1.3,
              "drawdown": -60.7,
              "m1": -18.0,
              "m3": -35.4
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
              "pos52": 4.5,
              "drawdown": -68.2,
              "m1": -9.9,
              "m3": -50.6
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 9.2,
              "drawdown": -54.6,
              "m1": -12.2,
              "m3": -33.6
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 46.0,
              "drawdown": -43.8,
              "m1": -1.3,
              "m3": -41.7
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 6.2,
              "drawdown": -55.4,
              "m1": -19.5,
              "m3": -44.2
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
