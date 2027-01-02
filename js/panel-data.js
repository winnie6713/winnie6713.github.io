// ===== 数据面板：由 scripts/fetch_data.py 自动生成，请勿手改 =====
// 要改抓取哪些标的，编辑 scripts/tickers.json
window.PANEL = {
  "updated": "2027-01-02 02:18",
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
              "pos52": 64.5,
              "drawdown": -6.8,
              "m1": -1.8,
              "m3": -5.0
            },
            {
              "name": "纳指100 ETF",
              "code": "QQQ",
              "market": "美股",
              "pos52": 52.6,
              "drawdown": -12.6,
              "m1": -0.9,
              "m3": -10.6
            },
            {
              "name": "道指 ETF",
              "code": "DIA",
              "market": "美股",
              "pos52": 51.5,
              "drawdown": -8.3,
              "m1": -2.7,
              "m3": -2.5
            },
            {
              "name": "罗素2000 ETF",
              "code": "IWM",
              "market": "美股",
              "pos52": 34.3,
              "drawdown": -14.2,
              "m1": -5.3,
              "m3": -6.5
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
              "drawdown": -35.4,
              "m1": -7.4,
              "m3": -30.0
            },
            {
              "name": "科技 ETF",
              "code": "XLK",
              "market": "美股",
              "pos52": 48.2,
              "drawdown": -19.2,
              "m1": -1.4,
              "m3": -17.5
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
              "m1": -13.8,
              "m3": -41.5
            },
            {
              "name": "苹果",
              "code": "AAPL",
              "market": "美股",
              "pos52": 81.2,
              "drawdown": -5.9,
              "m1": -3.9,
              "m3": 2.2
            },
            {
              "name": "微软",
              "code": "MSFT",
              "market": "美股",
              "pos52": 52.1,
              "drawdown": -17.6,
              "m1": -3.8,
              "m3": -10.6
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 13.4,
              "drawdown": -30.0,
              "m1": -6.2,
              "m3": -16.8
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 83.6,
              "drawdown": -4.9,
              "m1": 2.9,
              "m3": 8.8
            },
            {
              "name": "Meta",
              "code": "META",
              "market": "美股",
              "pos52": 70.8,
              "drawdown": -9.5,
              "m1": 8.6,
              "m3": -3.1
            },
            {
              "name": "特斯拉",
              "code": "TSLA",
              "market": "美股",
              "pos52": 59.8,
              "drawdown": -13.7,
              "m1": -8.1,
              "m3": 10.1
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
              "m1": -13.8,
              "m3": -41.5
            },
            {
              "name": "AMD",
              "code": "AMD",
              "market": "美股",
              "pos52": 60.1,
              "drawdown": -28.2,
              "m1": 0.6,
              "m3": -24.3
            },
            {
              "name": "博通",
              "code": "AVGO",
              "market": "美股",
              "pos52": 51.0,
              "drawdown": -19.2,
              "m1": 13.4,
              "m3": 12.8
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
              "pos52": 14.8,
              "drawdown": -30.0,
              "m1": -10.1,
              "m3": -25.9
            },
            {
              "name": "英特尔",
              "code": "INTC",
              "market": "美股",
              "pos52": 15.9,
              "drawdown": -60.6,
              "m1": -11.2,
              "m3": -53.7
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
              "pos52": 40.9,
              "drawdown": -43.9,
              "m1": -7.0,
              "m3": -38.0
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
              "pos52": 5.4,
              "drawdown": -93.6,
              "m1": -26.9,
              "m3": -70.0
            },
            {
              "name": "Roundhill Memory ETF",
              "code": "DRAM",
              "market": "美股",
              "star": true,
              "pos52": 19.3,
              "drawdown": -52.9,
              "m1": -11.4,
              "m3": -38.8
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
              "pos52": 14.8,
              "drawdown": -76.8,
              "m1": -11.4,
              "m3": -55.0
            },
            {
              "name": "闪迪",
              "code": "SNDK",
              "market": "美股",
              "pos52": 19.2,
              "drawdown": -71.3,
              "m1": -10.8,
              "m3": -62.5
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
              "pos52": 39.2,
              "drawdown": -45.0,
              "m1": 1.2,
              "m3": -36.5
            },
            {
              "name": "西部数据",
              "code": "WDC",
              "market": "美股",
              "pos52": 28.4,
              "drawdown": -53.6,
              "m1": 2.7,
              "m3": -25.1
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
              "pos52": 27.1,
              "drawdown": -43.9,
              "m1": -9.9,
              "m3": -25.0
            },
            {
              "name": "Lumentum",
              "code": "LITE",
              "market": "美股",
              "pos52": 34.8,
              "drawdown": -46.6,
              "m1": 4.3,
              "m3": -42.1
            },
            {
              "name": "Fabrinet",
              "code": "FN",
              "market": "美股",
              "pos52": 9.9,
              "drawdown": -55.7,
              "m1": -8.6,
              "m3": -26.7
            },
            {
              "name": "Ciena",
              "code": "CIEN",
              "market": "美股",
              "pos52": 7.3,
              "drawdown": -59.4,
              "m1": -14.1,
              "m3": -32.9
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
              "pos52": 52.1,
              "drawdown": -17.6,
              "m1": -3.8,
              "m3": -10.6
            },
            {
              "name": "谷歌",
              "code": "GOOGL",
              "market": "美股",
              "pos52": 13.4,
              "drawdown": -30.0,
              "m1": -6.2,
              "m3": -16.8
            },
            {
              "name": "亚马逊",
              "code": "AMZN",
              "market": "美股",
              "pos52": 83.6,
              "drawdown": -4.9,
              "m1": 2.9,
              "m3": 8.8
            },
            {
              "name": "甲骨文",
              "code": "ORCL",
              "market": "美股",
              "pos52": 10.7,
              "drawdown": -54.9,
              "m1": 1.7,
              "m3": -19.3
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
              "pos52": 12.2,
              "drawdown": -62.6,
              "m1": 1.1,
              "m3": -41.8
            },
            {
              "name": "Vertiv（供电散热）",
              "code": "VRT",
              "market": "美股",
              "pos52": 7.2,
              "drawdown": -53.1,
              "m1": -13.1,
              "m3": -28.4
            },
            {
              "name": "戴尔",
              "code": "DELL",
              "market": "美股",
              "pos52": 51.8,
              "drawdown": -39.1,
              "m1": 1.3,
              "m3": -33.9
            },
            {
              "name": "超微电脑",
              "code": "SMCI",
              "market": "美股",
              "pos52": 17.3,
              "drawdown": -48.9,
              "m1": 0.1,
              "m3": -38.8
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
