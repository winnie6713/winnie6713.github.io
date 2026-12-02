// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-02 17:06",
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
              "m1": -1.7,
              "m3": -3.1
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 53.8,
              "drawdown": -12.3,
              "m1": -2.2,
              "m3": -6.0
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 70.6,
              "drawdown": -5.0,
              "m1": -1.1,
              "m3": -2.9
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 58.4,
              "drawdown": -9.0,
              "m1": -0.8,
              "m3": -5.6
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
              "pos52": 35.8,
              "drawdown": -31.7,
              "m1": -10.1,
              "m3": -17.0
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 48.9,
              "drawdown": -18.9,
              "m1": -6.0,
              "m3": -10.7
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
              "pos52": 23.0,
              "drawdown": -36.6,
              "m1": -24.9,
              "m3": -32.3
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 93.4,
              "drawdown": -2.1,
              "m1": 3.9,
              "m3": 8.1
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 59.4,
              "drawdown": -14.9,
              "m1": -6.7,
              "m3": -4.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 20.1,
              "drawdown": -27.2,
              "m1": 4.9,
              "m3": -13.1
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 75.0,
              "drawdown": -7.5,
              "m1": 6.9,
              "m3": 3.0
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 47.4,
              "drawdown": -17.1,
              "m1": 6.2,
              "m3": 8.8
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 65.1,
              "drawdown": -13.7,
              "m1": 4.7,
              "m3": 18.5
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
              "pos52": 23.0,
              "drawdown": -36.6,
              "m1": -24.9,
              "m3": -32.3
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 58.6,
              "drawdown": -29.2,
              "m1": -1.5,
              "m3": 0.6
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 25.3,
              "drawdown": -29.3,
              "m1": 5.3,
              "m3": -7.4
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
              "pos52": 45.6,
              "drawdown": -23.6,
              "m1": -6.9,
              "m3": -10.5
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 23.1,
              "drawdown": -57.2,
              "m1": 0.5,
              "m3": -33.1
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
              "pos52": 51.3,
              "drawdown": -39.7,
              "m1": -12.2,
              "m3": -23.4
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 36.4,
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
              "pos52": 27.3,
              "drawdown": -47.7,
              "m1": -8.8,
              "m3": -24.9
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
              "pos52": 18.9,
              "drawdown": -74.5,
              "m1": -10.8,
              "m3": -45.3
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 23.9,
              "drawdown": -69.8,
              "m1": -34.4,
              "m3": -54.6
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
              "pos52": 40.0,
              "drawdown": -45.9,
              "m1": -0.5,
              "m3": -26.9
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 30.1,
              "drawdown": -55.3,
              "m1": -1.6,
              "m3": -25.8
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
              "pos52": 35.7,
              "drawdown": -39.4,
              "m1": 29.3,
              "m3": -3.8
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 33.0,
              "drawdown": -49.1,
              "m1": -15.7,
              "m3": -33.7
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 13.8,
              "drawdown": -53.3,
              "m1": 10.8,
              "m3": -11.8
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 22.9,
              "drawdown": -53.4,
              "m1": 2.8,
              "m3": -17.4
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
              "pos52": 59.4,
              "drawdown": -14.9,
              "m1": -6.7,
              "m3": -4.8
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 20.1,
              "drawdown": -27.2,
              "m1": 4.9,
              "m3": -13.1
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 75.0,
              "drawdown": -7.5,
              "m1": 6.9,
              "m3": 3.0
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 3.9,
              "drawdown": -56.7,
              "m1": -10.4,
              "m3": -26.5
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
              "pos52": 12.8,
              "drawdown": -62.2,
              "m1": 4.0,
              "m3": -35.5
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 22.0,
              "drawdown": -46.9,
              "m1": -11.0,
              "m3": -22.2
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.0,
              "drawdown": -39.8,
              "m1": -10.0,
              "m3": -28.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 16.8,
              "drawdown": -49.1,
              "m1": -16.2,
              "m3": -31.0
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
