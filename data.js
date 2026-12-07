/* ============================================================
   大乱斗 SP 对位笔记 — 数据文件 v2
   共 87 名斗士。

   字段说明：
   matchup    great 大优 / good 优势 / even 五五开 / bad 劣势 / terrible 大劣 / "" 未评
   stars      棘手度 0~5
   recovery/combo:
     stars      星级 0~5
     rank       自填评级文字
     rankColor  "green" 或 "red"
   think      立回思路 { main, ranges[3], percents[3] }
   defenses   防招（数组，每条一个字符串）
   icon       图标相对路径
   ============================================================ */

window.SMASH_DATA = [
  {
    "id": "mario",
    "name": "马力欧",
    "en": "Mario",
    "py": "maliao",
    "matchup": "bad",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mario.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "donkey-kong",
    "name": "咚奇刚",
    "en": "Donkey Kong",
    "py": "dongqigang",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/donkey_kong.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "link",
    "name": "林克",
    "en": "Link",
    "py": "linke",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/link.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "samus",
    "name": "萨姆斯",
    "en": "Samus",
    "py": "samusi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/samus.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "dark-samus",
    "name": "黑暗萨姆斯",
    "en": "Dark Samus",
    "py": "heiansamusi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/dark_samus.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "yoshi",
    "name": "耀西",
    "en": "Yoshi",
    "py": "yaoxi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/yoshi.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "kirby",
    "name": "卡比",
    "en": "Kirby",
    "py": "kabi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/kirby.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "fox",
    "name": "火狐",
    "en": "Fox",
    "py": "huohu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/fox.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pikachu",
    "name": "皮卡丘",
    "en": "Pikachu",
    "py": "pikachu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pikachu.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "luigi",
    "name": "路易吉",
    "en": "Luigi",
    "py": "luyiji",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/luigi.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ness",
    "name": "奈斯",
    "en": "Ness",
    "py": "naisi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ness.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "captain-falcon",
    "name": "飞隼队长",
    "en": "Captain Falcon",
    "py": "feisunduichang",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/captain_falcon.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "jigglypuff",
    "name": "胖丁",
    "en": "Jigglypuff",
    "py": "pangding",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/jigglypuff.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "peach",
    "name": "桃花公主",
    "en": "Peach",
    "py": "taohuagongzhu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/peach.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "daisy",
    "name": "菊花公主",
    "en": "Daisy",
    "py": "juhuagongzhu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/daisy.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "bowser",
    "name": "酷霸王",
    "en": "Bowser",
    "py": "kuwang",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/bowser.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ice-climbers",
    "name": "翻越冰山者",
    "en": "Ice Climbers",
    "py": "fanyuebingshanzhe",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ice_climbers.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "sheik",
    "name": "希克",
    "en": "Sheik",
    "py": "xike",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/sheik.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "zelda",
    "name": "塞尔达",
    "en": "Zelda",
    "py": "saierda",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/zelda.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "dr-mario",
    "name": "马力欧医生",
    "en": "Dr. Mario",
    "py": "maliaoyisheng",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/dr_mario.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pichu",
    "name": "皮丘",
    "en": "Pichu",
    "py": "piqiu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pichu.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "falco",
    "name": "佛克",
    "en": "Falco",
    "py": "foke",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/falco.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "marth",
    "name": "马尔斯",
    "en": "Marth",
    "py": "maersi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/marth.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "lucina",
    "name": "露琪娜",
    "en": "Lucina",
    "py": "luqina",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/lucina.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "young-link",
    "name": "幼年林克",
    "en": "Young Link",
    "py": "younianlinke",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/young_link.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ganondorf",
    "name": "加侬多夫",
    "en": "Ganondorf",
    "py": "jianongduofu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ganondorf.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mewtwo",
    "name": "超梦",
    "en": "Mewtwo",
    "py": "chaomeng",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mewtwo.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "roy",
    "name": "罗伊",
    "en": "Roy",
    "py": "luoyi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/roy.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "chrom",
    "name": "库洛姆",
    "en": "Chrom",
    "py": "kuluomu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/chrom.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mr-game-watch",
    "name": "Mr. GAME&WATCH",
    "en": "Mr. Game & Watch",
    "py": "mrgamewatch",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mr_game_and_watch.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "meta-knight",
    "name": "魅塔骑士",
    "en": "Meta Knight",
    "py": "meitaqishi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/meta_knight.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pit",
    "name": "彼特",
    "en": "Pit",
    "py": "bite",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pit.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "dark-pit",
    "name": "黑暗彼特",
    "en": "Dark Pit",
    "py": "heianbite",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/dark_pit.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "zero-suit-samus",
    "name": "零装甲萨姆斯",
    "en": "Zero Suit Samus",
    "py": "lingzhuangjiasamusi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/zero_suit_samus.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "wario",
    "name": "瓦力欧",
    "en": "Wario",
    "py": "waliou",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/wario.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "snake",
    "name": "斯内克",
    "en": "Snake",
    "py": "shenieke",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/snake.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ike",
    "name": "艾克",
    "en": "Ike",
    "py": "aike",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ike.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pokemon-trainer",
    "name": "宝可梦训练家",
    "en": "Pokemon Trainer",
    "py": "baokemengxunlianjia",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pokemon_trainer.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "diddy-kong",
    "name": "迪迪刚",
    "en": "Diddy Kong",
    "py": "didigang",
    "matchup": "bad",
    "stars": 4,
    "stage": {
      "pick": [
        "斯玛村"
      ],
      "ban": [
        "终点"
      ],
      "note": "能摆香蕉的平台反而对你不利，所以平台少一点比较稳。但终点会让他的飞行道具打中。"
    },
    "recovery": {
      "level": "",
      "note": "他上B悬停回来的形态很好读。但扔完香蕉再回场就很难追，所以不要到台外，在崖上等。",
      "stars": 0,
      "rank": "普通",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "他是轻量级，容易浮起来。空前→上强→空上能接上，百分比涨得很快。",
      "stars": 0,
      "rank": "简单",
      "rankColor": "green"
    },
    "cautions": [
      "踩到香蕉会僵直，然后直接被S击杀。脚下要一直确认。",
      "香蕉可以捡起来扔回去。被捡走的一方是亏的，所以他放下之后要尽早处理掉。",
      "NB花生枪能吸，但吸收途中会被人从侧面切入。不要多用。"
    ],
    "icon": "icons/diddy_kong.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": "在他捡到香蕉之前压。被捡到就先拉开距离，引他投掷。"
        },
        {
          "k": "中距离",
          "v": "提防香蕉投掷和NB。不要在空中停住。"
        },
        {
          "k": "远距离",
          "v": "他的NB花生枪可以吸。但与其等他打再吸，不如直接压上去更快。"
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": "连招能一口气拉开差距的区间。这段不攒伤害，后面会很难受。"
        },
        {
          "k": "中百分比",
          "v": "提防踩香蕉晕眩→S的固定套路。站位上绝对不要踩到。"
        },
        {
          "k": "高百分比",
          "v": "空上和上S的击杀带。踩到香蕉就死了，脚下一定要看。"
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "lucas",
    "name": "琉加",
    "en": "Lucas",
    "py": "liujia",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/lucas.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "sonic",
    "name": "索尼克",
    "en": "Sonic",
    "py": "suonike",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/sonic.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "king-dedede",
    "name": "帝帝帝大王",
    "en": "King Dedede",
    "py": "didididaiwang",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/king_dedede.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pikmin-olimar",
    "name": "皮克敏&欧力马",
    "en": "Pikmin & Olimar",
    "py": "pikeminoulima",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/olimar.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "lucario",
    "name": "路卡利欧",
    "en": "Lucario",
    "py": "lukaliou",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/lucario.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "r-o-b",
    "name": "机器人",
    "en": "R.O.B.",
    "py": "jiqiren",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/rob.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "toon-link",
    "name": "卡通林克",
    "en": "Toon Link",
    "py": "katonglinke",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/toon_link.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "wolf",
    "name": "沃鲁夫",
    "en": "Wolf",
    "py": "wolufu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/wolf.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "villager",
    "name": "村民",
    "en": "Villager",
    "py": "cunmin",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/villager.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mega-man",
    "name": "洛克人",
    "en": "Mega Man",
    "py": "luokeren",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mega_man.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "wii-fit-trainer",
    "name": "Wii Fit教练",
    "en": "Wii Fit Trainer",
    "py": "wiifitjiaolian",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/wii_fit_trainer.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "rosalina-luma",
    "name": "罗莎塔&琪琪",
    "en": "Rosalina & Luma",
    "py": "luoshatagiqi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/rosalina.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "little-mac",
    "name": "小麦克",
    "en": "Little Mac",
    "py": "xiaomaike",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/little_mac.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "greninja",
    "name": "甲贺忍蛙",
    "en": "Greninja",
    "py": "jiaherenwa",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/greninja.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mii-brawler",
    "name": "Mii 格斗",
    "en": "Mii Brawler",
    "py": "miigedou mii_brawler",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mii_brawler.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mii-swordfighter",
    "name": "Mii 剑术",
    "en": "Mii Swordfighter",
    "py": "miiijianshu mii_swordfighter",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mii_swordfighter.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mii-gunner",
    "name": "Mii 射击",
    "en": "Mii Gunner",
    "py": "miishejii mii_gunner",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/mii_gunner.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "palutena",
    "name": "帕露蒂娜",
    "en": "Palutena",
    "py": "paludina",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/palutena.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pac-man",
    "name": "吃豆人",
    "en": "Pac-Man",
    "py": "chidouren",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pac_man.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "robin",
    "name": "鲁弗莱",
    "en": "Robin",
    "py": "lufurai",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/robin.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "shulk",
    "name": "修尔克",
    "en": "Shulk",
    "py": "xiuerke",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/shulk.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "bowser-jr",
    "name": "酷霸王Jr.",
    "en": "Bowser Jr.",
    "py": "kuwangjr",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/bowser_jr.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "duck-hunt",
    "name": "打猎",
    "en": "Duck Hunt",
    "py": "dalie",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/duck_hunt.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ryu",
    "name": "隆",
    "en": "Ryu",
    "py": "long",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ryu.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ken",
    "name": "肯",
    "en": "Ken",
    "py": "ken",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ken.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "cloud",
    "name": "克劳德",
    "en": "Cloud",
    "py": "kelaode",
    "matchup": "even",
    "stars": 3,
    "stage": {
      "pick": [
        "战场",
        "小战场"
      ],
      "ban": [
        "终点",
        "斯玛村"
      ],
      "note": "想要有平台。终点系会让他的飞行道具和长手距差合更容易打中，尽量避开。"
    },
    "recovery": {
      "level": "",
      "note": "上B距离很长，但横向移动很直白。与其把他逼到台外再深追，不如在崖边等他上B的启动帧更稳。",
      "stars": 0,
      "rank": "普通",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "中百分比时 空前→上强 的衔接比较容易进。他是重量级，收尾别指望空上，靠横S的读更现实。",
      "stars": 0,
      "rank": "普通",
      "rankColor": "green"
    },
    "cautions": [
      "他空前的判定很强，你甩空后有时会直接输。甩之前先确认距离。",
      "在崖边被他上B（攀崖斩）打出来，拦截就落空了。不要离崖太远。",
      "NB可以吸，但吸收途中会吃横S。只有他硬直很长的时候才吸。"
    ],
    "icon": "icons/cloud.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": "用下强和冲刺攻击压上去。他出手快的招会打断你，所以基本思路是等他用完招再确定反击。"
        },
        {
          "k": "中距离",
          "v": "用横强和空后推线。不要踏进他空前的判定范围。"
        },
        {
          "k": "远距离",
          "v": "让他打NB然后吸掉，或者用翻滚穿过去。跟他对着放会被打。"
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": "上抛→空前 攒伤害。不要硬拉长连招。"
        },
        {
          "k": "中百分比",
          "v": "上强→空前→上B，可以一路带到拦截回场。把他在崖边压住。"
        },
        {
          "k": "高百分比",
          "v": "上S和空上的击杀带。要提防他的空前，切入只用单发。"
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "corrin",
    "name": "神威",
    "en": "Corrin",
    "py": "shenwei",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/corrin.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "bayonetta",
    "name": "BAYONETTA",
    "en": "Bayonetta",
    "py": "bayonetta",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/bayonetta.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "inkling",
    "name": "INKLING",
    "en": "Inkling",
    "py": "inkling",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/inkling.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "ridley",
    "name": "利德雷",
    "en": "Ridley",
    "py": "lidelei",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/ridley.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "simon",
    "name": "SIMON",
    "en": "Simon",
    "py": "simon",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/simon.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "richter",
    "name": "RICHTER",
    "en": "Richter",
    "py": "richter",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/richter.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "king-k-rool",
    "name": "库鲁鲁王",
    "en": "King K. Rool",
    "py": "kululuwang",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/king_k_rool.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "isabelle",
    "name": "西施惠",
    "en": "Isabelle",
    "py": "xishihui",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/isabelle.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "incineroar",
    "name": "炽焰咆哮虎",
    "en": "Incineroar",
    "py": "chiyanpaoxiaohu",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/incineroar.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "piranha-plant",
    "name": "吞食花",
    "en": "Piranha Plant",
    "py": "tunshihua",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/piranha_plant.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "joker",
    "name": "JOKER",
    "en": "Joker",
    "py": "joker",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/joker.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "hero",
    "name": "勇者",
    "en": "Hero",
    "py": "yongzhe",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/hero.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "banjo-kazooie",
    "name": "阿邦&阿卡",
    "en": "Banjo & Kazooie",
    "py": "abangaka",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/banjo_and_kazooie.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "terry",
    "name": "特瑞",
    "en": "Terry",
    "py": "terui",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/terry.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "byleth",
    "name": "贝雷特",
    "en": "Byleth",
    "py": "beileite",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/byleth.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "min-min",
    "name": "面面",
    "en": "Min Min",
    "py": "mianmian",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/min_min.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "steve",
    "name": "史蒂夫",
    "en": "Steve",
    "py": "shidifu",
    "matchup": "bad",
    "stars": 5,
    "stage": {
      "pick": [
        "终点"
      ],
      "ban": [
        "战场",
        "斯玛村"
      ],
      "note": "他一旦搭起台子你就彻底被困死。选平台少的终点系。"
    },
    "recovery": {
      "level": "",
      "note": "放方块加上鞘翅，回场路线完全读不出来。就算把他逼到台外也要按他会回来打，优先在崖边等他。",
      "stars": 0,
      "rank": "困难",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "他是重量级而且落得快，空前→上强很难接上。靠单发切入和确定反击来打。",
      "stars": 0,
      "rank": "困难",
      "rankColor": "green"
    },
    "cautions": [
      "TNT爆破的击飞力很高，中百分比也能被秒。放置的音效和位置一定要盯。",
      "他站上平台之后上强就打不到了。拆台子的判断要放在最优先。",
      "你把他逼到台外，他的回场也会回来，所以绝对不要深追。"
    ],
    "icon": "icons/steve.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": "在他放台子之前压上去。他在放置动作中有硬直，这时甩必定命中的招。"
        },
        {
          "k": "中距离",
          "v": "提防铁块和铁砧的投掷。不要在空中停留，在地面上拉距离。"
        },
        {
          "k": "远距离",
          "v": "他挖矿的硬直是最大的机会。但放下TNT之后的爆破要注意。"
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": "一边拆台子一边压。舍不得拆的工夫，局势会一口气变差。"
        },
        {
          "k": "中百分比",
          "v": "吃到爆破基本是秒杀级。TNT一放下，第一优先是确认它的位置。"
        },
        {
          "k": "高百分比",
          "v": "他会在崖边拿方块当盾。不要在崖下干等，早点上来。"
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "sephiroth",
    "name": "萨菲罗斯",
    "en": "Sephiroth",
    "py": "safeiluosi",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/sephiroth.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "pyra",
    "name": "焰",
    "en": "Pyra",
    "py": "yan",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pyra_mythra.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "mythra",
    "name": "光",
    "en": "Mythra",
    "py": "guang",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/pyra_mythra.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "kazuya",
    "name": "一八",
    "en": "Kazuya",
    "py": "yiba",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/kazuya.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  },
  {
    "id": "sora",
    "name": "索拉",
    "en": "Sora",
    "py": "suola",
    "matchup": "",
    "stars": 0,
    "stage": {
      "pick": [],
      "ban": [],
      "note": ""
    },
    "recovery": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "combo": {
      "level": "",
      "note": "",
      "stars": 0,
      "rank": "",
      "rankColor": "green"
    },
    "cautions": [],
    "icon": "icons/sora.png",
    "think": {
      "main": "",
      "ranges": [
        {
          "k": "近距离",
          "v": ""
        },
        {
          "k": "中距离",
          "v": ""
        },
        {
          "k": "远距离",
          "v": ""
        }
      ],
      "percents": [
        {
          "k": "低百分比",
          "v": ""
        },
        {
          "k": "中百分比",
          "v": ""
        },
        {
          "k": "高百分比",
          "v": ""
        }
      ]
    },
    "defenses": []
  }
];
