(function buildFullReviewBank(global) {
  "use strict";

  const unitQuestions = Array.from({ length: 8 }, () => []);
  const coverageItems = [];
  let questionSerial = 0;
  let coverageSerial = 0;

  const sources = {
    qa: (page) => `《每课重点知识问答清单》· 第${page}页`,
    summary: (page) => `《全册知识点汇总-日积月累》· 第${page}页`,
    core: (page) => `《全册核心知识点汇总-期末复习》· 第${page}页`,
  };

  function rotate(items, offset) {
    const start = ((offset % items.length) + items.length) % items.length;
    return [...items.slice(start), ...items.slice(0, start)];
  }

  function registerCoverage(unit, source, label) {
    coverageSerial += 1;
    const id = `coverage-${String(coverageSerial).padStart(4, "0")}`;
    coverageItems.push({ id, unit, source, label });
    return id;
  }

  function base(unit, type, config) {
    questionSerial += 1;
    const id = `full-review-${String(questionSerial).padStart(4, "0")}`;
    const coverageIds = (config.coverage || [config.title]).map((label) =>
      registerCoverage(unit, config.source, label),
    );
    return {
      id,
      coverageIds,
      type,
      badge: config.badge,
      source: config.source,
      title: config.title,
      prompt: config.prompt,
      hint: config.hint,
      explanation: config.explanation,
    };
  }

  function choiceSet(answer, distractors) {
    const wrong = Array.from(new Set(distractors.filter((item) => item !== answer))).slice(0, 3);
    if (wrong.length !== 3) throw new Error(`“${answer}”缺少三个有效干扰项`);
    const correct = questionSerial % 4;
    const choices = [...wrong];
    choices.splice(correct, 0, answer);
    return { choices, correct };
  }

  function addChoice(unit, config) {
    const placed = choiceSet(config.answer, config.distractors);
    unitQuestions[unit - 1].push({ ...base(unit, "choice", config), ...placed });
  }

  function addMulti(unit, config) {
    const correctSet = new Set(config.answers);
    const choices = config.choices;
    const correct = choices
      .map((item, index) => (correctSet.has(item) ? index : -1))
      .filter((index) => index >= 0);
    unitQuestions[unit - 1].push({
      ...base(unit, "multi-select", config),
      choices,
      correct,
      requiredCount: correct.length,
    });
  }

  function addMatching(unit, config) {
    unitQuestions[unit - 1].push({
      ...base(unit, "matching", config),
      pairs: config.pairs,
      rightOrder: rotate(
        config.pairs.map((pair) => pair.right),
        questionSerial % Math.max(2, config.pairs.length),
      ),
    });
  }

  function addCreative(unit, config) {
    unitQuestions[unit - 1].push({
      ...base(unit, "creative", config),
      markers: config.markers,
      minLength: config.minLength || 10,
      placeholder: config.placeholder,
    });
  }

  const lessonQuestions = [
    {
      unit: 1,
      page: 1,
      lesson: "小蝌蚪找妈妈",
      prompt: "“蹬、跳、蹦”三个动词为什么不能交换位置？",
      answer: "三个动作按顺序连续发生，交换后会打乱动作过程",
      distractors: ["三个字的读音完全相同", "只有“跳”是动词", "交换以后青蛙会变成蝌蚪"],
      hint: "想一想青蛙先用后腿做什么，再做什么。",
    },
    {
      unit: 1,
      page: 2,
      lesson: "我是什么",
      prompt: "水做过的好事和坏事分别是什么？",
      answer: "灌溉田地、发动机器；淹没庄稼、冲毁房屋",
      distractors: ["种植树木；吹倒房屋", "照亮城市；遮住太阳", "搬运粮食；冻坏机器"],
      hint: "温和时水能帮助人们，暴躁时也会带来灾害。",
    },
    {
      unit: 1,
      page: 2,
      lesson: "植物妈妈有办法",
      prompt: "课文为什么说植物妈妈“有办法”？",
      answer: "不同植物会借助风、动物和太阳等传播种子",
      distractors: ["所有植物都会自己走路", "植物妈妈会把种子装进书包", "种子只会落在妈妈脚边"],
      hint: "回想蒲公英、苍耳、石榴和豌豆的旅行。",
    },
    {
      unit: 2,
      page: 3,
      lesson: "场景歌",
      prompt: "儿歌描绘了哪四幅场景？",
      answer: "海边、田园、公园、校园",
      distractors: ["森林、沙漠、雪山、城市", "果园、车站、商场、工厂", "春天、夏天、秋天、冬天"],
      hint: "想想军舰、鱼塘、翠竹和队旗分别出现在哪里。",
    },
    {
      unit: 2,
      page: 4,
      lesson: "树之歌",
      prompt: "为什么说银杏和水杉是“活化石”？",
      answer: "它们生存历史悠久，许多同期生物已灭绝，而它们仍存活至今",
      distractors: ["它们的树叶全部由石头组成", "它们只会生长在博物馆里", "它们每年都会变成真正的化石"],
      hint: "“活”说明它们今天还存在，“化石”说明历史非常悠久。",
    },
    {
      unit: 2,
      page: 4,
      lesson: "拍手歌",
      prompt: "“雀、鹰、雁”等字里常有“隹”，它在古代表示什么？",
      answer: "短尾巴的鸟",
      distractors: ["高大的树木", "奔跑的野兽", "清澈的河流"],
      hint: "这些字都和鸟类有关。",
    },
    {
      unit: 2,
      page: 4,
      lesson: "田家四季歌",
      prompt: "“戴月光”描绘了怎样的画面？",
      answer: "农民晚上劳作归来，月光洒在身上",
      distractors: ["农民把月亮做成帽子戴着", "农民白天躲在屋里睡觉", "月亮落进稻田变成粮食"],
      hint: "劳动了一天的人走在月光下。",
    },
    {
      unit: 3,
      page: 5,
      lesson: "彩虹",
      prompt: "从“我”的三个美好愿望中，可以看出“我”是怎样的孩子？",
      answer: "天真可爱、体贴懂事、关心家人",
      distractors: ["胆小怕事、不敢想象", "只顾自己、不愿帮助家人", "骄傲自满、喜欢炫耀"],
      hint: "三个愿望都想给爸爸、妈妈和哥哥带来快乐。",
    },
    {
      unit: 3,
      page: 5,
      lesson: "去外婆家",
      prompt: "小山雀为什么是“我”最喜欢的宝贝？",
      answer: "从小喂大的山雀亲近“我”，还会唱小曲",
      distractors: ["山雀会帮“我”摘所有果子", "山雀每天带“我”飞上天空", "山雀能替外婆打扫房间"],
      hint: "“我”一唧唧叫，它们就会飞过来。",
    },
    {
      unit: 3,
      page: 6,
      lesson: "数星星的孩子",
      prompt: "听了爷爷的话，张衡是怎么做的？",
      answer: "一夜没睡好，几次起来观察星星",
      distractors: ["马上忘记爷爷说的话", "白天躲在屋里画太阳", "请奶奶替自己数完所有星星"],
      hint: "他想亲自验证爷爷的话。",
    },
    {
      unit: 4,
      page: 6,
      lesson: "古诗二首（登鹳雀楼、望庐山瀑布）",
      prompt: "《望庐山瀑布》最后两句中，哪句是所想？",
      answer: "疑是银河落九天",
      distractors: ["飞流直下三千尺", "白日依山尽", "黄河入海流"],
      hint: "“疑是”表示诗人的想象。",
    },
    {
      unit: 4,
      page: 7,
      lesson: "黄山奇石",
      prompt: "作者介绍黄山奇石时，怎样避免写法重复？",
      answer: "有时先写名字再写形状，有时先写形状再点名字",
      distractors: ["每段都只抄写同一句话", "只写石头的颜色，不写形状", "把所有奇石都说成同一个样子"],
      hint: "比较“仙桃石”和“猴子观海”的介绍顺序。",
    },
    {
      unit: 4,
      page: 8,
      lesson: "日月潭",
      prompt: "“朦胧”在课文中是什么意思？",
      answer: "景物不清楚、模糊",
      distractors: ["阳光非常刺眼", "湖水完全干涸", "声音特别响亮"],
      hint: "下雨时，日月潭好像披上轻纱。",
    },
    {
      unit: 4,
      page: 9,
      lesson: "葡萄沟",
      prompt: "“一大串一大串”为什么不能换成“一串串”？",
      answer: "前者不仅写数量多，还突出每串葡萄很大",
      distractors: ["“一串串”不是汉语词语", "换后会说明葡萄颜色太少", "前者表示葡萄已经变成葡萄干"],
      hint: "多出来的“大”字说明了什么？",
    },
    {
      unit: 5,
      page: 10,
      lesson: "坐井观天",
      prompt: "“井底之蛙”常用来比喻什么人？",
      answer: "见识狭小、眼界有限的人",
      distractors: ["知识丰富、见多识广的人", "特别喜欢游泳的人", "善于接受意见的人"],
      hint: "井壁挡住了青蛙的视线。",
    },
    {
      unit: 5,
      page: 10,
      lesson: "寒号鸟",
      prompt: "喜鹊第二次劝寒号鸟时说了什么道理？",
      answer: "现在懒惰，将来难过，要趁天晴赶快做窝",
      distractors: ["天气永远暖和，不用准备", "冬天来了再找别人帮忙", "太阳高照，正好一直睡觉"],
      hint: "做事要提前准备，不能得过且过。",
    },
    {
      unit: 5,
      page: 11,
      lesson: "我要的是葫芦",
      prompt: "看到葫芦都落了，种葫芦的人最可能怎么想？",
      answer: "早知道就听邻居劝告，及时治叶子上的蚜虫",
      distractors: ["叶子和葫芦完全没有关系", "邻居的劝告果然全错了", "以后只要每天盯着葫芦就行"],
      hint: "他终于明白了叶子与果实的联系。",
    },
    {
      unit: 6,
      page: 12,
      lesson: "八角楼上",
      prompt: "毛主席深夜工作时是什么样子？",
      answer: "穿单军衣、披薄毯，坐在竹椅上写文章并凝视沉思",
      distractors: ["穿厚棉衣，在床上安静睡觉", "披着雨衣，在院子里跑步", "穿礼服，在明亮会场演讲"],
      hint: "寒冬、薄毯和油灯表现了条件艰苦。",
    },
    {
      unit: 6,
      page: 12,
      lesson: "朱德的扁担",
      prompt: "挑粮的工作为什么困难重重？",
      answer: "敌人在附近，路程远，山高路陡",
      distractors: ["粮食太少，大家没有事情做", "山路平坦，路程又很近", "所有粮食都能坐车运上山"],
      hint: "从井冈山到茅坪来回有五六十里。",
    },
    {
      unit: 6,
      page: 13,
      lesson: "难忘的泼水节",
      prompt: "人们怎样欢迎周总理？",
      answer: "敲象脚鼓、撒凤凰花瓣、划龙船、放花炮",
      distractors: ["关上门窗、安静回家", "只在电视上观看", "堆雪人、打雪仗、滑冰"],
      hint: "泼水节现场热烈又喜庆。",
    },
    {
      unit: 6,
      page: 14,
      lesson: "刘胡兰",
      prompt: "敌人对刘胡兰使用了哪些手段？",
      answer: "收买和威胁",
      distractors: ["称赞和奖励", "劝学和比赛", "帮助和保护"],
      hint: "敌人软硬兼施，她都没有屈服。",
    },
    {
      unit: 7,
      page: 14,
      lesson: "古诗二首（江雪、敕勒歌）",
      prompt: "《敕勒歌》最后一句展现了什么？",
      answer: "草原美丽富饶，牧民生活富足快乐",
      distractors: ["城市街道十分拥挤", "江面上只有一个渔翁", "瀑布从高山飞流而下"],
      hint: "风吹草低以后，成群牛羊出现在眼前。",
    },
    {
      unit: 7,
      page: 15,
      lesson: "雾在哪里",
      prompt: "文中两次写小黑猫有什么作用？",
      answer: "前后形成对比，表现雾在和雾散时的不同景象",
      distractors: ["说明小黑猫会使用魔法", "告诉我们小黑猫是故事主人公", "证明雾只会藏起小动物"],
      hint: "一次看不见，一次又出现。",
    },
    {
      unit: 7,
      page: 16,
      lesson: "雪孩子",
      prompt: "小白兔家为什么会着火？",
      answer: "小白兔给火堆添柴后睡着，火烧到了旁边的柴堆",
      distractors: ["雪孩子在屋里点燃了烟花", "兔妈妈忘记关掉电灯", "一阵大雨把屋顶冲坏了"],
      hint: "火越烧越旺，小白兔却一点也不知道。",
    },
    {
      unit: 8,
      page: 16,
      lesson: "称赞",
      prompt: "称赞给小獾带来了什么变化？",
      answer: "他获得自信、进步很快，后来学会了做椅子",
      distractors: ["他从此不再做任何东西", "他把所有板凳都扔掉了", "他因为骄傲再也不听建议"],
      hint: "真诚的称赞让努力的人更有力量。",
    },
    {
      unit: 8,
      page: 17,
      lesson: "纸船和风筝",
      prompt: "松鼠看到一只只风筝飞来，为什么高兴得哭了？",
      answer: "风筝表示小熊愿意和好，松鼠又激动又开心",
      distractors: ["风筝把松鼠的屋顶吹走了", "松鼠害怕风筝会掉下来", "小熊决定从此不再理松鼠"],
      hint: "风筝带来了小熊同意和好的消息。",
    },
    {
      unit: 8,
      page: 18,
      lesson: "快乐的小河",
      prompt: "小河前后两次的快乐有什么不同？",
      answer: "开始是平静舒适的快乐，后来是勇敢合作、战胜困难后的快乐",
      distractors: ["两次完全一样，都没有遇到困难", "开始勇敢，后来只会抱怨", "开始和伙伴合作，后来独自退缩"],
      hint: "后来的小河已经变得更坚强。",
    },
  ];

  lessonQuestions.forEach((item) =>
    addChoice(item.unit, {
      source: sources.qa(item.page),
      badge: "课文考点",
      title: `《${item.lesson}》重点问答`,
      prompt: item.prompt,
      answer: item.answer,
      distractors: item.distractors,
      hint: item.hint,
      explanation: `${item.answer}。`,
      coverage: [`课文重点：《${item.lesson}》${item.prompt}`],
    }),
  );

  const wordPatternGroups = [
    {
      unit: 1,
      page: 2,
      title: "找出所有ABAB式词语（多选）",
      answers: ["极小极小", "研究研究", "火红火红", "雪白雪白"],
      choices: ["极小极小", "许许多多", "研究研究", "金光闪闪", "火红火红", "喜洋洋", "雪白雪白", "自言自语"],
      hint: "ABAB是两个不同部分重复一次。",
    },
    {
      unit: 2,
      page: 2,
      title: "找出所有AABB式词语（多选）",
      answers: ["明明白白", "高高兴兴", "隐隐约约", "叽叽喳喳"],
      choices: ["明明白白", "笑哈哈", "高高兴兴", "议论纷纷", "隐隐约约", "无边无际", "叽叽喳喳", "研究研究"],
      hint: "前两个字分别重叠，后两个字也分别重叠。",
    },
    {
      unit: 3,
      page: 3,
      title: "找出所有ABB式词语（多选）",
      answers: ["喜洋洋", "笑盈盈", "急匆匆", "气呼呼"],
      choices: ["喜洋洋", "高高兴兴", "笑盈盈", "自言自语", "急匆匆", "金光闪闪", "气呼呼", "火红火红"],
      hint: "ABB式是一个字加上两个相同的字。",
    },
    {
      unit: 4,
      page: 3,
      title: "找出所有ABAC式词语（多选）",
      answers: ["自言自语", "无忧无虑", "绘声绘色", "尽心尽力"],
      choices: ["自言自语", "喜洋洋", "无忧无虑", "隐隐约约", "绘声绘色", "金光闪闪", "尽心尽力", "研究研究"],
      hint: "第一、第三个字相同，第二、第四个字不同。",
    },
    {
      unit: 5,
      page: 3,
      title: "找出所有ABCC式词语（多选）",
      answers: ["金光闪闪", "神采奕奕", "生机勃勃", "议论纷纷"],
      choices: ["金光闪闪", "红红火火", "神采奕奕", "自言自语", "生机勃勃", "笑盈盈", "议论纷纷", "打扫打扫"],
      hint: "最后两个字相同。",
    },
    {
      unit: 6,
      page: 2,
      title: "找出寓言故事成语（多选）",
      answers: ["守株待兔", "刻舟求剑", "画蛇添足", "坐井观天"],
      choices: ["守株待兔", "春暖花开", "刻舟求剑", "山清水秀", "画蛇添足", "五光十色", "坐井观天", "金光闪闪"],
      hint: "这些成语背后都藏着一个有道理的小故事。",
    },
    {
      unit: 7,
      page: 2,
      title: "找出描写冬天或寒冷的词语（多选）",
      answers: ["冰天雪地", "寒风呼啸", "大雪纷飞", "鹅毛大雪"],
      choices: ["冰天雪地", "春暖花开", "寒风呼啸", "烈日炎炎", "大雪纷飞", "鸟语花香", "鹅毛大雪", "秋高气爽"],
      hint: "想象北风、雪花和结冰的画面。",
    },
    {
      unit: 8,
      page: 3,
      title: "找出含有动物名称的成语（多选）",
      answers: ["狼吞虎咽", "龙飞凤舞", "漏网之鱼", "害群之马", "胆小如鼠", "如鱼得水", "惊弓之鸟", "鸡鸣狗吠"],
      choices: ["狼吞虎咽", "山清水秀", "龙飞凤舞", "漏网之鱼", "害群之马", "烟消云散", "胆小如鼠", "如鱼得水", "惊弓之鸟", "四海为家", "鸡鸣狗吠", "名不虚传"],
      hint: "圈出带有狼、虎、龙、凤、鱼、马、鼠、鸟、鸡或狗的词语。",
    },
  ];

  wordPatternGroups.forEach((group) =>
    addMulti(group.unit, {
      source: sources.summary(group.page),
      badge: "词语分类",
      title: group.title,
      prompt: `下面有 <strong>${group.answers.length}</strong> 个正确词语，请全部选出来。`,
      choices: group.choices,
      answers: group.answers,
      hint: group.hint,
      explanation: `正确答案是：${group.answers.join("、")}。`,
      coverage: group.answers.map((word) => `词语积累：${word}`),
    }),
  );

  const animalIdioms = [
    ["狼吞虎咽", "形容吃东西又猛又急"],
    ["龙飞凤舞", "形容山势雄壮或书法笔势舒展活泼"],
    ["漏网之鱼", "比喻侥幸逃脱的人"],
    ["害群之马", "比喻危害集体的人"],
    ["胆小如鼠", "形容胆子非常小"],
    ["如鱼得水", "形容环境很适合自己或与人很投合"],
    ["惊弓之鸟", "比喻受过惊吓后遇到一点动静就害怕的人"],
    ["鸡鸣狗吠", "可以形容百姓安居乐业的景象"],
  ];
  const wrongMeanings = ["形容景色十分秀丽", "形容做事非常有计划", "形容天气忽然转晴", "形容学习特别认真"];
  animalIdioms.forEach(([word, meaning], index) =>
    addChoice((index % 8) + 1, {
      source: sources.core(7),
      badge: "成语理解",
      title: `“${word}”是什么意思？`,
      prompt: "根据资料中的解释，选出最准确的一项。",
      answer: meaning,
      distractors: rotate(wrongMeanings, index).slice(0, 3),
      hint: "可以先找成语中的动物，再联系常见使用情境。",
      explanation: `“${word}”的意思是：${meaning}。`,
    }),
  );

  const idiomCompletions = [
    [1, "山（  ）水（  ）", "清、秀", ["高、长", "穷、尽", "明、亮"]],
    [2, "名（  ）古（  ）", "胜、迹", ["山、川", "不、传", "花、开"]],
    [3, "风（  ）如（  ）", "景、画", ["光、丽", "吹、雨", "声、色"]],
    [4, "群（  ）环（  ）", "山、绕", ["树、抱", "水、流", "星、照"]],
    [5, "烟（  ）云（  ）", "消、散", ["开、见", "飞、舞", "落、归"]],
    [6, "四（  ）为（  ）", "海、家", ["面、方", "季、歌", "处、友"]],
    [7, "姹（  ）嫣（  ）", "紫、红", ["白、绿", "花、草", "红、火"]],
    [8, "含（  ）欲（  ）", "苞、放", ["花、开", "叶、落", "香、来"]],
  ];
  idiomCompletions.forEach(([unit, prompt, answer, distractors]) =>
    addChoice(unit, {
      source: sources.core(4),
      badge: "四字词语",
      title: "同时补全两个字",
      prompt,
      answer,
      distractors,
      hint: "先在脑海里把整个四字词语读一遍。",
      explanation: `正确补法是“${answer}”。`,
    }),
  );

  const polyphoneGroups = [
    { page: 5, pairs: [["教书", "jiāo"], ["教室", "jiào"], ["没有", "méi"], ["出没", "mò"]] },
    { page: 5, pairs: [["种子", "zhǒng"], ["种田", "zhòng"], ["银行", "háng"], ["行为", "xíng"]] },
    { page: 5, pairs: [["广场", "chǎng"], ["场院", "cháng"], ["转动", "zhuàn"], ["转眼", "zhuǎn"]] },
    { page: 5, pairs: [["首都", "dū"], ["都是", "dōu"], ["好事", "hǎo"], ["好学", "hào"]] },
    { page: 5, pairs: [["干活", "gàn"], ["干净", "gān"], ["水分", "fèn"], ["分数", "fēn"]] },
    { page: 5, pairs: [["更新", "gēng"], ["更好", "gèng"], ["号叫", "háo"], ["口号", "hào"]] },
    { page: 5, pairs: [["感觉", "jué"], ["睡觉", "jiào"], ["冲着", "chòng"], ["冲洗", "chōng"]] },
    { page: 5, pairs: [["铺路", "pū"], ["店铺", "pù"], ["盛满", "chéng"], ["盛情", "shèng"]] },
    { page: 5, pairs: [["似乎", "sì"], ["似的", "shì"], ["朝霞", "zhāo"], ["朝代", "cháo"]] },
    { page: 6, pairs: [["非得", "děi"], ["得数", "dé"], ["跑得快", "de"], ["因为", "wèi"]] },
  ];
  polyphoneGroups.forEach((group, index) =>
    addMatching((index % 8) + 1, {
      source: sources.core(group.page),
      badge: "多音字",
      title: "把词语与正确读音连起来",
      prompt: "同一个字放进不同词语，读音可能不同。",
      pairs: group.pairs.map(([left, right]) => ({ left, right })),
      hint: "先把整个词语读一遍，再判断加点字读音。",
      explanation: group.pairs.map(([left, right]) => `${left}（${right}）`).join("，") + "。",
      coverage: group.pairs.map(([left, right]) => `多音字：${left}读${right}`),
    }),
  );

  const glyphQuestions = [
    [1, "你要去（  ）里？", "哪", ["那", "孩", "该"]],
    [2, "我们应（  ）认真听讲。", "该", ["孩", "哪", "那"]],
    [3, "墙角数枝（  ）。", "梅", ["海", "每", "莓"]],
    [4, "我（  ）经写完作业。", "已", ["己", "以", "乙"]],
    [5, "每天（  ）常锻炼身体。", "经", ["径", "轻", "劲"]],
    [6, "青蛙露着雪白的（  ）皮。", "肚", ["杜", "吐", "土"]],
    [7, "我有一个好办（  ）。", "法", ["为", "办", "去"]],
    [8, "我们走到屋（  ）。", "外", ["处", "久", "夕"]],
    [1, "这个花（  ）真美丽。", "园", ["圆", "远", "元"]],
    [2, "老师带领我们参观。", "领", ["邻", "岭", "令"]],
    [3, "我（  ）天去了图书馆。", "昨", ["作", "炸", "怎"]],
    [4, "五星红旗迎风飘（  ）。", "扬", ["杨", "场", "阳"]],
    [5, "湖（  ）停着一只小船。", "泊", ["柏", "伯", "拍"]],
    [6, "金（  ）开花满园香。", "桂", ["挂", "娃", "佳"]],
    [7, "天空出现了一道（  ）虹。", "彩", ["菜", "采", "踩"]],
    [8, "同学们团（  ）友爱。", "结", ["给", "洁", "吉"]],
  ];
  glyphQuestions.forEach(([unit, prompt, answer, distractors]) =>
    addChoice(unit, {
      source: sources.core(6),
      badge: "形近字",
      title: "选出句子里的正确汉字",
      prompt,
      answer,
      distractors,
      hint: "观察偏旁，再联系整个词语的意思。",
      explanation: `这里应该填写“${answer}”。`,
    }),
  );

  const relationGroups = [
    {
      unit: 1,
      page: 5,
      kind: "近义词",
      pairs: [["快活", "快乐"], ["仔细", "认真"], ["伙伴", "同伴"], ["保护", "爱护"]],
    },
    {
      unit: 2,
      page: 5,
      kind: "近义词",
      pairs: [["好像", "仿佛"], ["著名", "闻名"], ["清晰", "清楚"], ["淘气", "顽皮"]],
    },
    {
      unit: 3,
      page: 5,
      kind: "近义词",
      pairs: [["暖和", "温暖"], ["劝告", "劝说"], ["称赞", "赞扬"], ["疲劳", "疲倦"]],
    },
    {
      unit: 5,
      kind: "反义词",
      pairs: [["温和", "暴躁"], ["粗心", "细心"], ["保护", "破坏"], ["清晰", "模糊"]],
    },
    {
      unit: 7,
      kind: "反义词",
      pairs: [["高兴", "伤心"], ["热情", "冷淡"], ["明亮", "黑暗"], ["胜利", "失败"]],
    },
    {
      unit: 8,
      kind: "反义词",
      pairs: [["勇敢", "怯懦"], ["认真", "马虎"], ["粗糙", "细腻"], ["开始", "结束"]],
    },
  ];
  relationGroups.forEach((group, index) =>
    addMatching(group.unit, {
      source: sources.summary(index < 3 ? 8 : 9),
      badge: group.kind,
      title: `给${group.kind}连线`,
      prompt: `把意思${group.kind === "近义词" ? "相近" : "相反"}的词语连在一起。`,
      pairs: group.pairs.map(([left, right]) => ({ left, right })),
      hint: group.kind === "近义词" ? "换一个词，句子意思基本不变。" : "两个词表达相反的意思。",
      explanation: group.pairs.map(([left, right]) => `${left}—${right}`).join("，") + "。",
      coverage: group.pairs.map(([left, right]) => `${group.kind}：${left}—${right}`),
    }),
  );

  const collocationGroups = [
    {
      unit: 1,
      page: 5,
      title: "量词与事物连线",
      pairs: [["一群", "蝌蚪"], ["一只", "青蛙"], ["一对", "眼睛"], ["一艘", "军舰"]],
    },
    {
      unit: 2,
      page: 5,
      title: "量词与事物连线",
      pairs: [["一方", "鱼塘"], ["一块", "稻田"], ["一行", "垂柳"], ["一丛", "翠竹"]],
    },
    {
      unit: 3,
      page: 5,
      title: "动作搭配连线",
      pairs: [["弹", "钢琴"], ["练", "舞蹈"], ["下", "围棋"], ["荡", "秋千"]],
    },
    {
      unit: 4,
      page: 6,
      title: "景物搭配连线",
      pairs: [["陡峭的", "山峰"], ["翻滚的", "云海"], ["蒙蒙的", "细雨"], ["茂密的", "枝叶"]],
    },
    {
      unit: 6,
      page: 5,
      title: "人物动作连线",
      pairs: [["带领", "队伍"], ["穿着", "草鞋"], ["挑起", "粮食"], ["挺起", "胸膛"]],
    },
    {
      unit: 7,
      page: 6,
      title: "“得”字短语连线",
      pairs: [["冻得", "直打哆嗦"], ["冷得", "像冰窖"], ["热得", "直冒汗"], ["高兴得", "直拍手"]],
    },
  ];
  collocationGroups.forEach((group, index) =>
    addMatching(group.unit, {
      source: sources.summary(group.page),
      badge: "词语搭配",
      title: group.title,
      prompt: "读一读左右两边，让词语搭配得准确又自然。",
      pairs: group.pairs.map(([left, right]) => ({ left, right })),
      hint: "把连好的短语在心里完整读一遍。",
      explanation: group.pairs.map(([left, right]) => `${left}${right}`).join("，") + "。",
      coverage: group.pairs.map(([left, right]) => `词语搭配：${left}${right}`),
    }),
  );

  const sentencePatterns = [
    [1, "有时候……有时候……", ["有时候"], "写同一个人或事物在两种时候的不同表现。"],
    [2, "只要……就……", ["只要", "就"], "前半句写条件，后半句写会出现的结果。"],
    [3, "一……就……", ["一", "就"], "写一件事发生后，另一件事马上发生。"],
    [4, "一边……一边……", ["一边"], "写一个人同时做两件事。"],
    [5, "如果……就……", ["如果", "就"], "写一种假设和相应的结果。"],
    [8, "无论……还是……都……", ["无论", "还是", "都"], "写两种情况都有相同的结果。"],
  ];
  sentencePatterns.forEach(([unit, pattern, markers, guidance], index) =>
    addCreative(unit, {
      source: sources.summary(index < 4 ? 9 : 10),
      badge: "句式仿写",
      title: `用“${pattern}”写一句话`,
      prompt: guidance,
      markers,
      minLength: 10,
      placeholder: `请用“${pattern}”写一个完整句子……`,
      hint: `句子里要正确使用“${pattern}”。`,
      explanation: `你已经能用“${pattern}”表达完整的意思。`,
    }),
  );

  const questions = unitQuestions.flat();
  const byUnit = unitQuestions.map((items, index) => ({
    unit: index + 1,
    questions: items.length,
    coverageItems: items.reduce((total, question) => total + question.coverageIds.length, 0),
  }));

  global.FullReviewBank = {
    unitQuestions,
    coverageItems,
    stats: {
      questions: questions.length,
      coverageItems: coverageItems.length,
      byUnit,
      byPage: [],
    },
  };
})(window);
