// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-18 01:03",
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
              "pos52": 44.8,
              "drawdown": -10.6,
              "m1": -5.9,
              "m3": -8.5
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 40.4,
              "drawdown": -15.9,
              "m1": -3.4,
              "m3": -10.8
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 34.3,
              "drawdown": -11.3,
              "m1": -6.9,
              "m3": -7.2
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 32.1,
              "drawdown": -14.7,
              "m1": -4.9,
              "m3": -9.1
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
              "pos52": 26.7,
              "drawdown": -35.4,
              "m1": -6.4,
              "m3": -22.9
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 39.2,
              "drawdown": -22.5,
              "m1": -5.0,
              "m3": -16.7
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
              "pos52": 3.4,
              "drawdown": -48.4,
              "m1": -20.9,
              "m3": -43.7
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 71.6,
              "drawdown": -8.9,
              "m1": -7.4,
              "m3": -3.0
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 34.8,
              "drawdown": -23.9,
              "m1": -18.3,
              "m3": -15.0
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 2.5,
              "drawdown": -33.8,
              "m1": -6.2,
              "m3": -23.4
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 60.4,
              "drawdown": -11.9,
              "m1": -2.9,
              "m3": -0.4
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 60.8,
              "drawdown": -12.8,
              "m1": 8.3,
              "m3": -0.5
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 34.3,
              "drawdown": -25.6,
              "m1": -4.3,
              "m3": -0.7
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
              "pos52": 3.4,
              "drawdown": -48.4,
              "m1": -20.9,
              "m3": -43.7
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 57.5,
              "drawdown": -30.0,
              "m1": -9.9,
              "m3": -16.6
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 36.7,
              "drawdown": -24.8,
              "m1": 8.2,
              "m3": 4.0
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
              "pos52": 25.6,
              "drawdown": -31.2,
              "m1": -10.4,
              "m3": -22.3
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 16.7,
              "drawdown": -61.9,
              "m1": -3.3,
              "m3": -50.7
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
              "pos52": 30.0,
              "drawdown": -56.9,
              "m1": 6.3,
              "m3": -28.5
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 57.4,
              "drawdown": -33.9,
              "m1": 11.5,
              "m3": -18.0
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 29.9,
              "drawdown": -49.7,
              "m1": -9.0,
              "m3": -28.1
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 1.7,
              "drawdown": -92.6,
              "m1": 5.8,
              "m3": -64.7
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 25.8,
              "drawdown": -48.7,
              "m1": 5.4,
              "m3": -28.3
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
              "pos52": 19.9,
              "drawdown": -73.2,
              "m1": 20.8,
              "m3": -42.4
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -73.0,
              "m1": 28.5,
              "m3": -48.3
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 24.4,
              "drawdown": -68.5,
              "m1": -9.0,
              "m3": -54.4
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
              "pos52": 35.8,
              "drawdown": -48.0,
              "m1": 13.7,
              "m3": -29.3
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 30.6,
              "drawdown": -53.4,
              "m1": 23.9,
              "m3": -17.9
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
              "pos52": 3.8,
              "drawdown": -72.2,
              "m1": -1.7,
              "m3": -40.8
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
              "pos52": 34.7,
              "drawdown": -39.3,
              "m1": 27.3,
              "m3": -12.5
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 37.8,
              "drawdown": -44.4,
              "m1": 15.5,
              "m3": -29.5
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 16.5,
              "drawdown": -51.6,
              "m1": 16.2,
              "m3": -5.1
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 16.5,
              "drawdown": -55.4,
              "m1": 8.5,
              "m3": -18.8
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
              "pos52": 6.6,
              "drawdown": -66.8,
              "m1": 15.6,
              "m3": -50.5
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 9.7,
              "drawdown": -66.9,
              "m1": 27.7,
              "m3": -52.2
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 20.7,
              "drawdown": -56.4,
              "m1": 40.9,
              "m3": -41.0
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
              "pos52": 34.8,
              "drawdown": -23.9,
              "m1": -18.3,
              "m3": -15.0
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 2.5,
              "drawdown": -33.8,
              "m1": -6.2,
              "m3": -23.4
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 60.4,
              "drawdown": -11.9,
              "m1": -2.9,
              "m3": -0.4
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 11.6,
              "drawdown": -54.4,
              "m1": -5.6,
              "m3": -25.1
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
              "pos52": 7.8,
              "drawdown": -65.8,
              "m1": -5.5,
              "m3": -41.0
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 12.1,
              "drawdown": -51.8,
              "m1": -3.9,
              "m3": -25.0
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 44.5,
              "drawdown": -45.1,
              "m1": 0.7,
              "m3": -45.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 8.5,
              "drawdown": -54.1,
              "m1": -8.0,
              "m3": -42.9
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
