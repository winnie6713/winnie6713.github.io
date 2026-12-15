// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-15 15:50",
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
              "pos52": 44.0,
              "drawdown": -10.8,
              "m1": -7.9,
              "m3": -7.6
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 37.3,
              "drawdown": -16.7,
              "m1": -6.9,
              "m3": -10.1
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 36.1,
              "drawdown": -11.0,
              "m1": -7.9,
              "m3": -6.3
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 31.2,
              "drawdown": -14.9,
              "m1": -6.7,
              "m3": -8.8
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
              "pos52": 23.3,
              "drawdown": -37.9,
              "m1": -14.7,
              "m3": -23.9
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 34.7,
              "drawdown": -24.2,
              "m1": -10.0,
              "m3": -16.6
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
              "drawdown": -49.2,
              "m1": -25.4,
              "m3": -43.2
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 73.5,
              "drawdown": -8.3,
              "m1": -7.7,
              "m3": -1.0
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 37.7,
              "drawdown": -22.8,
              "m1": -18.1,
              "m3": -12.5
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 0.8,
              "drawdown": -33.8,
              "m1": -10.0,
              "m3": -22.3
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 65.6,
              "drawdown": -10.3,
              "m1": -4.5,
              "m3": 3.6
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 58.0,
              "drawdown": -13.7,
              "m1": 4.6,
              "m3": -0.2
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 37.4,
              "drawdown": -24.5,
              "m1": -5.2,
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
              "pos52": 0.0,
              "drawdown": -49.2,
              "m1": -25.4,
              "m3": -43.2
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 47.6,
              "drawdown": -37.0,
              "m1": -23.4,
              "m3": -20.1
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 32.9,
              "drawdown": -26.3,
              "m1": 1.9,
              "m3": 4.3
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
              "pos52": 21.9,
              "drawdown": -33.9,
              "m1": -19.5,
              "m3": -23.1
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 15.2,
              "drawdown": -63.1,
              "m1": -12.9,
              "m3": -48.6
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
              "pos52": 28.7,
              "drawdown": -58.4,
              "m1": -0.2,
              "m3": -34.5
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 54.6,
              "drawdown": -37.0,
              "m1": -1.7,
              "m3": -17.5
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 29.4,
              "drawdown": -50.7,
              "m1": -14.8,
              "m3": -33.6
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 1.5,
              "drawdown": -92.8,
              "m1": -2.0,
              "m3": -63.5
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 21.8,
              "drawdown": -51.3,
              "m1": -7.3,
              "m3": -29.0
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
              "pos52": 17.8,
              "drawdown": -75.6,
              "m1": -5.2,
              "m3": -53.8
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 15.6,
              "drawdown": -77.6,
              "m1": -5.2,
              "m3": -51.4
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 22.1,
              "drawdown": -71.1,
              "m1": -23.8,
              "m3": -55.6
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
              "pos52": 31.7,
              "drawdown": -51.1,
              "m1": 1.0,
              "m3": -31.8
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 28.0,
              "drawdown": -55.9,
              "m1": 11.2,
              "m3": -21.2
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
              "pos52": 3.5,
              "drawdown": -72.4,
              "m1": -1.1,
              "m3": -42.8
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
              "pos52": 32.3,
              "drawdown": -40.8,
              "m1": 15.9,
              "m3": -12.8
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 34.2,
              "drawdown": -47.5,
              "m1": -0.2,
              "m3": -35.2
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 9.4,
              "drawdown": -56.0,
              "m1": 0.1,
              "m3": -16.4
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 11.8,
              "drawdown": -59.5,
              "m1": -9.6,
              "m3": -25.5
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
              "pos52": 2.6,
              "drawdown": -69.7,
              "m1": 2.3,
              "m3": -53.9
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 6.8,
              "drawdown": -69.0,
              "m1": 13.3,
              "m3": -54.4
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 16.5,
              "drawdown": -59.4,
              "m1": 30.5,
              "m3": -44.2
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
              "pos52": 37.7,
              "drawdown": -22.8,
              "m1": -18.1,
              "m3": -12.5
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 0.8,
              "drawdown": -33.8,
              "m1": -10.0,
              "m3": -22.3
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 65.6,
              "drawdown": -10.3,
              "m1": -4.5,
              "m3": 3.6
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 8.8,
              "drawdown": -56.1,
              "m1": -13.7,
              "m3": -24.2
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
              "pos52": 1.9,
              "drawdown": -70.0,
              "m1": -22.1,
              "m3": -50.4
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 10.5,
              "drawdown": -53.9,
              "m1": -14.2,
              "m3": -27.6
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 40.4,
              "drawdown": -48.4,
              "m1": -12.1,
              "m3": -46.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 3.0,
              "drawdown": -57.3,
              "m1": -20.3,
              "m3": -41.9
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
