// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2026-12-24 02:01",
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
              "pos52": 68.1,
              "drawdown": -6.2,
              "m1": 6.0,
              "m3": -4.8
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 55.9,
              "drawdown": -11.8,
              "m1": 10.2,
              "m3": -9.6
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 54.6,
              "drawdown": -7.8,
              "m1": 3.6,
              "m3": -3.0
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 42.9,
              "drawdown": -12.4,
              "m1": 3.9,
              "m3": -5.4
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
              "pos52": 27.5,
              "drawdown": -33.5,
              "m1": 11.2,
              "m3": -26.0
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 50.5,
              "drawdown": -18.3,
              "m1": 10.7,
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
              "pos52": 13.1,
              "drawdown": -43.5,
              "m1": 7.7,
              "m3": -40.1
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 84.9,
              "drawdown": -4.7,
              "m1": -0.3,
              "m3": 1.4
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 52.9,
              "drawdown": -17.3,
              "m1": -5.3,
              "m3": -8.1
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.6,
              "drawdown": -27.8,
              "m1": 9.4,
              "m3": -14.1
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 86.9,
              "drawdown": -3.9,
              "m1": 10.5,
              "m3": 9.5
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 82.2,
              "drawdown": -5.8,
              "m1": 30.6,
              "m3": -1.5
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 50.2,
              "drawdown": -19.2,
              "m1": 13.4,
              "m3": 3.2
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
              "pos52": 13.1,
              "drawdown": -43.5,
              "m1": 7.7,
              "m3": -40.1
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 62.1,
              "drawdown": -26.8,
              "m1": 12.1,
              "m3": -22.6
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 52.1,
              "drawdown": -18.8,
              "m1": 28.0,
              "m3": 9.8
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
              "pos52": 27.3,
              "drawdown": -28.3,
              "m1": 9.2,
              "m3": -22.0
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 19.8,
              "drawdown": -59.6,
              "m1": 10.9,
              "m3": -53.6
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
              "pos52": 26.7,
              "drawdown": -58.5,
              "m1": 17.5,
              "m3": -34.2
            },
            {
              "name": "美光科技",
              "code": "MU",
              "market": "美股",
              "pos52": 52.7,
              "drawdown": -36.2,
              "m1": 30.2,
              "m3": -27.8
            },
            {
              "name": "三星电子",
              "code": "005930",
              "market": "韩国",
              "pos52": 30.2,
              "drawdown": -48.5,
              "m1": 7.3,
              "m3": -32.6
            },
            {
              "name": "南方两倍做多海力士",
              "code": "07709",
              "market": "港股",
              "pos52": 6.5,
              "drawdown": -92.6,
              "m1": 12.7,
              "m3": -67.2
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 23.6,
              "drawdown": -50.1,
              "m1": 20.7,
              "m3": -35.0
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
              "pos52": 16.9,
              "drawdown": -75.1,
              "m1": 30.5,
              "m3": -50.4
            },
            {
              "name": "铠侠 ADR",
              "code": "KXIAY",
              "market": "美股",
              "pos52": 17.2,
              "drawdown": -75.0,
              "m1": 16.0,
              "m3": -49.2
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 21.6,
              "drawdown": -70.4,
              "m1": 9.0,
              "m3": -62.0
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
              "pos52": 38.4,
              "drawdown": -46.1,
              "m1": 28.9,
              "m3": -36.2
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 31.3,
              "drawdown": -52.9,
              "m1": 34.7,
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
              "pos52": 0.1,
              "drawdown": -75.2,
              "m1": -0.8,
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
              "pos52": 30.7,
              "drawdown": -41.8,
              "m1": 32.8,
              "m3": -17.3
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 38.1,
              "drawdown": -44.2,
              "m1": 37.4,
              "m3": -32.5
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 14.3,
              "drawdown": -53.0,
              "m1": 23.1,
              "m3": -12.5
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 11.6,
              "drawdown": -56.6,
              "m1": 16.0,
              "m3": -23.6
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
              "pos52": 0.6,
              "drawdown": -72.4,
              "m1": -6.7,
              "m3": -58.7
            },
            {
              "name": "新易盛",
              "code": "300502",
              "market": "A股",
              "pos52": 1.1,
              "drawdown": -73.2,
              "m1": -9.9,
              "m3": -63.3
            },
            {
              "name": "天孚通信",
              "code": "300394",
              "market": "A股",
              "pos52": 12.1,
              "drawdown": -62.5,
              "m1": 1.3,
              "m3": -53.4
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
              "pos52": 52.9,
              "drawdown": -17.3,
              "m1": -5.3,
              "m3": -8.1
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 19.6,
              "drawdown": -27.8,
              "m1": 9.4,
              "m3": -14.1
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 86.9,
              "drawdown": -3.9,
              "m1": 10.5,
              "m3": 9.5
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 15.3,
              "drawdown": -52.1,
              "m1": 16.7,
              "m3": -18.0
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
              "pos52": 13.0,
              "drawdown": -62.1,
              "m1": 32.3,
              "m3": -39.9
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 9.8,
              "drawdown": -51.7,
              "m1": 9.4,
              "m3": -26.9
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 49.9,
              "drawdown": -40.7,
              "m1": 25.4,
              "m3": -36.5
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 18.4,
              "drawdown": -48.2,
              "m1": 20.0,
              "m3": -37.3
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
