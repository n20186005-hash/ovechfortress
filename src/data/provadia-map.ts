import type { Locale } from '@/i18n/routing';

export const mapSlug = 'provadia-travel-map';
export const lang = { en: 0, bg: 1, zh: 2 } satisfies Record<Locale, number>;
export const copy = [
  ["Ovech Fortress travel map • Five routes from Provadia","Крепост Овеч и Провадия • Карта с пет маршрута","奥韦奇要塞旅行地图｜从普罗瓦迪亚出发的五条路线"],
  ["Ovech Fortress map and Provadia itineraries","Карта на Овеч и маршрути в Провадия","奥韦奇要塞地图与普罗瓦迪亚自由行攻略"],
  ["Choose a walk, check the climb and plan your return to Varna. Compare five routes around Ovech, from museum rooms to the bridge view.","Изберете разходка до Овеч, проверете изкачването и планирайте връщането до Варна. Сравнете пет маршрута от музея до гледката към моста.","对照五条路线选登城步道或亲子展厅，核对开放时间、北门观桥位置和回瓦尔纳的车次。"],
  ["Inland in Bulgaria’s Varna region, Provadia sits west of Kaleto. Pick one outing to avoid climbing twice. Choose history, habitat or views on a dry day, museum rooms with children or a drive between digs with confirmed access.","Във вътрешността на област Варна Провадия се намира западно от Калето. Изберете един маршрут, за да не изкачвате платото два пъти. В сух ден потърсете история, природа или гледки. С деца разгледайте залите, а с кола свържете разкопките след уговорка.","保加利亚瓦尔纳州的普罗瓦迪亚位于内陆，城东是卡莱托高地。选一线就能避免重复爬坡。晴天可看城防史、生态或山景，带孩子可逛展厅，自驾且确认开放后再串联乡间遗址。"],
  ["Scroll sideways for the stop order. North is up in the regional sketch. The rows below are sequences only. Follow signs on site.","Плъзнете настрани за спирките. Север е горе на общата схема. Редовете дават само поредността. Следвайте табелите на място.","横滑查看站序。上方区域图上北下南，下方各行仅表示顺序。现场按路标走。"],
  ["Minutes • transfer / visit (estimates). Allowances include a return to the start area and breaks. Confirm walks locally.","Ориентировъчни минути за преход / престой. Общото време включва връщане в началния район и почивки. Проверете пътеките на място.","分钟数为接驳 / 停留预算。总时长含返回起点片区和休息，步道以现场确认为准。"],
  ["Before you set out","Преди тръгване","出发前"],
  ["Visit Varna lists paid entry to Ovech Wed–Sun 09:00–17:30, closed Mon–Tue. Call +359 882 795 380 for last entry and open paths. For routes A–C use only marked open paths, return the same way and stay behind barriers, away from drops, wells and walls. Wear grippy shoes and keep a hand free on steps.","Според Visit Varna входът за Овеч е платен, сряда–неделя 09:00–17:30, почивни дни понеделник и вторник. Проверете последния вход и достъпа на +359 882 795 380. По A–C ползвайте само отворени маркирани пътеки и се върнете по същия път. Стойте зад оградите, далеч от отвеси, кладенци и зидове. Носете обувки с грайфер и оставете едната ръка свободна по стълбите.","瓦尔纳市旅游局列明要塞收费，周三至周日 09:00–17:30 开放，周一、二休息。致电 +359 882 795 380 核实停止入场时间及开放路段。A–C 只走开放标示路，原路返回。留在护栏内，远离崖边、井口和残墙，穿防滑鞋，上下台阶留手扶栏。"],
  ["Save tickets, travel insurance and ID copies offline. Check visa rules for your passport. Bring a charged phone, a compatible two-pin adapter and some euros in case cards fail. Ask before photographing exhibits. Emergency number 112.","Запазете билетите, застраховката и копия на документите офлайн. Проверете визовия режим за паспорта си. Носете зареден телефон, подходящ двущифтов адаптер и евро в брой при проблем с картата. Попитайте преди снимки в залите. При спешност наберете 112.","离线保存车票、保险和证件副本，按护照核对签证。手机充足电，备适配的双圆脚转接头和少量欧元现金，以防无法刷卡。拍展品前先询问，紧急情况拨 112。"],
  ["Questions","Въпроси","常见问题"],
  ["Can I come without a car?","Може ли без кола?","无车能到吗？"],
  ["Check BDZ trains from Varna to Provadia or departures at Varna bus station in both directions for your date. Neither takes you up Kaleto. Arrange the local transfer separately and leave a spare hour before the return service.","Проверете влаковете на БДЖ от Варна до Провадия или автобусите от автогара Варна за датата си в двете посоки. До Калето остава изкачване. Уговорете местен превоз отделно и оставете час резерв за връщането.","按日期查瓦尔纳至普罗瓦迪亚的保铁往返列车或瓦尔纳汽车站班次。下车后还要登高，另约市内接驳，回程发车前多留一小时。"],
  ["Only an hour?","Само един час?","只有一小时呢？"],
  ["If already in town, ask for the medieval display at the museum. Skip the climb if you still need to catch a train.","Ако сте в града, попитайте за средновековната експозиция в музея. Пропуснете изкачването, ако гоните влак.","已在城内就先问博物馆中世纪展厅是否开放。还要赶火车就别登城。"],
  ["When should I turn back?","Кога да се върна?","何时折返？"],
  ["Start at opening in summer to avoid midday heat. In wind, lightning, ice or wet conditions skip the plateau. Check municipal warnings before leaving. Never bypass a closure.","През лятото тръгнете при отваряне преди обедната жега. При вятър, гръмотевици, лед или мокър терен пропуснете платото. Проверете предупрежденията за общината и не заобикаляйте заграждения.","夏季开门即走避开午热。大风、雷电、结冰或地面湿滑时取消登高。出门查市镇预警，遇封闭绝不绕行。"],
  ["Can I bring a stroller?","С детска количка?","能推婴儿车吗？"],
  ["Plan D and call about doorways, steps and toilets. Do not count on a step-free route to the fortress.","Изберете D и попитайте за входове, стъпала и тоалетни. Не разчитайте на достъп без стъпала до Овеч.","选 D，先问入口、台阶和洗手间情况。不要假定有无台阶路线可上要塞。"],
  ["Is the salt site open every day?","Всеки ден ли работи Солницата?","盐业遗址每天开放吗？"],
  ["The project lists Tue–Sat, closed in rain or snow. The hourly 09:00–14:00 tours apply to spring holidays, August–September and special events. Confirm your slot before hiring a car.","Обектът приема посетители вторник–събота, затваря при дъжд или сняг. Беседите на кръгъл час от 09:00 до 14:00 са за пролетните празници, август–септември и специални събития. Потвърдете часа преди да наемете кола.","项目方列明周二至周六开放，雨雪关闭。09:00 至 14:00 整点导览适用于春季节假日、八九月及特别活动。租车前先核实场次。"],
];

