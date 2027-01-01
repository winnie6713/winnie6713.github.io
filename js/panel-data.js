// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2027-01-01 02:18",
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
              "pos52": 68.7,
              "drawdown": -6.0,
              "m1": -0.1,
              "m3": -4.0
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 56.1,
              "drawdown": -11.7,
              "m1": 1.9,
              "m3": -9.3
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 56.4,
              "drawdown": -7.5,
              "m1": -1.5,
              "m3": -1.6
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 38.1,
              "drawdown": -13.4,
              "m1": -3.7,
              "m3": -5.2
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
              "pos52": 24.8,
              "drawdown": -34.5,
              "m1": -2.4,
              "m3": -28.0
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 51.2,
              "drawdown": -18.1,
              "m1": 2.3,
              "m3": -15.5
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
              "pos52": 14.6,
              "drawdown": -42.8,
              "m1": -10.3,
              "m3": -40.1
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 83.5,
              "drawdown": -5.2,
              "m1": -4.0,
              "m3": 2.2
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 54.5,
              "drawdown": -16.7,
              "m1": -5.1,
              "m3": -9.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 14.0,
              "drawdown": -29.8,
              "m1": -4.4,
              "m3": -18.0
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 85.7,
              "drawdown": -4.3,
              "m1": 5.1,
              "m3": 9.1
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 71.6,
              "drawdown": -9.2,
              "m1": 11.4,
              "m3": -2.7
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 58.2,
              "drawdown": -14.2,
              "m1": -6.3,
              "m3": 9.2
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
              "pos52": 14.6,
              "drawdown": -42.8,
              "m1": -10.3,
              "m3": -40.1
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 61.5,
              "drawdown": -27.2,
              "m1": 10.6,
              "m3": -22.7
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 54.6,
              "drawdown": -17.8,
              "m1": 21.6,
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
              "pos52": 16.1,
              "drawdown": -29.5,
              "m1": -6.3,
              "m3": -24.9
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 16.9,
              "drawdown": -59.9,
              "m1": -4.4,
              "m3": -52.9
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
              "pos52": 42.9,
              "drawdown": -42.4,
              "m1": 1.1,
              "m3": -34.4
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
              "m1": -22.8,
              "m3": -69.5
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 20.0,
              "drawdown": -52.5,
              "m1": -6.3,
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
              "pos52": 14.6,
              "drawdown": -77.0,
              "m1": -11.9,
              "m3": -55.2
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 19.9,
              "drawdown": -70.7,
              "m1": -4.8,
              "m3": -60.7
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
              "drawdown": -44.4,
              "m1": 7.8,
              "m3": -34.1
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 29.6,
              "drawdown": -52.7,
              "m1": 9.8,
              "m3": -22.3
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
              "pos52": 0.4,
              "drawdown": -76.5,
              "m1": -24.4,
              "m3": -45.5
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
              "pos52": 29.1,
              "drawdown": -42.7,
              "m1": 0.8,
              "m3": -15.0
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 36.6,
              "drawdown": -45.3,
              "m1": 12.7,
              "m3": -36.1
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 10.9,
              "drawdown": -55.1,
              "m1": 2.9,
              "m3": -20.9
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 8.9,
              "drawdown": -58.4,
              "m1": -5.5,
              "m3": -25.8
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
              "drawdown": -73.6,
              "m1": -26.2,
              "m3": -55.2
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 0.0,
              "drawdown": -74.8,
              "m1": -30.8,
              "m3": -61.5
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 9.7,
              "drawdown": -64.2,
              "m1": -18.7,
              "m3": -48.3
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
              "pos52": 54.5,
              "drawdown": -16.7,
              "m1": -5.1,
              "m3": -9.7
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 14.0,
              "drawdown": -29.8,
              "m1": -4.4,
              "m3": -18.0
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 85.7,
              "drawdown": -4.3,
              "m1": 5.1,
              "m3": 9.1
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 12.3,
              "drawdown": -54.0,
              "m1": 2.7,
              "m3": -17.1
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
              "pos52": 14.5,
              "drawdown": -61.0,
              "m1": 12.2,
              "m3": -38.2
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 9.3,
              "drawdown": -52.0,
              "m1": -3.8,
              "m3": -25.1
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 52.2,
              "drawdown": -38.8,
              "m1": 9.4,
              "m3": -33.1
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 18.7,
              "drawdown": -48.0,
              "m1": 9.6,
              "m3": -36.5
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
