(function buildFinalExamBank(global) {
  "use strict";

  let serial = 0;
  const source = "三份二年级上册资料综合复习 · 原创试炼";

  function base(key, type, badge, title, prompt, hint, explanation) {
    serial += 1;
    const id = `final-${key}-${String(serial).padStart(3, "0")}`;
    return { id, coverageIds: [id], type, badge, source, title, prompt, hint, explanation };
  }

  function choice(key, badge, title, prompt, choices, correct, hint, explanation) {
    return { ...base(key, "choice", badge, title, prompt, hint, explanation), choices, correct };
  }

  function multi(key, badge, title, prompt, choices, correct, hint, explanation) {
    return {
      ...base(key, "multi-select", badge, title, prompt, hint, explanation),
      choices,
      correct,
      requiredCount: correct.length,
    };
  }

  function input(key, badge, title, prompt, answers, hint, explanation) {
    return {
      ...base(key, "input", badge, title, prompt, hint, explanation),
      answers,
      placeholder: "输入答案",
    };
  }

  function cloze(key, badge, title, prompt, blanks, hint, explanation) {
    return { ...base(key, "cloze", badge, title, prompt, hint, explanation), blanks };
  }

  function matching(key, badge, title, prompt, pairs, hint, explanation) {
    return {
      ...base(key, "matching", badge, title, prompt, hint, explanation),
      pairs,
      rightOrder: [...pairs.map((pair) => pair.right).slice(1), pairs[0].right],
    };
  }

  function creative(key, badge, title, prompt, markers, minLength, hint, explanation) {
    return {
      ...base(key, "creative", badge, title, prompt, hint, explanation),
      markers,
      minLength,
      placeholder: `至少写${minLength}个字……`,
    };
  }

  const wordQuestions = [
    choice(
      "word",
      "字形辨析",
      "哪一个字能组成“花园”？",
      "请选择正确的形近字。",
      ["圆", "园", "远", "元"],
      1,
      "公园、校园、花园都表示一个地方。",
      "“花园”的“园”是全包围结构。",
    ),
    choice(
      "word",
      "多音字",
      "“好学”的“好”应该怎样读？",
      "“好学”指喜欢学习。",
      ["hǎo", "hào", "háo", "hāo"],
      1,
      "表示喜爱某种事物时读第四声。",
      "“好学”的“好”读hào。",
    ),
    matching(
      "word",
      "反义词",
      "给反义词连线",
      "把意思相反的词语连起来。",
      [
        { left: "温和", right: "暴躁" },
        { left: "清晰", right: "模糊" },
        { left: "勇敢", right: "怯懦" },
        { left: "粗糙", right: "细腻" },
      ],
      "想一想两种完全相反的状态。",
      "温和—暴躁，清晰—模糊，勇敢—怯懦，粗糙—细腻。",
    ),
    choice(
      "word",
      "成语理解",
      "哪一个成语形容吃东西又猛又急？",
      "从带有动物名称的成语中选择。",
      ["如鱼得水", "胆小如鼠", "狼吞虎咽", "惊弓之鸟"],
      2,
      "吃得像狼和老虎一样又猛又急。",
      "“狼吞虎咽”形容吃东西又猛又急。",
    ),
    multi(
      "word",
      "词语规律",
      "找出AABB式词语（多选）",
      "下面有4个AABB式词语，请全部选出。",
      ["高高兴兴", "喜洋洋", "明明白白", "金光闪闪", "隐隐约约", "自言自语", "叽叽喳喳", "研究研究"],
      [0, 2, 4, 6],
      "前两个字分别重叠，后两个字也分别重叠。",
      "AABB式词语是高高兴兴、明明白白、隐隐约约、叽叽喳喳。",
    ),
    matching(
      "word",
      "量词搭配",
      "把量词与事物连起来",
      "每个量词都有最合适的搭档。",
      [
        { left: "一艘", right: "军舰" },
        { left: "一方", right: "鱼塘" },
        { left: "一丛", right: "翠竹" },
        { left: "一面", right: "队旗" },
      ],
      "把连好的短语完整读一遍。",
      "一艘军舰、一方鱼塘、一丛翠竹、一面队旗。",
    ),
    input(
      "word",
      "古诗接龙",
      "补全《梅花》",
      "遥知不是雪，<span class=\"blank\">________</span>",
      ["为有暗香来"],
      "远远就知道那不是雪，因为能闻到香气。",
      "正确诗句是“遥知不是雪，为有暗香来”。",
    ),
    choice(
      "word",
      "作者常识",
      "《望庐山瀑布》的作者是谁？",
      "“飞流直下三千尺，疑是银河落九天。”",
      ["王安石", "柳宗元", "李白", "王之涣"],
      2,
      "这位唐代诗人想象奇特，被称为“诗仙”。",
      "《望庐山瀑布》的作者是唐代诗人李白。",
    ),
    cloze(
      "word",
      "四字词语",
      "补全三个词语",
      "每个空只填一个字。",
      [
        { label: "山清水", answer: "秀", suffix: "" },
        { label: "名胜古", answer: "迹", suffix: "" },
        { label: "烟消云", answer: "散", suffix: "" },
      ],
      "先把四字词语完整读一遍。",
      "山清水秀、名胜古迹、烟消云散。",
    ),
    choice(
      "word",
      "词语运用",
      "哪个句子中的词语使用正确？",
      "判断词语是否符合句子的意思。",
      [
        "葡萄五光十色，在阳光下亮晶晶的。",
        "他写字狼吞虎咽，十分工整。",
        "雨过天晴，天空寒风呼啸。",
        "小明胆小如鼠，所以勇敢地冲在最前面。",
      ],
      0,
      "“五光十色”能写颜色多而且有光泽。",
      "第一句正确表现了葡萄颜色多、有光泽。",
    ),
    matching(
      "word",
      "词语搭配",
      "给词语找到搭档",
      "让每组短语读起来准确自然。",
      [
        { left: "茂密的", right: "枝叶" },
        { left: "陡峭的", right: "山峰" },
        { left: "飘荡的", right: "风筝" },
        { left: "漂流的", right: "纸船" },
      ],
      "风筝在空中飘荡，纸船在水上漂流。",
      "茂密的枝叶、陡峭的山峰、飘荡的风筝、漂流的纸船。",
    ),
    creative(
      "word",
      "句式仿写",
      "用“一边……一边……”写一句话",
      "写一个人同时做两件事。",
      ["一边"],
      12,
      "句子里应该出现两次“一边”。",
      "例：姐姐一边唱歌，一边跳舞。",
    ),
  ];

  const seedPassage = `
    <article class="exam-reading">
      <strong>阅读材料一｜小种子的旅行</strong>
      <p>秋天，枫树妈妈把小种子轻轻托在手掌上。风来了，带着它们旋转着飞向远方。一颗种子落在石缝里，它没有抱怨。春雨来了，它努力伸出嫩芽；阳光来了，它把叶子举得高高的。几年后，石缝旁长出一棵挺拔的小枫树，给路过的小鸟撑起一片绿荫。</p>
    </article>`;
  const kitePassage = `
    <article class="exam-reading">
      <strong>阅读材料二｜风筝送来的话</strong>
      <p>小熊和松鼠和好后，约定每周互送一张小纸条。下雨天，纸船容易被打湿，小熊就把纸条绑在风筝上。松鼠打开纸条，上面写着：“谢谢你愿意先放下纸船。朋友不是从不吵架，而是吵架后还愿意听一听、说一说。”松鼠看完，认真写下回信，让风筝带回山脚。</p>
    </article>`;

  const readingQuestions = [
    choice(
      "reading",
      "信息提取",
      "谁带着枫树种子飞向远方？",
      seedPassage,
      ["春雨", "阳光", "小鸟", "风"],
      3,
      "第一句后面写到“风来了”。",
      "风带着枫树种子旋转着飞向远方。",
    ),
    choice(
      "reading",
      "顺序梳理",
      "小种子落进石缝后，先发生了什么？",
      seedPassage,
      ["给小鸟撑绿荫", "春雨来了，它伸出嫩芽", "变成了一只风筝", "回到枫树妈妈身边"],
      1,
      "按短文叙述的先后顺序找。",
      "落进石缝后，春雨到来，小种子先努力伸出嫩芽。",
    ),
    choice(
      "reading",
      "人物品质",
      "从小种子的表现中，你感受到什么？",
      seedPassage,
      ["勇敢坚强、努力成长", "骄傲自满、不愿帮助别人", "胆小怕事、遇事退缩", "粗心大意、总是忘事"],
      0,
      "它落在石缝里也没有抱怨。",
      "小种子面对困难仍努力发芽成长，表现出勇敢和坚强。",
    ),
    choice(
      "reading",
      "词语理解",
      "“挺拔的小枫树”中的“挺拔”最接近哪个意思？",
      seedPassage,
      ["弯弯曲曲", "高大直立", "颜色鲜艳", "非常柔软"],
      1,
      "联系树长大后的样子。",
      "“挺拔”在这里指小枫树高大而直立。",
    ),
    choice(
      "reading",
      "信息提取",
      "下雨天，小熊为什么改用风筝送纸条？",
      kitePassage,
      ["纸船容易被雨水打湿", "小熊不会折纸船", "小溪突然消失了", "松鼠搬到了山脚"],
      0,
      "答案就在短文第二句。",
      "因为下雨天纸船容易被打湿，小熊把纸条绑在风筝上。",
    ),
    choice(
      "reading",
      "中心理解",
      "纸条想告诉我们什么？",
      kitePassage,
      [
        "朋友闹矛盾后要愿意倾听、沟通并和好",
        "好朋友永远不可以有不同意见",
        "送礼物比说清楚更重要",
        "下雨天不能和朋友联系",
      ],
      0,
      "抓住“听一听、说一说”。",
      "朋友之间出现矛盾时，倾听和沟通能修复友谊。",
    ),
    choice(
      "reading",
      "标点语气",
      "纸条中哪一句是小熊想说的话？",
      kitePassage,
      [
        "谢谢你愿意先放下纸船。",
        "下雨天，纸船容易被打湿。",
        "松鼠认真写下回信。",
        "风筝飞回了山脚。",
      ],
      0,
      "注意冒号和引号里的内容。",
      "引号里的“谢谢你愿意先放下纸船”是小熊写的话。",
    ),
    choice(
      "reading",
      "合理推想",
      "松鼠的回信最可能写什么？",
      kitePassage,
      [
        "我也很珍惜我们的友谊，以后有事好好说。",
        "我以后再也不想见到你了。",
        "请你不要再送任何风筝。",
        "我决定把小溪全部填平。",
      ],
      0,
      "他们已经和好，松鼠还认真写了回信。",
      "回信应该表达珍惜友谊、愿意沟通的意思。",
    ),
    matching(
      "reading",
      "课文人物",
      "把人物与品质连起来",
      "根据一学期学过的课文完成连线。",
      [
        { left: "张衡", right: "善于观察、刻苦钻研" },
        { left: "朱德", right: "以身作则、同甘共苦" },
        { left: "周总理", right: "亲民爱民、平易近人" },
        { left: "雪孩子", right: "勇敢善良、舍己救人" },
      ],
      "回想每个人物做过的事。",
      "四组人物与品质一一对应。",
    ),
    choice(
      "reading",
      "课文理解",
      "哪一项正确说明《我是什么》？",
      "回忆水的变化和它为人们做过的事。",
      [
        "用拟人方法介绍水的不同形态以及对人们的影响",
        "只介绍了一场大雨是怎样形成的",
        "讲一条小河寻找朋友的故事",
        "说明所有的水都只会做好事",
      ],
      0,
      "课文中的“我”会变，也有温和和暴躁两种脾气。",
      "《我是什么》用拟人手法介绍水的形态和影响。",
    ),
    choice(
      "reading",
      "课文理解",
      "哪一项是《黄山奇石》表达的感情？",
      "作者写仙桃石、猴子观海、仙人指路等奇石。",
      [
        "喜爱黄山奇石，热爱祖国大好河山",
        "害怕黄山石头会突然掉下来",
        "不喜欢奇石奇特的名字",
        "只想研究石头的重量",
      ],
      0,
      "“奇”中藏着赞美和喜爱。",
      "课文表达了对黄山奇石和祖国山河的喜爱。",
    ),
    creative(
      "reading",
      "阅读表达",
      "给小种子写一句鼓励的话",
      "联系材料一中小种子在石缝里努力成长的经历，写一句完整的话。",
      ["小种子"],
      15,
      "可以赞美它勇敢、坚强、坚持不放弃。",
      "示例：小种子，你不怕石缝里的困难，努力长成大树，真勇敢！",
    ),
  ];

  const expressionQuestions = [
    choice(
      "expression",
      "句式判断",
      "哪一句正确使用了“有时候……有时候……”？",
      "选择意思完整、前后合理的句子。",
      [
        "弟弟有时候很调皮，有时候很听话。",
        "弟弟有时候所以很听话。",
        "有时候弟弟但是很调皮。",
        "弟弟一边有时候很听话。",
      ],
      0,
      "这个句式要写两种时候的不同表现。",
      "第一句正确写出弟弟在不同时候的表现。",
    ),
    choice(
      "expression",
      "句式判断",
      "哪一句正确使用了“只要……就……”？",
      "前半句是条件，后半句是结果。",
      [
        "只要坚持练习，就会不断进步。",
        "只要坚持练习，但是不断进步。",
        "坚持练习，只要不断进步。",
        "就会进步，只要因为练习。",
      ],
      0,
      "“只要”后写条件，“就”后写结果。",
      "“只要坚持练习，就会不断进步”使用正确。",
    ),
    choice(
      "expression",
      "比喻辨认",
      "哪一句是比喻句？",
      "找出把一种事物比作另一种事物的句子。",
      [
        "弯弯的月亮像一条小船。",
        "月亮慢慢升起来了。",
        "我看见天上的月亮。",
        "今天的月亮很明亮。",
      ],
      0,
      "句子中常出现“像”，还要有两种不同事物。",
      "第一句把月亮比作小船，是比喻句。",
    ),
    choice(
      "expression",
      "标点使用",
      "哪一句标点使用正确？",
      "注意问句、感叹句和陈述句的语气。",
      [
        "你今天读了什么书？",
        "多么美丽的彩虹。",
        "我最喜欢的古诗是？《梅花》",
        "小河快乐地向前流？",
      ],
      0,
      "真正提出问题的句子末尾用问号。",
      "“你今天读了什么书？”是完整问句，标点正确。",
    ),
    matching(
      "expression",
      "表达顺序",
      "给故事过程连线",
      "把小蝌蚪变成青蛙的变化与顺序词连起来。",
      [
        { left: "先", right: "长出两条后腿" },
        { left: "接着", right: "长出两条前腿" },
        { left: "然后", right: "尾巴变短" },
        { left: "最后", right: "变成青蛙" },
      ],
      "按身体变化的先后顺序回忆。",
      "先长后腿，接着长前腿，然后尾巴变短，最后变成青蛙。",
    ),
    choice(
      "expression",
      "修改句子",
      "哪一句表达最清楚？",
      "删除重复，补全意思。",
      [
        "我和妈妈一起去公园散步。",
        "我和妈妈一起共同去公园散步。",
        "我和妈妈去。",
        "一起公园我和妈妈散步去。",
      ],
      0,
      "“一起”和“共同”意思重复，只留一个。",
      "第一句意思完整、词序正确，也没有重复。",
    ),
    cloze(
      "expression",
      "关联词",
      "把关联词放进句子",
      "每个空填一个提示词。",
      [
        { label: "", answer: "如果", suffix: "明天不下雨" },
        { label: "我们", answer: "就", suffix: "去公园观察植物" },
      ],
      "表示假设和结果时，用“如果……就……”。",
      "如果明天不下雨，我们就去公园观察植物。",
    ),
    choice(
      "expression",
      "看图想象",
      "怎样把“花开了”写得更具体？",
      "加入颜色、数量或样子，让画面更清楚。",
      [
        "公园里一朵朵粉红的桃花迎着春风开放。",
        "花开了花开了花开了。",
        "有花。",
        "开了。",
      ],
      0,
      "具体句子会告诉我们什么花、什么颜色、怎样开放。",
      "第一句加入地点、数量、颜色和动作，画面最具体。",
    ),
    creative(
      "expression",
      "句式仿写",
      "用“只要……就……”写一句话",
      "写清楚一个条件和可能出现的结果。",
      ["只要", "就"],
      12,
      "可以写学习、运动或生活中的事情。",
      "例：只要每天认真阅读，我们就会认识更多汉字。",
    ),
    creative(
      "expression",
      "想象表达",
      "如果你坐上彩虹桥，会为家人做什么？",
      "用“如果……就……”写出一个温暖又有想象力的愿望。",
      ["如果", "就"],
      18,
      "想一想家人需要什么帮助或惊喜。",
      "例：如果我能走上彩虹桥，我就摘一朵云做成软软的枕头送给奶奶。",
    ),
    creative(
      "expression",
      "人物描写",
      "写一位认真做事的人",
      "写清楚他（她）做了哪两个连续动作。",
      ["先", "再"],
      25,
      "用“先……再……”把两个动作按顺序写出来。",
      "例：妈妈先把书一本本分类，再整齐地放回书架，她做事真认真。",
    ),
    creative(
      "expression",
      "期末小练笔",
      "写一次你和朋友互相帮助的经历",
      "写清楚遇到了什么事、你们怎样互相帮助、最后心情怎样。",
      ["我", "朋友"],
      45,
      "可以用“先、接着、最后”把事情写清楚。",
      "自评：人物明确，事情完整，至少写出两个动作，还写出了自己的心情。",
    ),
  ];

  const exams = [
    {
      id: "final-word",
      kicker: "终极第一关",
      name: "字词能量塔",
      short: "字词总复习",
      emoji: "🔤",
      seal: "字",
      color: "#4a7c92",
      badge: "字词能量章",
      description: "字形、读音、词语、古诗",
      companion: "先看偏旁和语境，再读准多音字、补全古诗和四字词语。",
      prize: "金色识字书卷",
      isFinalExam: true,
      questions: wordQuestions,
    },
    {
      id: "final-reading",
      kicker: "终极第二关",
      name: "阅读探险森",
      short: "阅读总复习",
      emoji: "🌲",
      seal: "读",
      color: "#4f8b69",
      badge: "阅读探险章",
      description: "信息提取、顺序、品质、中心",
      companion: "先读材料，再回到文中找证据；遇到推想题，要让答案符合上下文。",
      prize: "银杏阅读冠",
      isFinalExam: true,
      questions: readingQuestions,
    },
    {
      id: "final-expression",
      kicker: "终极第三关",
      name: "表达星光港",
      short: "表达总复习",
      emoji: "✍️",
      seal: "写",
      color: "#8b5b91",
      badge: "星光妙笔章",
      description: "句式、标点、想象、看图写话",
      companion: "把句子写完整，把顺序写清楚，再加上动作、想象和真实感受。",
      prize: "终极学霸星冠礼服",
      isFinalExam: true,
      questions: expressionQuestions,
    },
  ];

  global.FinalExamBank = {
    exams,
    stats: {
      exams: exams.length,
      questions: exams.reduce((total, exam) => total + exam.questions.length, 0),
      byExam: exams.map((exam) => ({ id: exam.id, questions: exam.questions.length })),
    },
  };
})(window);