export const routes = [
  {
    "color": "#993e23",
    "name": [
      "History · 3–4 h",
      "История · 3–4 ч",
      "人文 · 3–4 小时"
    ],
    "note": [
      "For first visits. Check both ticket desks before a Wednesday, Thursday or Friday visit. Allow 30–50 min back to town.",
      "За първо посещение от сряда до петък проверете двете каси предварително. Оставете 30–50 мин до града на връщане.",
      "初访宜选周三至周五，先问两处售票点。留 30–50 分钟下山返城。"
    ],
    "stops": [
      {
        "slug": "provadia-museum",
        "time": "0/35–45",
        "label": [
          "Museum",
          "Музей",
          "历史博物馆"
        ],
        "tip": [
          "Start in the morning with an Ovech find. Sketch its shape to recall it uphill.",
          "Сутрин изберете находка от Овеч и скицирайте формата ѝ за сравнение горе.",
          "上午挑一件要塞文物，画下轮廓带上山对照。"
        ]
      },
      {
        "slug": "metropolitan-church",
        "time": "35–55/15–20",
        "label": [
          "Church",
          "Митрополия",
          "主教座堂"
        ],
        "tip": [
          "Take a taxi to the confirmed entrance and climb on foot. Trace the apse from the path before lunch.",
          "С такси до потвърдения вход и пеша нагоре. Преди обяд проследете апсидата от пътеката.",
          "打车到确认开放的入口再步行登高，午前从路上辨认后殿弧线。"
        ]
      },
      {
        "slug": "deep-well",
        "time": "5–15/10–15",
        "label": [
          "Well",
          "Кладенец",
          "深井"
        ],
        "tip": [
          "Walk on before lunch. Consider how a hilltop garrison got water without leaning over the opening.",
          "Продължете пеша преди обяд. Помислете за водоснабдяването на гарнизона, без да се навеждате над отвора.",
          "午前步行续游，想想高地守军如何取水，切勿探身看井。"
        ]
      }
    ]
  },
  {
    "color": "#226041",
    "name": [
      "Nature · 2–3 h",
      "Природа · 2–3 ч",
      "生态 · 2–3 小时"
    ],
    "note": [
      "For walkers. Confirm the trail is open at the start and budget 45 min for descent. No guide needed for observing from the path.",
      "За пешеходци. Проверете дали пътеката е отворена и оставете 45 мин за слизане. Наблюдавайте самостоятелно от пътеката.",
      "适合徒步者。在起点确认步道开放，留 45 分钟下坡。沿路自行观察即可。"
    ],
    "stops": [
      {
        "slug": "eco-trail",
        "time": "0/10–15",
        "label": [
          "Trailhead",
          "Екопътека",
          "生态步道口"
        ],
        "tip": [
          "At opening, compare plants on shaded and sunny ground without picking them.",
          "При отваряне сравнете растенията на сянка и слънце, без да ги късате.",
          "开门时对照背阴与向阳处的植物，不采摘。"
        ]
      },
      {
        "slug": "kaleto",
        "time": "25–45/15–20",
        "label": [
          "Kaleto",
          "Калето",
          "卡莱托"
        ],
        "tip": [
          "Climb on foot in the morning and notice where shelter gives way to wind.",
          "Изкачете се пеша сутринта и усетете къде заветът свършва.",
          "上午步行上坡，留意从避风地到开阔处的变化。"
        ]
      },
      {
        "slug": "cliff-defences",
        "time": "5–15/10–15",
        "label": [
          "Cliffs",
          "Отвеси",
          "岩壁"
        ],
        "tip": [
          "Before noon walk to a signed safe view. Look across at rock layers with binoculars. Skip if obscured.",
          "Преди обяд отидете пеша до обозначено безопасно място. Вижте пластовете отсреща с бинокъл. При лоша видимост пропуснете.",
          "午前步行至有标示的安全位置，用望远镜看对面岩层，视线不佳就略过。"
        ]
      }
    ]
  },
  {
    "color": "#215783",
    "name": [
      "Views · 2–3 h",
      "Панорами · 2–3 ч",
      "观景 · 2–3 小时"
    ],
    "note": [
      "For photographers. Confirm stair access by phone. Keep 45 min to descend. A bridge crossing is never needed.",
      "За фотографи. Проверете достъпа по стълбите по телефона. Оставете 45 мин за слизане. Не е нужно да пресичате моста.",
      "适合摄影者。电话问清石阶开放情况，预留 45 分钟下山。全程无需过桥。"
    ],
    "stops": [
      {
        "slug": "stone-stairs",
        "time": "0/10–15",
        "label": [
          "Steps",
          "Стъпала",
          "石阶"
        ],
        "tip": [
          "Start early at the east approach. Stow the camera for the climb.",
          "Започнете рано при източния подход. Приберете апарата за изкачването.",
          "早上从东侧入口起步，登阶前收好相机。"
        ]
      },
      {
        "slug": "north-gate",
        "time": "25–45/10–15",
        "label": [
          "North gate",
          "Северна порта",
          "北门"
        ],
        "tip": [
          "Walk up in morning light. Frame the opening from inside without blocking it.",
          "Изкачете се пеша сутринта. Снимайте отвора отвътре, без да препречвате пътя.",
          "趁晨光步行上山，在内侧以门洞取景，留出通道。"
        ]
      },
      {
        "slug": "wooden-bridge",
        "time": "0–5/10–15",
        "label": [
          "Bridge view",
          "Към моста",
          "远眺桥梁"
        ],
        "tip": [
          "Stay on the fortress side before noon. Zoom towards Tabiite from a permitted stance or turn back.",
          "Преди обяд останете откъм крепостта. Снимайте към Табиите с увеличение от разрешено място или се върнете.",
          "午前留在要塞侧，只从允许停留处拉近镜头拍塔比泰高地，否则折返。"
        ]
      }
    ]
  },
  {
    "color": "#784077",
    "name": [
      "Families · 1½–2 h",
      "С деца · 1½–2 ч",
      "亲子 · 1.5–2 小时"
    ],
    "note": [
      "For short attention spans. Call the museum for opening and admission to both rooms. Walk back to the centre in 10–20 min.",
      "За кратки занимания. Попитайте музея за работното време и билета за двете зали. Върнете се пеша до центъра за 10–20 мин.",
      "适合短时探索。先向博物馆问清两个展厅开放与票务，步行返市中心留 10–20 分钟。"
    ],
    "stops": [
      {
        "slug": "provadia-centre",
        "time": "0/15–20",
        "label": [
          "Centre",
          "Център",
          "市中心"
        ],
        "tip": [
          "Start outdoors after breakfast. Find the outline of the ridge from town.",
          "След закуска потърсете от града очертанията на платото.",
          "早餐后从市区户外找高地轮廓。"
        ]
      },
      {
        "slug": "provadia-museum",
        "time": "10–20/20–25",
        "label": [
          "Prehistory",
          "Праистория",
          "史前展厅"
        ],
        "tip": [
          "Walk to the museum in the morning. Ask how vessels helped make salt.",
          "Сутрин отидете пеша в музея. Попитайте как са използвали съдове за добив на сол.",
          "上午步行到馆，问问容器怎样用来制盐。"
        ]
      },
      {
        "slug": "provadia-museum",
        "time": "2–5/20–25",
        "label": [
          "Middle Ages",
          "Средновековие",
          "中世纪展厅"
        ],
        "tip": [
          "Walk inside before lunch. Let each child choose an Ovech object and guess its use before reading the label.",
          "Преди обяд преминете пеша в залата. Нека детето познае за какво служи предмет от Овеч преди да прочетете етикета.",
          "午前步行换厅，让孩子挑一件要塞出土物，先猜用途再读展签。"
        ]
      }
    ]
  },
  {
    "color": "#875809",
    "name": [
      "Countryside · 5–6 h",
      "Из района · 5–6 ч",
      "乡野 · 5–6 小时"
    ],
    "note": [
      "For drivers. From town allow 15–25 min south by car. Call +359 895 431 974 about tours and fees first. Reserve for groups. Include lunch and 25–40 min back from Ravna.",
      "За шофьори. От града предвидете 15–25 мин с кола на юг. Проверете беседите и цените на +359 895 431 974. Резервирайте за групи. Включете обяд и 25–40 мин обратно от Равна.",
      "适合自驾。从城内南行开车预留 15–25 分钟。先拨 +359 895 431 974 问导览和费用，团体提前约。含午餐和从拉夫纳返城的 25–40 分钟。"
    ],
    "stops": [
      {
        "slug": "solnitsata",
        "time": "15–25/45–60",
        "label": [
          "Solnitsata",
          "Солницата",
          "盐业遗址"
        ],
        "tip": [
          "Join a confirmed morning visit. Follow staff around the active dig.",
          "Сутрин се включете в уговорено посещение. Следвайте екипа на разкопките.",
          "上午按约参观，发掘区跟随工作人员。"
        ]
      },
      {
        "slug": "provadia-museum",
        "time": "15–25/35–45",
        "label": [
          "Museum",
          "Музей",
          "历史博物馆"
        ],
        "tip": [
          "Drive back by midday. Check museum tickets and compare salt finds with Ravna inscriptions.",
          "Върнете се с кола по обяд. Проверете билетите и сравнете находките от Солницата с надписите от Равна.",
          "中午开车返城，确认馆票，对照盐业遗物和拉夫纳铭文。"
        ]
      },
      {
        "slug": "ravna-monastery",
        "time": "25–40/25–40",
        "label": [
          "Ravna",
          "Равна",
          "拉夫纳"
        ],
        "tip": [
          "Drive northwest after lunch only with confirmed access, fees and approach from the museum. Otherwise finish in town. Never follow railway tracks.",
          "След обяд шофирайте на северозапад само след потвърждение от музея за достъп, такси и подход. Иначе завършете в града. Не вървете по релсите.",
          "午后仅在馆方确认开放、收费及进场方式后开车往西北，否则在城内结束。勿沿铁轨走。"
        ]
      }
    ]
  }
];
