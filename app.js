const MANOR_TEST_MODE = typeof window !== "undefined"
  && typeof window.location?.search === "string"
  && /(?:^|[?&])manor-test=1(?:&|$)/.test(window.location.search);
// 固定装修模式：家具购买后直接回到效果图中的标准位置，不开放手动调整。
const FIXED_FURNITURE_LAYOUT = true;
const STORAGE_KEY = MANOR_TEST_MODE
  ? "xiaomaiya-chinese-adventure-v1-manor-test"
  : "xiaomaiya-chinese-adventure-v1";

const voiceStyles = {
  adventure: {
    label: "活泼冒险",
    sample: "准备好了吗？小猪佩奇要陪你出发，去八座单元岛闯关啦！",
  },
  gentle: {
    label: "温柔鼓励",
    sample: "别着急，我们慢慢想一想。每一次认真尝试，都会让你更棒。",
  },
  teacher: {
    label: "认真讲解",
    sample: "读题时先圈出关键词，再联系课文内容，就更容易找到答案。",
  },
  celebrate: {
    label: "开心庆祝",
    sample: "太棒啦！你又掌握了一个知识点，送你一朵闪闪发光的小红花！",
  },
};

const correctVoicePrompts = Object.freeze([
  "棒棒哒！",
  "很不错哦！",
  "厉害！",
  "对滴！",
  "很好！",
  "真棒呀！",
  "完全正确！",
  "答得漂亮！",
]);

let lastCorrectVoicePrompt = "";

function getRandomCorrectVoicePrompt() {
  const choices = correctVoicePrompts.filter((prompt) => prompt !== lastCorrectVoicePrompt);
  const prompt = choices[Math.floor(Math.random() * choices.length)] || correctVoicePrompts[0];
  lastCorrectVoicePrompt = prompt;
  return prompt;
}

const SPEECH_CACHE_LIMIT = 36;

const stages = [
  {
    id: "unit-1",
    kicker: "第一单元",
    name: "花香故园岛",
    short: "第一单元",
    emoji: "🌼",
    seal: "一",
    color: "#3f8d5c",
    badge: "故园寻香者",
    description: "桂花雨、落花生、珍珠鸟",
    companion: "第一单元常把事物和情感连在一起，想想作者借它表达了什么。",
    questions: [
      {
        type: "choice",
        mode: "glyph",
        badge: "拼音辨字",
        source: "《全册知识点汇总》· 第6页",
        title: "给“爱（mù）”选出正确的字",
        prompt: "我很爱（mù）那些勤奋又善良的人。",
        choices: ["墓", "慕", "暮", "幕"],
        correct: 1,
        hint: "这个字表示羡慕、仰慕，心里有喜爱和敬仰。",
        explanation: "“爱慕”的“慕”不能写成夜幕的“幕”、坟墓的“墓”或日暮的“暮”。",
      },
      {
        type: "choice",
        badge: "课文情感",
        source: "《全册知识点汇总》· 第9页",
        title: "“摇花乐”让我们体会到什么？",
        prompt: "《桂花雨》中，作者反复回忆童年时摇桂花的快乐。",
        choices: [
          "只写摇桂花这个动作很有趣",
          "借童年的“摇花乐”寄托对故乡、亲人和童年生活的怀念",
          "说明杭州的桂花一定比故乡的桂花香",
          "借桂花赞美城市生活比乡村生活更美好",
        ],
        correct: 1,
        hint: "童年的桂花，连着作者离开后的故乡记忆。",
        explanation: "借“摇花乐”这件具体的事，能体会作者对故乡和亲人的思念。",
      },
      {
        type: "choice",
        badge: "表达方法",
        source: "《全册知识点汇总》· 第9页",
        title: "父亲借花生的特点说明做人道理，用了什么写法？",
        prompt: "《落花生》没有只写花生，还借它告诉我们要做有用的人。",
        choices: ["借物喻人", "开门见山", "倒叙", "首尾呼应"],
        correct: 0,
        hint: "先写一种“物”，再用它来比喻人的品格。",
        explanation: "父亲借花生朴实、有用的特点教育孩子，这种写法叫“借物喻人”。",
      },
      {
        type: "choice",
        badge: "情感变化",
        source: "《全册知识点汇总》· 第9页",
        title: "珍珠鸟对“我”的态度发生了怎样的变化？",
        prompt: "在作者的精心照料和细心呵护下，珍珠鸟慢慢靠近“我”。",
        choices: [
          "先怕人、试探靠近，后来信赖“我”，甚至落在肩上睡着",
          "先依赖“我”，后来因为受到惊吓而再也不肯靠近",
          "始终只在笼中活动，对“我”的态度没有明显变化",
          "先喜欢“我”，后来只亲近自己的父母，不再信赖人",
        ],
        correct: 0,
        hint: "资料强调“信赖，往往创造出美好的境界”。",
        explanation: "珍珠鸟由怕人到信赖“我”，让我们感受到信赖创造的美好境界。",
      },
    ],
  },
  {
    id: "unit-2",
    kicker: "第二单元",
    name: "智勇关隘岛",
    short: "第二单元",
    emoji: "🏯",
    seal: "二",
    color: "#c36745",
    badge: "智勇故事家",
    description: "地道战、将相和、猎豹速度",
    companion: "第二单元既有智勇故事，也有速度说明，抓住人物和方法就能过关。",
    questions: [
      {
        type: "choice",
        mode: "glyph",
        badge: "拼音辨字",
        source: "《全册知识点汇总》· 第6页",
        title: "给“抵（yù）”选出正确的字",
        prompt: "地道帮助冀中人民抵（yù）敌人。",
        choices: ["卸", "衔", "御", "街"],
        correct: 2,
        hint: "“抵御”就是抵抗；这个字左边是双人旁。",
        explanation: "“抵御”的“御”表示抵挡，注意不要写成“卸”。",
      },
      {
        type: "choice",
        badge: "课文主旨",
        source: "《全册知识点汇总》· 第9页",
        title: "哪一项最完整地概括了《冀中的地道战》？",
        prompt: "地道在抗日战争中发挥了重要作用。",
        choices: [
          "介绍地道战的原因、作用、结构和特点，赞扬冀中人民的智慧与斗志",
          "只说明地道内部怎样通风和采光，没有表现人物精神",
          "重点叙述一次正面战斗，赞扬将领个人的勇敢",
          "介绍现代地下交通的发展，说明科技改变生活",
        ],
        correct: 0,
        hint: "地道是冀中人民创造的战斗方式。",
        explanation: "课文赞美了冀中人民无穷无尽的智慧和顽强斗志。",
      },
      {
        type: "matching",
        badge: "故事连线",
        source: "《全册知识点汇总》· 第9页",
        title: "把《将相和》的故事与线索连起来",
        prompt: "先点左边的故事，再点右边对应的关键线索。",
        pairs: [
          { left: "完璧归赵", right: "和氏璧" },
          { left: "渑池之会", right: "鼓瑟击缶" },
          { left: "负荆请罪", right: "廉颇认错" },
        ],
        rightOrder: ["廉颇认错", "和氏璧", "鼓瑟击缶"],
        hint: "“负荆”是廉颇背着荆条向蔺相如认错。",
        explanation: "三个故事共同写出蔺相如顾全大局、廉颇知错能改。",
      },
      {
        type: "creative",
        badge: "说明句创作",
        source: "《全册知识点汇总》· 第9页",
        title: "用“作比较”说明一种事物很快",
        prompt: "参考《什么比猎豹的速度更快》的方法，把一种事物和另一种事物比一比。",
        markers: ["比"],
        minLength: 18,
        placeholder: "例如：高铁跑得比汽车快多了……",
        hint: "句子里要出现“比”，还要写清楚是哪两种事物在比较。",
        explanation: "你的句子已经用上作比较，让速度特点更加清楚。",
      },
    ],
  },
  {
    id: "unit-3",
    kicker: "第三单元",
    name: "传说星河岛",
    short: "第三单元",
    emoji: "🌌",
    seal: "三",
    color: "#5c71aa",
    badge: "民间故事星使",
    description: "海力布、牛郎织女",
    companion: "民间故事里藏着人物的善良、牺牲与愿望，顺着情节寻找答案。",
    questions: [
      {
        type: "choice",
        badge: "人物品质",
        source: "《全册知识点汇总》· 第10页",
        title: "哪一项把海力布变成石头的原因和人物品质都概括准确？",
        prompt: "为了拯救乡亲，海力布不惜牺牲自己。",
        choices: [
          "为让乡亲相信灾难将至，他说出秘密而变成石头，表现舍己救人",
          "为证明自己会听懂鸟语，他主动说出秘密，表现争强好胜",
          "因乡亲不肯搬家，他生气离开村庄，表现爱憎分明",
          "因弄丢龙王的宝石受到惩罚，表现做事粗心",
        ],
        correct: 0,
        hint: "他把乡亲们的安全放在自己的生命前面。",
        explanation: "海力布热心帮助别人，为救乡亲牺牲自己，体现了舍己救人的品质。",
      },
      {
        type: "choice",
        badge: "情节判断",
        source: "《全册知识点汇总》· 第10页",
        title: "哪一项正确概括了牛郎和织女相识的经过？",
        prompt: "《牛郎织女（一）》讲述了两人相识的经过。",
        choices: [
          "老牛指引牛郎来到湖边，牛郎与织女相识、互诉身世并结为夫妻",
          "织女先到牛郎家借宿，老牛认出她后劝两人结为夫妻",
          "牛郎偶遇受伤的织女，王母感动后同意两人结为夫妻",
          "海力布把天上的消息告诉牛郎，帮助他到鹊桥上找到织女",
        ],
        correct: 0,
        hint: "老牛是故事中的重要伙伴。",
        explanation: "牛郎在老牛的指引下与织女相识并结为夫妻。",
      },
      {
        type: "choice",
        badge: "主题理解",
        source: "《全册知识点汇总》· 第10页",
        title: "牛郎织女的故事寄托了劳动人民怎样的愿望？",
        prompt: "两人虽然天各一方，仍盼望七夕相会。",
        choices: [
          "赞美勤劳善良，表达反抗压迫、追求自由幸福生活的愿望",
          "说明神仙生活一定比人间幸福，劝人们远离劳动",
          "告诫人们只要得到神奇帮助，就能不劳而获地改变命运",
          "主要解释七夕节的来历，没有寄托劳动人民的生活愿望",
        ],
        correct: 0,
        hint: "他们反抗压迫，争取自己想要的生活。",
        explanation: "故事表现了劳动人民反抗压迫、争取自由幸福生活的愿望。",
      },
    ],
  },
  {
    id: "unit-4",
    kicker: "第四单元",
    name: "家国烽火岛",
    short: "第四单元",
    emoji: "🔥",
    seal: "四",
    color: "#ba5347",
    badge: "家国守望者",
    description: "爱国古诗、少年中国说",
    companion: "这一单元的文字都燃着家国情怀，先抓作者，再抓诗句和主旨。",
    questions: [
      {
        type: "choice",
        mode: "glyph",
        badge: "拼音辨字",
        source: "《全册知识点汇总》· 第8页",
        title: "给“金碧辉（huáng）”选出正确的字",
        prompt: "圆明园中有许多金碧辉（huáng）的殿堂。",
        choices: ["惶", "蝗", "皇", "煌"],
        correct: 3,
        hint: "这个词形容建筑物装饰华丽、光彩夺目，所以字里有“火”。",
        explanation: "“金碧辉煌”的“煌”是火字旁，表示明亮、光明。",
      },
      {
        type: "input",
        badge: "古诗接龙",
        source: "《全册知识点汇总》· 第2页",
        title: "点亮山门上的下一句",
        prompt: '王师北定中原日，<span class="blank">________</span>',
        answers: ["家祭无忘告乃翁"],
        placeholder: "输入下一句",
        hint: "家中祭祀时，不要忘记把胜利的消息告诉你们的父亲。",
        explanation: "“王师北定中原日，家祭无忘告乃翁。”表达了诗人收复失地的强烈愿望。",
      },
      {
        type: "choice",
        badge: "作者配对",
        source: "《全册知识点汇总》· 第2页",
        title: "《示儿》的作者是谁？",
        prompt: "这首绝笔诗表达了诗人渴望祖国统一的热切心情。",
        choices: ["林升", "陆游", "张继", "龚自珍"],
        correct: 1,
        hint: "这位南宋诗人临终前仍盼望收复失地。",
        explanation: "《示儿》是南宋诗人陆游的绝笔诗。",
      },
      {
        type: "choice",
        badge: "作者配对",
        source: "《全册知识点汇总》· 第2页",
        title: "《己亥杂诗》的作者是谁？",
        prompt: "“我劝天公重抖擞，不拘一格降人才。”",
        choices: ["龚自珍", "林升", "陆游", "张继"],
        correct: 0,
        hint: "资料第2页的古诗标题下方标出了作者。",
        explanation: "《己亥杂诗》的作者是清代诗人龚自珍。",
      },
      {
        type: "choice",
        badge: "作者常识",
        source: "《全册知识点汇总》· 第10页",
        title: "《少年中国说（节选）》的作者是谁？",
        prompt: "文章以整齐句式描绘少年中国的光辉前程。",
        choices: ["梁启超", "陆游", "龚自珍", "朱熹"],
        correct: 0,
        hint: "他是中国近代著名思想家、文学家。",
        explanation: "《少年中国说（节选）》的作者是梁启超。",
      },
    ],
  },
  {
    id: "unit-5",
    kicker: "第五单元",
    name: "万物探秘岛",
    short: "第五单元",
    emoji: "☀️",
    seal: "五",
    color: "#d28a32",
    badge: "万物观察家",
    description: "太阳、金字塔",
    companion: "说明文要看清介绍对象、特点和方法，像小小科学家一样观察。",
    questions: [
      {
        type: "choice",
        badge: "内容理解",
        source: "《全册知识点汇总》· 第11页",
        title: "《太阳》主要介绍了什么？",
        prompt: "课文帮助我们认识太阳，也激发探索自然奥秘的兴趣。",
        choices: [
          "太阳的特点及它与人类的关系",
          "只介绍太阳离地球很远、很大、很热三个特点",
          "只介绍动植物怎样利用阳光生长，不写太阳本身",
          "用神话故事解释太阳为什么每天东升西落",
        ],
        correct: 0,
        hint: "一部分写太阳本身，一部分写太阳和我们的生活。",
        explanation: "课文介绍太阳的特点以及太阳与人类的密切关系。",
      },
      {
        type: "hotspot",
        badge: "图片寻答案",
        source: "《全册知识点汇总》· 第11页",
        title: "从图中寻找“太阳影响植物生长”的证据",
        prompt: "课文说太阳会影响植物生长。请点击图中最能直接支持这一说法的画面线索。",
        image: "assets/sun-plants-scene.svg",
        imageAlt: "阳光照耀下，草木生长旺盛，旁边放着书本和指南针",
        hotspots: [
          { label: "阳光下茂盛的草木", x: 8, y: 67, width: 24, height: 22, correct: true },
          { label: "天空中的太阳", x: 68, y: 13, width: 14, height: 14, correct: false },
          { label: "手里的指南针", x: 64, y: 19, width: 11, height: 15, correct: false },
          { label: "翻开的书本", x: 25, y: 27, width: 20, height: 15, correct: false },
        ],
        hint: "题目要找的是太阳影响植物后留下的画面证据，不是太阳本身。",
        explanation: "阳光下生长茂盛的草木，能直观支持“太阳影响植物生长”这一说法。",
      },
      {
        type: "choice",
        badge: "说明内容",
        source: "《全册知识点汇总》· 第11页",
        title: "资料从哪些方面介绍金字塔？",
        prompt: "《金字塔》帮助我们认识这一古老建筑。",
        choices: [
          "名称由来、现存状况和建造技术",
          "名称由来、法老传说和现代旅游路线",
          "内部壁画、出土文字和古埃及人的日常饮食",
          "地理位置、四季景色和周围动植物的变化",
        ],
        correct: 0,
        hint: "资料第11页用红字列出三个介绍角度。",
        explanation: "课文介绍金字塔名称的由来、现存状况以及最大的金字塔和建造技术。",
      },
    ],
  },
  {
    id: "unit-6",
    kicker: "第六单元",
    name: "亲情港湾岛",
    short: "第六单元",
    emoji: "🏡",
    seal: "六",
    color: "#b86f78",
    badge: "亲情收藏家",
    description: "慈母情深、父爱之舟、家国责任",
    companion: "亲情常藏在一件小事、一个动作里，读题时留意人物为“我”做了什么。",
    questions: [
      {
        type: "choice",
        badge: "课文情感",
        source: "《全册知识点汇总》· 第11页",
        title: "哪一项既写出《慈母情深》的关键情节，又点明主题？",
        prompt: "母亲生活很艰辛，却仍然鼓励孩子读书。",
        choices: [
          "母亲在艰苦、忙碌的生活中仍给“我”钱买书，表现深沉母爱",
          "母亲认为读书耽误劳动，拒绝给钱，表现教育孩子严格",
          "母亲借钱给“我”买玩具，表现她对孩子百依百顺",
          "母亲陪“我”去书店挑书，表现她有丰富的读书经验",
        ],
        correct: 0,
        hint: "题目围绕“我”想买一本书展开。",
        explanation: "母亲在艰苦生活中仍支持“我”买书，表现深沉的母爱。",
      },
      {
        type: "choice",
        badge: "中心理解",
        source: "《全册知识点汇总》· 第11页",
        title: "哪一项最准确地概括《父爱之舟》的内容和情感？",
        prompt: "文章写了几件小事，也写出“我”深切的期望。",
        choices: [
          "回忆父亲关心“我”的几件小事，表现父爱并抒发怀念与感激",
          "记录父子乘船游览各地的见闻，表达对水乡风光的喜爱",
          "写母亲辛苦挣钱给“我”买书，表现生活的艰难",
          "只写“我”长大后报答父亲的愿望，没有回忆具体往事",
        ],
        correct: 0,
        hint: "题目已经把中心人物告诉了我们。",
        explanation: "课文围绕父亲写了几件小事，表现父亲深沉的爱。",
      },
      {
        type: "choice",
        badge: "责任担当",
        source: "《全册知识点汇总》· 第11页",
        title: "航天员写给孩子的信表现了怎样的情怀？",
        prompt: "航天员在执行任务前给孩子写信，字里行间有牵挂，也有担当。",
        choices: [
          "既有母亲对儿女的眷恋不舍，也有军人舍小家为大家的责任担当",
          "只有执行任务的坚定，没有流露对孩子的牵挂与不舍",
          "因舍不得离开孩子而想放弃任务，突出母亲内心的犹豫",
          "主要鼓励孩子长大后成为航天员，介绍航天训练方法",
        ],
        correct: 0,
        hint: "“舍小家，为大家”是关键词。",
        explanation: "信中体现军人舍小家为大家的责任担当与家国情怀。",
      },
    ],
  },
  {
    id: "unit-7",
    kicker: "第七单元",
    name: "四季山水岛",
    short: "第七单元",
    emoji: "🍁",
    seal: "七",
    color: "#557f8f",
    badge: "山水诗心客",
    description: "古诗三首、第一场雪、白鹭",
    companion: "山水文字要边读边想画面，再从景物中体会作者的心情。",
    questions: [
      {
        type: "input",
        badge: "古诗接龙",
        source: "《全册知识点汇总》· 第3页",
        title: "接出《山居秋暝》的下一句",
        prompt: '明月松间照，<span class="blank">________</span>',
        answers: ["清泉石上流"],
        placeholder: "输入下一句",
        hint: "清澈泉水从山石上流过。",
        explanation: "“明月松间照，清泉石上流”描绘秋夜山村清幽景色。",
      },
      {
        type: "choice",
        badge: "诗歌情感",
        source: "《全册知识点汇总》· 第11页",
        title: "《枫桥夜泊》表达了诗人怎样的情感？",
        prompt: "诗人夜泊姑苏城外，听见寒山寺钟声。",
        choices: [
          "秋夜羁旅、泊船在外的孤寂忧愁",
          "雨后山林清幽宁静带来的闲适喜悦",
          "面对国土未收复时的悲愤与爱国之情",
          "春草初生、景色清新的惊喜与赞美",
        ],
        correct: 0,
        hint: "“夜泊”和“客船”透露出羁旅心情。",
        explanation: "江枫、渔火和钟声营造清冷意境，表现诗人旅途中的孤寂忧愁。",
      },
      {
        type: "choice",
        badge: "景物描写",
        source: "《全册知识点汇总》· 第12页",
        title: "《白鹭》重点描写了什么？",
        prompt: "作者用优美语言写白鹭，给人美的享受。",
        choices: [
          "颜色、身段以及觅食栖息飞行的韵味",
          "只写白鹭捕鱼的动作，重点说明它捕食本领高强",
          "按幼鸟到成鸟的顺序，介绍白鹭成长过程和生活习性",
          "把白鹭与多种鸟逐一比较，说明白鹭飞得最快",
        ],
        correct: 0,
        hint: "既写外形，也写它活动时的画面。",
        explanation: "文章生动描写白鹭的颜色、身段以及觅食、栖息、飞行时的韵味。",
      },
    ],
  },
  {
    id: "unit-8",
    kicker: "第八单元",
    name: "书海灯塔岛",
    short: "第八单元",
    emoji: "📖",
    seal: "八",
    color: "#715c96",
    badge: "书海点灯人",
    description: "古人谈读书、忆读书、走遍天下书为侣",
    companion: "最后一座岛属于读书人：把方法记住，也把读书的快乐带回小院。",
    questions: [
      {
        type: "choice",
        mode: "glyph",
        badge: "拼音辨字",
        source: "《全册知识点汇总》· 第4页",
        title: "给“博闻强（zhì）”选出正确的字",
        prompt: "他读过许多书，真称得上博闻强（zhì）。",
        choices: ["识", "织", "帜", "炽"],
        correct: 0,
        hint: "这个词表示见闻广博、记忆力强；这里的字读 zhì。",
        explanation: "“博闻强识”的“识”在这里读 zhì，意思是记住。",
      },
      {
        type: "choice",
        badge: "文言常识",
        source: "《全册知识点汇总》· 第1页",
        title: "《古人谈读书》第一则选自哪里？",
        prompt: "“知之为知之，不知为不知，是知也。”",
        choices: ["《论语》", "《史记》", "《孟子》", "《诗经》"],
        correct: 0,
        hint: "这部经典记录了孔子及其弟子的言行。",
        explanation: "这则关于读书的文言文选自《论语》。",
      },
      {
        type: "cloze",
        badge: "文言填空",
        source: "《全册知识点汇总》· 第2页",
        title: "朱熹说读书有“三到”",
        prompt: "余尝谓读书有三到。请把三个关键字分别放进空格。",
        blanks: [
          { label: "第一到", answer: "心", suffix: "到" },
          { label: "第二到", answer: "眼", suffix: "到" },
          { label: "第三到", answer: "口", suffix: "到" },
        ],
        hint: "心要专一，眼要看，嘴要读。",
        explanation: "读书三到是“心到、眼到、口到”。",
      },
      {
        type: "choice",
        badge: "读书感悟",
        source: "《全册知识点汇总》· 第12页",
        title: "《忆读书》想告诉青少年什么？",
        prompt: "冰心回忆自己的读书经历，表达热爱读书、以读书为乐。",
        choices: [
          "读书有益，要扩大阅读量，还要选择内容好的书",
          "读书重在数量，只要读得多，不必分辨书的内容",
          "一本好书只应读一遍，读完后要尽快更换新书",
          "读故事只需关注精彩情节，不必思考作品表达的道理",
        ],
        correct: 0,
        hint: "资料第12页用引号标出了九个字。",
        explanation: "冰心用自己的经历告诉青少年“读书好，多读书，读好书”。",
      },
      {
        type: "choice",
        badge: "观点理解",
        source: "《全册知识点汇总》· 第12页",
        title: "《走遍天下书为侣》为什么选择书作伴？",
        prompt: "作者从不同角度反复读同一本书，每次都会有新发现。",
        choices: [
          "同一本书可以从不同角度反复读，每次都会有新的发现",
          "一本书只有完全背会后才能换新书，所以适合长途旅行",
          "书携带方便、不会说话，比旅途中结交朋友更省事",
          "书中的内容始终不变，反复阅读可以避免接触新知识",
        ],
        correct: 0,
        hint: "同一本书反复读，也能不断发现新东西。",
        explanation: "作者选择书作伴，因为好书百读不厌，反复读会常读常新。",
      },
    ],
  },
];

if (!Array.isArray(window.PrimaryStages) || window.PrimaryStages.length !== 8) {
  throw new Error("小麦芽八单元核心关卡未加载");
}
stages.splice(0, stages.length, ...window.PrimaryStages);

const MAX_QUESTIONS_PER_UNIT = 100;
const fullReviewBank = window.FullReviewBank;

if (!fullReviewBank) {
  throw new Error("完整复习题库未加载");
}

stages.forEach((stage, stageIndex) => {
  const coreQuestions = stage.questions.map((question, questionIndex) => ({
    ...question,
    id: `core-${stage.id}-${questionIndex + 1}`,
    coverageIds: [`core-${stage.id}-${questionIndex + 1}`],
  }));
  stage.questions = [...coreQuestions, ...fullReviewBank.unitQuestions[stageIndex]];
  if (stage.questions.length > MAX_QUESTIONS_PER_UNIT) {
    throw new Error(`${stage.kicker}题量超过 ${MAX_QUESTIONS_PER_UNIT} 道`);
  }
});

const finalExamBank = window.FinalExamBank;
if (!finalExamBank?.exams?.length) {
  throw new Error("终极模拟卷题库未加载");
}
const finalExamStages = finalExamBank.exams;
const allStages = [...stages, ...finalExamStages];
const unitStageIds = new Set(stages.map((stage) => stage.id));
finalExamStages.forEach((stage) => {
  if (stage.questions.length > MAX_QUESTIONS_PER_UNIT) {
    throw new Error(`${stage.name}题量超过 ${MAX_QUESTIONS_PER_UNIT} 道`);
  }
});

const outfitCatalog = [
  { id: "starter", name: "冒险常服", icon: "🧭", price: 0 },
  { id: "coral-cape", name: "赤霞披风", icon: "🧣", price: 18 },
  { id: "bamboo-jacket", name: "青竹短袄", icon: "👘", price: 28 },
  { id: "moon-ribbon", name: "月兔发带", icon: "🎀", price: 42 },
  {
    id: "scholar-crown",
    name: "终极学霸星冠礼服",
    icon: "👑",
    price: 0,
    rewardOnly: true,
  },
];

const homeTierCatalog = [
  {
    level: 0,
    name: "等待领取",
    shortName: "尚未有房",
    reward: "完成第一单元领取星光单间",
    icon: "🔐",
    price: 0,
    requiredUnits: 1,
  },
  {
    level: 1,
    name: "一层星光单间",
    shortName: "一层单间",
    reward: "完成第一单元，打开第一间房",
    icon: "🏠",
    price: 0,
    requiredUnits: 1,
  },
  {
    level: 2,
    name: "一层成长小屋",
    shortName: "一层成长屋",
    reward: "完成第二、三单元，逐步扩建房间",
    icon: "🏡",
    price: 18,
    requiredUnits: 2,
  },
  {
    level: 3,
    name: "一层四室之家",
    shortName: "一层四室",
    reward: "完成第四单元，建成一层四间房",
    icon: "🏰",
    price: 32,
    requiredUnits: 4,
  },
  {
    level: 4,
    name: "二层成长别墅",
    shortName: "二层成长屋",
    reward: "完成第五单元，开始扩建第二层",
    icon: "🏊",
    price: 48,
    requiredUnits: 5,
  },
  {
    level: 5,
    name: "双层八室梦想庄园",
    shortName: "双层八室",
    reward: "完成第八单元，建成两层八间房",
    icon: "👑",
    price: 72,
    requiredUnits: 8,
  },
];

const legacyFurnitureIds = [
  "peach-wall",
  "cloud-bed",
  "study-desk",
  "tea-chairs",
  "story-bookcase",
  "flower-lamp",
  "rainbow-rug",
];

const interiorThemeCatalog = [
  {
    id: "french",
    name: "法式奶油宫廷",
    icon: "🎀",
    catalogPrefix: "玫瑰奶油",
    subtitle: "奶油雕花、玫瑰与水晶光影",
    upgrades: [
      { name: "奶油雕花墙", icon: "🖼️", price: 5, note: "铺上温柔奶油色和法式线条" },
      { name: "凡尔赛拼花地板", icon: "◇", price: 7, note: "金棕色人字拼花让房间更精致" },
      { name: "天鹅绒公主床", icon: "🛏️", price: 10, note: "加入软绵靠背和玫瑰床幔" },
      { name: "鎏金壁炉角", icon: "🪞", price: 12, note: "壁炉、金镜和小茶几一起到位" },
      { name: "水晶花瓣吊灯", icon: "💎", price: 15, note: "点亮会闪闪发光的水晶灯" },
      { name: "巴黎玫瑰下午茶", icon: "🌹", price: 18, note: "完成法式豪华房的终极布置" },
    ],
  },
  {
    id: "italian",
    name: "意式轻奢",
    icon: "◆",
    catalogPrefix: "香槟胡桃",
    subtitle: "暖灰石材、胡桃木与香槟金",
    upgrades: [
      { name: "暖灰艺术墙", icon: "▰", price: 5, note: "低调的岩板纹理和金属收边" },
      { name: "胡桃木鱼骨地板", icon: "▥", price: 7, note: "深浅交错的高级木质地面" },
      { name: "云感模块沙发", icon: "🛋️", price: 10, note: "摆入柔软又利落的设计师沙发" },
      { name: "洞石艺术壁炉", icon: "🏺", price: 12, note: "洞石、雕塑和艺术画组成端景" },
      { name: "香槟金线性灯", icon: "✨", price: 15, note: "用暖金灯光拉满轻奢氛围" },
      { name: "米兰私人会客厅", icon: "🥂", price: 18, note: "完成像电影场景一样的豪华空间" },
    ],
  },
  {
    id: "song",
    name: "中国宋式美学",
    icon: "🪷",
    catalogPrefix: "月白汝窑",
    subtitle: "月白、汝窑青与清雅木作",
    upgrades: [
      { name: "月白留白墙", icon: "◯", price: 5, note: "留白配远山，让房间安静下来" },
      { name: "浅榆木地板", icon: "▱", price: 7, note: "温润木色铺出雅致底调" },
      { name: "山水罗汉榻", icon: "🛏️", price: 10, note: "可以读书小憩的清雅木榻" },
      { name: "汝窑博古架", icon: "🏺", price: 12, note: "摆上青瓷、书卷和一枝梅" },
      { name: "竹影宫灯", icon: "🏮", price: 15, note: "温柔灯影落在屏风和竹叶上" },
      { name: "宋画点茶雅集", icon: "🍵", price: 18, note: "完成一间可以读书点茶的雅室" },
    ],
  },
  {
    id: "fairytale",
    name: "童话星月风",
    icon: "🏰",
    catalogPrefix: "星月云朵",
    subtitle: "云朵、星星和彩虹组成的梦境",
    upgrades: [
      { name: "晚霞云朵墙", icon: "☁️", price: 5, note: "把粉紫晚霞和软云搬进房间" },
      { name: "星河亮晶地板", icon: "✦", price: 7, note: "每走一步都会闪出小星星" },
      { name: "月亮城堡床", icon: "🌙", price: 10, note: "睡进带塔楼床幔的童话城堡" },
      { name: "彩虹魔法书角", icon: "🌈", price: 12, note: "会发光的书架藏着冒险故事" },
      { name: "精灵星星吊灯", icon: "🧚", price: 15, note: "小精灵绕着星灯飞舞" },
      { name: "独角兽梦境舞会", icon: "🦄", price: 18, note: "完成最梦幻的童话豪华房" },
    ],
  },
  {
    id: "celebrity",
    name: "明星梦幻衣帽间",
    icon: "⭐",
    catalogPrefix: "星光舞台",
    subtitle: "舞台灯、镜面衣柜与红毯高光",
    upgrades: [
      { name: "香槟粉高光墙", icon: "✨", price: 5, note: "细闪墙面自带柔光滤镜" },
      { name: "镜面星光地板", icon: "◇", price: 7, note: "像走在首映礼的闪耀地面" },
      { name: "天鹅绒休息榻", icon: "🛋️", price: 10, note: "拍摄间隙也能舒服休息" },
      { name: "环形灯化妆台", icon: "🪞", price: 12, note: "灯泡镜和精致收纳全部配齐" },
      { name: "私人舞台追光灯", icon: "🎤", price: 15, note: "一开灯就是家里的小舞台" },
      { name: "星光红毯衣帽间", icon: "👗", price: 18, note: "完成明星般闪耀的豪华套间" },
    ],
  },
];

const homeRoomCatalog = [
  {
    id: "bedroom",
    name: "星光卧室",
    icon: "🛏️",
    floor: 1,
    requiredUnit: 1,
    subtitle: "木地板、月光窗和围栏已经精装好，只等家具入住",
    items: [
      { id: "bedroom-velvet-bed-v2", model: "bed", name: "月光软包床", icon: "🛏️", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 35, y: 61, rotation: 0, flipped: false, scale: 0.72 } },
      { id: "bedroom-wardrobe-v2", model: "wardrobe", name: "星纹衣柜", icon: "👗", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "bedroom-velvet-bed-v2", defaultPosition: { x: 66, y: 57, rotation: 0, flipped: false, scale: 0.66 } },
      { id: "bedroom-moon-lamp-v2", model: "lamp", name: "月芽晚安灯", icon: "💡", price: 1, slot: "light", placement: "floor", usePlainName: true, unlockAfter: "bedroom-wardrobe-v2", defaultPosition: { x: 57, y: 61, rotation: 0, flipped: false, scale: 0.58 } },
      { id: "bedroom-cloud-rug-v2", model: "rug", name: "云朵软绒地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "bedroom-moon-lamp-v2", defaultPosition: { x: 47, y: 58, rotation: 0, flipped: false, scale: 0.7 } },
      { id: "bedroom-vanity-v2", model: "vanity", name: "花冠梳妆台", icon: "🪞", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "bedroom-cloud-rug-v2", defaultPosition: { x: 69, y: 63, rotation: 0, flipped: false, scale: 0.52 } },
      { id: "bedroom-chair-v2", model: "chair", name: "奶油阅读椅", icon: "🪑", price: 2, slot: "accent", placement: "floor", usePlainName: true, unlockAfter: "bedroom-vanity-v2", defaultPosition: { x: 56, y: 64, rotation: 0, flipped: false, scale: 0.62 } },
    ],
  },
  {
    id: "living",
    name: "水光客厅",
    icon: "🛋️",
    floor: 1,
    requiredUnit: 2,
    subtitle: "从一间空客厅开始，把买到的家具一件件摆进去",
    items: [
      { id: "living-story-bookcase-v2", model: "living-bookcase", name: "水滴星光书架", icon: "📚", price: 3, slot: "side", placement: "floor", usePlainName: true, defaultPosition: { x: 78, y: 64, rotation: 0, flipped: false, scale: 0.68 } },
      { id: "living-shell-sofa-v2", model: "living-sofa", name: "奶油贝壳沙发", icon: "🛋️", price: 4, slot: "main", placement: "floor", usePlainName: true, unlockAfter: "living-story-bookcase-v2", defaultPosition: { x: 33, y: 75, rotation: 0, flipped: false, scale: 0.78 } },
      { id: "living-star-cushions-v2", model: "living-cushions", name: "水光星星靠垫", icon: "⭐", price: 1, slot: "accent", placement: "floor", anchorTo: "living-shell-sofa-v2", usePlainName: true, unlockAfter: "living-shell-sofa-v2", defaultPosition: { x: 33, y: 74, rotation: 0, flipped: false, scale: 0.52 } },
      { id: "living-water-rug-v2", model: "living-rug", name: "月湾水纹地毯", icon: "🟦", price: 2, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "living-star-cushions-v2", defaultPosition: { x: 50, y: 77, rotation: 0, flipped: false, scale: 0.8 } },
      { id: "living-moon-table-v2", model: "living-table", name: "星浪圆茶几", icon: "🫖", price: 2, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "living-water-rug-v2", defaultPosition: { x: 51, y: 82, rotation: 0, flipped: false, scale: 0.66 } },
      { id: "living-cloud-pouf-v2", model: "living-pouf", name: "薄荷编织坐垫", icon: "🧶", price: 1, slot: "accent", placement: "floor", usePlainName: true, unlockAfter: "living-moon-table-v2", defaultPosition: { x: 68, y: 83, rotation: 0, flipped: false, scale: 0.62 } },
    ],
  },
  {
    id: "study",
    name: "阅读书房",
    icon: "📚",
    floor: 1,
    requiredUnit: 3,
    subtitle: "挑高阅读台和拱窗已经完成，书桌书架由你来摆",
    items: [
      { id: "study-desk-v2", model: "desk", name: "成长书桌", icon: "📝", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 38, y: 55, rotation: 0, flipped: false, scale: 0.58 } },
      { id: "study-bookcase-v2", model: "bookcase", name: "知识书架", icon: "📚", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "study-desk-v2", defaultPosition: { x: 61, y: 53, rotation: 0, flipped: false, scale: 0.58 } },
      { id: "study-chair-v2", model: "chair", name: "专注阅读椅", icon: "🪑", price: 1, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "study-bookcase-v2", defaultPosition: { x: 50, y: 58, rotation: 0, flipped: false, scale: 0.55 } },
      { id: "study-lamp-v2", model: "lamp", name: "护眼落地灯", icon: "💡", price: 1, slot: "light", placement: "floor", usePlainName: true, unlockAfter: "study-chair-v2", defaultPosition: { x: 67, y: 57, rotation: 0, flipped: false, scale: 0.52 } },
      { id: "study-rug-v2", model: "rug", name: "知识星图地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "study-lamp-v2", defaultPosition: { x: 50, y: 80, rotation: 0, flipped: false, scale: 0.76 } },
      { id: "study-sofa-v2", model: "sofa", name: "午后阅读沙发", icon: "🛋️", price: 3, slot: "accent", placement: "floor", usePlainName: true, unlockAfter: "study-rug-v2", defaultPosition: { x: 28, y: 79, rotation: 0, flipped: false, scale: 0.68 } },
    ],
  },
  {
    id: "dining",
    name: "花灯餐厨",
    icon: "🍰",
    floor: 1,
    requiredUnit: 4,
    subtitle: "海景飘窗和通往厨房的拱门保留，餐桌餐椅单独添置",
    items: [
      { id: "dining-table-v2", model: "table", name: "团圆餐桌", icon: "🍽️", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 47, y: 76, rotation: 0, flipped: false, scale: 0.74 } },
      { id: "dining-chairs-v2", model: "chairs", name: "好友餐椅", icon: "🪑", price: 2, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "dining-table-v2", defaultPosition: { x: 61, y: 81, rotation: 0, flipped: false, scale: 0.68 } },
      { id: "dining-cabinet-v2", model: "cabinet", name: "奶油餐具柜", icon: "🍶", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "dining-chairs-v2", defaultPosition: { x: 78, y: 62, rotation: 0, flipped: false, scale: 0.66 } },
      { id: "dining-chandelier-v2", model: "chandelier", name: "花枝水晶吊灯", icon: "💎", price: 2, slot: "ceiling", placement: "wall", usePlainName: true, unlockAfter: "dining-cabinet-v2", defaultPosition: { x: 50, y: 24, rotation: 0, flipped: false, scale: 0.58 } },
      { id: "dining-rug-v2", model: "rug", name: "花瓣圆地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "dining-chandelier-v2", defaultPosition: { x: 49, y: 76, rotation: 0, flipped: false, scale: 0.78 } },
      { id: "dining-washstand-v2", model: "washstand", name: "花漾备餐台", icon: "🫧", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "dining-rug-v2", defaultPosition: { x: 71, y: 70, rotation: 0, flipped: false, scale: 0.54 } },
    ],
  },
  {
    id: "art",
    name: "彩虹画室",
    icon: "🎨",
    floor: 2,
    requiredUnit: 5,
    subtitle: "天窗、木护墙和创作台阶已经就位，画具全部单独收藏",
    items: [
      { id: "art-easel-v2", model: "desk", name: "彩虹创作画架", icon: "🎨", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 67, y: 58, rotation: 0, flipped: false, scale: 0.58 } },
      { id: "art-supply-v2", model: "bookcase", name: "颜料材料柜", icon: "🧰", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "art-easel-v2", defaultPosition: { x: 82, y: 55, rotation: 0, flipped: false, scale: 0.56 } },
      { id: "art-stool-v2", model: "chair", name: "小画家圆凳", icon: "🪑", price: 1, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "art-supply-v2", defaultPosition: { x: 61, y: 61, rotation: 0, flipped: false, scale: 0.52 } },
      { id: "art-lamp-v2", model: "lamp", name: "调色落地灯", icon: "💡", price: 1, slot: "light", placement: "floor", usePlainName: true, unlockAfter: "art-stool-v2", defaultPosition: { x: 76, y: 61, rotation: 0, flipped: false, scale: 0.5 } },
      { id: "art-rug-v2", model: "rug", name: "彩虹泼墨地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "art-lamp-v2", defaultPosition: { x: 46, y: 80, rotation: 0, flipped: false, scale: 0.76 } },
      { id: "art-washstand-v2", model: "washstand", name: "画笔清洗台", icon: "🫧", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "art-rug-v2", defaultPosition: { x: 27, y: 71, rotation: 0, flipped: false, scale: 0.54 } },
    ],
  },
  {
    id: "music",
    name: "云朵音乐室",
    icon: "🎵",
    floor: 2,
    requiredUnit: 6,
    subtitle: "弧形音乐台与栏杆属于房屋，乐器和座椅等你购入",
    items: [
      { id: "music-piano-v2", model: "desk", name: "星星钢琴", icon: "🎹", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 68, y: 57, rotation: 0, flipped: false, scale: 0.6 } },
      { id: "music-stool-v2", model: "chair", name: "演奏琴凳", icon: "🪑", price: 1, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "music-piano-v2", defaultPosition: { x: 62, y: 61, rotation: 0, flipped: false, scale: 0.52 } },
      { id: "music-cabinet-v2", model: "cabinet", name: "乐器收藏柜", icon: "🎻", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "music-stool-v2", defaultPosition: { x: 83, y: 55, rotation: 0, flipped: false, scale: 0.56 } },
      { id: "music-chandelier-v2", model: "chandelier", name: "音符水晶吊灯", icon: "💎", price: 2, slot: "ceiling", placement: "wall", usePlainName: true, unlockAfter: "music-cabinet-v2", defaultPosition: { x: 50, y: 24, rotation: 0, flipped: false, scale: 0.58 } },
      { id: "music-rug-v2", model: "rug", name: "星谱舞台地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "music-chandelier-v2", defaultPosition: { x: 45, y: 79, rotation: 0, flipped: false, scale: 0.76 } },
      { id: "music-sofa-v2", model: "sofa", name: "云朵听众沙发", icon: "🛋️", price: 3, slot: "accent", placement: "floor", usePlainName: true, unlockAfter: "music-rug-v2", defaultPosition: { x: 27, y: 78, rotation: 0, flipped: false, scale: 0.66 } },
    ],
  },
  {
    id: "playroom",
    name: "童话游戏室",
    icon: "🧸",
    floor: 2,
    requiredUnit: 7,
    subtitle: "安全围栏和双层游戏台已经建好，玩具家具仍是空的",
    items: [
      { id: "playroom-sofa-v2", model: "sofa", name: "积木沙发", icon: "🛋️", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 27, y: 78, rotation: 0, flipped: false, scale: 0.66 } },
      { id: "playroom-table-v2", model: "table", name: "拼搭游戏桌", icon: "🧩", price: 2, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "playroom-sofa-v2", defaultPosition: { x: 48, y: 81, rotation: 0, flipped: false, scale: 0.64 } },
      { id: "playroom-bookcase-v2", model: "bookcase", name: "玩具收藏架", icon: "🧸", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "playroom-table-v2", defaultPosition: { x: 68, y: 54, rotation: 0, flipped: false, scale: 0.56 } },
      { id: "playroom-rug-v2", model: "rug", name: "跳格子地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "playroom-bookcase-v2", defaultPosition: { x: 49, y: 79, rotation: 0, flipped: false, scale: 0.76 } },
      { id: "playroom-chair-v2", model: "chair", name: "故事扶手椅", icon: "🪑", price: 1, slot: "accent", placement: "floor", usePlainName: true, unlockAfter: "playroom-rug-v2", defaultPosition: { x: 64, y: 82, rotation: 0, flipped: false, scale: 0.6 } },
      { id: "playroom-lamp-v2", model: "lamp", name: "云朵游戏灯", icon: "💡", price: 2, slot: "light", placement: "floor", usePlainName: true, unlockAfter: "playroom-chair-v2", defaultPosition: { x: 58, y: 57, rotation: 0, flipped: false, scale: 0.5 } },
    ],
  },
  {
    id: "observatory",
    name: "月光观星房",
    icon: "🔭",
    floor: 2,
    requiredUnit: 8,
    subtitle: "弧形星空屋顶和观景台属于房屋，观星器材逐件解锁",
    items: [
      { id: "observatory-telescope-v2", model: "lamp", name: "星河望远镜", icon: "🔭", price: 3, slot: "main", placement: "floor", usePlainName: true, defaultPosition: { x: 35, y: 58, rotation: 0, flipped: false, scale: 0.5 } },
      { id: "observatory-desk-v2", model: "desk", name: "星图记录桌", icon: "📝", price: 3, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "observatory-telescope-v2", defaultPosition: { x: 54, y: 59, rotation: 0, flipped: false, scale: 0.56 } },
      { id: "observatory-cabinet-v2", model: "cabinet", name: "宇宙标本柜", icon: "🪐", price: 3, slot: "side", placement: "floor", usePlainName: true, unlockAfter: "observatory-desk-v2", defaultPosition: { x: 75, y: 57, rotation: 0, flipped: false, scale: 0.56 } },
      { id: "observatory-chair-v2", model: "chair", name: "观星转椅", icon: "🪑", price: 1, slot: "center", placement: "floor", usePlainName: true, unlockAfter: "observatory-cabinet-v2", defaultPosition: { x: 62, y: 62, rotation: 0, flipped: false, scale: 0.52 } },
      { id: "observatory-rug-v2", model: "rug", name: "银河星图地毯", icon: "🟣", price: 1, slot: "floor", placement: "floor", usePlainName: true, unlockAfter: "observatory-chair-v2", defaultPosition: { x: 49, y: 80, rotation: 0, flipped: false, scale: 0.76 } },
      { id: "observatory-sofa-v2", model: "sofa", name: "月光观景沙发", icon: "🛋️", price: 3, slot: "accent", placement: "floor", usePlainName: true, unlockAfter: "observatory-rug-v2", defaultPosition: { x: 27, y: 79, rotation: 0, flipped: false, scale: 0.66 } },
    ],
  },
];

const yardDecorationCatalog = [
  { id: "flower-garden", name: "鲜花种植花圃", icon: "🌷", price: 3, position: "garden" },
  { id: "pool", name: "泡泡小泳池", icon: "🏊", price: 8, position: "pool" },
  { id: "restaurant", name: "花园星光餐厅", icon: "🍽️", price: 7, position: "restaurant" },
  { id: "cinema", name: "星空露天影院", icon: "🎬", price: 6, position: "cinema" },
  { id: "camp", name: "萤火虫露营地", icon: "⛺", price: 5, position: "camp" },
  { id: "treehouse", name: "秘密树屋", icon: "🌳", price: 6, position: "treehouse" },
  { id: "picnic", name: "草莓野餐角", icon: "🧺", price: 3, position: "picnic" },
  { id: "fountain", name: "月光小喷泉", icon: "⛲", price: 5, position: "fountain" },
  { id: "pet", name: "萌宠游戏屋", icon: "🐾", price: 4, position: "pet" },
];

const courtyardFlowerCatalog = [
  { id: "sunflower", name: "向日葵", seed: "🌰", sprout: "🌱", bud: "🌿", bloom: "🌻" },
  { id: "tulip", name: "郁金香", seed: "🌰", sprout: "🌱", bud: "🌿", bloom: "🌷" },
  { id: "hydrangea", name: "绣球花", seed: "🌰", sprout: "🌱", bud: "🌿", bloom: "🪻" },
];

const legacyRoomItemAliases = Object.freeze({
  bedroom: Object.freeze({ friend: "curtains" }),
  living: Object.freeze({ plant: "curtains", rug: "curtains" }),
  study: Object.freeze({ telescope: "curtains" }),
  dining: Object.freeze({ tea: "curtains" }),
});

function getRoomItem(roomId, itemId) {
  return homeRoomCatalog
    .find((room) => room.id === roomId)
    ?.items.find((item) => item.id === itemId) || null;
}

function getRequiredRoomItems(room) {
  return room.items.filter((item) => item.required !== false);
}

function getRequiredRoomProgress(room, roomState) {
  const requiredItems = getRequiredRoomItems(room);
  const placed = requiredItems.filter(
    (item) => roomState?.owned?.includes(item.id) && roomState?.placed?.includes(item.id),
  ).length;
  return { placed, total: requiredItems.length };
}

function isRoomItemUnlocked(item, roomState) {
  return !item?.unlockAfter || Boolean(roomState?.owned?.includes(item.unlockAfter));
}

function getDefaultFurnitureScale(item) {
  const model = item?.model || item?.id;
  return ({
    curtains: 0.82,
    bed: 0.84,
    wardrobe: 0.86,
    cabinet: 0.86,
    bookcase: 0.86,
    sofa: 0.86,
    table: 0.88,
    desk: 0.86,
    chair: 0.9,
    chairs: 0.86,
    rug: 0.92,
    lamp: 0.9,
    light: 0.9,
    vanity: 0.72,
    washstand: 0.68,
    chandelier: 0.62,
    "living-bookcase": 0.8,
    "living-sofa": 0.88,
    "living-cushions": 0.68,
    "living-rug": 0.92,
    "living-table": 0.76,
    "living-pouf": 0.72,
  })[model] || 1;
}

function normalizeFurniturePosition(item, savedPosition = {}) {
  const fallback = item?.defaultPosition || { x: 50, y: 75, rotation: 0, flipped: false };
  const positionSource = FIXED_FURNITURE_LAYOUT ? fallback : savedPosition;
  const placement = item?.placement || "floor";
  const isChandelier = (item?.model || item?.id) === "chandelier";
  const minY = placement === "wall"
    ? (isChandelier ? 12 : 24)
    : FIXED_FURNITURE_LAYOUT ? 42 : 56;
  const maxY = placement === "wall" ? 52 : 94;
  const fallbackScale = Number(fallback.scale) || getDefaultFurnitureScale(item);
  return {
    x: Math.min(92, Math.max(8, Number(positionSource.x ?? fallback.x) || fallback.x)),
    y: Math.min(maxY, Math.max(minY, Number(positionSource.y ?? fallback.y) || fallback.y)),
    // 旧版 rotation 是把透明图片在屏幕平面上转圈，会破坏房间透视。
    // 新版只保留左右朝向，由 flipped 驱动 2.5D 水平转向。
    rotation: 0,
    flipped: FIXED_FURNITURE_LAYOUT
      ? Boolean(fallback.flipped)
      : Boolean(positionSource.flipped ?? fallback.flipped),
    scale: FIXED_FURNITURE_LAYOUT
      ? fallbackScale
      : Math.min(1.6, Math.max(0.5, Number(positionSource.scale ?? fallbackScale) || fallbackScale)),
  };
}

function getFurnitureZIndex(room, item, roomState, position) {
  const model = item?.model || item?.id;
  if (["rug", "living-rug"].includes(model)) return 8;
  if (item?.placement === "surface") return 2;
  if (item?.placement === "wall") return 40 + Math.round(position.y);

  const floorDepth = (targetPosition) => 100 + Math.round(targetPosition.y * 10);
  if (item?.anchorTo) {
    const anchor = room?.items.find((candidate) => candidate.id === item.anchorTo);
    if (anchor && roomState?.placed?.includes(anchor.id)) {
      const anchorPosition = normalizeFurniturePosition(
        anchor,
        roomState.positions?.[anchor.id],
      );
      // 靠垫等附着装饰永远比主体高一层，但仍跟随主体的前后深度，
      // 因此不会错误盖住站在沙发前面的其他家具。
      return floorDepth(anchorPosition) + 1;
    }
  }
  return floorDepth(position);
}

const vehicleCatalog = [
  {
    level: 0,
    name: "捏捏号奶油单车",
    icon: "🚲",
    price: 0,
    description: "第一单元免费赠送",
  },
  {
    level: 1,
    name: "薄荷云朵小电车",
    icon: "🛵",
    price: 20,
    description: "轻快穿过花香小路",
  },
  {
    level: 2,
    name: "樱粉复古甲壳虫",
    icon: "🚙",
    price: 35,
    description: "圆圆车灯和奶油色座椅特别可爱",
  },
  {
    level: 3,
    name: "星光敞篷跑车",
    icon: "🚗",
    price: 55,
    description: "打开车顶看晚霞和星星",
  },
  {
    level: 4,
    name: "银河露营房车",
    icon: "🚐",
    price: 80,
    description: "自带小床和阅读灯的终极梦想座驾",
  },
];

const abbyGuardianCatalog = stages.map((stage, index) => {
  const guardians = [
    { name: "花香绒灵", icon: "🌸", element: "花", attack: 5, health: 42 },
    { name: "山门团团", icon: "🐯", element: "勇", attack: 6, health: 54 },
    { name: "云页书灵", icon: "📖", element: "文", attack: 7, health: 66 },
    { name: "月桂飞羽", icon: "🦉", element: "月", attack: 8, health: 80 },
    { name: "彩墨小狮", icon: "🦁", element: "墨", attack: 9, health: 94 },
    { name: "雪原角兽", icon: "🦌", element: "雪", attack: 10, health: 108 },
    { name: "星河团龙", icon: "🐲", element: "星", attack: 11, health: 124 },
    { name: "金焰守望者", icon: "🦅", element: "光", attack: 12, health: 142 },
  ];
  const guardian = guardians[index];
  return {
    ...guardian,
    id: `guardian-${index + 1}`,
    stageId: stage.id,
    stageName: stage.name,
    kicker: stage.kicker,
    color: stage.color,
    starReward: 10 + index * 3,
    coinReward: 3 + Math.floor(index / 2),
  };
});

const abbyColorCatalog = [
  { id: "blue", name: "星河蓝", hue: 0, initial: true, swatch: "#47baf1" },
  { id: "red", name: "烈焰红", hue: 145, initial: true, swatch: "#f36b73" },
  { id: "yellow", name: "日光黄", hue: 215, initial: true, swatch: "#f3c64f" },
  { id: "green", name: "森林绿", hue: 270, initial: true, swatch: "#55c98a" },
  { id: "purple", name: "星云紫", hue: 72, initial: false, swatch: "#9a79ed" },
  { id: "pink", name: "樱花粉", hue: 122, initial: false, swatch: "#f08fc1" },
];

const abbyFormCatalog = [
  {
    id: "egg",
    name: "星芒蛋期",
    shortName: "艾比蛋",
    image: "assets/abby-egg-v1.png",
    minLevel: 1,
    minUnits: 0,
    description: "完成第一单元即可孵化",
  },
  {
    id: "baby",
    name: "幼年萌芽期",
    shortName: "小小艾比",
    image: "assets/abby-baby-v1.png",
    minLevel: 1,
    minUnits: 1,
    description: "随机获得红、黄、蓝、绿之一",
  },
  {
    id: "youth",
    name: "星衣成长体",
    shortName: "星衣艾比",
    image: "assets/abby-youth-v1.png",
    minLevel: 5,
    minUnits: 3,
    description: "Lv.5 开放改色并穿上星光披肩",
  },
  {
    id: "warrior",
    name: "终极战神体",
    shortName: "星魂战神",
    image: "assets/abby-warrior-v1.png",
    minLevel: 15,
    minUnits: 8,
    description: "八枚魂环齐聚，获得剑、铠甲与盾牌",
  },
];

const abbyWeaponCatalog = [
  {
    id: "star-sword",
    name: "星芒短剑",
    image: "assets/abby-weapon-star-sword-v1.png",
    price: 8,
    minLevel: 1,
    attackBonus: 3,
    spiritBonus: 0,
    description: "轻快好上手的入门星魂武器",
  },
  {
    id: "moon-blade",
    name: "月华弯刃",
    image: "assets/abby-weapon-moon-blade-v1.png",
    price: 15,
    minLevel: 3,
    attackBonus: 5,
    spiritBonus: 1,
    description: "月光流转，同时增幅武力与灵力",
  },
  {
    id: "spirit-staff",
    name: "灵羽法杖",
    image: "assets/abby-weapon-spirit-staff-v1.png",
    price: 22,
    minLevel: 5,
    attackBonus: 2,
    spiritBonus: 6,
    description: "聚集魂环光芒，大幅提高灵力",
  },
  {
    id: "dawn-bow",
    name: "破晓长弓",
    image: "assets/abby-weapon-dawn-bow-v1.png",
    price: 30,
    minLevel: 8,
    attackBonus: 7,
    spiritBonus: 2,
    description: "将星芒化作远程光箭的高阶武器",
  },
];

function getInitialAbbyColor(seed = Math.random() * 1000) {
  const colors = abbyColorCatalog.filter((color) => color.initial);
  return colors[Math.abs(Math.floor(Number(seed) || 0)) % colors.length].id;
}

function getAbbyXpRequired(level) {
  return 18 + Math.max(0, level - 1) * 8;
}

function createDefaultAbby() {
  return {
    level: 1,
    xp: 0,
    totalStarlight: 0,
    energy: 0,
    attack: 12,
    bond: 0,
    spiritPower: 8,
    maxHealth: 80,
    currentHealth: 80,
    attackFocus: 0,
    healthFocus: 0,
    upgradePoints: 0,
    color: null,
    ownedWeapons: [],
    equippedWeapon: null,
    victories: [],
    lastMessage: "先完成第一单元，让神秘的星芒蛋孵出你的专属艾比吧！",
  };
}

function grantAbbyStarlight(abby, amount) {
  const reward = Math.max(0, Math.floor(Number(amount) || 0));
  if (!reward) return 0;
  abby.xp += reward;
  abby.totalStarlight += reward;
  abby.energy += reward;
  let levelsGained = 0;
  while (abby.level < 30 && abby.xp >= getAbbyXpRequired(abby.level)) {
    abby.xp -= getAbbyXpRequired(abby.level);
    abby.level += 1;
    abby.attack += 3;
    abby.maxHealth += 12;
    abby.spiritPower += 2;
    abby.currentHealth = abby.maxHealth;
    abby.upgradePoints += 1;
    levelsGained += 1;
  }
  return levelsGained;
}

function normalizeAbbyState(savedAbby, legacyStars = 0, completedUnitCount = 0) {
  const fresh = createDefaultAbby();
  if (!savedAbby || typeof savedAbby !== "object") {
    grantAbbyStarlight(fresh, Math.min(240, Math.max(0, Number(legacyStars) || 0) * 2));
    fresh.lastMessage = legacyStars
      ? "以前收集的星芒已经变成艾比的成长能量啦！"
      : fresh.lastMessage;
    fresh.bond = Math.max(0, Math.floor(Number(legacyStars) || 0));
    if (completedUnitCount > 0) {
      fresh.color = getInitialAbbyColor(fresh.totalStarlight + completedUnitCount);
    }
    return fresh;
  }
  const level = Math.min(30, Math.max(1, Math.floor(Number(savedAbby.level) || 1)));
  const attackFocus = Math.max(0, Math.floor(Number(savedAbby.attackFocus) || 0));
  const healthFocus = Math.max(0, Math.floor(Number(savedAbby.healthFocus) || 0));
  const baseAttack = 12 + (level - 1) * 3 + attackFocus * 4;
  const baseHealth = 80 + (level - 1) * 12 + healthFocus * 18;
  const baseSpirit = 8 + (level - 1) * 2 + completedUnitCount * 3;
  const validVictoryIds = new Set(abbyGuardianCatalog.map((guardian) => guardian.id));
  const validColorIds = new Set(abbyColorCatalog.map((color) => color.id));
  const validWeaponIds = new Set(abbyWeaponCatalog.map((weapon) => weapon.id));
  const savedColor = validColorIds.has(savedAbby.color) ? savedAbby.color : null;
  const ownedWeapons = Array.from(
    new Set(
      (Array.isArray(savedAbby.ownedWeapons) ? savedAbby.ownedWeapons : []).filter((id) =>
        validWeaponIds.has(id),
      ),
    ),
  );
  const equippedWeapon = ownedWeapons.includes(savedAbby.equippedWeapon)
    ? savedAbby.equippedWeapon
    : null;
  const totalStarlight = Math.max(0, Math.floor(Number(savedAbby.totalStarlight) || 0));
  return {
    ...fresh,
    level,
    xp: Math.max(0, Math.floor(Number(savedAbby.xp) || 0)),
    totalStarlight,
    energy: Math.max(totalStarlight, Math.floor(Number(savedAbby.energy) || 0)),
    attack: Math.max(baseAttack, Math.floor(Number(savedAbby.attack) || 0)),
    bond: Math.max(
      Math.floor(Number(legacyStars) || 0),
      Math.floor(Number(savedAbby.bond) || 0),
    ),
    spiritPower: Math.max(baseSpirit, Math.floor(Number(savedAbby.spiritPower) || 0)),
    maxHealth: Math.max(baseHealth, Math.floor(Number(savedAbby.maxHealth) || 0)),
    currentHealth: Math.min(
      Math.max(baseHealth, Math.floor(Number(savedAbby.maxHealth) || 0)),
      Math.max(1, Math.floor(Number(savedAbby.currentHealth) || baseHealth)),
    ),
    attackFocus,
    healthFocus,
    upgradePoints: Math.max(0, Math.floor(Number(savedAbby.upgradePoints) || 0)),
    color: completedUnitCount > 0
      ? savedColor || getInitialAbbyColor(totalStarlight + level + completedUnitCount)
      : null,
    ownedWeapons,
    equippedWeapon,
    victories: Array.from(
      new Set((savedAbby.victories || []).filter((id) => validVictoryIds.has(id))),
    ),
    lastMessage: String(savedAbby.lastMessage || fresh.lastMessage).slice(0, 120),
  };
}

function createDefaultHome() {
  return {
    houseLevel: 0,
    selectedTheme: "fairytale",
    selectedRoom: "bedroom",
    themeProgress: Object.fromEntries(interiorThemeCatalog.map((theme) => [theme.id, 0])),
    rooms: Object.fromEntries(
      homeRoomCatalog.map((room) => [room.id, { owned: [], placed: [], positions: {}, completed: false }]),
    ),
    yard: {
      owned: [],
      placed: [],
      flowerPlots: courtyardFlowerCatalog.map(() => 0),
      flowersHarvested: 0,
    },
    vehicleLevel: 0,
  };
}

function createDefaultGarden() {
  return {
    economyVersion: 4,
    coins: 0,
    ownedOutfits: ["starter"],
    equippedOutfit: "starter",
    grandPrizeClaimed: false,
    home: createDefaultHome(),
    abby: createDefaultAbby(),
  };
}

function createDefaultNeighborhood() {
  return {
    token: "",
    code: "",
    memberId: "",
    memberName: "小冒险家",
  };
}

const defaultState = {
  playerName: "小麦芽",
  totalStars: 0,
  completedStages: [],
  stageScores: {},
  soundOn: true,
  voiceOn: true,
  voiceStyle: "adventure",
  questionMastery: {},
  savedSessions: {},
  garden: null,
  neighborhood: null,
};

function createDefaultState() {
  return {
    ...defaultState,
    completedStages: [],
    stageScores: {},
    questionMastery: {},
    savedSessions: {},
    garden: createDefaultGarden(),
    neighborhood: createDefaultNeighborhood(),
  };
}

function createManorTestState(savedState) {
  const testState = savedState || createDefaultState();
  testState.completedStages = allStages.map((stage) => stage.id);
  testState.questionMastery = Object.fromEntries(
    allStages.flatMap((stage) => stage.questions.map((question) => [question.id, true])),
  );
  testState.savedSessions = {};
  testState.garden ||= createDefaultGarden();
  testState.garden.coins = Math.max(999, Number(testState.garden.coins) || 0);
  testState.garden.grandPrizeClaimed = true;
  testState.garden.ownedOutfits = Array.from(
    new Set([...(testState.garden.ownedOutfits || []), "starter", "scholar-crown"]),
  );
  testState.garden.home ||= createDefaultHome();
  testState.garden.home.houseLevel = homeTierCatalog.length - 1;
  testState.garden.home.vehicleLevel = vehicleCatalog.length - 1;
  testState.garden.abby = normalizeAbbyState(testState.garden.abby, testState.totalStars, 8);
  if (testState.garden.abby.level < 15) {
    grantAbbyStarlight(testState.garden.abby, 1400);
  }
  if (testState.garden.abby.upgradePoints > 1) {
    const autoUpgradeCount = testState.garden.abby.upgradePoints - 1;
    const attackUpgrades = Math.ceil(autoUpgradeCount / 2);
    const healthUpgrades = Math.floor(autoUpgradeCount / 2);
    testState.garden.abby.attackFocus += attackUpgrades;
    testState.garden.abby.attack += attackUpgrades * 4;
    testState.garden.abby.healthFocus += healthUpgrades;
    testState.garden.abby.maxHealth += healthUpgrades * 18;
    testState.garden.abby.currentHealth = testState.garden.abby.maxHealth;
    testState.garden.abby.upgradePoints = 1;
  }
  testState.garden.abby.lastMessage = "测试版已开放八座单元岛，可以自由体验艾比守关战斗。";
  return testState;
}

let state = MANOR_TEST_MODE ? createManorTestState(loadState()) : loadState();
let session = null;
let selectedChoice = null;
let selectedChoices = new Set();
let matchingState = null;
let toastTimer = null;
let mascotGreetingTimer = null;
let audioContext = null;
let musicTimer = null;
let musicSectionIndex = 0;
let activeSpeechAudio = null;
let activeSpeechController = null;
let activeSpeechUtterance = null;
let neighborhoodTimer = null;
let neighborhoodSyncTimer = null;
let neighborhoodRemote = null;
let neighborhoodSyncing = false;
let selectedFurniture = null;
let furnitureDragState = null;
let selectedAbbyGuardianId = abbyGuardianCatalog[0].id;
let abbyBattleInProgress = false;
const speechAudioCache = new Map();
const activeMusicOscillators = new Set();

const musicTrack = {
  name: "佩奇晴天冒险曲",
  bpm: 134,
  sections: [
    [
      659, 784, 880, 784, 659, 587, 523, 587, 659, 784, 1047, 988, 880, 784, 659, 523, 587, 659,
      784, 659, 587, 523, 587, 659, 784, 880, 784, 659, 587, 659, 523, 0,
    ],
    [
      784, 880, 1047, 880, 784, 659, 587, 659, 784, 988, 1047, 1175, 1047, 988, 880, 784, 659, 784,
      880, 784, 659, 587, 523, 659, 587, 659, 784, 880, 784, 659, 523, 0,
    ],
  ],
  chords: [
    [262, 330, 392],
    [196, 247, 294],
    [220, 262, 330],
    [175, 220, 262],
  ],
};
const musicStepSeconds = 60 / musicTrack.bpm / 2;
const musicPhraseInterval = musicTrack.sections[0].length * musicStepSeconds * 1000 + 180;

const elements = Object.fromEntries(
  [
    "introScreen",
    "mapScreen",
    "playScreen",
    "resultScreen",
    "nameForm",
    "playerName",
    "startButtonText",
    "brandButton",
    "friendInviteButton",
    "friendInviteButtonText",
    "soundButton",
    "soundIcon",
    "voiceButton",
    "voiceIcon",
    "profileButton",
    "avatarText",
    "globalStars",
    "gardenCoins",
    "gardenButton",
    "mapPlayerName",
    "completedCount",
    "mapProgressBar",
    "stageNodes",
    "finalStageNodes",
    "finalPrizeStatus",
    "grandPrizeCard",
    "coverageMastered",
    "coverageQuestionCount",
    "coverageItemCount",
    "coveragePercent",
    "openGardenButton",
    "gardenScreen",
    "backFromGardenButton",
    "gardenCoinCount",
    "homeOverallProgress",
    "abbyLevelBadge",
    "abbyHeroModel",
    "abbyHeroImage",
    "abbyEquippedWeaponImage",
    "abbySoulRings",
    "abbyEvolutionName",
    "abbyHeroName",
    "abbyColorName",
    "abbyColorLock",
    "abbyColorPicker",
    "abbyXpText",
    "abbyXpBar",
    "abbyXpHint",
    "abbyEnergyValue",
    "abbyAttackValue",
    "abbyAttackBonus",
    "abbyBondValue",
    "abbySpiritValue",
    "abbySpiritBonus",
    "abbyUpgradeChoice",
    "abbyAttackUpgradeButton",
    "abbyHealthUpgradeButton",
    "abbyGameMessage",
    "abbyVictoryCount",
    "abbyGrowthRoad",
    "abbyEquippedWeaponName",
    "abbyWeaponShop",
    "abbyGuardianRoad",
    "abbyBattleArena",
    "abbyBattlePlayerImage",
    "abbyBattleWeaponImage",
    "abbyPlayerHpBar",
    "abbyPlayerHpText",
    "abbyGuardianName",
    "abbyGuardianModel",
    "abbyGuardianHpBar",
    "abbyGuardianHpText",
    "abbyBattleKicker",
    "abbyBattleTitle",
    "abbyBattleLog",
    "abbyBattleButton",
    "gardenCharacter",
    "gardenAvatar",
    "gardenOutfitLabel",
    "homeTierBadge",
    "homeRewardRoad",
    "homePreviewTitle",
    "homeNextReward",
    "homeScene",
    "estateRoomProgress",
    "decoratedRoomCount",
    "decoratedRoomDots",
    "enterHomeRoomButton",
    "homeVehicle",
    "homeVehicleIcon",
    "homeVehicleName",
    "homeLockNote",
    "homeMessage",
    "homeDecorationTitle",
    "homeDecorationCount",
    "closeRoomBuilderButton",
    "homeRoomTabs",
    "homeRoom",
    "homeRoomFurnishings",
    "homeRoomEmptyNote",
    "roomPlacementHint",
    "furnitureEditToolbar",
    "selectedFurnitureName",
    "shrinkFurnitureButton",
    "growFurnitureButton",
    "rotateFurnitureButton",
    "flipFurnitureButton",
    "storeFurnitureButton",
    "finishFurnitureButton",
    "homeThemeTabs",
    "homeThemeIcon",
    "homeThemeSubtitle",
    "homeThemeName",
    "homeThemeProgressBar",
    "homeThemeProgressText",
    "homeFurnitureShop",
    "nextRoomButton",
    "yardDecorLayer",
    "yardDecorationCount",
    "yardPreview",
    "yardPreviewItems",
    "yardEmptyNote",
    "flowerPlantingPanel",
    "flowerGardenStatus",
    "flowerPlotGrid",
    "yardShopGrid",
    "houseUpgradeIcon",
    "houseUpgradeName",
    "houseUpgradeDescription",
    "houseUpgradeButton",
    "vehicleRoad",
    "vehicleShowroom",
    "vehicleUpgradeIcon",
    "vehicleUpgradeName",
    "vehicleUpgradeDescription",
    "vehicleUpgradeButton",
    "neighborEstateCard",
    "neighborStatus",
    "neighborSetup",
    "neighborNameInput",
    "neighborInviteInput",
    "createNeighborButton",
    "joinNeighborButton",
    "neighborConnected",
    "neighborInviteCode",
    "copyInviteButton",
    "refreshNeighborButton",
    "neighborCombinedPoints",
    "neighborSharedName",
    "neighborSharedProgress",
    "neighborSharedNext",
    "neighborHouses",
    "neighborRewardRoad",
    "neighborMessage",
    "visitDialog",
    "closeVisitButton",
    "visitFriendName",
    "visitHomeScene",
    "visitHouseIcon",
    "visitVehicleIcon",
    "visitHomeName",
    "visitInteriorProgress",
    "visitHomeStylePoints",
    "visitFurnitureList",
    "visitReturnButton",
    "backToMapButton",
    "stageEmoji",
    "stageKicker",
    "stageName",
    "saveProgressButton",
    "hintButton",
    "hintCount",
    "questProgressBar",
    "questCounter",
    "questionCard",
    "typeBadge",
    "comboBadge",
    "readQuestionButton",
    "sourceLabel",
    "questionTitle",
    "promptBox",
    "answerArea",
    "feedback",
    "hintPanel",
    "skipButton",
    "checkButton",
    "nextButton",
    "companionText",
    "resultSeal",
    "resultEyebrow",
    "resultTitle",
    "resultMessage",
    "earnedStars",
    "resultStars",
    "resultCoins",
    "resultCombo",
    "resultQuestions",
    "badgeUnlock",
    "badgeName",
    "replayButton",
    "continueButton",
    "toast",
    "confettiLayer",
    "profileDialog",
    "closeProfileButton",
    "profileAvatar",
    "profileName",
    "profileStars",
    "profileCoins",
    "profileStages",
    "profileBadges",
    "voiceStyleSelect",
    "voicePreviewButton",
    "voiceStatus",
    "resetButton",
  ].map((id) => [id, document.getElementById(id)]),
);

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const fresh = createDefaultState();
    if (!saved) return fresh;
    const validStageIds = new Set(allStages.map((stage) => stage.id));
    const questionMastery = Object.fromEntries(
      Object.entries(saved.questionMastery || {}).filter(([id, mastered]) =>
        allStages.some((stage) =>
          stage.questions.some((question) => question.id === id && mastered),
        ),
      ),
    );
    const completedStages = Array.from(new Set(saved.completedStages || [])).filter((stageId) => {
      const stage = allStages.find((item) => item.id === stageId);
      return stage && stage.questions.every((question) => questionMastery[question.id] === true);
    });
    const garden = normalizeGardenState(saved.garden, saved.totalStars, completedStages);
    return {
      ...fresh,
      ...saved,
      playerName: "小麦芽",
      voiceStyle: Object.hasOwn(voiceStyles, saved.voiceStyle)
        ? saved.voiceStyle
        : fresh.voiceStyle,
      completedStages,
      stageScores: Object.fromEntries(
        Object.entries(saved.stageScores || {}).filter(([id]) => validStageIds.has(id)),
      ),
      questionMastery,
      savedSessions: normalizeSavedSessions(saved.savedSessions),
      garden,
      neighborhood: normalizeNeighborhoodState(saved.neighborhood),
    };
  } catch {
    return createDefaultState();
  }
}

function normalizeNeighborhoodState(savedNeighborhood) {
  const fresh = createDefaultNeighborhood();
  if (!savedNeighborhood || typeof savedNeighborhood !== "object") return fresh;
  const code = String(savedNeighborhood.code || "")
    .toUpperCase()
    .replace(/[^A-Z2-9]/g, "")
    .slice(0, 6);
  const token = String(savedNeighborhood.token || "")
    .trim()
    .slice(0, 128);
  const memberId = String(savedNeighborhood.memberId || "")
    .trim()
    .slice(0, 64);
  const legacyMemberName =
    savedNeighborhood.memberName === "\u5c0f\u82b1\u751f"
      ? "小冒险家"
      : savedNeighborhood.memberName;
  const memberName = String(legacyMemberName || "小冒险家")
    .replace(/[<>\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 12);
  if (code.length !== 6 || token.length < 24 || !memberId) return fresh;
  return { code, token, memberId, memberName: memberName || fresh.memberName };
}

function normalizeSavedSessions(savedSessions) {
  if (!savedSessions || typeof savedSessions !== "object") return {};
  const normalized = {};
  for (const stage of allStages) {
    const saved = savedSessions[stage.id];
    if (!saved || !Array.isArray(saved.questionIds)) continue;
    const validQuestionIds = new Set(stage.questions.map((question) => question.id));
    const questionIds = Array.from(
      new Set(saved.questionIds.filter((questionId) => validQuestionIds.has(questionId))),
    );
    if (!questionIds.length) continue;
    const questionIndex = Math.max(
      0,
      Math.min(Number(saved.questionIndex) || 0, questionIds.length),
    );
    normalized[stage.id] = {
      version: 1,
      stageId: stage.id,
      questionIds,
      questionIndex,
      currentQuestionId: validQuestionIds.has(saved.currentQuestionId)
        ? saved.currentQuestionId
        : questionIds[questionIndex] || null,
      score: Math.max(0, Number(saved.score) || 0),
      combo: Math.max(0, Number(saved.combo) || 0),
      bestCombo: Math.max(0, Number(saved.bestCombo) || 0),
      newMastered: Math.max(0, Number(saved.newMastered) || 0),
      coinsEarned: Math.max(0, Number(saved.coinsEarned) || 0),
      hints: Math.max(0, Number(saved.hints) || 0),
      savedAt: Number(saved.savedAt) || Date.now(),
    };
  }
  return normalized;
}

function normalizeGardenState(savedGarden, legacyStars = 0, completedStages = []) {
  const fresh = createDefaultGarden();
  const completedUnitCount = stages.filter((stage) => completedStages.includes(stage.id)).length;
  if (!savedGarden) {
    fresh.coins = Math.max(0, Number(legacyStars) || 0);
    fresh.abby = normalizeAbbyState(null, legacyStars, completedUnitCount);
    return fresh;
  }
  const legacyFurnitureCount = new Set(
    (savedGarden.home?.ownedFurniture || []).filter((itemId) =>
      legacyFurnitureIds.includes(itemId),
    ),
  ).size;
  const savedProgress = savedGarden.home?.themeProgress || {};
  const themeProgress = Object.fromEntries(
    interiorThemeCatalog.map((theme) => [
      theme.id,
      Math.min(theme.upgrades.length, Math.max(0, Number(savedProgress[theme.id]) || 0)),
    ]),
  );
  if (!Object.keys(savedProgress).length && legacyFurnitureCount) {
    themeProgress.fairytale = Math.min(6, legacyFurnitureCount);
    themeProgress.french = Math.max(0, legacyFurnitureCount - 6);
  }
  const validThemeIds = new Set(interiorThemeCatalog.map((theme) => theme.id));
  const selectedTheme = validThemeIds.has(savedGarden.home?.selectedTheme)
    ? savedGarden.home.selectedTheme
    : "fairytale";
  const validRoomIds = new Set(homeRoomCatalog.map((room) => room.id));
  const selectedRoom = validRoomIds.has(savedGarden.home?.selectedRoom)
    ? savedGarden.home.selectedRoom
    : "bedroom";
  const rooms = Object.fromEntries(
    homeRoomCatalog.map((room) => {
      const validItemIds = new Set(room.items.map((item) => item.id));
      const savedRoom = savedGarden.home?.rooms?.[room.id];
      const normalizeRoomItemId = (itemId) => legacyRoomItemAliases[room.id]?.[itemId] || itemId;
      const owned = Array.from(
        new Set(
          (savedRoom?.owned || [])
            .map(normalizeRoomItemId)
            .filter((itemId) => validItemIds.has(itemId)),
        ),
      );
      const savedPlaced = FIXED_FURNITURE_LAYOUT
        ? owned
        : Array.isArray(savedRoom?.placed) ? savedRoom.placed : owned;
      const placed = Array.from(
        new Set(
          savedPlaced
            .map(normalizeRoomItemId)
            .filter((itemId) => validItemIds.has(itemId) && owned.includes(itemId)),
        ),
      );
      const positions = Object.fromEntries(
        placed.map((itemId) => {
          const roomItem = room.items.find((item) => item.id === itemId);
          return [
            itemId,
            normalizeFurniturePosition(
              roomItem,
              FIXED_FURNITURE_LAYOUT ? roomItem?.defaultPosition : savedRoom?.positions?.[itemId],
            ),
          ];
        }),
      );
      const allPurchasedAndPlaced = getRequiredRoomItems(room).every(
        (item) => owned.includes(item.id) && placed.includes(item.id),
      );
      return [
        room.id,
        {
          owned,
          placed,
          positions,
          // 房间拆分规则升级后，只按当前六件独立家具判断完成度。
          // 旧版本里铺过壁纸或放过贴图，不再把新精装空房误判成已完成。
          completed: allPurchasedAndPlaced,
        },
      ];
    }),
  );
  const hasModernRoomSave = homeRoomCatalog.some(
    (room) => Array.isArray(savedGarden.home?.rooms?.[room.id]?.owned),
  );
  if (!hasModernRoomSave) {
    const legacyUpgradeCount = Math.min(
      homeRoomCatalog.reduce((total, room) => total + getRequiredRoomItems(room).length, 0),
      Object.values(themeProgress).reduce((total, progress) => total + progress, 0),
    );
    const migrationOrder = [];
    const longestRoom = Math.max(...homeRoomCatalog.map((room) => getRequiredRoomItems(room).length));
    for (let itemIndex = 0; itemIndex < longestRoom; itemIndex += 1) {
      homeRoomCatalog.forEach((room) => {
        const requiredItem = getRequiredRoomItems(room)[itemIndex];
        if (requiredItem) migrationOrder.push([room.id, requiredItem.id]);
      });
    }
    migrationOrder.slice(0, legacyUpgradeCount).forEach(([roomId, itemId]) => {
      rooms[roomId].owned.push(itemId);
      rooms[roomId].placed.push(itemId);
      rooms[roomId].positions[itemId] = normalizeFurniturePosition(getRoomItem(roomId, itemId));
    });
  }
  homeRoomCatalog.forEach((room) => {
    const roomState = rooms[room.id];
    roomState.completed ||= getRequiredRoomItems(room).every(
      (item) => roomState.owned.includes(item.id) && roomState.placed.includes(item.id),
    );
  });
  const validYardItemIds = new Set(yardDecorationCatalog.map((item) => item.id));
  const yardOwned = Array.from(
    new Set((savedGarden.home?.yard?.owned || []).filter((itemId) => validYardItemIds.has(itemId))),
  );
  const yardPlaced = Array.from(
    new Set(
      (savedGarden.home?.yard?.placed || yardOwned).filter((itemId) => yardOwned.includes(itemId)),
    ),
  );
  const savedFlowerPlots = savedGarden.home?.yard?.flowerPlots || [];
  const flowerPlots = courtyardFlowerCatalog.map((_, index) =>
    Math.min(3, Math.max(0, Number(savedFlowerPlots[index]) || 0)),
  );
  const flowersHarvested = Math.max(
    0,
    Number(savedGarden.home?.yard?.flowersHarvested) || 0,
  );
  const legacyHouseLevel = Math.min(4, completedUnitCount);
  const houseLevel = Math.min(
    homeTierCatalog.length - 1,
    Math.max(0, Number(savedGarden.home?.houseLevel ?? legacyHouseLevel) || 0),
  );
  const vehicleLevel = Math.min(
    vehicleCatalog.length - 1,
    Math.max(0, Number(savedGarden.home?.vehicleLevel) || 0),
  );
  const validOutfitIds = new Set(outfitCatalog.map((outfit) => outfit.id));
  const ownedOutfits = Array.from(
    new Set(
      ["starter", ...(savedGarden.ownedOutfits || [])].filter((outfitId) =>
        validOutfitIds.has(outfitId),
      ),
    ),
  );
  const equippedOutfit = ownedOutfits.includes(savedGarden.equippedOutfit)
    ? savedGarden.equippedOutfit
    : "starter";

  let legacyRefund = 0;
  if (Number(savedGarden.economyVersion) < 2) {
    const seedRefundPrices = { sunflower: 2, camellia: 4, osmanthus: 6 };
    const flowerRefundPrices = { sunflower: 5, camellia: 10, osmanthus: 16 };
    legacyRefund += Object.entries(seedRefundPrices).reduce(
      (total, [seedId, price]) =>
        total + Math.max(0, Number(savedGarden.seeds?.[seedId]) || 0) * price,
      0,
    );
    legacyRefund += Object.entries(flowerRefundPrices).reduce(
      (total, [seedId, price]) =>
        total + Math.max(0, Number(savedGarden.flowers?.[seedId]) || 0) * price,
      0,
    );
    [0, 12, 26, 45].forEach((price, index) => {
      if (index > 0 && savedGarden.plots?.[index]?.unlocked) legacyRefund += price;
    });
  }
  return {
    ...fresh,
    coins: Math.max(0, Number(savedGarden.coins) || 0) + legacyRefund,
    ownedOutfits,
    equippedOutfit,
    grandPrizeClaimed: Boolean(savedGarden.grandPrizeClaimed),
    abby: normalizeAbbyState(savedGarden.abby, legacyStars, completedUnitCount),
    home: {
      houseLevel,
      selectedTheme,
      selectedRoom,
      themeProgress,
      rooms,
      yard: { owned: yardOwned, placed: yardPlaced, flowerPlots, flowersHarvested },
      vehicleLevel,
    },
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateGlobalUi();
  scheduleNeighborhoodSync();
}

function showScreen(screenId) {
  for (const screen of document.querySelectorAll(".screen")) {
    screen.classList.toggle("is-active", screen.id === screenId);
  }
  document.body.classList.toggle("is-garden-mode", screenId === "gardenScreen");
  if (screenId !== "gardenScreen") document.body.classList.remove("is-room-builder-mode");
  document.body.dataset.activeScreen = screenId;
  document.getElementById(screenId)?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const mascotGreetings = [
  "你好呀！我是小猪佩奇，今天也一起变厉害吧！",
  "嘿！被你发现啦，我给你扭一个！",
  "准备好了吗？下一座单元岛等我们去点亮！",
  "你一来，我的冒险能量就满格啦！",
  "击个掌！认真闯关，也要记得开心呀！",
];
let mascotGreetingIndex = 0;

function playDoubaoMascotGreeting(greeting) {
  if (!state.voiceOn) return;
  stopSpeech();
  speakText(greeting, { style: "celebrate" }).then((spoken) => {
    if (!spoken && state.voiceOn) showToast("豆包语音正在连接，请再点一次小猪佩奇");
  });
}

function greetWithMascot(button) {
  const greetingIndex = mascotGreetingIndex % mascotGreetings.length;
  const greeting = mascotGreetings[greetingIndex];
  mascotGreetingIndex += 1;

  document.querySelectorAll("[data-mascot-speech]").forEach((bubble) => {
    bubble.textContent = greeting;
  });
  document.querySelectorAll("[data-mascot-greeter]").forEach((mascot) => {
    mascot.classList.remove("is-greeting");
  });

  void button.offsetWidth;
  button.classList.add("is-greeting");
  window.clearTimeout(mascotGreetingTimer);
  mascotGreetingTimer = window.setTimeout(() => button.classList.remove("is-greeting"), 1800);

  playTone("score");
  showToast(greeting);
  playDoubaoMascotGreeting(greeting);
}

function normalizeAnswer(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[\s，。、“”‘’；;、！？!?：:（）()·]/g, "");
}

function getMasteredQuestionCount(stage) {
  return stage.questions.filter((question) => state.questionMastery[question.id] === true).length;
}

function isStageFullyMastered(stage) {
  return getMasteredQuestionCount(stage) === stage.questions.length;
}

function getHomeTier() {
  const completedUnits = getCompletedUnitCount();
  const hasHouse = completedUnits > 0
    || Math.max(0, Number(state.garden.home.houseLevel) || 0) > 0;
  if (!hasHouse) return 0;
  if (completedUnits >= 8) return 5;
  if (completedUnits >= 5) return 4;
  if (completedUnits >= 4) return 3;
  if (completedUnits >= 2) return 2;
  return 1;
}

function isHomeRoomComplete(room, home = state.garden.home) {
  const roomState = home.rooms?.[room.id];
  return Boolean(roomState?.completed) || getRequiredRoomItems(room).every(
    (item) => roomState?.owned?.includes(item.id) && roomState?.placed?.includes(item.id),
  );
}

function getDecoratedHomeRoomCount(home = state.garden.home) {
  return homeRoomCatalog.filter((room) => isHomeRoomComplete(room, home)).length;
}

function getCompletedHomeRoomCount(home = state.garden.home) {
  let completed = 0;
  for (const room of homeRoomCatalog) {
    if (!isHomeRoomComplete(room, home)) break;
    completed += 1;
  }
  return completed;
}

function getUnlockedHomeRoomIndex(home = state.garden.home) {
  if (MANOR_TEST_MODE) return homeRoomCatalog.length - 1;
  const completedUnits = getCompletedUnitCount();
  if (completedUnits === 0) return -1;
  const unitGateIndex = completedUnits - 1;
  const furnishedGateIndex = getCompletedHomeRoomCount(home);
  return Math.min(homeRoomCatalog.length - 1, unitGateIndex, furnishedGateIndex);
}

function getCompletedFinalChallengeCount() {
  return finalExamStages.filter(isStageFullyMastered).length;
}

function areFinalChallengesComplete() {
  return getCompletedFinalChallengeCount() === finalExamStages.length;
}

const neighborhoodRewards = [
  { level: 1, threshold: 30, name: "友谊花径", icon: "🌸" },
  { level: 2, threshold: 80, name: "双人秋千", icon: "🎠" },
  { level: 3, threshold: 160, name: "花园喷泉", icon: "⛲" },
  { level: 4, threshold: 260, name: "彩虹凉亭", icon: "🌈" },
];

function getOwnedRoomDecorationIds(home = state.garden.home) {
  return homeRoomCatalog.flatMap((room) =>
    (home.rooms?.[room.id]?.owned || []).map((itemId) => `${room.id}-${itemId}`),
  );
}

function getOwnedYardDecorationIds(home = state.garden.home) {
  return (home.yard?.owned || []).map((itemId) => `yard-${itemId}`);
}

function getHomeDecorationCount(home = state.garden.home) {
  return getOwnedRoomDecorationIds(home).length + getOwnedYardDecorationIds(home).length;
}

function getSharedInteriorProgress(home = state.garden.home) {
  const progress = Object.fromEntries(interiorThemeCatalog.map((theme) => [theme.id, 0]));
  progress[home.selectedTheme] = Math.min(
    6,
    Math.ceil(getOwnedRoomDecorationIds(home).length / homeRoomCatalog.length),
  );
  return progress;
}

function getNeighborhoodSnapshot() {
  const interiorProgress = getSharedInteriorProgress();
  const ownedFurniture = [
    ...getOwnedRoomDecorationIds(),
    ...getOwnedYardDecorationIds(),
  ];
  return {
    houseTier: getHomeTier(),
    interiorProgress,
    selectedTheme: state.garden.home.selectedTheme,
    interiorUpgradeCount: ownedFurniture.length,
    ownedFurniture,
    vehicleLevel: state.garden.home.vehicleLevel,
  };
}

function getHomeStylePoints(snapshot) {
  const interiorUpgradeCount = Math.max(
    0,
    Number(snapshot?.interiorUpgradeCount) || snapshot?.ownedFurniture?.length || 0,
  );
  return (
    Math.max(0, Number(snapshot?.houseTier) || 0) * 20 +
    Math.max(0, Number(snapshot?.vehicleLevel) || 0) * 10 +
    interiorUpgradeCount * 3
  );
}

function neighborhoodErrorMessage(code) {
  return (
    {
      invite_not_found: "没有找到这个邀请码，请和闺蜜核对一下。",
      neighborhood_full: "这个小院已经住满两位小朋友啦。",
      invalid_member_token: "这台设备的邻居凭证已经失效，请创建一个新的邀请码。",
      name_required: "先给自己填一个小名吧。",
      invalid_invite_code: "邀请码是 6 位字母或数字，请重新检查。",
      too_many_requests: "操作有点快，休息一会儿再试吧。",
      origin_not_allowed: "当前页面不能连接闺蜜小院。",
    }[code] || "闺蜜小院暂时没有响应，请稍后再试。"
  );
}

async function neighborhoodRequest(path, payload) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  let body = {};
  try {
    body = await response.json();
  } catch {
    // A friendly generic message is shown below when the server did not return JSON.
  }
  if (!response.ok) {
    const error = new Error(body.error || "request_failed");
    error.code = body.error || "request_failed";
    throw error;
  }
  return body;
}

function setNeighborhoodBusy(busy, message = "") {
  elements.createNeighborButton.disabled = busy;
  elements.joinNeighborButton.disabled = busy;
  elements.refreshNeighborButton.disabled = busy;
  if (message) elements.neighborMessage.textContent = message;
}

function rememberNeighborhoodConnection(result, memberName) {
  state.neighborhood = {
    token: result.token,
    code: result.neighborhood.code,
    memberId: result.memberId,
    memberName,
  };
  neighborhoodRemote = result.neighborhood;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

async function createNeighborhood() {
  const name = elements.neighborNameInput.value.trim().slice(0, 12);
  if (!name) {
    showToast("先给自己填一个小名吧");
    elements.neighborNameInput.focus();
    return;
  }
  setNeighborhoodBusy(true, "正在准备两栋相邻的小屋…");
  try {
    const result = await neighborhoodRequest("/api/neighborhood/create", {
      name,
      snapshot: getNeighborhoodSnapshot(),
    });
    rememberNeighborhoodConnection(result, name);
    renderNeighborhood();
    showToast(`邀请码 ${result.neighborhood.code} 已创建`);
    playTone("complete");
    burstConfetti(18);
  } catch (error) {
    showToast(neighborhoodErrorMessage(error.code));
    elements.neighborMessage.textContent = neighborhoodErrorMessage(error.code);
  } finally {
    setNeighborhoodBusy(false);
  }
}

async function joinNeighborhood() {
  const name = elements.neighborNameInput.value.trim().slice(0, 12);
  const code = elements.neighborInviteInput.value
    .toUpperCase()
    .replace(/[^A-Z2-9]/g, "")
    .slice(0, 6);
  if (!name) {
    showToast("先给自己填一个小名吧");
    elements.neighborNameInput.focus();
    return;
  }
  if (code.length !== 6) {
    showToast("请输入完整的 6 位邀请码");
    elements.neighborInviteInput.focus();
    return;
  }
  setNeighborhoodBusy(true, "正在搬到闺蜜隔壁…");
  try {
    const result = await neighborhoodRequest("/api/neighborhood/join", {
      code,
      name,
      snapshot: getNeighborhoodSnapshot(),
    });
    rememberNeighborhoodConnection(result, name);
    renderNeighborhood();
    showToast("搬家成功，现在你们是邻居啦！");
    playTone("complete");
    burstConfetti(24);
  } catch (error) {
    showToast(neighborhoodErrorMessage(error.code));
    elements.neighborMessage.textContent = neighborhoodErrorMessage(error.code);
  } finally {
    setNeighborhoodBusy(false);
  }
}

function scheduleNeighborhoodSync() {
  if (!state?.neighborhood?.token) return;
  window.clearTimeout(neighborhoodSyncTimer);
  neighborhoodSyncTimer = window.setTimeout(() => syncNeighborhood({ silent: true }), 800);
}

async function syncNeighborhood({ silent = false } = {}) {
  if (!state.neighborhood.token || neighborhoodSyncing) return false;
  neighborhoodSyncing = true;
  if (!silent) setNeighborhoodBusy(true, "正在刷新闺蜜的小屋…");
  try {
    const result = await neighborhoodRequest("/api/neighborhood/sync", {
      token: state.neighborhood.token,
      name: state.neighborhood.memberName,
      snapshot: getNeighborhoodSnapshot(),
    });
    neighborhoodRemote = result.neighborhood;
    renderNeighborhood();
    if (!silent) showToast("闺蜜小院已刷新");
    return true;
  } catch (error) {
    elements.neighborMessage.textContent = neighborhoodErrorMessage(error.code);
    if (!silent) showToast(neighborhoodErrorMessage(error.code));
    return false;
  } finally {
    neighborhoodSyncing = false;
    if (!silent) setNeighborhoodBusy(false);
  }
}

function renderNeighborHouse(member, slotIndex) {
  const card = document.createElement("article");
  card.className = "neighbor-house-card";
  if (!member) {
    card.classList.add("is-waiting");
    const icon = document.createElement("span");
    icon.className = "neighbor-waiting-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "🎀";
    const title = document.createElement("strong");
    title.textContent = "等待小闺蜜入住";
    const copy = document.createElement("p");
    copy.textContent = "把上方邀请码发给她，就能住到隔壁。";
    card.append(icon, title, copy);
    return card;
  }

  const snapshot = member.snapshot;
  const tier = homeTierCatalog[snapshot.houseTier] || homeTierCatalog[0];
  const vehicle = vehicleCatalog[snapshot.vehicleLevel] || vehicleCatalog[0];
  const interiorUpgradeCount = Math.max(
    0,
    Number(snapshot.interiorUpgradeCount) || snapshot.ownedFurniture?.length || 0,
  );
  const selectedTheme =
    interiorThemeCatalog.find((theme) => theme.id === snapshot.selectedTheme) ||
    interiorThemeCatalog.find((theme) => theme.id === "fairytale");
  card.dataset.homeTier = String(snapshot.houseTier);
  if (member.isMe) card.classList.add("is-me");
  const badge = document.createElement("span");
  badge.className = "neighbor-owner-badge";
  badge.textContent = member.isMe ? "我的小屋" : "闺蜜的小屋";
  const scene = document.createElement("div");
  scene.className = "neighbor-mini-scene";
  scene.setAttribute("aria-hidden", "true");
  const house = document.createElement("span");
  house.className = "neighbor-mini-house";
  house.textContent = snapshot.houseTier ? tier.icon || "🏠" : "🏕️";
  const vehicleIcon = document.createElement("span");
  vehicleIcon.className = "neighbor-mini-vehicle";
  vehicleIcon.textContent = snapshot.houseTier ? vehicle.icon : "🛴";
  const flowers = document.createElement("span");
  flowers.className = "neighbor-mini-flowers";
  flowers.textContent = slotIndex === 0 ? "🌷🌼" : "🌸🌻";
  scene.append(house, vehicleIcon, flowers);
  const name = document.createElement("h4");
  name.textContent = member.name;
  const homeName = document.createElement("p");
  homeName.textContent = snapshot.houseTier ? tier.name : "还在准备第一套房屋";
  const stats = document.createElement("div");
  stats.className = "neighbor-house-stats";
  for (const text of [
    `${selectedTheme.icon} 家具与庭院 ${interiorUpgradeCount} 件`,
    `${vehicle.icon} ${snapshot.houseTier ? vehicle.name : "等待领取车辆"}`,
    `✨ 小屋装扮力 ${getHomeStylePoints(snapshot)} 点`,
    "🔒 答题进度仅保存在对方设备",
  ]) {
    const item = document.createElement("span");
    item.textContent = text;
    stats.append(item);
  }
  card.append(badge, scene, name, homeName, stats);
  if (!member.isMe) {
    const visitButton = document.createElement("button");
    visitButton.type = "button";
    visitButton.className = "neighbor-visit-button";
    visitButton.textContent = `去${member.name}家串门 →`;
    visitButton.addEventListener("click", () => openFriendVisit(member));
    card.append(visitButton);
  }
  return card;
}

function renderNeighborhood() {
  const connected = Boolean(state.neighborhood.token);
  elements.neighborSetup.hidden = connected;
  elements.neighborConnected.hidden = !connected;
  elements.neighborStatus.textContent = connected
    ? neighborhoodRemote?.memberCount === 2
      ? "闺蜜已入住"
      : "等待闺蜜入住"
    : "还没有邻居";
  elements.neighborStatus.classList.toggle("is-connected", connected);
  elements.neighborNameInput.value = state.neighborhood.memberName || "小冒险家";
  updateFriendInviteButton();
  if (!connected) return;

  elements.neighborInviteCode.textContent = state.neighborhood.code;
  elements.neighborHouses.replaceChildren();
  const members = neighborhoodRemote?.members || [];
  const ownMember = members.find((member) => member.isMe);
  const friendMember = members.find((member) => !member.isMe);
  elements.neighborHouses.append(
    renderNeighborHouse(ownMember || null, 0),
    renderNeighborHouse(friendMember || null, 1),
  );

  const shared = neighborhoodRemote?.shared || {
    combinedPoints: getHomeStylePoints(getNeighborhoodSnapshot()),
    level: 0,
    name: "正在连接闺蜜小院",
    nextName: "友谊花径",
    nextThreshold: 30,
  };
  elements.neighborCombinedPoints.textContent = shared.combinedPoints;
  elements.neighborSharedName.textContent = shared.name;
  const currentThreshold = neighborhoodRewards[shared.level - 1]?.threshold || 0;
  const nextThreshold = shared.nextThreshold;
  const progress = nextThreshold
    ? Math.max(
        0,
        Math.min(
          100,
          ((shared.combinedPoints - currentThreshold) / (nextThreshold - currentThreshold)) * 100,
        ),
      )
    : 100;
  elements.neighborSharedProgress.style.width = `${progress}%`;
  elements.neighborSharedNext.textContent = nextThreshold
    ? `再获得 ${Math.max(0, nextThreshold - shared.combinedPoints)} 点装扮值，解锁${shared.nextName}`
    : "共同建设奖励已经全部解锁啦！";

  elements.neighborRewardRoad.replaceChildren();
  for (const reward of neighborhoodRewards) {
    const unlocked = shared.combinedPoints >= reward.threshold;
    const item = document.createElement("div");
    item.className = `neighbor-reward-step${unlocked ? " is-unlocked" : ""}`;
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = unlocked ? reward.icon : "🔒";
    const copy = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = reward.name;
    const threshold = document.createElement("small");
    threshold.textContent = `${reward.threshold} 点装扮值`;
    copy.append(title, threshold);
    item.append(icon, copy);
    elements.neighborRewardRoad.append(item);
  }

  elements.neighborMessage.textContent =
    members.length === 2
      ? `${members.map((member) => member.name).join("和")}正在一起建设闺蜜小院。这里只同步小屋装扮，不上传答题记录。`
      : "把邀请码发给小闺蜜吧。她加入后，两栋小屋就会出现在这里。";
}

function updateFriendInviteButton() {
  const hasFriend = neighborhoodRemote?.memberCount === 2;
  elements.friendInviteButtonText.textContent = hasFriend
    ? "去闺蜜家串门"
    : state.neighborhood.token
      ? "把邀请码发给闺蜜"
      : "邀请闺蜜一起来当邻居";
  elements.friendInviteButton.classList.toggle("has-neighbor", hasFriend);
  elements.friendInviteButton.setAttribute(
    "aria-label",
    hasFriend ? "打开闺蜜邻居小院，去闺蜜家串门" : "邀请闺蜜一起来当邻居",
  );
}

function openNeighborhoodFromTop() {
  if (session && !session.finished && elements.playScreen.classList.contains("is-active")) {
    showToast("先点“保存并退出”，再邀请闺蜜，答题进度才不会丢");
    elements.saveProgressButton.focus();
    playTone("retry");
    return;
  }
  openGarden();
  elements.neighborEstateCard.scrollIntoView({ behavior: "smooth", block: "start" });
  if (!state.neighborhood.token) {
    elements.neighborNameInput.focus({ preventScroll: true });
    showToast("在这里创建邀请码，发给小闺蜜就可以啦");
  } else if (neighborhoodRemote?.memberCount === 2) {
    showToast("点闺蜜小屋下面的按钮，就可以去她家串门");
  } else {
    showToast("复制邀请码发给小闺蜜，等她搬到隔壁吧");
  }
}

function openFriendVisit(member) {
  if (!member || member.isMe) return;
  const snapshot = member.snapshot;
  const tier = homeTierCatalog[snapshot.houseTier] || homeTierCatalog[0];
  const vehicle = vehicleCatalog[snapshot.vehicleLevel] || vehicleCatalog[0];
  const selectedTheme =
    interiorThemeCatalog.find((theme) => theme.id === snapshot.selectedTheme) ||
    interiorThemeCatalog.find((theme) => theme.id === "fairytale");
  const selectedProgress = Math.min(
    selectedTheme.upgrades.length,
    Math.max(0, Number(snapshot.interiorProgress?.[selectedTheme.id]) || 0),
  );

  elements.visitFriendName.textContent = member.name;
  elements.visitHomeScene.dataset.homeTier = String(snapshot.houseTier);
  elements.visitHouseIcon.textContent = snapshot.houseTier ? tier.icon || "🏠" : "🏕️";
  elements.visitVehicleIcon.textContent = snapshot.houseTier ? vehicle.icon : "🛴";
  elements.visitHomeName.textContent = snapshot.houseTier ? tier.name : "正在准备第一套房屋";
  const interiorUpgradeCount = Math.max(
    0,
    Number(snapshot.interiorUpgradeCount) || snapshot.ownedFurniture?.length || 0,
  );
  elements.visitInteriorProgress.textContent = `${interiorUpgradeCount} 件`;
  elements.visitHomeStylePoints.textContent = `${getHomeStylePoints(snapshot)} 点`;
  elements.visitFurnitureList.replaceChildren();

  const modernDecorations = (snapshot.ownedFurniture || [])
    .map((itemId) => getSharedDecorationDescriptor(itemId, selectedTheme))
    .filter(Boolean);
  const completedUpgrades = selectedTheme.upgrades.slice(0, selectedProgress);
  const legacyFurnitureCount = snapshot.ownedFurniture?.length || 0;
  if (modernDecorations.length) {
    const title = document.createElement("p");
    title.className = "visit-furniture-empty";
    title.textContent = `${selectedTheme.icon} ${selectedTheme.name} · 全屋统一风格 · ${modernDecorations.length} 件收藏`;
    elements.visitFurnitureList.append(title);
    modernDecorations.forEach((decoration) => {
      const furnishing = document.createElement("span");
      furnishing.className = "visit-furniture-item";
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = decoration.icon;
      const name = document.createElement("strong");
      name.textContent = decoration.name;
      furnishing.append(icon, name);
      elements.visitFurnitureList.append(furnishing);
    });
  } else if (!completedUpgrades.length && !legacyFurnitureCount) {
    const empty = document.createElement("p");
    empty.className = "visit-furniture-empty";
    empty.textContent = snapshot.houseTier
      ? `她选中了“${selectedTheme.name}”，还在攒积分完成第一步设计。`
      : "她完成第一单元领取房屋后，就可以开始布置房间啦。";
    elements.visitFurnitureList.append(empty);
  } else {
    const title = document.createElement("p");
    title.className = "visit-furniture-empty";
    title.textContent = `${selectedTheme.icon} ${selectedTheme.name} · ${selectedProgress || legacyFurnitureCount} 级装修`;
    elements.visitFurnitureList.append(title);
    for (const item of completedUpgrades) {
      const furnishing = document.createElement("span");
      furnishing.className = "visit-furniture-item";
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = item.icon;
      const name = document.createElement("strong");
      name.textContent = item.name;
      furnishing.append(icon, name);
      elements.visitFurnitureList.append(furnishing);
    }
  }

  elements.visitDialog.showModal();
  playTone("open");
}

function getSharedDecorationDescriptor(itemId, theme) {
  if (String(itemId).startsWith("yard-")) {
    const yardItem = yardDecorationCatalog.find((item) => `yard-${item.id}` === itemId);
    return yardItem ? { icon: yardItem.icon, name: `庭院 · ${yardItem.name}` } : null;
  }
  const room = homeRoomCatalog.find((candidate) => String(itemId).startsWith(`${candidate.id}-`));
  if (!room) return null;
  const roomItem = room.items.find((item) => `${room.id}-${item.id}` === itemId);
  return roomItem
    ? { icon: roomItem.icon, name: `${room.name} · ${getThemedItemName(theme, roomItem)}` }
    : null;
}

function getHomeCompletionReward(stageIndex, isFirstFullCompletion) {
  if (!isFirstFullCompletion || stageIndex >= stages.length) return "";
  return [
    "第一只守护灵“花香绒灵”已经出现，快带艾比去挑战吧！",
    "第二只守护灵“山门团团”已经出现！",
    "第三只守护灵“云页书灵”已经出现！",
    "第四只守护灵“月桂飞羽”已经出现！",
    "第五只守护灵“彩墨小狮”已经出现！",
    "第六只守护灵“雪原角兽”已经出现！",
    "第七只守护灵“星河团龙”已经出现！",
    "八岛守护灵全部现身，向最终守望者出发吧！",
  ][stageIndex];
}

function selectStageQuestions(stage) {
  const unmastered = stage.questions.filter(
    (question) => state.questionMastery[question.id] !== true,
  );
  return unmastered.length ? unmastered : [...stage.questions];
}

function updateGlobalUi() {
  const name = "小猪佩奇";
  const allQuestions = stages.flatMap((stage) => stage.questions);
  const masteredQuestions = allQuestions.filter(
    (question) => state.questionMastery[question.id] === true,
  ).length;
  const visiblePendingCoins =
    session && !session.finished && elements.playScreen.classList.contains("is-active")
      ? session.pendingCoins
      : 0;
  // 顶部星芒继续沿用原答题系统的统计口径；艾比经验只在独立游戏区显示。
  elements.globalStars.textContent = state.totalStars;
  elements.gardenCoins.textContent = state.garden.coins + visiblePendingCoins;
  elements.avatarText.textContent = name;
  elements.profileName.textContent = name;
  elements.profileStars.textContent = state.totalStars;
  elements.profileCoins.textContent = state.garden.coins;
  elements.profileStages.textContent = state.completedStages.filter((stageId) =>
    unitStageIds.has(stageId),
  ).length;
  elements.profileBadges.textContent = state.completedStages.length;
  elements.coverageMastered.textContent = masteredQuestions;
  elements.coverageQuestionCount.textContent = allQuestions.length;
  elements.coverageItemCount.textContent = fullReviewBank.stats.coverageItems;
  elements.coveragePercent.textContent = `${Math.round((masteredQuestions / allQuestions.length) * 100)}%`;
  elements.soundIcon.textContent = state.soundOn ? "♪" : "×";
  elements.soundButton.setAttribute(
    "aria-label",
    state.soundOn ? "关闭音乐和音效" : "打开音乐和音效",
  );
  elements.soundButton.setAttribute("aria-pressed", String(state.soundOn));
  elements.voiceIcon.textContent = state.voiceOn ? "声" : "静";
  elements.voiceButton.setAttribute(
    "aria-label",
    state.voiceOn ? "关闭小猪佩奇语音" : "打开小猪佩奇语音",
  );
  elements.voiceButton.setAttribute("aria-pressed", String(state.voiceOn));
  elements.voiceStyleSelect.value = state.voiceStyle;
  elements.voiceStatus.textContent = `设备中文语音 · ${voiceStyles[state.voiceStyle].label}`;
  updateFriendInviteButton();
}

function renderMap() {
  const completed = stages.filter(isStageFullyMastered).length;
  elements.mapPlayerName.textContent = "小麦芽";
  elements.completedCount.textContent = completed;
  elements.mapProgressBar.style.width = `${(completed / stages.length) * 100}%`;
  elements.stageNodes.replaceChildren();

  stages.forEach((stage, index) => {
    const isComplete = isStageFullyMastered(stage);
    const isUnlocked = index === 0 || isStageFullyMastered(stages[index - 1]);
    const mastered = getMasteredQuestionCount(stage);
    const masteryText = `已掌握 ${mastered} / ${stage.questions.length}`;
    const savedSession = state.savedSessions[stage.id];
    const savedText = savedSession
      ? `已保存 ${Math.min(savedSession.questionIndex, savedSession.questionIds.length)} / ${savedSession.questionIds.length}，可继续`
      : null;
    const coverageItems = fullReviewBank.stats.byUnit[index].coverageItems;
    const node = document.createElement("button");
    node.type = "button";
    node.className = `stage-node${isComplete ? " is-complete" : ""}`;
    node.disabled = !isUnlocked;
    node.style.setProperty("--node-color", stage.color);
    node.setAttribute(
      "aria-label",
      `${stage.kicker} ${stage.name}，${stage.description}，${masteryText}，${isUnlocked ? (isComplete ? "已通关，可继续复习" : "已解锁") : "尚未解锁"}`,
    );
    node.innerHTML = `
      <span class="node-medallion" aria-hidden="true">${stage.emoji}</span>
      <span class="node-copy">
        <small>${stage.kicker}</small>
        <strong>${stage.name}</strong>
        <span>${coverageItems} 条资料考点 · ${stage.questions.length} 道题 · 可一次完成</span>
        <span>${isUnlocked ? savedText || masteryText : "上一岛全部掌握后开启"}</span>
      </span>
      ${isUnlocked ? "" : '<span class="node-lock" aria-hidden="true">🔒</span>'}
    `;
    node.addEventListener("click", () => startStage(index));
    elements.stageNodes.append(node);
  });

  renderFinalExamGate();

  updateGlobalUi();
}

function renderFinalExamGate() {
  elements.finalStageNodes.replaceChildren();
  const allUnitsMastered = stages.every(isStageFullyMastered);
  finalExamStages.forEach((stage, finalIndex) => {
    const isComplete = isStageFullyMastered(stage);
    const previousComplete =
      finalIndex === 0 ? allUnitsMastered : isStageFullyMastered(finalExamStages[finalIndex - 1]);
    const isUnlocked = previousComplete;
    const mastered = getMasteredQuestionCount(stage);
    const savedSession = state.savedSessions[stage.id];
    const stateText = isComplete
      ? "已通过，可再次挑战"
      : savedSession
        ? `已保存 ${Math.min(savedSession.questionIndex, savedSession.questionIds.length)} / ${savedSession.questionIds.length}`
        : isUnlocked
          ? `已解锁 · ${mastered} / ${stage.questions.length}`
          : finalIndex === 0
            ? "八单元全部掌握后开启"
            : "通过上一套模拟卷后开启";
    const button = document.createElement("button");
    button.type = "button";
    button.className = `final-stage-card${isComplete ? " is-complete" : ""}`;
    button.disabled = !isUnlocked;
    button.style.setProperty("--final-color", stage.color);
    button.setAttribute(
      "aria-label",
      `${stage.name}，${stage.questions.length} 道原创模拟题，${stateText}`,
    );
    button.innerHTML = `
      <span class="final-stage-top">
        <span class="final-stage-icon" aria-hidden="true">${stage.emoji}</span>
        <span class="final-stage-state">${isComplete ? "✓ 已通过" : isUnlocked ? "开始试炼" : "🔒 未解锁"}</span>
      </span>
      <span class="final-stage-copy">
        <small>${stage.kicker}</small>
        <strong>${stage.name}</strong>
        <span>${stage.description}</span>
        <span>${stage.questions.length} 道题 · ${stateText}</span>
      </span>
    `;
    button.addEventListener("click", () => startStage(stages.length + finalIndex));
    elements.finalStageNodes.append(button);
  });

  const allFinalsMastered = finalExamStages.every(isStageFullyMastered);
  elements.grandPrizeCard.classList.toggle("is-unlocked", allFinalsMastered);
  elements.finalPrizeStatus.textContent = allFinalsMastered
    ? "🌟 传说艾比挑战已开放"
    : `${finalExamStages.filter(isStageFullyMastered).length} / 3 关通过`;
}

function openGarden() {
  showScreen("gardenScreen");
  renderGarden();
  stopGardenTicker();
  if (state.neighborhood.token) {
    syncNeighborhood({ silent: true });
    neighborhoodTimer = window.setInterval(() => syncNeighborhood({ silent: true }), 15000);
  }
  playTone("open");
  speakText(
    state.garden.abby.totalStarlight > 0
      ? `欢迎回到艾比成长营。你的艾比已经升到${state.garden.abby.level}级，去挑战单元岛守护灵吧！`
      : "欢迎来到艾比成长营。答题获得星芒，就能让艾比同时提升武力值和生命值啦！",
  );
}

function stopGardenTicker() {
  window.clearInterval(neighborhoodTimer);
  neighborhoodTimer = null;
}

function renderGarden() {
  const garden = state.garden;
  const outfit =
    outfitCatalog.find((item) => item.id === garden.equippedOutfit) || outfitCatalog[0];
  elements.gardenCoinCount.textContent = garden.coins;
  elements.gardenCharacter.dataset.outfit = outfit.id;
  elements.gardenOutfitLabel.textContent = outfit.name;
  renderHome();
  renderAbbyAdventure();
  renderNeighborhood();
  updateGlobalUi();
}

function getAbbyForm(abby = state.garden.abby, completedUnitCount = getCompletedUnitCount()) {
  return [...abbyFormCatalog]
    .reverse()
    .find(
      (form) => abby.level >= form.minLevel && completedUnitCount >= form.minUnits,
    ) || abbyFormCatalog[0];
}

function getAbbyColor(abby = state.garden.abby) {
  return abbyColorCatalog.find((color) => color.id === abby.color) || abbyColorCatalog[0];
}

function changeAbbyColor(colorId) {
  const abby = state.garden.abby;
  const color = abbyColorCatalog.find((item) => item.id === colorId);
  if (!color || getCompletedUnitCount() === 0) return;
  if (abby.level < 5) {
    showToast("艾比达到 Lv.5 后，就能自由改变颜色啦");
    playTone("retry");
    return;
  }
  abby.color = color.id;
  abby.lastMessage = `换色成功！${color.name}让艾比看起来更有精神了。`;
  saveState();
  renderAbbyAdventure();
  playTone("score");
}

function getEquippedAbbyWeapon(abby = state.garden.abby) {
  if (!abby || !Array.isArray(abby.ownedWeapons)) return null;
  return (
    abbyWeaponCatalog.find(
      (weapon) => weapon.id === abby.equippedWeapon && abby.ownedWeapons.includes(weapon.id),
    ) || null
  );
}

function getAbbyBattleStats(abby = state.garden.abby) {
  const weapon = getEquippedAbbyWeapon(abby);
  return {
    weapon,
    attack: abby.attack + (weapon?.attackBonus || 0),
    spirit: abby.spiritPower + (weapon?.spiritBonus || 0),
  };
}

function buyOrEquipAbbyWeapon(weaponId) {
  const abby = state.garden.abby;
  const weapon = abbyWeaponCatalog.find((item) => item.id === weaponId);
  if (!weapon) return;
  if (getCompletedUnitCount() === 0) {
    showToast("完成第一单元、孵化艾比后开放武器库");
    playTone("retry");
    return;
  }
  if (abby.level < weapon.minLevel) {
    showToast(`艾比达到 Lv.${weapon.minLevel} 后才能使用${weapon.name}`);
    playTone("retry");
    return;
  }

  const alreadyOwned = abby.ownedWeapons.includes(weapon.id);
  if (!alreadyOwned) {
    if (state.garden.coins < weapon.price) {
      showToast(`还差 ${weapon.price - state.garden.coins} 梦想积分才能兑换${weapon.name}`);
      playTone("retry");
      return;
    }
    state.garden.coins -= weapon.price;
    abby.ownedWeapons.push(weapon.id);
    abby.lastMessage = `兑换成功！${weapon.name}已经装备，武力 +${weapon.attackBonus}${weapon.spiritBonus ? `、灵力 +${weapon.spiritBonus}` : ""}。`;
    burstConfetti(24);
  } else if (abby.equippedWeapon === weapon.id) {
    abby.lastMessage = `${weapon.name}正在装备中，快去挑战单元守护灵吧！`;
  } else {
    abby.lastMessage = `已换上${weapon.name}，这件武器的加成会立即计入战斗。`;
  }
  abby.equippedWeapon = weapon.id;
  saveState();
  renderAbbyAdventure();
  playTone("score");
}

function isAbbyGuardianUnlocked(guardian) {
  return MANOR_TEST_MODE || state.completedStages.includes(guardian.stageId);
}

function getSelectedAbbyGuardian() {
  return (
    abbyGuardianCatalog.find((guardian) => guardian.id === selectedAbbyGuardianId) ||
    abbyGuardianCatalog[0]
  );
}

function renderAbbyAdventure() {
  const abby = state.garden.abby;
  const completedUnitCount = getCompletedUnitCount();
  const form = getAbbyForm(abby, completedUnitCount);
  const color = getAbbyColor(abby);
  const hatched = completedUnitCount > 0;
  const xpRequired = getAbbyXpRequired(abby.level);
  const xpPercent = abby.level >= 30 ? 100 : Math.min(100, (abby.xp / xpRequired) * 100);
  const selectedGuardian = getSelectedAbbyGuardian();
  const guardianUnlocked = isAbbyGuardianUnlocked(selectedGuardian);
  const guardianWon = abby.victories.includes(selectedGuardian.id);
  const battleStats = getAbbyBattleStats(abby);
  const equippedWeapon = battleStats.weapon;

  elements.homeOverallProgress.textContent = String(abby.level);
  elements.gardenCoinCount.textContent = String(state.garden.coins);
  elements.abbyLevelBadge.textContent = hatched
    ? `Lv.${abby.level} · ${form.name}`
    : "神秘蛋 · 等待第一单元";
  elements.abbyHeroModel.dataset.form = form.id;
  elements.abbyHeroModel.style.setProperty("--abby-hue", `${hatched ? color.hue : 0}deg`);
  elements.abbyHeroImage.src = form.image;
  elements.abbyHeroImage.alt = hatched
    ? `${color.name}${form.shortName}`
    : "正在等待孵化的星芒艾比蛋";
  elements.abbyEquippedWeaponImage.hidden = !equippedWeapon || !hatched;
  elements.abbyEquippedWeaponImage.src = equippedWeapon?.image || abbyWeaponCatalog[0].image;
  elements.abbyEquippedWeaponImage.alt = equippedWeapon
    ? `已装备${equippedWeapon.name}`
    : "";
  elements.abbyEvolutionName.textContent = hatched
    ? `${form.name} · ${completedUnitCount} / 8 枚单元魂环`
    : "完成第一单元后随机孵化四色小艾比";
  elements.abbyHeroName.textContent = hatched ? form.shortName : "星芒艾比蛋";
  elements.abbyColorName.textContent = hatched ? color.name : "孵化后揭晓";
  elements.abbyColorLock.textContent = !hatched
    ? "完成第一单元孵化，颜色从红、黄、蓝、绿中随机出现"
    : abby.level < 5
      ? `Lv.${abby.level} 暂不可改色 · 升到 Lv.5 后开放六种颜色`
      : "已开放自由改色 · 第二阶段新增星云紫和樱花粉";

  elements.abbySoulRings.replaceChildren();
  for (let index = 0; index < completedUnitCount; index += 1) {
    const ring = document.createElement("i");
    ring.style.setProperty("--ring-index", String(index));
    ring.style.setProperty("--ring-color", stages[index]?.color || "#8f78e7");
    elements.abbySoulRings.append(ring);
  }

  elements.abbyColorPicker.replaceChildren();
  abbyColorCatalog.forEach((paletteColor) => {
    const available = paletteColor.initial || abby.level >= 5;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `${paletteColor.id === abby.color ? "is-selected " : ""}${available ? "is-available" : "is-locked"}`.trim();
    button.disabled = !hatched || abby.level < 5 || !available;
    button.style.setProperty("--color-swatch", paletteColor.swatch);
    button.setAttribute(
      "aria-label",
      `${paletteColor.name}${available ? abby.level >= 5 ? "，点击更换" : "，五级开放改色" : "，成长体开放"}`,
    );
    button.innerHTML = `<i></i><span>${paletteColor.name}</span>${available ? "" : "<em>Lv.5</em>"}`;
    button.addEventListener("click", () => changeAbbyColor(paletteColor.id));
    elements.abbyColorPicker.append(button);
  });

  elements.abbyXpText.textContent = abby.level >= 30 ? "等级已满" : `${abby.xp} / ${xpRequired}`;
  elements.abbyXpBar.style.width = `${xpPercent}%`;
  elements.abbyXpHint.textContent = abby.level >= 30
    ? "已达到当前版本最高等级"
    : `再获得 ${Math.max(0, xpRequired - abby.xp)} 点星芒升到 Lv.${abby.level + 1}`;
  elements.abbyEnergyValue.textContent = String(abby.energy);
  elements.abbyAttackValue.textContent = String(battleStats.attack);
  elements.abbyAttackBonus.textContent = equippedWeapon
    ? `${equippedWeapon.name} +${equippedWeapon.attackBonus}`
    : abby.attackFocus
      ? `已强化 ${abby.attackFocus} 次`
      : "每级基础 +3";
  elements.abbyBondValue.textContent = String(abby.bond);
  elements.abbySpiritValue.textContent = String(battleStats.spirit);
  elements.abbySpiritBonus.textContent = equippedWeapon?.spiritBonus
    ? `${equippedWeapon.name} +${equippedWeapon.spiritBonus}`
    : `${completedUnitCount} 枚魂环 · 每级 +2`;
  elements.abbyUpgradeChoice.hidden = abby.upgradePoints === 0;
  if (abby.upgradePoints > 0) {
    elements.abbyUpgradeChoice.querySelector("strong").textContent =
      `还有 ${abby.upgradePoints} 次额外强化，请选择方向`;
  }
  elements.abbyGameMessage.textContent = abby.lastMessage;
  elements.abbyVictoryCount.textContent = String(abby.victories.length);

  elements.abbyGrowthRoad.replaceChildren();
  abbyFormCatalog.forEach((growthForm) => {
    const unlocked =
      abby.level >= growthForm.minLevel && completedUnitCount >= growthForm.minUnits;
    const current = growthForm.id === form.id;
    const step = document.createElement("div");
    step.className = `abby-growth-step${unlocked ? " is-unlocked" : ""}${current ? " is-current" : ""}`;
    step.innerHTML = `
      <span class="abby-growth-thumb"><img src="${growthForm.image}" alt="" /></span>
      <span><small>${growthForm.id === "egg" ? "初始形态" : `Lv.${growthForm.minLevel} · ${growthForm.minUnits} 单元`}</small><strong>${growthForm.name}</strong><em>${growthForm.description}</em></span>
      <b>${current ? "当前" : unlocked ? "✓" : "🔒"}</b>
    `;
    elements.abbyGrowthRoad.append(step);
  });

  elements.abbyEquippedWeaponName.textContent = equippedWeapon
    ? `已装备 · ${equippedWeapon.name}`
    : "暂未装备";
  elements.abbyWeaponShop.replaceChildren();
  abbyWeaponCatalog.forEach((weapon) => {
    const owned = abby.ownedWeapons.includes(weapon.id);
    const equipped = abby.equippedWeapon === weapon.id && owned;
    const levelLocked = abby.level < weapon.minLevel;
    const hatchLocked = !hatched;
    const insufficient = !owned && state.garden.coins < weapon.price;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `abby-weapon-card${owned ? " is-owned" : ""}${equipped ? " is-equipped" : ""}${levelLocked || hatchLocked ? " is-locked" : ""}`;
    button.disabled = levelLocked || hatchLocked;
    button.setAttribute(
      "aria-label",
      `${weapon.name}，武力加${weapon.attackBonus}，灵力加${weapon.spiritBonus}，${
        hatchLocked
          ? "完成第一单元开放"
          : levelLocked
            ? `Lv.${weapon.minLevel}开放`
            : equipped
              ? "已装备"
              : owned
                ? "点击装备"
                : `${weapon.price}梦想积分兑换`
      }`,
    );
    button.innerHTML = `
      <span class="abby-weapon-preview"><img src="${weapon.image}" alt="" /></span>
      <span class="abby-weapon-copy"><small>Lv.${weapon.minLevel} 解锁</small><strong>${weapon.name}</strong><em>${weapon.description}</em></span>
      <span class="abby-weapon-stats"><b>武力 +${weapon.attackBonus}</b><b>灵力 +${weapon.spiritBonus}</b></span>
      <span class="abby-weapon-action">${
        hatchLocked
          ? "第一单元开放"
          : levelLocked
            ? `Lv.${weapon.minLevel} 开放`
            : equipped
              ? "已装备"
              : owned
                ? "点击装备"
                : insufficient
                  ? `${weapon.price} 积分 · 待收集`
                  : `${weapon.price} 积分兑换`
      }</span>
    `;
    button.addEventListener("click", () => buyOrEquipAbbyWeapon(weapon.id));
    elements.abbyWeaponShop.append(button);
  });

  elements.abbyGuardianRoad.replaceChildren();
  abbyGuardianCatalog.forEach((guardian, index) => {
    const unlocked = isAbbyGuardianUnlocked(guardian);
    const won = abby.victories.includes(guardian.id);
    const selected = guardian.id === selectedGuardian.id;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `abby-guardian-card${unlocked ? " is-unlocked" : ""}${won ? " is-won" : ""}${selected ? " is-selected" : ""}`;
    button.disabled = !unlocked;
    button.style.setProperty("--guardian-color", guardian.color);
    button.innerHTML = `
      <span class="abby-guardian-index">${won ? "✓" : index + 1}</span>
      <span class="abby-guardian-icon" aria-hidden="true">${unlocked ? guardian.icon : "🔒"}</span>
      <span><small>${guardian.kicker}</small><strong>${guardian.name}</strong><em>${won ? "守护成功" : unlocked ? "可以挑战" : "完成单元后解锁"}</em></span>
    `;
    button.addEventListener("click", () => {
      selectedAbbyGuardianId = guardian.id;
      state.garden.abby.lastMessage = won
        ? `${guardian.name}已经成为你的伙伴，还可以再次切磋。`
        : `${guardian.name}的生命值是 ${guardian.health}，准备好就开始挑战吧！`;
      renderAbbyAdventure();
      playTone("open");
    });
    elements.abbyGuardianRoad.append(button);
  });

  elements.abbyBattleArena.dataset.element = selectedGuardian.element;
  elements.abbyBattleArena.classList.toggle("is-won", guardianWon);
  elements.abbyBattlePlayerImage.src = form.id === "egg" ? abbyFormCatalog[1].image : form.image;
  elements.abbyBattlePlayerImage.style.setProperty("--abby-hue", `${hatched ? color.hue : 0}deg`);
  elements.abbyBattleWeaponImage.hidden = !equippedWeapon || !hatched;
  elements.abbyBattleWeaponImage.src = equippedWeapon?.image || abbyWeaponCatalog[0].image;
  elements.abbyBattleWeaponImage.alt = equippedWeapon ? `战斗中的${equippedWeapon.name}` : "";
  elements.abbyGuardianName.textContent = selectedGuardian.name;
  elements.abbyGuardianModel.textContent = selectedGuardian.icon;
  elements.abbyPlayerHpBar.style.width = "100%";
  elements.abbyPlayerHpText.textContent = `${abby.maxHealth} / ${abby.maxHealth}`;
  elements.abbyGuardianHpBar.style.width = "100%";
  elements.abbyGuardianHpText.textContent = `${selectedGuardian.health} / ${selectedGuardian.health}`;
  elements.abbyBattleKicker.textContent = `${selectedGuardian.kicker}守护灵 · ${selectedGuardian.stageName}`;
  elements.abbyBattleTitle.textContent = guardianWon
    ? `${selectedGuardian.name}已经成为伙伴`
    : `${selectedGuardian.name}正在等待挑战`;
  elements.abbyBattleLog.textContent = guardianUnlocked
    ? guardianWon
      ? `已经领取过 ${selectedGuardian.starReward} 星芒和 ${selectedGuardian.coinReward} 积分奖励，可以再次切磋。`
      : `胜利奖励：${selectedGuardian.starReward} 星芒＋${selectedGuardian.coinReward} 梦想积分。`
    : `完成${selectedGuardian.kicker}全部题目后，即可进行守关挑战。`;
  elements.abbyBattleButton.disabled =
    abbyBattleInProgress || !hatched || !guardianUnlocked || abby.upgradePoints > 0;
  elements.abbyBattleButton.textContent = abbyBattleInProgress
    ? "艾比正在战斗…"
    : abby.upgradePoints > 0
      ? "先选择升级强化"
      : !guardianUnlocked
        ? `完成${selectedGuardian.kicker}后挑战`
        : guardianWon
          ? "再次友好切磋"
          : "开始守关挑战";
}

function chooseAbbyUpgrade(kind) {
  const abby = state.garden.abby;
  if (abby.upgradePoints <= 0) return;
  if (kind === "attack") {
    abby.attackFocus += 1;
    abby.attack += 4;
    abby.lastMessage = "武力强化成功！基础属性都已成长，本次再额外获得 4 点武力。";
  } else {
    abby.healthFocus += 1;
    abby.maxHealth += 18;
    abby.currentHealth = abby.maxHealth;
    abby.lastMessage = "生命强化成功！基础属性都已成长，本次再额外获得 18 点生命。";
  }
  abby.upgradePoints -= 1;
  saveState();
  renderAbbyAdventure();
  playTone("score");
  burstConfetti(20);
}

function startAbbyBattle() {
  if (abbyBattleInProgress) return;
  const guardian = getSelectedAbbyGuardian();
  const abby = state.garden.abby;
  if (!isAbbyGuardianUnlocked(guardian) || abby.upgradePoints > 0) return;
  const battleStats = getAbbyBattleStats(abby);
  const weaponName = battleStats.weapon?.name || "星芒之力";

  abbyBattleInProgress = true;
  elements.abbyBattleArena.classList.remove("is-won", "is-lost");
  elements.abbyBattleArena.classList.add("is-battling");
  elements.abbyBattleButton.disabled = true;
  elements.abbyBattleButton.textContent = "艾比正在战斗…";
  elements.abbyBattleLog.textContent = `${weaponName}出击！${battleStats.attack} 点武力、${battleStats.spirit} 点灵力一起进入战斗。`;

  let playerHealth = abby.maxHealth;
  let guardianHealth = guardian.health;
  let rounds = 0;
  while (playerHealth > 0 && guardianHealth > 0 && rounds < 30) {
    const spiritDamage = rounds % 3 === 2 ? Math.floor(battleStats.spirit / 8) : 0;
    const playerDamage = Math.max(
      1,
      battleStats.attack + spiritDamage + ((rounds * 3) % 5) - 2,
    );
    guardianHealth = Math.max(0, guardianHealth - playerDamage);
    if (guardianHealth > 0) {
      const guardianDamage = Math.max(1, guardian.attack + (rounds % 3) - 1);
      playerHealth = Math.max(0, playerHealth - guardianDamage);
    }
    rounds += 1;
  }

  elements.abbyPlayerHpBar.style.width = `${(playerHealth / abby.maxHealth) * 100}%`;
  elements.abbyPlayerHpText.textContent = `${playerHealth} / ${abby.maxHealth}`;
  elements.abbyGuardianHpBar.style.width = `${(guardianHealth / guardian.health) * 100}%`;
  elements.abbyGuardianHpText.textContent = `${guardianHealth} / ${guardian.health}`;

  window.setTimeout(() => {
    const won = playerHealth > 0 && guardianHealth === 0;
    const firstVictory = won && !abby.victories.includes(guardian.id);
    elements.abbyBattleArena.classList.remove("is-battling");
    elements.abbyBattleArena.classList.add(won ? "is-won" : "is-lost");
    abbyBattleInProgress = false;
    if (won) {
      if (firstVictory) {
        abby.victories.push(guardian.id);
        state.garden.coins += guardian.coinReward;
        const levelsGained = grantAbbyStarlight(abby, guardian.starReward);
        abby.lastMessage = `守护成功！${guardian.name}成为伙伴，获得 ${guardian.starReward} 星芒和 ${guardian.coinReward} 积分${levelsGained ? `，艾比连升 ${levelsGained} 级` : ""}。`;
      } else {
        abby.lastMessage = `切磋成功！${guardian.name}为艾比鼓掌，这次不重复领取首胜奖励。`;
      }
      playTone("complete");
      burstConfetti(firstVictory ? 48 : 20);
      speakText(firstVictory ? "守护成功！艾比又变强啦！" : "友好切磋成功，配合得真棒！");
    } else {
      abby.lastMessage = `这次差一点！再答题收集星芒、提升武力与生命后，就能战胜${guardian.name}。`;
      playTone("retry");
      speakText("差一点点，再收集一些星芒，艾比一定能赢！");
    }
    abby.currentHealth = abby.maxHealth;
    saveState();
    renderAbbyAdventure();
  }, 760);
}

function getCompletedUnitCount() {
  return stages.filter((stage) => state.completedStages.includes(stage.id)).length;
}

function getSelectedInteriorTheme() {
  return (
    interiorThemeCatalog.find((theme) => theme.id === state.garden.home.selectedTheme) ||
    interiorThemeCatalog.find((theme) => theme.id === "fairytale")
  );
}

function getSelectedHomeRoom() {
  const selectedIndex = homeRoomCatalog.findIndex(
    (room) => room.id === state.garden.home.selectedRoom,
  );
  const unlockedIndex = getUnlockedHomeRoomIndex();
  if (selectedIndex >= 0 && selectedIndex <= Math.max(0, unlockedIndex)) {
    return homeRoomCatalog[selectedIndex];
  }
  return homeRoomCatalog[Math.max(0, unlockedIndex)] || homeRoomCatalog[0];
}

function getThemedItemName(theme, item) {
  if (item.usePlainName) return item.name;
  return `${theme.catalogPrefix}${item.name}`;
}

function renderHome() {
  const tier = getHomeTier();
  const homeTier = homeTierCatalog[tier];
  const home = state.garden.home;
  const completedUnits = getCompletedUnitCount();
  const completedRooms = getCompletedHomeRoomCount(home);
  const decoratedRooms = getDecoratedHomeRoomCount(home);
  const completedFinals = getCompletedFinalChallengeCount();
  const yardUnlocked = areFinalChallengesComplete();
  const unlockedRoomIndex = getUnlockedHomeRoomIndex(home);
  const currentVehicle = vehicleCatalog[home.vehicleLevel] || vehicleCatalog[0];
  const nextVehicle = vehicleCatalog[home.vehicleLevel + 1];
  const selectedTheme = getSelectedInteriorTheme();
  const selectedRoom = getSelectedHomeRoom();
  const selectedRoomIndex = homeRoomCatalog.findIndex((room) => room.id === selectedRoom.id);
  const nextRoom = homeRoomCatalog[completedRooms] || null;
  const selectedRoomState = home.rooms[selectedRoom.id];
  const selectedRoomProgress = getRequiredRoomProgress(selectedRoom, selectedRoomState);
  const interiorUpgradeCount = getOwnedRoomDecorationIds(home).length;
  const yardUpgradeCount = home.yard.owned.length;
  const decorationCount = interiorUpgradeCount + yardUpgradeCount;
  const roomItemCount = homeRoomCatalog.reduce((total, room) => total + room.items.length, 0);
  const totalGrowthSteps = roomItemCount + yardDecorationCatalog.length + vehicleCatalog.length - 1;
  const completedGrowthSteps = decorationCount + home.vehicleLevel;

  elements.homeOverallProgress.textContent = `${Math.round((completedGrowthSteps / totalGrowthSteps) * 100)}%`;
  elements.decoratedRoomCount.textContent = String(decoratedRooms);
  elements.estateRoomProgress.classList.toggle("is-complete", decoratedRooms === homeRoomCatalog.length);
  elements.decoratedRoomDots.replaceChildren(
    ...homeRoomCatalog.map((room) => {
      const dot = document.createElement("i");
      const roomState = home.rooms[room.id];
      const progress = getRequiredRoomProgress(room, roomState);
      dot.className = isHomeRoomComplete(room, home)
        ? "is-complete"
        : progress.placed > 0
          ? "is-in-progress"
          : "";
      return dot;
    }),
  );
  elements.homeTierBadge.textContent = MANOR_TEST_MODE
    ? `测试开放 · 已装修 ${decoratedRooms} / ${homeRoomCatalog.length} 间`
    : tier
      ? `${completedUnits >= 5 ? "双层扩建" : "一层扩建"} · 已装修 ${decoratedRooms} / ${homeRoomCatalog.length} 间`
      : "等待领取";
  elements.homePreviewTitle.textContent = tier ? homeTier.name : "通关第一单元后领取";
  elements.homeNextReward.textContent = MANOR_TEST_MODE
    ? "测试版：八间房、二层与终极庭院全部开放"
    : completedUnits < homeRoomCatalog.length
      ? `完成第 ${completedUnits + 1} 单元：扩建${homeRoomCatalog[completedUnits].name}`
      : completedRooms < homeRoomCatalog.length
        ? `当前装修：${nextRoom.name}`
        : yardUnlocked
          ? "双层八室与终极庭院全部开放"
          : `终极庭院挑战 ${completedFinals} / ${finalExamStages.length}`;
  elements.homeScene.dataset.homeTier = String(tier);
  elements.homeScene.dataset.decoratedRooms = String(decoratedRooms);
  elements.homeScene.dataset.vehicleLevel = String(home.vehicleLevel);
  elements.homeScene.dataset.theme = selectedTheme.id;
  elements.homeScene.dataset.poolPlaced = String(
    yardUnlocked && home.yard.placed.includes("pool"),
  );
  elements.homeScene.dataset.flowerGardenPlaced = String(
    yardUnlocked && home.yard.placed.includes("flower-garden"),
  );
  const estateRevealByTier = [0, 36, 54, 70, 86, 100];
  elements.homeScene.style.setProperty("--estate-reveal", `${estateRevealByTier[tier] || 0}%`);
  elements.homeScene.style.setProperty(
    "--estate-spark-opacity",
    String(Math.min(1, 0.22 + decorationCount / 28)),
  );
  document.querySelectorAll("[data-home-room]").forEach((button) => {
    const room = homeRoomCatalog.find((candidate) => candidate.id === button.dataset.homeRoom);
    const roomIndex = homeRoomCatalog.findIndex((candidate) => candidate.id === room?.id);
    const roomState = home.rooms[room?.id];
    const roomProgress = room ? getRequiredRoomProgress(room, roomState) : { placed: 0, total: 0 };
    const roomComplete = Boolean(room && isHomeRoomComplete(room, home));
    const locked = tier === 0 || roomIndex > unlockedRoomIndex;
    button.classList.toggle("is-locked", locked);
    button.classList.toggle("is-active", room?.id === selectedRoom.id);
    button.classList.toggle("is-complete", roomComplete);
    button.classList.toggle("is-in-progress", !roomComplete && roomProgress.placed > 0);
    button.setAttribute("aria-disabled", String(locked));
    const roomStatus = roomComplete
      ? "已装修完成"
      : roomProgress.placed > 0
        ? `正在装修 ${roomProgress.placed} / ${roomProgress.total}`
        : "尚未装修";
    const roomLabel = button.querySelector("span");
    if (roomLabel && room) {
      roomLabel.textContent = `${room.floor === 2 ? "二层 · " : ""}${room.name} · ${roomStatus}`;
    }
    button.setAttribute("aria-label", room ? `${room.name}，${roomStatus}` : "房间");
    button.title = locked
      ? completedUnits < (room?.requiredUnit || roomIndex + 1)
        ? `完成第 ${room?.requiredUnit || roomIndex + 1} 单元后扩建`
        : `先完成${homeRoomCatalog[roomIndex - 1]?.name || "上一间房"}`
      : `${roomStatus} · 进入${room?.name || "这个房间"}`;
  });
  elements.enterHomeRoomButton.disabled = tier === 0;
  elements.enterHomeRoomButton.querySelector("b").textContent = MANOR_TEST_MODE
    ? `进入${selectedRoom.name}`
    : tier
      ? completedRooms === homeRoomCatalog.length
        ? "参观双层八间房"
        : `进入第 ${unlockedRoomIndex + 1} 间房`
      : "第一间房未解锁";
  elements.homeLockNote.hidden = tier > 0;
  elements.homeMessage.textContent = MANOR_TEST_MODE
    ? "现在可以自由进入任意房间测试购买；家具会自动放到效果图中的标准位置，也可以直接检查终极庭院。"
    : tier
      ? completedRooms === homeRoomCatalog.length
        ? yardUnlocked
          ? "两层八间房已经完成，三套终极试卷也全部通过，梦想庭院正式开放！"
          : `两层八间房已经完成。再通过三套终极试卷（${completedFinals} / 3），就能打开鲜花、泳池和花园餐厅庭院。`
        : `当前可以装修“${homeRoomCatalog[Math.max(0, unlockedRoomIndex)].name}”。下一间房既要完成对应单元，也要先布置好这一间。`
      : "完成第一单元全部题目，就能免费领取第一套房屋和奶油单车。";

  elements.homeRewardRoad.replaceChildren();
  homeRoomCatalog.forEach((room, roomIndex) => {
    const roomState = home.rooms[room.id];
    const roomProgress = getRequiredRoomProgress(room, roomState);
    const owned = Boolean(roomState.completed);
    const eligible = tier > 0 && roomIndex <= unlockedRoomIndex;
    const unitUnlocked = completedUnits >= room.requiredUnit;
    const current = !owned && roomIndex === unlockedRoomIndex;
    const item = document.createElement("div");
    item.className = `home-reward-step${owned ? " is-unlocked" : ""}${current ? " is-current" : ""}`;
    const status = owned
      ? "布置完成 · 已拼入庄园"
      : eligible
        ? `核心布置 · ${roomProgress.placed} / ${roomProgress.total}`
        : !unitUnlocked
          ? `完成第 ${room.requiredUnit} 单元后扩建`
          : `先完成${homeRoomCatalog[roomIndex - 1]?.name || "上一间房"}`;
    item.innerHTML = `
      <span class="home-reward-icon" aria-hidden="true">${owned || eligible ? room.icon : "🔒"}</span>
      <span><small>${room.floor} 层 · 第 ${roomIndex + 1} 间房</small><strong>${room.name}</strong><em>${status}</em></span>
    `;
    elements.homeRewardRoad.append(item);
  });

  elements.homeVehicleIcon.textContent = tier ? currentVehicle.icon : "🎁";
  elements.homeVehicleName.textContent = tier ? currentVehicle.name : "等待第一单元赠送";

  const roomToEnter = MANOR_TEST_MODE
    ? selectedRoom
    : homeRoomCatalog[Math.max(0, unlockedRoomIndex)] || homeRoomCatalog[0];
  const roomToEnterIndex = homeRoomCatalog.findIndex((room) => room.id === roomToEnter.id);
  elements.houseUpgradeIcon.textContent = roomToEnter.icon;
  elements.houseUpgradeName.textContent = MANOR_TEST_MODE
    ? `${roomToEnter.floor} 层 · 第 ${roomToEnterIndex + 1} 间 · ${roomToEnter.name}`
    : completedRooms === homeRoomCatalog.length
      ? "双层八室梦想庄园"
      : `${roomToEnter.floor} 层 · 第 ${unlockedRoomIndex + 1} 间 · ${roomToEnter.name}`;
  elements.houseUpgradeDescription.textContent = MANOR_TEST_MODE
    ? "测试八间精装空房：逐件购买立体家具，自动完成标准摆放"
    : completedRooms === homeRoomCatalog.length
      ? yardUnlocked
        ? "三套终极试卷全部通过，庭院建造区已经开放"
        : `房屋已经完成，终极试卷还需通过 ${finalExamStages.length - completedFinals} 套`
      : "进入精装空房，从底部仓库逐件购买，家具自动摆到标准位置";
  elements.houseUpgradeButton.disabled = tier === 0;
  elements.houseUpgradeButton.textContent = tier === 0 ? "完成第一单元解锁" : "进入房间 →";

  elements.homeThemeTabs.replaceChildren();
  interiorThemeCatalog.forEach((theme) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `home-theme-tab${theme.id === selectedTheme.id ? " is-selected" : ""}`;
    button.setAttribute("aria-pressed", String(theme.id === selectedTheme.id));
    button.innerHTML = `<span aria-hidden="true">${theme.icon}</span><strong>${theme.name}</strong><small>${theme.id === selectedTheme.id ? "当前全屋风格" : "免费切换全屋风格"}</small>`;
    button.addEventListener("click", () => selectInteriorTheme(theme.id));
    elements.homeThemeTabs.append(button);
  });

  elements.homeRoomTabs.replaceChildren();
  [1, 2].forEach((floor) => {
    const floorGroup = document.createElement("section");
    floorGroup.className = `home-floor-group floor-${floor}`;
    const floorRooms = homeRoomCatalog.filter((room) => room.floor === floor);
    const floorUnlockedCount = floorRooms.filter(
      (room) => completedUnits >= room.requiredUnit,
    ).length;
    const heading = document.createElement("h5");
    heading.innerHTML = `<span>${floor === 1 ? "一" : "二"}层</span><small>${floorUnlockedCount} / 4 间已扩建</small>`;
    const roomGrid = document.createElement("div");
    roomGrid.className = "home-floor-room-grid";
    floorRooms.forEach((room) => {
      const roomIndex = homeRoomCatalog.findIndex((candidate) => candidate.id === room.id);
      const roomState = home.rooms[room.id];
      const roomProgress = getRequiredRoomProgress(room, roomState);
      const roomComplete = Boolean(roomState.completed);
      const locked = tier === 0 || roomIndex > unlockedRoomIndex;
      const unitUnlocked = completedUnits >= room.requiredUnit;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `home-room-tab${room.id === selectedRoom.id ? " is-selected" : ""}${roomComplete ? " is-complete" : ""}${locked ? " is-locked" : ""}`;
      button.setAttribute("aria-pressed", String(room.id === selectedRoom.id));
      button.setAttribute("aria-disabled", String(locked));
      const status = roomComplete
        ? "装修完成"
        : !unitUnlocked
          ? `第 ${room.requiredUnit} 单元解锁`
          : locked
            ? "先完成上一间"
            : `核心装修 ${roomProgress.placed} / ${roomProgress.total}`;
      button.innerHTML = `<span aria-hidden="true">${locked ? "🔒" : room.icon}</span><span><strong>第 ${roomIndex + 1} 间 · ${room.name}</strong><small>${status}</small></span>`;
      button.addEventListener("click", () => selectHomeRoom(room.id));
      roomGrid.append(button);
    });
    floorGroup.append(heading, roomGrid);
    elements.homeRoomTabs.append(floorGroup);
  });

  elements.homeRoom.dataset.theme = selectedTheme.id;
  elements.homeRoom.dataset.room = selectedRoom.id;
  elements.homeRoom.dataset.floor = String(selectedRoom.floor);
  elements.homeRoom.classList.toggle("is-locked", tier === 0);
  elements.homeDecorationTitle.textContent = `第 ${selectedRoomIndex + 1} 间 · ${selectedRoom.name}`;
  elements.homeDecorationCount.textContent = `${selectedRoom.name} 核心 ${selectedRoomProgress.placed} / ${selectedRoomProgress.total} · 收藏 ${selectedRoomState.owned.length} 件`;
  elements.homeThemeIcon.textContent = selectedTheme.icon;
  elements.homeThemeName.textContent = `第 ${selectedRoomIndex + 1} 间 · ${selectedRoom.name}`;
  elements.homeThemeSubtitle.textContent = selectedRoomState.completed
    ? `核心布置已完成 · 还可自由收藏 ${selectedRoom.items.length - selectedRoomState.owned.length} 件家具`
    : MANOR_TEST_MODE
      ? `测试版已开放全部房间 · 核心还差 ${selectedRoomProgress.total - selectedRoomProgress.placed} 件`
      : `核心还差 ${selectedRoomProgress.total - selectedRoomProgress.placed} 件摆进房间，下一间房就会开门`;
  const themePercent = Math.round((selectedRoomProgress.placed / selectedRoomProgress.total) * 100);
  elements.homeThemeProgressBar.style.width = `${themePercent}%`;
  elements.homeThemeProgressText.textContent = `${themePercent}%`;
  elements.homeRoomFurnishings.replaceChildren();
  selectedRoom.items
    .filter((item) => selectedRoomState.placed.includes(item.id))
    .forEach((item, index) => {
      const themedName = getThemedItemName(selectedTheme, item);
      const position = normalizeFurniturePosition(item, selectedRoomState.positions[item.id]);
      selectedRoomState.positions[item.id] = position;
      const canMove = !FIXED_FURNITURE_LAYOUT && item.placement !== "surface";
      const furnishing = document.createElement(canMove ? "button" : "span");
      if (canMove) furnishing.type = "button";
      const isSelected = selectedFurniture?.roomId === selectedRoom.id
        && selectedFurniture?.itemId === item.id;
      furnishing.className = `room-object slot-${item.slot} item-${item.model || item.id} placement-${item.placement}${isSelected ? " is-selected" : ""}`;
      furnishing.dataset.roomId = selectedRoom.id;
      furnishing.dataset.itemId = item.id;
      furnishing.style.setProperty("--furnishing-index", String(index));
      furnishing.style.setProperty("--item-x", `${position.x}%`);
      furnishing.style.setProperty("--item-y", `${position.y}%`);
      furnishing.style.setProperty("--item-flip", position.flipped ? "-1" : "1");
      furnishing.style.setProperty("--item-yaw", position.flipped ? "-7deg" : "7deg");
      furnishing.style.setProperty("--item-user-scale", String(position.scale));
      furnishing.style.setProperty(
        "--item-depth-scale",
        item.placement === "floor" ? String(0.76 + ((position.y - 56) / 38) * 0.24) : "1",
      );
      furnishing.style.zIndex = String(
        getFurnitureZIndex(selectedRoom, item, selectedRoomState, position),
      );
      furnishing.title = canMove ? `拖动${themedName}到喜欢的位置` : themedName;
      furnishing.setAttribute("aria-label", canMove ? `${themedName}，可拖动摆放` : themedName);
      furnishing.draggable = false;
      const model = document.createElement("span");
      model.className = "furniture-model";
      model.setAttribute("aria-hidden", "true");
      model.append(document.createElement("i"));
      const label = document.createElement("small");
      label.textContent = themedName;
      furnishing.append(model, label);
      if (canMove) {
        furnishing.addEventListener("pointerdown", beginFurnitureDrag);
        furnishing.addEventListener("lostpointercapture", finishFurnitureDrag);
        furnishing.addEventListener("keydown", handleFurnitureKeydown);
      }
      elements.homeRoomFurnishings.append(furnishing);
    });
  if (FIXED_FURNITURE_LAYOUT) selectedFurniture = null;
  const selectedItem = selectedFurniture?.roomId === selectedRoom.id
    ? selectedRoom.items.find((item) => item.id === selectedFurniture.itemId)
    : null;
  const hasMovableSelection = !FIXED_FURNITURE_LAYOUT && Boolean(
    selectedItem
      && selectedItem.placement !== "surface"
      && selectedRoomState.placed.includes(selectedItem.id),
  );
  elements.furnitureEditToolbar.hidden = !hasMovableSelection;
  const selectedPosition = hasMovableSelection
    ? normalizeFurniturePosition(selectedItem, selectedRoomState.positions[selectedItem.id])
    : null;
  elements.rotateFurnitureButton.setAttribute(
    "aria-pressed",
    String(Boolean(selectedPosition?.flipped)),
  );
  elements.flipFurnitureButton.setAttribute(
    "aria-pressed",
    String(Boolean(selectedPosition && !selectedPosition.flipped)),
  );
  elements.selectedFurnitureName.textContent = hasMovableSelection
    ? `正在摆放：${getThemedItemName(selectedTheme, selectedItem)} · ${Math.round(selectedPosition.scale * 100)}% · ${selectedPosition.flipped ? "朝左" : "朝右"}`
    : "已选择家具";
  elements.roomPlacementHint.hidden = selectedRoomState.placed.length === 0;
  elements.roomPlacementHint.textContent = FIXED_FURNITURE_LAYOUT
    ? "购买成功后，家具会自动出现在效果图对应的标准位置"
    : hasMovableSelection
      ? "按住家具拖动 · 上方可缩小、放大，并沿地面朝左或朝右"
      : "点一下家具再拖动，就能换到喜欢的位置";
  elements.homeRoomEmptyNote.hidden = tier > 0 && selectedRoomState.placed.length > 0;
  elements.homeRoomEmptyNote.textContent =
    tier === 0
      ? "先通关第一单元，再进入第一间空房"
      : selectedRoomState.owned.length
        ? "已经购买的家具会自动出现在标准位置"
        : `这是${selectedRoom.name}的精装空房。木地板、墙面、窗户和栏杆已经完成；先购买“${selectedRoom.items[0]?.name || "第一件家具"}”，家具会按效果图逐件出现。`;

  elements.homeFurnitureShop.replaceChildren();
  selectedRoom.items.forEach((item, index) => {
    const owned = selectedRoomState.owned.includes(item.id);
    const placed = selectedRoomState.placed.includes(item.id);
    const unlocked = isRoomItemUnlocked(item, selectedRoomState);
    const prerequisite = item.unlockAfter
      ? selectedRoom.items.find((candidate) => candidate.id === item.unlockAfter)
      : null;
    const selected = selectedFurniture?.roomId === selectedRoom.id
      && selectedFurniture?.itemId === item.id;
    const card = document.createElement("div");
    card.className = `home-shop-item interior-step item-${item.model || item.id}${owned ? " is-owned" : ""}${placed ? " is-placed" : ""}${selected ? " is-selected" : ""}${!unlocked ? " is-item-locked" : ""}`;
    card.innerHTML = `
      <span class="home-shop-index">${owned ? "✓" : unlocked ? index + 1 : "🔒"}</span>
      <span class="home-shop-preview" aria-hidden="true"><span class="furniture-model"><i></i></span></span>
      <span class="home-shop-copy"><strong>${getThemedItemName(selectedTheme, item)}</strong><small>${owned ? placed ? item.placement === "surface" ? "已经铺到房间墙面" : "已解锁 · 已放在标准位置" : "已购买，点击恢复到标准位置" : !unlocked ? `先购买“${prerequisite?.name || "上一件家具"}”解锁` : `${item.required === false ? "自由收藏" : "核心家具"} · 只要 ${item.price} 点`}</small></span>
    `;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `shop-buy-button${owned ? " is-owned" : ""}`;
    button.disabled = tier === 0
      || !unlocked
      || (FIXED_FURNITURE_LAYOUT && owned && placed)
      || (!owned && state.garden.coins < item.price);
    button.textContent = tier === 0
      ? "房屋未解锁"
      : !unlocked
        ? "等待解锁"
      : owned
        ? placed
          ? item.placement === "surface" ? "已铺好" : "已摆好"
          : "恢复摆放"
        : `购买 ✨ ${item.price}`;
    button.addEventListener("click", () => buyOrToggleRoomItem(selectedRoom.id, item.id));
    card.append(button);
    elements.homeFurnitureShop.append(card);
  });

  const roomComplete = Boolean(selectedRoomState.completed);
  const followingRoom = homeRoomCatalog[selectedRoomIndex + 1];
  elements.nextRoomButton.hidden = !roomComplete;
  const followingRoomUnlocked = !followingRoom || selectedRoomIndex + 1 <= unlockedRoomIndex;
  elements.nextRoomButton.disabled = !followingRoomUnlocked;
  elements.nextRoomButton.textContent = followingRoom
    ? followingRoomUnlocked
      ? `进入${followingRoom.floor}层第 ${selectedRoomIndex + 2} 间 · ${followingRoom.name} →`
      : `完成第 ${followingRoom.requiredUnit} 单元后扩建${followingRoom.name}`
    : "两层八间房已完成 · 返回完整庄园 →";

  renderYardStudio();

  elements.vehicleRoad.replaceChildren();
  vehicleCatalog.forEach((vehicle) => {
    const owned = home.vehicleLevel >= vehicle.level && tier > 0;
    const step = document.createElement("span");
    step.className = `vehicle-road-step${owned ? " is-owned" : ""}${home.vehicleLevel === vehicle.level && tier > 0 ? " is-current" : ""}`;
    step.innerHTML = `<i aria-hidden="true">${owned ? vehicle.icon : "🔒"}</i><small>${vehicle.name}</small>`;
    elements.vehicleRoad.append(step);
  });
  elements.vehicleShowroom.dataset.vehicleLevel = String(home.vehicleLevel);
  elements.vehicleUpgradeIcon.textContent = tier ? currentVehicle.icon : "🎁";
  elements.vehicleUpgradeName.textContent = tier ? currentVehicle.name : "奶油单车待领取";
  elements.vehicleUpgradeDescription.textContent = tier
    ? nextVehicle
      ? `下一辆：${nextVehicle.name} · ${nextVehicle.description}`
      : "所有车辆升级已经完成"
    : "通关第一单元免费赠送";
  elements.vehicleUpgradeButton.disabled =
    tier === 0 || !nextVehicle || state.garden.coins < nextVehicle.price;
  elements.vehicleUpgradeButton.textContent =
    tier === 0
      ? "尚未解锁"
      : nextVehicle
        ? `升级 ${nextVehicle.icon} ✨ ${nextVehicle.price}`
        : "已是最高级";
}

function renderYardStudio() {
  const isUnlocked = areFinalChallengesComplete();
  const completedFinals = getCompletedFinalChallengeCount();
  const yard = state.garden.home.yard;
  yard.flowerPlots ||= courtyardFlowerCatalog.map(() => 0);
  yard.flowersHarvested = Math.max(0, Number(yard.flowersHarvested) || 0);
  const placedItems = isUnlocked
    ? yardDecorationCatalog.filter((item) => yard.placed.includes(item.id))
    : [];
  elements.yardDecorationCount.textContent = isUnlocked
    ? `庭院已买 ${yard.owned.length} / ${yardDecorationCatalog.length} · 鲜花收获 ${yard.flowersHarvested}`
    : `终极试卷 ${completedFinals} / ${finalExamStages.length}`;
  elements.yardPreview.classList.toggle("is-locked", !isUnlocked);
  elements.yardDecorLayer.replaceChildren();
  elements.yardPreviewItems.replaceChildren();
  placedItems.forEach((item) => {
    elements.yardDecorLayer.append(createYardSceneItem(item, "estate-yard-item"));
    elements.yardPreviewItems.append(createYardSceneItem(item, "yard-preview-item"));
  });
  elements.yardEmptyNote.hidden = isUnlocked && placedItems.length > 0;
  elements.yardEmptyNote.textContent = !isUnlocked
    ? `连续通过三套终极试卷后开放庭院，目前完成 ${completedFinals} / ${finalExamStages.length}`
    : yard.owned.length
      ? "设施都收好啦，点“摆上”就能重新搭建"
      : "终极庭院已开放！先建鲜花种植花圃、泳池或花园餐厅吧";

  elements.yardShopGrid.replaceChildren();
  yardDecorationCatalog.forEach((item) => {
    const owned = yard.owned.includes(item.id);
    const placed = yard.placed.includes(item.id);
    const card = document.createElement("div");
    card.className = `yard-shop-item${owned ? " is-owned" : ""}${placed ? " is-placed" : ""}`;
    const preview = document.createElement("span");
    preview.className = "yard-shop-icon";
    preview.setAttribute("aria-hidden", "true");
    preview.append(createYardStructure(item));
    const copy = document.createElement("span");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const note = document.createElement("small");
    note.textContent = owned
      ? placed ? "已经融入庭院场景" : "已拥有，等待摆上"
      : `永久拥有 · ${item.price} 点`;
    copy.append(name, note);
    card.append(preview, copy);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `shop-buy-button${owned ? " is-owned" : ""}`;
    button.disabled = !isUnlocked || (!owned && state.garden.coins < item.price);
    button.textContent = !isUnlocked
      ? "通过三套终极试卷解锁"
      : owned
        ? placed
          ? "收起"
          : "摆上"
        : `购买 ✨ ${item.price}`;
    button.addEventListener("click", () => buyOrToggleYardItem(item.id));
    card.append(button);
    elements.yardShopGrid.append(card);
  });
  renderFlowerPlanting(isUnlocked);
}

function createYardStructure(item) {
  const structure = document.createElement("span");
  structure.className = `yard-structure structure-${item.id}`;
  structure.dataset.structure = item.id;
  structure.setAttribute("aria-hidden", "true");
  for (let index = 1; index <= 6; index += 1) {
    const part = document.createElement("i");
    part.className = `structure-part part-${index}`;
    structure.append(part);
  }
  return structure;
}

function createYardSceneItem(item, className) {
  const sceneItem = document.createElement("span");
  sceneItem.className = `${className} yard-${item.position}`;
  sceneItem.dataset.yardItem = item.id;
  sceneItem.append(createYardStructure(item));
  const label = document.createElement("small");
  label.textContent = item.name;
  sceneItem.append(label);
  return sceneItem;
}

function renderFlowerPlanting(isYardUnlocked = areFinalChallengesComplete()) {
  const yard = state.garden.home.yard;
  const flowerGardenReady = isYardUnlocked
    && yard.owned.includes("flower-garden")
    && yard.placed.includes("flower-garden");
  elements.flowerPlantingPanel.hidden = !flowerGardenReady;
  elements.flowerGardenStatus.textContent = flowerGardenReady
    ? `已经收获 ${yard.flowersHarvested || 0} 朵花 · 点击花圃照顾它们`
    : "建造并摆上鲜花种植花圃后，就能开始播种";
  elements.flowerPlotGrid.replaceChildren();
  if (!flowerGardenReady) return;
  courtyardFlowerCatalog.forEach((flower, index) => {
    const stage = Math.min(3, Math.max(0, Number(yard.flowerPlots[index]) || 0));
    const actions = ["播种 · 1点", "浇水", "晒太阳", "收获 · +2点"];
    const button = document.createElement("button");
    button.type = "button";
    button.className = `flower-plot flower-${flower.id} stage-${stage}`;
    button.disabled = stage === 0 && state.garden.coins < 1;
    button.setAttribute("aria-label", `${flower.name}花圃，${actions[stage]}`);
    const growth = document.createElement("span");
    growth.className = "flower-growth";
    growth.setAttribute("aria-hidden", "true");
    growth.append(document.createElement("i"), document.createElement("i"), document.createElement("i"));
    const name = document.createElement("strong");
    name.textContent = flower.name;
    const action = document.createElement("small");
    action.textContent = actions[stage];
    button.append(growth, name, action);
    button.addEventListener("click", () => tendCourtyardFlower(index));
    elements.flowerPlotGrid.append(button);
  });
}

function tendCourtyardFlower(plotIndex) {
  if (!areFinalChallengesComplete()) return;
  const yard = state.garden.home.yard;
  if (!yard.owned.includes("flower-garden") || !yard.placed.includes("flower-garden")) return;
  const flower = courtyardFlowerCatalog[plotIndex];
  const stage = Math.min(3, Math.max(0, Number(yard.flowerPlots[plotIndex]) || 0));
  if (!flower) return;
  if (stage === 0) {
    if (state.garden.coins < 1) {
      setHomeMessage("播种还需要 1 点梦想积分，再去完成几道题吧。", true);
      return;
    }
    state.garden.coins -= 1;
    yard.flowerPlots[plotIndex] = 1;
    setHomeMessage(`${flower.name}种子已经埋进花圃，下一步记得给它浇水。`);
  } else if (stage < 3) {
    yard.flowerPlots[plotIndex] = stage + 1;
    setHomeMessage(stage === 1
      ? `${flower.name}喝饱水啦，再晒一次太阳就会开花。`
      : `${flower.name}开花啦！可以把它收进花篮。`);
  } else {
    yard.flowerPlots[plotIndex] = 0;
    yard.flowersHarvested += 1;
    state.garden.coins += 2;
    setHomeMessage(`收获一朵${flower.name}，奖励 2 点梦想积分！花圃可以继续播种。`);
    burstConfetti(12);
  }
  saveState();
  renderGarden();
  playTone(stage === 3 ? "complete" : "click");
}

function selectInteriorTheme(themeId) {
  const theme = interiorThemeCatalog.find((candidate) => candidate.id === themeId);
  if (!theme) return;
  state.garden.home.selectedTheme = themeId;
  saveState();
  renderHome();
  replayHomeAnimation(elements.homeRoom, "is-theme-switching", 680);
  setHomeMessage(`全屋已经换成“${theme.name}”。两层八间房会一起保持统一风格，而且切换风格不花积分。`);
  playTone("click");
}

function selectHomeRoom(roomId) {
  const room = homeRoomCatalog.find((candidate) => candidate.id === roomId);
  if (!room) return false;
  if (getHomeTier() === 0) {
    setHomeMessage("先完成第一单元领取梦想小屋，第一间空房才会开放。", true);
    return false;
  }
  const roomIndex = homeRoomCatalog.findIndex((candidate) => candidate.id === roomId);
  const unlockedRoomIndex = getUnlockedHomeRoomIndex();
  if (roomIndex > unlockedRoomIndex) {
    const previousRoom = homeRoomCatalog[roomIndex - 1];
    const completedUnits = getCompletedUnitCount();
    const lockMessage = completedUnits < room.requiredUnit
      ? `先完成第 ${room.requiredUnit} 单元，房屋才会扩建出${room.floor}层的“${room.name}”。`
      : `先把“${previousRoom.name}”的六件布置全部完成，${room.name}的大门才会打开。`;
    setHomeMessage(lockMessage, true);
    showToast(`第 ${roomIndex + 1} 间房还没有解锁`);
    return false;
  }
  selectedFurniture = null;
  furnitureDragState = null;
  state.garden.home.selectedRoom = roomId;
  saveState();
  renderHome();
  replayHomeAnimation(elements.homeRoom, "is-theme-switching", 520);
  setHomeMessage(`已经进入${room.floor}层第 ${roomIndex + 1} 间“${room.name}”。从底部商店挑选布置吧。`);
  playTone("click");
  return true;
}

function replayHomeAnimation(element, className, duration = 1100) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  window.setTimeout(() => element.classList.remove(className), duration);
}

let roomBuilderReturnScrollY = 0;

function activateRoomBuilder() {
  if (!document.body.classList.contains("is-room-builder-mode")) {
    roomBuilderReturnScrollY = window.scrollY;
  }
  document.body.classList.add("is-room-builder-mode");
  // The builder is nested inside the garden card. Resetting the document
  // scroll keeps its fixed canvas aligned to the viewport on mobile WebKit
  // and embedded browsers, where nested fixed elements may inherit scroll.
  const pinBuilderToViewport = () => window.scrollTo(0, 0);
  pinBuilderToViewport();
  window.requestAnimationFrame(pinBuilderToViewport);
  window.setTimeout(pinBuilderToViewport, 80);
}

function openHomeRoomFromScene(button) {
  const room = homeRoomCatalog.find((candidate) => candidate.id === button.dataset.homeRoom);
  if (!room) return;
  if (selectHomeRoom(room.id)) {
    activateRoomBuilder();
    elements.closeRoomBuilderButton.focus({ preventScroll: true });
    replayHomeAnimation(button, "is-discovered", 900);
  }
}

function enterCurrentHomeRoom() {
  if (getHomeTier() === 0) {
    setHomeMessage("完成第一单元后，第一间空房才会开放。", true);
    return;
  }
  if (!isRoomItemUnlocked(item, roomState)) {
    const prerequisite = room.items.find((candidate) => candidate.id === item.unlockAfter);
    setHomeMessage(`先购买“${prerequisite?.name || "上一件家具"}”，这件新家具就会解锁。`, true);
    return;
  }
  const room = MANOR_TEST_MODE
    ? getSelectedHomeRoom()
    : homeRoomCatalog[getUnlockedHomeRoomIndex()] || homeRoomCatalog[0];
  if (selectHomeRoom(room.id)) {
    activateRoomBuilder();
    elements.closeRoomBuilderButton.focus({ preventScroll: true });
  }
}

function closeRoomBuilder() {
  selectedFurniture = null;
  furnitureDragState = null;
  document.body.classList.remove("is-room-builder-mode");
  window.requestAnimationFrame(() => window.scrollTo(0, roomBuilderReturnScrollY));
  elements.enterHomeRoomButton.focus({ preventScroll: true });
}

function openNextHomeRoom() {
  const currentRoom = getSelectedHomeRoom();
  const currentIndex = homeRoomCatalog.findIndex((room) => room.id === currentRoom.id);
  const nextRoom = homeRoomCatalog[currentIndex + 1];
  if (!nextRoom) {
    closeRoomBuilder();
    replayHomeAnimation(elements.homeScene, "is-house-upgrade", 1500);
    setHomeMessage(
      areFinalChallengesComplete()
        ? "两层八间房与三套终极试卷全部完成，梦想庭院也已经开放！"
        : "两层八间房已经组合完成！接下来通过三套终极试卷，就能开放梦想庭院。",
    );
    burstConfetti(36);
    return;
  }
  if (selectHomeRoom(nextRoom.id)) {
    replayHomeAnimation(elements.homeRoom, "is-theme-switching", 650);
    showToast(`第 ${currentIndex + 2} 间房已打开`);
  }
}

function toggleHomeLightShow(button) {
  if (getHomeTier() === 0) {
    setHomeMessage("先完成第一单元领取小屋，魔法灯光才会亮起来。", true);
    return;
  }
  const isOn = elements.homeScene.classList.toggle("is-light-show");
  button.setAttribute("aria-pressed", String(isOn));
  button.querySelector("b").textContent = isOn ? "收起灯光" : "魔法灯光";
  const message = isOn
    ? "小花生快看，整座庄园都亮起来啦！"
    : "灯光先休息一下，庄园还是暖暖的。";
  setHomeMessage(message);
  playTone(isOn ? "complete" : "click");
  speakText(message, { style: isOn ? "celebrate" : "gentle" });
  if (isOn) burstConfetti(18);
}

function getSelectedFurnitureContext() {
  if (!selectedFurniture) return null;
  const room = homeRoomCatalog.find((candidate) => candidate.id === selectedFurniture.roomId);
  const item = room?.items.find((candidate) => candidate.id === selectedFurniture.itemId);
  const roomState = state.garden.home.rooms[selectedFurniture.roomId];
  if (!room || !item || !roomState?.placed.includes(item.id)) return null;
  roomState.positions ||= {};
  roomState.positions[item.id] = normalizeFurniturePosition(item, roomState.positions[item.id]);
  return { room, item, roomState, position: roomState.positions[item.id] };
}

function showFurnitureSelection(room, item) {
  selectedFurniture = { roomId: room.id, itemId: item.id };
  document.querySelectorAll(".room-object.is-selected").forEach((node) => {
    node.classList.remove("is-selected");
  });
  const selectedNode = elements.homeRoomFurnishings.querySelector(
    `[data-room-id="${room.id}"][data-item-id="${item.id}"]`,
  );
  selectedNode?.classList.add("is-selected");
  elements.furnitureEditToolbar.hidden = false;
  const position = normalizeFurniturePosition(item, state.garden.home.rooms[room.id]?.positions?.[item.id]);
  elements.rotateFurnitureButton.setAttribute("aria-pressed", String(position.flipped));
  elements.flipFurnitureButton.setAttribute("aria-pressed", String(!position.flipped));
  elements.selectedFurnitureName.textContent = `正在摆放：${getThemedItemName(getSelectedInteriorTheme(), item)} · ${Math.round(position.scale * 100)}% · ${position.flipped ? "朝左" : "朝右"}`;
  elements.roomPlacementHint.hidden = false;
  elements.roomPlacementHint.textContent = "按住家具拖动 · 上方可缩小、放大，并沿地面朝左或朝右";
}

function beginFurnitureDrag(event) {
  if (event.isPrimary === false || (event.pointerType === "mouse" && event.button !== 0)) return;
  const target = event.currentTarget;
  const room = homeRoomCatalog.find((candidate) => candidate.id === target.dataset.roomId);
  const item = room?.items.find((candidate) => candidate.id === target.dataset.itemId);
  if (!room || !item || item.placement === "surface") return;
  showFurnitureSelection(room, item);
  const context = getSelectedFurnitureContext();
  if (!context) return;
  furnitureDragState = {
    pointerId: event.pointerId,
    roomId: room.id,
    itemId: item.id,
    element: target,
    startClientX: event.clientX,
    startClientY: event.clientY,
    originX: context.position.x,
    originY: context.position.y,
    attachedItems: room.items
      .filter((candidate) => candidate.anchorTo === item.id && context.roomState.placed.includes(candidate.id))
      .map((candidate) => ({
        item: candidate,
        origin: normalizeFurniturePosition(
          candidate,
          context.roomState.positions?.[candidate.id],
        ),
      })),
    moved: false,
  };
  target.classList.add("is-dragging");
  try {
    target.setPointerCapture?.(event.pointerId);
  } catch (_error) {
    // Older embedded browsers may reject pointer capture; the window listeners below remain as a fallback.
  }
  event.preventDefault();
}

function moveSelectedFurniture(event) {
  if (!furnitureDragState || event.pointerId !== furnitureDragState.pointerId) return;
  const context = getSelectedFurnitureContext();
  if (!context) return;
  const bounds = elements.homeRoom.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const deltaX = ((event.clientX - furnitureDragState.startClientX) / bounds.width) * 100;
  const deltaY = ((event.clientY - furnitureDragState.startClientY) / bounds.height) * 100;
  const rawX = furnitureDragState.originX + deltaX;
  const rawY = furnitureDragState.originY + deltaY;
  context.position.x = Math.min(92, Math.max(8, rawX));
  if (context.item.placement === "wall") {
    const minY = (context.item.model || context.item.id) === "chandelier" ? 12 : 24;
    context.position.y = Math.min(52, Math.max(minY, rawY));
  } else {
    context.position.y = Math.min(94, Math.max(56, rawY));
  }
  const object = furnitureDragState.element;
  object.style.setProperty("--item-x", `${context.position.x}%`);
  object.style.setProperty("--item-y", `${context.position.y}%`);
  object.style.setProperty(
    "--item-depth-scale",
    context.item.placement === "floor"
      ? String(0.76 + ((context.position.y - 56) / 38) * 0.24)
      : "1",
  );
  object.style.zIndex = String(
    getFurnitureZIndex(context.room, context.item, context.roomState, context.position),
  );

  const movedX = context.position.x - furnitureDragState.originX;
  const movedY = context.position.y - furnitureDragState.originY;
  furnitureDragState.attachedItems.forEach(({ item: attachedItem, origin }) => {
    const attachedPosition = normalizeFurniturePosition(attachedItem, {
      ...origin,
      x: origin.x + movedX,
      y: origin.y + movedY,
    });
    context.roomState.positions[attachedItem.id] = attachedPosition;
    const attachedNode = elements.homeRoomFurnishings.querySelector(
      `[data-room-id="${context.room.id}"][data-item-id="${attachedItem.id}"]`,
    );
    if (!attachedNode) return;
    attachedNode.style.setProperty("--item-x", `${attachedPosition.x}%`);
    attachedNode.style.setProperty("--item-y", `${attachedPosition.y}%`);
    attachedNode.style.setProperty(
      "--item-depth-scale",
      String(0.76 + ((attachedPosition.y - 56) / 38) * 0.24),
    );
    attachedNode.style.zIndex = String(
      getFurnitureZIndex(context.room, attachedItem, context.roomState, attachedPosition),
    );
  });
  furnitureDragState.moved = Math.hypot(
    event.clientX - furnitureDragState.startClientX,
    event.clientY - furnitureDragState.startClientY,
  ) > 3;
  if (event.cancelable) event.preventDefault();
}

function finishFurnitureDrag(event) {
  if (!furnitureDragState || event.pointerId !== furnitureDragState.pointerId) return;
  const draggedElement = furnitureDragState.element;
  furnitureDragState = null;
  draggedElement.classList.remove("is-dragging");
  if (event.type !== "lostpointercapture" && draggedElement.hasPointerCapture?.(event.pointerId)) {
    try {
      draggedElement.releasePointerCapture(event.pointerId);
    } catch (_error) {
      // The capture may already have been released by the browser.
    }
  }
  saveState();
  renderHome();
}

function handleFurnitureKeydown(event) {
  const roomId = event.currentTarget.dataset.roomId;
  const itemId = event.currentTarget.dataset.itemId;
  const item = getRoomItem(roomId, itemId);
  if (!item) return;
  selectedFurniture = { roomId, itemId };
  const context = getSelectedFurnitureContext();
  if (!context) return;
  const step = event.shiftKey ? 5 : 2;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
    const originX = context.position.x;
    const originY = context.position.y;
    if (event.key === "ArrowLeft") context.position.x -= step;
    if (event.key === "ArrowRight") context.position.x += step;
    if (event.key === "ArrowUp") context.position.y -= step;
    if (event.key === "ArrowDown") context.position.y += step;
    context.roomState.positions[itemId] = normalizeFurniturePosition(item, context.position);
    const movedPosition = context.roomState.positions[itemId];
    const movedX = movedPosition.x - originX;
    const movedY = movedPosition.y - originY;
    context.room.items
      .filter((candidate) => candidate.anchorTo === item.id)
      .forEach((attachedItem) => {
        if (!context.roomState.placed.includes(attachedItem.id)) return;
        const attachedPosition = normalizeFurniturePosition(
          attachedItem,
          context.roomState.positions?.[attachedItem.id],
        );
        context.roomState.positions[attachedItem.id] = normalizeFurniturePosition(attachedItem, {
          ...attachedPosition,
          x: attachedPosition.x + movedX,
          y: attachedPosition.y + movedY,
        });
      });
    event.preventDefault();
    saveState();
    renderHome();
    elements.homeRoomFurnishings
      .querySelector(`[data-item-id="${itemId}"]`)
      ?.focus({ preventScroll: true });
  } else if (event.key.toLowerCase() === "r") {
    toggleSelectedFurnitureFacing();
    event.preventDefault();
  } else if (["+", "=", "]"].includes(event.key)) {
    resizeSelectedFurniture(0.1);
    event.preventDefault();
  } else if (["-", "_", "["].includes(event.key)) {
    resizeSelectedFurniture(-0.1);
    event.preventDefault();
  }
}

function resizeSelectedFurniture(delta) {
  const context = getSelectedFurnitureContext();
  if (!context || context.item.placement === "surface") return;
  context.position.scale = Math.min(
    1.6,
    Math.max(0.5, Math.round((context.position.scale + delta) * 100) / 100),
  );
  saveState();
  renderHome();
  elements.homeRoomFurnishings
    .querySelector(`[data-item-id="${context.item.id}"]`)
    ?.focus({ preventScroll: true });
  playTone("click");
}

function setSelectedFurnitureFacing(flipped) {
  const context = getSelectedFurnitureContext();
  if (!context || context.item.placement === "surface") return;
  const nextFacing = Boolean(flipped);
  const facingChanged = context.position.flipped !== nextFacing;
  context.position.rotation = 0;
  context.position.flipped = nextFacing;
  if (facingChanged) {
    context.room.items
      .filter((candidate) => candidate.anchorTo === context.item.id)
      .forEach((attachedItem) => {
        if (!context.roomState.placed.includes(attachedItem.id)) return;
        const attachedPosition = normalizeFurniturePosition(
          attachedItem,
          context.roomState.positions?.[attachedItem.id],
        );
        context.roomState.positions[attachedItem.id] = normalizeFurniturePosition(attachedItem, {
          ...attachedPosition,
          x: context.position.x - (attachedPosition.x - context.position.x),
          flipped: nextFacing,
          rotation: 0,
        });
      });
  }
  saveState();
  renderHome();
  playTone("click");
}

function toggleSelectedFurnitureFacing() {
  const context = getSelectedFurnitureContext();
  if (!context || context.item.placement === "surface") return;
  setSelectedFurnitureFacing(!context.position.flipped);
}

function rotateSelectedFurniture() {
  setSelectedFurnitureFacing(true);
}

function flipSelectedFurniture() {
  setSelectedFurnitureFacing(false);
}

function storeSelectedFurniture() {
  const context = getSelectedFurnitureContext();
  if (!context || context.item.placement === "surface") return;
  context.roomState.placed = context.roomState.placed.filter(
    (itemId) => itemId !== context.item.id,
  );
  selectedFurniture = null;
  saveState();
  renderGarden();
  setHomeMessage(`“${context.item.name}”已经收回家具仓库，随时可以再放进房间。`);
  playTone("click");
}

function confirmSelectedFurniture() {
  const context = getSelectedFurnitureContext();
  if (!context) return;
  selectedFurniture = null;
  saveState();
  renderHome();
  setHomeMessage(`“${context.item.name}”的位置已经保存。下次回来还会在这里。`);
  showToast("家具位置已保存");
  playTone("complete");
}

function completeRoomIfReady(room, roomState) {
  const ready = getRequiredRoomItems(room).every(
    (roomItem) => roomState.owned.includes(roomItem.id) && roomState.placed.includes(roomItem.id),
  );
  if (!ready || roomState.completed) return false;
  roomState.completed = true;
  const roomIndex = homeRoomCatalog.findIndex((candidate) => candidate.id === room.id);
  state.garden.home.houseLevel = Math.max(
    Number(state.garden.home.houseLevel) || 1,
    Math.min(homeTierCatalog.length - 1, roomIndex + 2),
  );
  return true;
}

function buyOrToggleRoomItem(roomId, itemId) {
  const room = homeRoomCatalog.find((candidate) => candidate.id === roomId);
  const item = room?.items.find((candidate) => candidate.id === itemId);
  const roomState = state.garden.home.rooms[roomId];
  if (!room || !item || !roomState) return;
  if (getHomeTier() === 0) {
    setHomeMessage("先完成第一单元领取梦想小屋，室内家具商店就会开门啦。", true);
    return;
  }

  state.garden.home.selectedRoom = roomId;
  activateRoomBuilder();

  roomState.positions ||= {};

  if (roomState.owned.includes(itemId)) {
    if (!roomState.placed.includes(itemId)) {
      roomState.placed.push(itemId);
      roomState.positions[itemId] = normalizeFurniturePosition(item, item.defaultPosition);
      selectedFurniture = null;
      const finished = completeRoomIfReady(room, roomState);
      const roomIndex = homeRoomCatalog.findIndex((candidate) => candidate.id === room.id);
      const followingRoom = homeRoomCatalog[roomIndex + 1];
      const followingUnitReady = !followingRoom || getCompletedUnitCount() >= followingRoom.requiredUnit;
      saveState();
      renderGarden();
      setHomeMessage(
        finished
          ? followingRoom
            ? followingUnitReady
              ? `“${room.name}”已经布置完成，第 ${roomIndex + 2} 间“${followingRoom.name}”打开啦！`
              : `“${room.name}”已经布置完成；完成第 ${followingRoom.requiredUnit} 单元后，房屋会扩建“${followingRoom.name}”。`
            : "两层八间房全部布置完成！通过三套终极试卷后，梦想庭院就会开放。"
          : `“${item.name}”已经恢复到效果图中的标准位置。`,
      );
      playTone("click");
      return;
    }
    if (item.placement === "surface") {
      setHomeMessage(`“${item.name}”已经铺满墙面。`);
      return;
    }
    if (FIXED_FURNITURE_LAYOUT) {
      roomState.positions[itemId] = normalizeFurniturePosition(item, item.defaultPosition);
      selectedFurniture = null;
      saveState();
      renderHome();
      setHomeMessage(`“${item.name}”已经在效果图对应的标准位置。`);
      return;
    }
    selectedFurniture = { roomId, itemId };
    renderHome();
    setHomeMessage(`已经选中“${item.name}”，现在可以直接拖动、缩放或沿地面改变左右朝向。`);
    return;
  }

  if (state.garden.coins < item.price) {
    setHomeMessage(`还差 ${item.price - state.garden.coins} 点梦想积分，再去闯几道题吧。`, true);
    return;
  }
  state.garden.coins -= item.price;
  roomState.owned.push(itemId);
  roomState.placed.push(itemId);
  roomState.positions[itemId] = normalizeFurniturePosition(item, item.defaultPosition);
  selectedFurniture = null;
  const finished = completeRoomIfReady(room, roomState);
  saveState();
  renderGarden();
  replayHomeAnimation(elements.homeRoom, "is-upgrade-reveal", 1300);
  const roomIndex = homeRoomCatalog.findIndex((candidate) => candidate.id === room.id);
  const followingRoom = homeRoomCatalog[roomIndex + 1];
  const followingUnitReady = !followingRoom || getCompletedUnitCount() >= followingRoom.requiredUnit;
  setHomeMessage(
    finished
      ? followingRoom
        ? followingUnitReady
          ? `“${room.name}”的六件布置全部完成，已经拼入庄园！第 ${roomIndex + 2} 间“${followingRoom.name}”开门啦。`
          : `“${room.name}”已经布置完成！完成第 ${followingRoom.requiredUnit} 单元后，将扩建下一间“${followingRoom.name}”。`
        : "最后一间“月光观星房”布置完成，两层八间房全部落成！通过三套终极试卷后开放庭院。"
      : item.placement === "surface"
        ? `“${getThemedItemName(getSelectedInteriorTheme(), item)}”已经铺到${room.name}，只花了 ${item.price} 点积分。`
        : `“${getThemedItemName(getSelectedInteriorTheme(), item)}”已经自动摆到效果图中的标准位置。`,
  );
  showToast(
    finished
      ? followingRoom
        ? followingUnitReady
          ? `${room.name}完成，${followingRoom.name}已解锁`
          : `${room.name}完成，等待第 ${followingRoom.requiredUnit} 单元扩建`
        : "两层八间房完成，梦想庄园落成"
      : `新家具：${item.name}`,
  );
  playTone("complete");
  speakText(finished ? `${room.name}全部布置完成，太漂亮啦！` : `${item.name}已经自动摆好啦！`, {
    style: "celebrate",
  });
  burstConfetti(finished ? 32 : 16);
}

function buyOrToggleYardItem(itemId) {
  const item = yardDecorationCatalog.find((candidate) => candidate.id === itemId);
  const yard = state.garden.home.yard;
  if (!item || !yard) return;
  if (!areFinalChallengesComplete()) {
    setHomeMessage(`先通过三套终极试卷，梦想庭院才会开放。目前完成 ${getCompletedFinalChallengeCount()} / 3。`, true);
    return;
  }

  if (yard.owned.includes(itemId)) {
    const placed = yard.placed.includes(itemId);
    yard.placed = placed
      ? yard.placed.filter((ownedItemId) => ownedItemId !== itemId)
      : [...yard.placed, itemId];
    saveState();
    renderGarden();
    setHomeMessage(placed ? `“${item.name}”已经收好。` : `“${item.name}”重新搭在庭院里啦！`);
    playTone("click");
    return;
  }

  if (state.garden.coins < item.price) {
    setHomeMessage(`建造“${item.name}”还差 ${item.price - state.garden.coins} 点梦想积分。`, true);
    return;
  }
  state.garden.coins -= item.price;
  yard.owned.push(itemId);
  yard.placed.push(itemId);
  saveState();
  renderGarden();
  replayHomeAnimation(elements.yardPreview, "is-yard-reveal", 1000);
  const finished = yard.owned.length === yardDecorationCatalog.length;
  setHomeMessage(
    finished
      ? "庭院设施全部集齐！你的屋前草坪已经变成超级梦想乐园。"
      : `“${item.name}”建造完成！庭院里又多了一个好玩的地方。`,
  );
  showToast(finished ? "庭院乐园全部完成" : `庭院新设施：${item.name}`);
  playTone("complete");
  speakText(finished ? "梦想庭院全部建好啦，太有成就感了！" : `${item.name}建造完成！`, {
    style: "celebrate",
  });
  burstConfetti(finished ? 34 : 18);
}

function upgradeVehicle() {
  if (getHomeTier() === 0) {
    setHomeMessage("先完成第一单元，领取捏捏号奶油单车吧。", true);
    return;
  }
  const nextVehicle = vehicleCatalog[state.garden.home.vehicleLevel + 1];
  if (!nextVehicle) return;
  if (state.garden.coins < nextVehicle.price) {
    setHomeMessage(
      `升级“${nextVehicle.name}”还差 ${nextVehicle.price - state.garden.coins} 点梦想积分。`,
      true,
    );
    return;
  }
  state.garden.coins -= nextVehicle.price;
  state.garden.home.vehicleLevel = nextVehicle.level;
  saveState();
  renderGarden();
  setHomeMessage(`车辆升级成功！“${nextVehicle.name}”已经停进你的梦想车库。`);
  showToast(`新座驾：${nextVehicle.name}`);
  playTone("complete");
  speakText(`升级成功！你的新座驾是${nextVehicle.name}！小猪佩奇也替你开心！`, {
    style: "celebrate",
  });
  burstConfetti(24);
}

function setHomeMessage(message, isRetry = false) {
  elements.homeMessage.textContent = message;
  if (isRetry) playTone("retry");
}

function startStage(stageIndex) {
  stopGardenTicker();
  const stage = allStages[stageIndex];
  musicSectionIndex = stageIndex % musicTrack.sections.length;
  const savedSession = state.savedSessions[stage.id];
  const resumedSession = savedSession ? restoreStageSession(stageIndex, savedSession) : null;
  const stageQuestions = resumedSession?.questions || selectStageQuestions(stage);
  const masteredCount = getMasteredQuestionCount(stage);
  session = resumedSession || {
    stageIndex,
    questions: stageQuestions,
    questionIndex: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    newMastered: 0,
    coinsEarned: 0,
    pendingCoins: 0,
    hints: Math.max(2, Math.ceil(stageQuestions.length / 15)),
    attempts: 0,
    resolved: false,
    finished: false,
    pendingMasteryIds: new Set(),
  };
  selectedChoice = null;
  selectedChoices = new Set();
  elements.stageEmoji.textContent = stage.emoji;
  elements.stageKicker.textContent = stage.kicker;
  elements.stageName.textContent = stage.name;
  elements.companionText.textContent = resumedSession
    ? `${stage.companion} 已读取上次保存的进度，从第 ${session.questionIndex + 1} 题继续。`
    : masteredCount === stage.questions.length
      ? `${stage.companion} 本单元 ${stage.questions.length} 道题已经全部掌握，这次可以完整复习一遍。`
      : `${stage.companion} 本单元共有 ${stage.questions.length} 道题，已掌握 ${masteredCount} 道；这次继续完成剩余 ${stageQuestions.length} 道，需要离开时记得点“保存并退出”。`;
  if (resumedSession?.pendingCompletion) {
    completeStage();
    return;
  }
  renderQuestion();
  showScreen("playScreen");
  playTone("open");
  speakText(`${stage.name}，出发！${stage.companion}`);
  if (resumedSession) {
    showToast(`进度已恢复：从第 ${session.questionIndex + 1} 题继续`);
  }
}

function restoreStageSession(stageIndex, savedSession) {
  const stage = allStages[stageIndex];
  const questionsById = new Map(stage.questions.map((question) => [question.id, question]));
  const restoredQuestions = savedSession.questionIds
    .map((questionId) => questionsById.get(questionId))
    .filter(Boolean);
  const includedIds = new Set(restoredQuestions.map((question) => question.id));
  const newlyAddedQuestions = stage.questions.filter(
    (question) => !includedIds.has(question.id) && state.questionMastery[question.id] !== true,
  );
  const questions = [...restoredQuestions, ...newlyAddedQuestions];
  if (!questions.length) return null;
  const currentIndex = questions.findIndex(
    (question) => question.id === savedSession.currentQuestionId,
  );
  const questionIndex =
    currentIndex >= 0
      ? currentIndex
      : Math.min(Math.max(0, savedSession.questionIndex), questions.length - 1);
  return {
    stageIndex,
    questions,
    questionIndex,
    score: savedSession.score,
    combo: savedSession.combo,
    bestCombo: savedSession.bestCombo,
    newMastered: savedSession.newMastered,
    coinsEarned: savedSession.coinsEarned,
    pendingCoins: 0,
    hints: savedSession.hints,
    attempts: 0,
    resolved: false,
    finished: false,
    pendingMasteryIds: new Set(),
    pendingCompletion:
      savedSession.questionIndex >= savedSession.questionIds.length &&
      newlyAddedQuestions.length === 0,
  };
}

function commitSessionMastery() {
  if (!session?.pendingMasteryIds) return;
  for (const questionId of session.pendingMasteryIds) {
    state.questionMastery[questionId] = true;
  }
  session.pendingMasteryIds.clear();
}

function commitSessionCoins() {
  if (!session?.pendingCoins) return;
  state.garden.coins += session.pendingCoins;
  session.pendingCoins = 0;
}

function persistSessionProgress() {
  if (!session || session.finished) return null;
  const stage = allStages[session.stageIndex];
  const nextQuestionIndex = Math.min(
    session.questionIndex + (session.resolved ? 1 : 0),
    session.questions.length,
  );
  commitSessionMastery();
  commitSessionCoins();
  state.savedSessions[stage.id] = {
    version: 1,
    stageId: stage.id,
    questionIds: session.questions.map((question) => question.id),
    questionIndex: nextQuestionIndex,
    currentQuestionId: session.questions[nextQuestionIndex]?.id || null,
    score: session.score,
    combo: session.combo,
    bestCombo: session.bestCombo,
    newMastered: session.newMastered,
    coinsEarned: session.coinsEarned,
    hints: session.hints,
    savedAt: Date.now(),
  };
  saveState();
  if (nextQuestionIndex >= session.questions.length) {
    return { finished: true, answered: session.questions.length, total: session.questions.length };
  }
  return {
    finished: false,
    answered: nextQuestionIndex,
    total: session.questions.length,
    nextQuestion: nextQuestionIndex + 1,
  };
}

function saveAndExitStage() {
  if (!session) return;
  const progress = persistSessionProgress();
  if (progress?.finished) {
    completeStage();
    openMap();
    showToast("本单元已经完成，进度和奖励都保存好啦");
    return;
  }
  openMap();
  showToast(
    `已保存 ${progress.answered} / ${progress.total}，下次从第 ${progress.nextQuestion} 题继续`,
  );
  speakText("进度保存好啦，下次可以接着闯关！");
}

function exitStageWithoutSaving() {
  if (!session) {
    openMap();
    return;
  }
  const stage = allStages[session.stageIndex];
  const hasSavedCheckpoint = Boolean(state.savedSessions[stage.id]);
  session = null;
  openMap();
  showToast(
    hasSavedCheckpoint ? "本次新进度未保存，仍保留上次手动保存点" : "已返回地图，本次进度没有保存",
  );
}

function renderQuestion() {
  const stage = allStages[session.stageIndex];
  const question = session.questions[session.questionIndex];
  selectedChoice = null;
  selectedChoices = new Set();
  matchingState = null;
  session.attempts = 0;
  session.resolved = false;

  elements.typeBadge.textContent = question.badge;
  elements.sourceLabel.textContent = question.source;
  elements.questionTitle.textContent = question.title;
  elements.promptBox.innerHTML = question.prompt;
  elements.questCounter.textContent = `${session.questionIndex + 1} / ${session.questions.length}`;
  elements.questProgressBar.style.width = `${(session.questionIndex / session.questions.length) * 100}%`;
  elements.hintCount.textContent = session.hints;
  elements.hintButton.disabled = session.hints === 0;
  elements.hintPanel.hidden = true;
  elements.hintPanel.textContent = "";
  elements.feedback.className = "feedback";
  elements.feedback.textContent = "";
  elements.checkButton.hidden = false;
  elements.checkButton.textContent =
    question.type === "matching"
      ? "提交连线"
      : question.type === "multi-select"
        ? "提交多选"
        : question.type === "hotspot"
          ? "确认位置"
          : question.type === "cloze"
            ? "检查填空"
            : "检查答案";
  elements.nextButton.hidden = true;
  elements.checkButton.disabled = true;
  elements.skipButton.hidden = false;
  elements.questionCard.classList.remove("is-correct", "is-wrong");
  updateCombo();
  renderAnswerArea(question);
}

function renderAnswerArea(question) {
  elements.answerArea.replaceChildren();

  if (question.type === "matching") {
    renderMatchingQuestion(question);
    return;
  }

  if (question.type === "cloze") {
    renderClozeQuestion(question);
    return;
  }

  if (question.type === "hotspot") {
    renderHotspotQuestion(question);
    return;
  }

  if (question.type === "multi-select") {
    const guide = document.createElement("p");
    guide.className = "multi-select-guide";
    guide.textContent = `多项选择：需要选出 ${question.requiredCount} 个，当前已选 0 个。`;
    const grid = document.createElement("div");
    grid.className = "choice-grid multi-select-grid";
    question.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-button multi-select-button";
      button.dataset.letter = String.fromCharCode(65 + index);
      button.textContent = choice;
      button.setAttribute("aria-label", choice);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => selectMultipleChoice(index, question));
      grid.append(button);
    });
    elements.answerArea.append(guide, grid);
    return;
  }

  if (question.type === "choice") {
    const grid = document.createElement("div");
    grid.className = "choice-grid";
    if (question.mode === "glyph") grid.classList.add("glyph-choice-grid");
    question.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-button";
      if (question.mode === "glyph") button.classList.add("glyph-choice-button");
      button.dataset.letter = String.fromCharCode(65 + index);
      button.textContent = choice;
      button.setAttribute("aria-label", choice);
      button.addEventListener("click", () => selectChoice(index));
      grid.append(button);
    });
    elements.answerArea.append(grid);
    return;
  }

  const field = document.createElement(question.type === "creative" ? "textarea" : "input");
  field.id = "activeAnswer";
  field.className = question.type === "creative" ? "creative-answer" : "text-answer";
  field.placeholder = question.placeholder || "请输入答案";
  field.autocomplete = "off";
  field.setAttribute("aria-label", "你的答案");
  if (field instanceof HTMLInputElement) {
    field.type = "text";
    field.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && field.value.trim()) checkAnswer();
    });
  }
  field.addEventListener("input", () => {
    elements.checkButton.disabled = !field.value.trim();
  });
  elements.answerArea.append(field);

  if (question.type === "creative") {
    const tip = document.createElement("p");
    tip.className = "answer-tip";
    tip.textContent = "开放题会检查关键句式，不要求和参考答案一模一样。";
    elements.answerArea.append(tip);
  }

  setTimeout(() => field.focus(), 100);
}

function renderMatchingQuestion(question) {
  matchingState = { selectedLeft: null, matched: new Set() };
  const board = document.createElement("div");
  board.className = "matching-board";

  const lines = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  lines.classList.add("matching-lines");
  lines.setAttribute("aria-hidden", "true");
  board.append(lines);

  const leftColumn = document.createElement("div");
  leftColumn.className = "matching-column";
  leftColumn.dataset.label = question.leftLabel || "词语";
  question.pairs.forEach((pair, index) => {
    leftColumn.append(createMatchingButton(pair.left, "left", index, question));
  });

  const rightColumn = document.createElement("div");
  rightColumn.className = "matching-column";
  rightColumn.dataset.label = question.rightLabel || "对应项";
  question.rightOrder.forEach((rightText) => {
    const pairIndex = question.pairs.findIndex((pair) => pair.right === rightText);
    rightColumn.append(createMatchingButton(rightText, "right", pairIndex, question));
  });

  board.append(leftColumn, rightColumn);
  elements.answerArea.append(board);
}

function createMatchingButton(text, side, pairIndex, question) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "matching-button";
  button.textContent = text;
  button.dataset.side = side;
  button.dataset.pairIndex = pairIndex;
  button.addEventListener("click", () => selectMatchingItem(button, question));
  return button;
}

function selectMatchingItem(button, question) {
  if (session.resolved || button.classList.contains("is-matched")) return;
  const pairIndex = Number(button.dataset.pairIndex);

  if (button.dataset.side === "left") {
    for (const item of elements.answerArea.querySelectorAll('[data-side="left"]')) {
      item.classList.remove("is-selected");
    }
    matchingState.selectedLeft = pairIndex;
    button.classList.add("is-selected");
    return;
  }

  if (matchingState.selectedLeft === null) {
    showToast("先点左边的词语，再找它的近义词");
    return;
  }

  const leftButton = elements.answerArea.querySelector(
    `[data-side="left"][data-pair-index="${matchingState.selectedLeft}"]`,
  );
  if (matchingState.selectedLeft === pairIndex) {
    matchingState.matched.add(pairIndex);
    leftButton.classList.remove("is-selected");
    leftButton.classList.add("is-matched");
    button.classList.add("is-matched");
    leftButton.disabled = true;
    button.disabled = true;
    matchingState.selectedLeft = null;
    updateMatchingLines();
    playTone("match");
    elements.companionText.textContent =
      matchingState.matched.size === question.pairs.length
        ? `${question.pairs.length}条线都连好啦，提交看看吧！`
        : "连对了一组，再找找下一对。";
    elements.checkButton.disabled = matchingState.matched.size !== question.pairs.length;
    return;
  }

  leftButton.classList.add("is-wrong");
  button.classList.add("is-wrong");
  leftButton.classList.remove("is-selected");
  matchingState.selectedLeft = null;
  playTone("retry");
  window.setTimeout(() => {
    leftButton.classList.remove("is-wrong");
    button.classList.remove("is-wrong");
  }, 480);
}

function updateMatchingLines() {
  const board = elements.answerArea.querySelector(".matching-board");
  const svg = board?.querySelector(".matching-lines");
  if (!board || !svg || !matchingState) return;
  const boardRect = board.getBoundingClientRect();
  svg.replaceChildren();
  for (const pairIndex of matchingState.matched) {
    const leftButton = board.querySelector(`[data-side="left"][data-pair-index="${pairIndex}"]`);
    const rightButton = board.querySelector(`[data-side="right"][data-pair-index="${pairIndex}"]`);
    if (!leftButton || !rightButton) continue;
    const leftRect = leftButton.getBoundingClientRect();
    const rightRect = rightButton.getBoundingClientRect();
    const x1 = leftRect.right - boardRect.left;
    const y1 = leftRect.top + leftRect.height / 2 - boardRect.top;
    const x2 = rightRect.left - boardRect.left;
    const y2 = rightRect.top + rightRect.height / 2 - boardRect.top;
    const midpoint = (x1 + x2) / 2;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${x1} ${y1} C ${midpoint} ${y1}, ${midpoint} ${y2}, ${x2} ${y2}`);
    svg.append(path);
  }
}

function renderClozeQuestion(question) {
  const row = document.createElement("div");
  row.className = "cloze-row";
  question.blanks.forEach((blank, index) => {
    const item = document.createElement("label");
    item.className = "cloze-item";
    const field = document.createElement("input");
    field.type = "text";
    field.className = "cloze-input";
    field.maxLength = 2;
    field.autocomplete = "off";
    field.setAttribute("aria-label", blank.label);
    field.dataset.blankIndex = index;
    field.addEventListener("input", updateClozeReadyState);
    field.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !elements.checkButton.disabled) checkAnswer();
    });
    item.append(field, document.createTextNode(blank.suffix));
    row.append(item);
  });
  elements.answerArea.append(row);
  window.setTimeout(() => row.querySelector("input")?.focus(), 100);
}

function updateClozeReadyState() {
  const fields = Array.from(elements.answerArea.querySelectorAll(".cloze-input"));
  elements.checkButton.disabled = fields.some((field) => !field.value.trim());
}

function renderHotspotQuestion(question) {
  const figure = document.createElement("figure");
  figure.className = "hotspot-figure";
  const image = document.createElement("img");
  image.src = question.image;
  image.alt = question.imageAlt;
  figure.append(image);
  question.hotspots.forEach((hotspot, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot-button";
    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.style.width = `${hotspot.width}%`;
    button.style.height = `${hotspot.height}%`;
    button.setAttribute("aria-label", `区域${index + 1}：${hotspot.label}`);
    button.innerHTML = `<span class="hotspot-number">${index + 1}</span>`;
    button.addEventListener("click", () => selectHotspot(index));
    figure.append(button);
  });
  elements.answerArea.append(figure);
}

function selectHotspot(index) {
  if (session.resolved) return;
  selectedChoice = index;
  for (const [hotspotIndex, button] of Array.from(
    elements.answerArea.querySelectorAll(".hotspot-button"),
  ).entries()) {
    button.classList.toggle("is-selected", hotspotIndex === index);
  }
  elements.checkButton.disabled = false;
}

function selectChoice(index) {
  if (session.resolved) return;
  selectedChoice = index;
  for (const [choiceIndex, button] of Array.from(
    elements.answerArea.querySelectorAll(".choice-button"),
  ).entries()) {
    button.classList.toggle("is-selected", choiceIndex === index);
  }
  elements.checkButton.disabled = false;
}

function selectMultipleChoice(index, question) {
  if (session.resolved) return;
  if (selectedChoices.has(index)) {
    selectedChoices.delete(index);
  } else if (selectedChoices.size < question.requiredCount) {
    selectedChoices.add(index);
  } else {
    showToast(`这题只能选 ${question.requiredCount} 个，先取消一个再换选`);
    return;
  }

  for (const [choiceIndex, button] of Array.from(
    elements.answerArea.querySelectorAll(".multi-select-button"),
  ).entries()) {
    const isSelected = selectedChoices.has(choiceIndex);
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  }
  const guide = elements.answerArea.querySelector(".multi-select-guide");
  if (guide) {
    guide.textContent = `多项选择：需要选出 ${question.requiredCount} 个，当前已选 ${selectedChoices.size} 个。`;
  }
  elements.checkButton.disabled = selectedChoices.size !== question.requiredCount;
}

function checkAnswer() {
  if (!session || session.resolved) return;
  const question = session.questions[session.questionIndex];
  session.attempts += 1;
  let correct = false;

  if (question.type === "choice") {
    correct = selectedChoice === question.correct;
  } else if (question.type === "multi-select") {
    correct =
      selectedChoices.size === question.correct.length &&
      question.correct.every((index) => selectedChoices.has(index));
  } else if (question.type === "hotspot") {
    correct = question.hotspots[selectedChoice]?.correct === true;
  } else if (question.type === "matching") {
    correct = matchingState?.matched.size === question.pairs.length;
  } else if (question.type === "cloze") {
    const fields = Array.from(elements.answerArea.querySelectorAll(".cloze-input"));
    correct = question.blanks.every(
      (blank, index) => normalizeAnswer(fields[index]?.value) === normalizeAnswer(blank.answer),
    );
  } else {
    const field = document.getElementById("activeAnswer");
    const answer = field?.value || "";
    if (question.type === "creative") {
      const normalized = normalizeAnswer(answer);
      correct =
        normalized.length >= question.minLength &&
        question.markers.every((marker) => normalized.includes(normalizeAnswer(marker)));
    } else {
      const normalized = normalizeAnswer(answer);
      correct = question.answers.some((answerItem) => normalizeAnswer(answerItem) === normalized);
    }
  }

  if (correct) {
    resolveCorrect(question);
  } else if (session.attempts >= 2) {
    revealAnswer(question);
  } else {
    showRetry(question);
  }
}

function resolveCorrect(question) {
  session.resolved = true;
  const earned = session.attempts === 1 ? 3 : 2;
  session.score += earned;
  session.combo += 1;
  session.bestCombo = Math.max(session.bestCombo, session.combo);
  session.coinsEarned += 1;
  session.pendingCoins += 1;
  const learnedNewQuestion =
    state.questionMastery[question.id] !== true && !session.pendingMasteryIds.has(question.id);
  if (learnedNewQuestion) {
    session.pendingMasteryIds.add(question.id);
    session.newMastered += 1;
    state.garden.abby.bond += 1;
  }
  const levelsGained = grantAbbyStarlight(state.garden.abby, earned);
  state.garden.abby.lastMessage = levelsGained
    ? `答题星芒已吸收，艾比升到 Lv.${state.garden.abby.level}！武力与生命共同提高，请选择额外强化。`
    : `刚刚吸收 ${earned} 点答题星芒，距离下一次升级更近啦！`;
  saveState();
  pulseFlowerCounter();
  elements.questionCard.classList.add("is-correct");
  // 答题区保持原来的反馈内容；艾比升级提醒留到独立积分游戏区展示。
  showFeedback("success", `答对了！+${earned} 星芒，+1 梦想积分。${question.explanation}`);
  markResolvedAnswer(question, true);
  finishQuestionUi();
  updateCombo();
  playTone("score");
  // 奖励数量保留在画面上，语音只说一句随机短鼓励，避免孩子连续答题时听腻。
  speakText(getRandomCorrectVoicePrompt());
  burstConfetti(16);
}

function pulseFlowerCounter() {
  const coinPill = elements.gardenCoins.closest(".coin-pill");
  if (!coinPill) return;
  coinPill.classList.remove("is-rewarded");
  void coinPill.offsetWidth;
  coinPill.classList.add("is-rewarded");
  window.setTimeout(() => coinPill.classList.remove("is-rewarded"), 650);
}

function showRetry(question) {
  session.combo = 0;
  elements.questionCard.classList.remove("is-wrong");
  void elements.questionCard.offsetWidth;
  elements.questionCard.classList.add("is-wrong");
  showFeedback("error", `差一点！墨墨给你一个小提示：${question.hint}`);
  elements.companionText.textContent = "第一次答错没关系，线索已经出现了。换个方向再试一次。";
  updateCombo();
  playTone("retry");
  speakText("没关系呀，再看看提示，我们一定能找到答案。");
}

function revealAnswer(question) {
  session.resolved = true;
  session.score += 1;
  session.combo = 0;
  const answerText = getAnswerText(question);
  showFeedback("reveal", `这题先收进经验值：答案是“${answerText}”。${question.explanation}`);
  markResolvedAnswer(question, false);
  finishQuestionUi();
  updateCombo();
  elements.companionText.textContent = "记住这一题就有收获。继续走，后面还会遇到相似的线索。";
  playTone("reveal");
  speakText("这题先装进小脑袋里，下次一定会啦。");
}

function getAnswerText(question) {
  if (question.type === "choice") return question.choices[question.correct];
  if (question.type === "multi-select") {
    return question.correct.map((index) => question.choices[index]).join("、");
  }
  if (question.type === "hotspot") return question.hotspots.find((item) => item.correct)?.label;
  if (question.type === "matching") {
    return question.pairs.map((pair) => `${pair.left}—${pair.right}`).join("，");
  }
  if (question.type === "cloze") {
    return question.blanks.map((blank) => `${blank.answer}${blank.suffix}`).join("、");
  }
  if (question.type === "creative") return "参考解析已显示";
  return question.answers[0];
}

function markResolvedAnswer(question, wasCorrect) {
  if (question.type === "choice") {
    for (const [index, button] of Array.from(
      elements.answerArea.querySelectorAll(".choice-button"),
    ).entries()) {
      button.disabled = true;
      if (index === question.correct) button.classList.add("is-correct");
      if (!wasCorrect && index === selectedChoice && index !== question.correct) {
        button.classList.add("is-wrong");
      }
    }
    return;
  }

  if (question.type === "multi-select") {
    const correctChoices = new Set(question.correct);
    for (const [index, button] of Array.from(
      elements.answerArea.querySelectorAll(".multi-select-button"),
    ).entries()) {
      button.disabled = true;
      if (correctChoices.has(index)) button.classList.add("is-correct");
      if (!wasCorrect && selectedChoices.has(index) && !correctChoices.has(index)) {
        button.classList.add("is-wrong");
      }
    }
    return;
  }

  if (question.type === "hotspot") {
    for (const [index, button] of Array.from(
      elements.answerArea.querySelectorAll(".hotspot-button"),
    ).entries()) {
      button.disabled = true;
      if (question.hotspots[index].correct) button.classList.add("is-correct");
      if (!wasCorrect && index === selectedChoice && !question.hotspots[index].correct) {
        button.classList.add("is-wrong");
      }
    }
    return;
  }

  if (question.type === "matching") {
    matchingState ||= { selectedLeft: null, matched: new Set() };
    question.pairs.forEach((_, index) => matchingState.matched.add(index));
    for (const button of elements.answerArea.querySelectorAll(".matching-button")) {
      button.disabled = true;
      button.classList.add("is-matched");
      button.classList.remove("is-selected", "is-wrong");
    }
    window.requestAnimationFrame(updateMatchingLines);
    return;
  }

  if (question.type === "cloze") {
    for (const [index, field] of Array.from(
      elements.answerArea.querySelectorAll(".cloze-input"),
    ).entries()) {
      if (!wasCorrect) field.value = question.blanks[index].answer;
      field.disabled = true;
    }
    return;
  }

  {
    const field = document.getElementById("activeAnswer");
    if (field) field.disabled = true;
  }
}

function finishQuestionUi() {
  elements.checkButton.hidden = true;
  elements.nextButton.hidden = false;
  elements.skipButton.hidden = true;
  elements.hintButton.disabled = true;
  elements.questProgressBar.style.width = `${
    ((session.questionIndex + 1) / session.questions.length) * 100
  }%`;
}

function showFeedback(type, message) {
  elements.feedback.className = `feedback is-visible ${type}`;
  elements.feedback.textContent = message;
}

function updateCombo() {
  elements.comboBadge.textContent = `连击 ${session?.combo || 0}`;
  elements.comboBadge.classList.toggle("is-hot", (session?.combo || 0) >= 2);
}

function useHint() {
  if (!session || session.hints <= 0 || session.resolved) return;
  const question = session.questions[session.questionIndex];
  session.hints -= 1;
  elements.hintCount.textContent = session.hints;
  elements.hintPanel.hidden = false;
  elements.hintPanel.textContent = `💡 锦囊：${question.hint}`;
  if (session.hints === 0) elements.hintButton.disabled = true;
  playTone("hint");
  speakText(`锦囊打开啦。${question.hint}`);
}

function skipQuestion() {
  if (!session || session.resolved) return;
  const question = session.questions[session.questionIndex];
  session.attempts = 2;
  revealAnswer(question);
}

function nextQuestion() {
  const stage = allStages[session.stageIndex];
  if (session.questionIndex < session.questions.length - 1) {
    session.questionIndex += 1;
    elements.companionText.textContent = stage.companion;
    renderQuestion();
    return;
  }
  completeStage();
}

function completeStage() {
  const stage = allStages[session.stageIndex];
  commitSessionMastery();
  commitSessionCoins();
  session.finished = true;
  delete state.savedSessions[stage.id];
  const previousBest = state.stageScores[stage.id] || 0;
  const masteredCount = getMasteredQuestionCount(stage);
  const stageFullyMastered = masteredCount === stage.questions.length;
  const isFirstFullCompletion = stageFullyMastered && !state.completedStages.includes(stage.id);
  if (isFirstFullCompletion) state.completedStages.push(stage.id);
  if (isFirstFullCompletion && session.stageIndex < stages.length) {
    state.garden.abby.bond += 3;
    state.garden.abby.spiritPower += 3;
    if (session.stageIndex === 0 && !state.garden.abby.color) {
      state.garden.abby.color = getInitialAbbyColor();
      const hatchColor = abbyColorCatalog.find(
        (color) => color.id === state.garden.abby.color,
      );
      state.garden.abby.lastMessage = `第一枚魂环点亮！神秘艾比蛋孵化成了${hatchColor?.name || "彩色"}小艾比。`;
    } else {
      state.garden.abby.lastMessage = `${stage.kicker}魂环已经点亮，心意值与灵力值都提高了！`;
    }
  }
  if (isFirstFullCompletion && session.stageIndex === 0 && state.garden.home.houseLevel === 0) {
    state.garden.home.houseLevel = 1;
  }
  state.stageScores[stage.id] = Math.max(previousBest, session.score);
  const newStars = session.newMastered;
  let completionBonus = isFirstFullCompletion ? (stage.isFinalExam ? 8 : 3) : 0;
  let grandPrizeGranted = false;
  if (finalExamStages.every(isStageFullyMastered) && !state.garden.grandPrizeClaimed) {
    state.garden.grandPrizeClaimed = true;
    if (!state.garden.ownedOutfits.includes("scholar-crown")) {
      state.garden.ownedOutfits.push("scholar-crown");
    }
    state.garden.equippedOutfit = "scholar-crown";
    completionBonus += 50;
    grandPrizeGranted = true;
  }
  const coinReward = session.coinsEarned + completionBonus;
  state.totalStars += newStars;
  state.garden.coins += completionBonus;
  session.coinReward = coinReward;
  saveState();

  const maxScore = session.questions.length * 3;
  const rating = session.score >= maxScore - 2 ? 3 : session.score >= maxScore * 0.6 ? 2 : 1;
  const allUnitsFullyMastered = stages.every(isStageFullyMastered);
  const allFinalsFullyMastered = finalExamStages.every(isStageFullyMastered);
  const remainingCount = stage.questions.length - masteredCount;
  const homeReward = getHomeCompletionReward(session.stageIndex, isFirstFullCompletion);
  elements.resultSeal.textContent = stage.seal;
  elements.resultEyebrow.textContent = `${stage.name} · ${stageFullyMastered ? "全部掌握" : "本次完成"}`;
  elements.resultTitle.textContent = allFinalsFullyMastered
    ? "小猪佩奇陪你通过了三大终极试炼！"
    : allUnitsFullyMastered && !stage.isFinalExam
      ? "八个单元全部掌握，小猪佩奇开启了终极试炼！"
      : stageFullyMastered
        ? `你已掌握${stage.kicker}全部考点！`
        : `你完成了${stage.kicker}本次挑战！`;
  const stageKind = stage.isFinalExam ? "本套模拟卷" : "本单元";
  const resultMessage = stageFullyMastered
    ? `${stageKind} ${stage.questions.length} 道题已全部掌握。你还获得了 ${coinReward} 点梦想积分。`
    : `本次新掌握 ${session.newMastered} 道，目前已掌握 ${masteredCount} / ${stage.questions.length}，还有 ${remainingCount} 道需要继续闯关。你还获得了 ${coinReward} 点梦想积分。`;
  const rewardMessage = grandPrizeGranted
    ? " 三关全部通过，终极学霸星冠礼服已经穿上，额外获得50点梦想积分；传说艾比挑战也正式开放！"
    : homeReward
      ? ` ${homeReward}`
      : stage.isFinalExam && stageFullyMastered
        ? ` 获得“${stage.prize}”和“${stage.badge}”！`
        : "";
  elements.resultMessage.textContent = `${resultMessage}${rewardMessage}`;
  elements.resultStars.textContent = session.score;
  elements.resultCoins.textContent = coinReward;
  elements.resultCombo.textContent = session.bestCombo;
  elements.resultQuestions.textContent = session.questions.length;
  elements.badgeName.textContent = stage.badge;
  elements.badgeUnlock.hidden = !stageFullyMastered;
  elements.earnedStars.innerHTML = [0, 1, 2]
    .map(
      (index) =>
        `<span class="${index < rating ? "is-earned" : ""}" style="animation-delay:${index * 0.15}s">✦</span>`,
    )
    .join("");
  elements.replayButton.textContent = stageFullyMastered
    ? stage.isFinalExam
      ? "再做一遍这套模拟卷"
      : "再复习本单元"
    : "继续未掌握题";
  elements.continueButton.innerHTML = stageFullyMastered
    ? `返回地图${stage.isFinalExam ? "开启下一关" : "开启下一岛"} <span aria-hidden="true">→</span>`
    : '返回地图 <span aria-hidden="true">→</span>';

  showScreen("resultScreen");
  playTone("complete");
  speakText(
    stageFullyMastered
      ? `太棒啦，${stageKind}全部掌握！小猪佩奇为你送上${stage.badge}徽章。${grandPrizeGranted ? "传说艾比挑战也解锁啦！" : homeReward}`
      : `这次挑战完成啦，还有${remainingCount}道题需要继续掌握。`,
  );
  burstConfetti(70);
}

function openMap() {
  stopGardenTicker();
  showScreen("mapScreen");
  renderMap();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2200);
}

function burstConfetti(count) {
  const colors = ["#e8a53e", "#e66e56", "#176f62", "#6c83bd", "#f0d777"];
  for (let index = 0; index < count; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 320}px`);
    piece.style.setProperty("--fall-duration", `${1.8 + Math.random() * 1.8}s`);
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    elements.confettiLayer.append(piece);
    window.setTimeout(() => piece.remove(), 4000);
  }
}

function getAudioContext() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext ||= new AudioContextClass();
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    return audioContext;
  } catch {
    return null;
  }
}

function playTone(kind) {
  if (!state.soundOn) return;
  const context = getAudioContext();
  if (!context) return;

  const patterns = {
    click: { notes: [523], step: 0.05, duration: 0.08, volume: 0.035, type: "triangle" },
    open: { notes: [392, 523], step: 0.09, duration: 0.2, volume: 0.075, type: "sine" },
    score: {
      notes: [523, 659, 784, 988],
      step: 0.075,
      duration: 0.23,
      volume: 0.09,
      type: "sine",
    },
    retry: { notes: [330, 294], step: 0.1, duration: 0.2, volume: 0.065, type: "sine" },
    reveal: { notes: [392, 349], step: 0.1, duration: 0.2, volume: 0.06, type: "sine" },
    hint: { notes: [659, 784], step: 0.09, duration: 0.2, volume: 0.07, type: "triangle" },
    match: { notes: [587, 784], step: 0.08, duration: 0.18, volume: 0.06, type: "triangle" },
    complete: {
      notes: [392, 523, 659, 784, 1047],
      step: 0.1,
      duration: 0.3,
      volume: 0.085,
      type: "sine",
    },
  };
  const pattern = patterns[kind] || patterns.open;

  pattern.notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + index * pattern.step;
    oscillator.type = pattern.type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(pattern.volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + pattern.duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + pattern.duration + 0.02);
  });
}

function scheduleMusicNote(context, frequency, start, duration, volume, type) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(context.destination);
  activeMusicOscillators.add(oscillator);
  oscillator.addEventListener("ended", () => activeMusicOscillators.delete(oscillator), {
    once: true,
  });
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function scheduleMusicKick(context, start) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(115, start);
  oscillator.frequency.exponentialRampToValueAtTime(52, start + 0.12);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.012, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.15);
  oscillator.connect(gain).connect(context.destination);
  activeMusicOscillators.add(oscillator);
  oscillator.addEventListener("ended", () => activeMusicOscillators.delete(oscillator), {
    once: true,
  });
  oscillator.start(start);
  oscillator.stop(start + 0.17);
}

function scheduleMusicShaker(context, start, accent = false) {
  const duration = accent ? 0.06 : 0.035;
  const buffer = context.createBuffer(
    1,
    Math.ceil(context.sampleRate * duration),
    context.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = "highpass";
  filter.frequency.value = accent ? 2800 : 4200;
  gain.gain.setValueAtTime(accent ? 0.0034 : 0.0018, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter).connect(gain).connect(context.destination);
  activeMusicOscillators.add(source);
  source.addEventListener("ended", () => activeMusicOscillators.delete(source), { once: true });
  source.start(start);
}

function scheduleMusicPhrase() {
  if (!state.soundOn || document.hidden) return;
  const context = getAudioContext();
  if (!context) return;

  const melody = musicTrack.sections[musicSectionIndex];
  const startAt = context.currentTime + 0.08;
  melody.forEach((frequency, index) => {
    const start = startAt + index * musicStepSeconds;
    const chord = musicTrack.chords[Math.floor(index / 8) % musicTrack.chords.length];
    const beatInBar = index % 8;

    if (frequency) {
      const duration = beatInBar === 6 ? musicStepSeconds * 1.65 : musicStepSeconds * 0.82;
      scheduleMusicNote(context, frequency, start, duration, 0.018, "triangle");
    }

    if (index % 2 === 0) {
      const accompaniment = chord[(index / 2) % chord.length];
      scheduleMusicNote(context, accompaniment, start, musicStepSeconds * 0.68, 0.006, "triangle");
    }

    if (beatInBar === 0) {
      chord.forEach((note) =>
        scheduleMusicNote(context, note, start, musicStepSeconds * 2.8, 0.0025, "sine"),
      );
    }

    if (beatInBar === 0 || beatInBar === 4) scheduleMusicKick(context, start);
    scheduleMusicShaker(context, start, beatInBar === 2 || beatInBar === 6);
  });
  musicSectionIndex = (musicSectionIndex + 1) % musicTrack.sections.length;
}

function startBackgroundMusic() {
  if (!state.soundOn || musicTimer) return;
  scheduleMusicPhrase();
  musicTimer = window.setInterval(scheduleMusicPhrase, musicPhraseInterval);
}

function stopBackgroundMusic() {
  window.clearInterval(musicTimer);
  musicTimer = null;
  for (const oscillator of activeMusicOscillators) {
    try {
      oscillator.stop();
    } catch {
      // An oscillator that has already stopped can be ignored.
    }
  }
  activeMusicOscillators.clear();
}

function stopSpeech() {
  activeSpeechController?.abort();
  activeSpeechController = null;
  if (activeSpeechAudio) {
    activeSpeechAudio.pause();
    activeSpeechAudio.currentTime = 0;
    activeSpeechAudio = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  activeSpeechUtterance = null;
}

function speakWithDeviceVoice(message, style) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    return Promise.resolve(false);
  }

  const styleSettings = {
    adventure: { rate: 1.02, pitch: 1.18 },
    gentle: { rate: 0.88, pitch: 1.06 },
    teacher: { rate: 0.9, pitch: 1 },
    celebrate: { rate: 1.08, pitch: 1.22 },
  };
  const settings = styleSettings[style] || styleSettings.adventure;

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(message);
    activeSpeechUtterance = utterance;
    utterance.lang = "zh-CN";
    utterance.rate = settings.rate;
    utterance.pitch = settings.pitch;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find((voice) => /^zh(?:-|_)/i.test(voice.lang)) || null;
    utterance.addEventListener(
      "end",
      () => {
        if (activeSpeechUtterance === utterance) activeSpeechUtterance = null;
        resolve(true);
      },
      { once: true },
    );
    utterance.addEventListener(
      "error",
      () => {
        if (activeSpeechUtterance === utterance) activeSpeechUtterance = null;
        resolve(false);
      },
      { once: true },
    );
    window.speechSynthesis.speak(utterance);
  });
}

function rememberSpeechAudio(key, url) {
  const previous = speechAudioCache.get(key);
  if (previous && previous !== url) URL.revokeObjectURL(previous);
  speechAudioCache.delete(key);
  speechAudioCache.set(key, url);
  while (speechAudioCache.size > SPEECH_CACHE_LIMIT) {
    const oldestKey = speechAudioCache.keys().next().value;
    URL.revokeObjectURL(speechAudioCache.get(oldestKey));
    speechAudioCache.delete(oldestKey);
  }
}

async function speakText(text, options = {}) {
  if (!state.voiceOn) return false;
  const message = String(text).replace(/\s+/g, " ").trim();
  if (!message) return false;
  const style = Object.hasOwn(voiceStyles, options.style) ? options.style : state.voiceStyle;
  const cacheKey = `${style}\u0000${message}`;
  stopSpeech();
  const controller = new AbortController();
  activeSpeechController = controller;
  let audioUrl = speechAudioCache.get(cacheKey);

  try {
    if (!audioUrl) {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: message, style }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`TTS request failed with ${response.status}`);
      const audioBlob = await response.blob();
      if (!audioBlob.size || !audioBlob.type.startsWith("audio/")) {
        throw new Error("TTS response did not contain audio");
      }
      audioUrl = URL.createObjectURL(audioBlob);
      rememberSpeechAudio(cacheKey, audioUrl);
    }
    if (controller.signal.aborted) return false;

    const audio = new Audio(audioUrl);
    activeSpeechAudio = audio;
    audio.preload = "auto";
    audio.addEventListener(
      "ended",
      () => {
        if (activeSpeechAudio === audio) activeSpeechAudio = null;
      },
      { once: true },
    );
    await audio.play();
    return true;
  } catch (error) {
    if (error.name === "AbortError") return false;
    console.warn("在线语音暂时不可用，改用设备中文语音", error);
    return speakWithDeviceVoice(message, style);
  } finally {
    if (activeSpeechController === controller) activeSpeechController = null;
  }
}

function showPawTap(event) {
  if (event.button !== 0) return;
  const paw = document.createElement("span");
  paw.className = "paw-tap";
  paw.style.left = `${event.clientX}px`;
  paw.style.top = `${event.clientY}px`;
  paw.setAttribute("aria-hidden", "true");
  document.body.append(paw);
  window.setTimeout(() => paw.remove(), 600);
}

async function readCurrentQuestion() {
  if (!session) return;
  if (!state.voiceOn) {
    showToast("先点亮顶部的“声”，小猪佩奇才能读题");
    return;
  }
  const question = session.questions[session.questionIndex];
  const prompt = elements.promptBox.textContent.replace(/_+/g, "请填空").trim();
  const spoken = await speakText(`${question.title}。${prompt}`);
  if (!spoken) showToast("语音服务暂时没有响应，请稍后再试");
}

document.querySelectorAll("[data-mascot-greeter]").forEach((button) => {
  button.addEventListener("click", () => greetWithMascot(button));
});

elements.nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.playerName = "小麦芽";
  saveState();
  startBackgroundMusic();
  openMap();
  playTone("open");
  speakText(
    "你好呀，我是小猪佩奇，也是小麦芽的语文冒险向导！今天一起去点亮八座单元岛，收集星芒，让艾比越来越强吧！",
  );
});

elements.brandButton.addEventListener("click", () => {
  openMap();
});

elements.friendInviteButton.addEventListener("click", openNeighborhoodFromTop);
elements.gardenButton.addEventListener("click", openGarden);
elements.openGardenButton.addEventListener("click", openGarden);
elements.backFromGardenButton.addEventListener("click", openMap);
elements.abbyAttackUpgradeButton.addEventListener("click", () => chooseAbbyUpgrade("attack"));
elements.abbyHealthUpgradeButton.addEventListener("click", () => chooseAbbyUpgrade("health"));
elements.abbyBattleButton.addEventListener("click", startAbbyBattle);
elements.houseUpgradeButton.addEventListener("click", enterCurrentHomeRoom);
elements.enterHomeRoomButton.addEventListener("click", enterCurrentHomeRoom);
elements.closeRoomBuilderButton.addEventListener("click", closeRoomBuilder);
elements.nextRoomButton.addEventListener("click", openNextHomeRoom);
elements.shrinkFurnitureButton.addEventListener("click", () => resizeSelectedFurniture(-0.1));
elements.growFurnitureButton.addEventListener("click", () => resizeSelectedFurniture(0.1));
elements.rotateFurnitureButton.addEventListener("click", rotateSelectedFurniture);
elements.flipFurnitureButton.addEventListener("click", flipSelectedFurniture);
elements.storeFurnitureButton.addEventListener("click", storeSelectedFurniture);
elements.finishFurnitureButton.addEventListener("click", confirmSelectedFurniture);
window.addEventListener("pointermove", moveSelectedFurniture, { passive: false });
window.addEventListener("pointerup", finishFurnitureDrag);
window.addEventListener("pointercancel", finishFurnitureDrag);
document.querySelectorAll("[data-home-room]").forEach((button) => {
  button.addEventListener("click", () => openHomeRoomFromScene(button));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("is-room-builder-mode")) {
    closeRoomBuilder();
  }
});
document
  .getElementById("homeLightModeButton")
  ?.addEventListener("click", (event) => toggleHomeLightShow(event.currentTarget));
elements.vehicleUpgradeButton.addEventListener("click", upgradeVehicle);
elements.createNeighborButton.addEventListener("click", createNeighborhood);
elements.joinNeighborButton.addEventListener("click", joinNeighborhood);
elements.refreshNeighborButton.addEventListener("click", () => syncNeighborhood());
elements.neighborInviteInput.addEventListener("input", () => {
  elements.neighborInviteInput.value = elements.neighborInviteInput.value
    .toUpperCase()
    .replace(/[^A-Z2-9]/g, "")
    .slice(0, 6);
});
elements.neighborInviteInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") joinNeighborhood();
});
elements.copyInviteButton.addEventListener("click", async () => {
  const code = state.neighborhood.code;
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
    showToast(`邀请码 ${code} 已复制，发给小闺蜜吧`);
  } catch {
    const temporary = document.createElement("textarea");
    temporary.value = code;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.append(temporary);
    temporary.select();
    document.execCommand("copy");
    temporary.remove();
    showToast(`邀请码 ${code} 已复制`);
  }
});
elements.closeVisitButton.addEventListener("click", () => elements.visitDialog.close());
elements.visitReturnButton.addEventListener("click", () => elements.visitDialog.close());
elements.visitDialog.addEventListener("click", (event) => {
  if (event.target === elements.visitDialog) elements.visitDialog.close();
});

elements.soundButton.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  if (state.soundOn) {
    startBackgroundMusic();
  } else {
    stopBackgroundMusic();
  }
  saveState();
  showToast(state.soundOn ? "背景音乐和互动音效已打开" : "背景音乐和互动音效已关闭");
});

elements.voiceButton.addEventListener("click", async () => {
  state.voiceOn = !state.voiceOn;
  if (!state.voiceOn) stopSpeech();
  saveState();
  if (state.voiceOn) {
    const spoken = await speakText("小猪佩奇语音打开啦，我会陪你一起加油哦。");
    showToast(spoken ? "小猪佩奇语音已打开" : "语音服务暂时没有响应");
  } else {
    showToast("小猪佩奇语音已关闭");
  }
});

elements.profileButton.addEventListener("click", () => {
  updateGlobalUi();
  elements.profileDialog.showModal();
});
elements.closeProfileButton.addEventListener("click", () => elements.profileDialog.close());
elements.profileDialog.addEventListener("click", (event) => {
  if (event.target === elements.profileDialog) elements.profileDialog.close();
});

elements.voiceStyleSelect.addEventListener("change", async () => {
  const nextStyle = elements.voiceStyleSelect.value;
  if (!Object.hasOwn(voiceStyles, nextStyle)) return;
  state.voiceStyle = nextStyle;
  saveState();
  showToast(`播报风格已换成“${voiceStyles[nextStyle].label}”`);
  if (state.voiceOn) await speakText(voiceStyles[nextStyle].sample, { style: nextStyle });
});

elements.voicePreviewButton.addEventListener("click", async () => {
  if (!state.voiceOn) {
    showToast("先点亮顶部的“声”，再来试听风格");
    return;
  }
  elements.voicePreviewButton.disabled = true;
  elements.voiceStatus.textContent = "正在准备试听语音…";
  const spoken = await speakText(voiceStyles[state.voiceStyle].sample);
  elements.voicePreviewButton.disabled = false;
  elements.voiceStatus.textContent = spoken
    ? `正在试听 · ${voiceStyles[state.voiceStyle].label}`
    : "语音服务暂时没有响应，请稍后再试";
});

elements.resetButton.addEventListener("click", () => {
  const confirmed = window.confirm(
    MANOR_TEST_MODE
      ? "确定重置测试版中的艾比等级、强化选择和守护记录吗？正式闯关记录不会受影响。"
      : "确定清空这台设备上的星芒、积分和全部闯关记录吗？",
  );
  if (!confirmed) return;
  localStorage.removeItem(STORAGE_KEY);
  state = MANOR_TEST_MODE
    ? createManorTestState(createDefaultState())
    : createDefaultState();
  session = null;
  stopGardenTicker();
  window.clearTimeout(neighborhoodSyncTimer);
  neighborhoodRemote = null;
  elements.playerName.value = "小麦芽";
  elements.startButtonText.textContent = "进入冒险地图";
  elements.profileDialog.close();
  updateGlobalUi();
  if (MANOR_TEST_MODE) {
    openGarden();
    showToast("艾比测试数据已经重置，八座单元岛仍然全部开放");
  } else {
    showScreen("introScreen");
  }
});

elements.backToMapButton.addEventListener("click", exitStageWithoutSaving);
elements.saveProgressButton.addEventListener("click", saveAndExitStage);
elements.hintButton.addEventListener("click", useHint);
elements.readQuestionButton.addEventListener("click", readCurrentQuestion);
elements.skipButton.addEventListener("click", skipQuestion);
elements.checkButton.addEventListener("click", checkAnswer);
elements.nextButton.addEventListener("click", nextQuestion);
elements.replayButton.addEventListener("click", () => startStage(session.stageIndex));
elements.continueButton.addEventListener("click", openMap);

window.addEventListener("resize", updateMatchingLines);
document.addEventListener("pointerdown", showPawTap);

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.disabled || !state.soundOn) return;
  startBackgroundMusic();
  playTone("click");
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopBackgroundMusic();
    stopSpeech();
  } else if (audioContext && state.soundOn) {
    startBackgroundMusic();
  }
});

elements.playerName.value = "小麦芽";
document.body.dataset.activeScreen = "introScreen";
if (state.completedStages.length || Object.keys(state.questionMastery).length) {
  elements.startButtonText.textContent = "继续上次冒险";
}
updateGlobalUi();

function mountManorTestBanner() {
  document.body.classList.add("is-manor-test-mode");
  document.title = `【艾比测试版】${document.title}`;

  const banner = document.createElement("aside");
  banner.className = "manor-test-banner";
  banner.setAttribute("role", "status");

  const label = document.createElement("strong");
  label.textContent = "🧪 艾比测试版";
  const description = document.createElement("span");
  description.textContent = "八座单元岛已全部解锁 · 高等级艾比 · 999 测试积分";
  const exitLink = document.createElement("a");
  exitLink.textContent = "返回正式版";
  exitLink.href = window.location.pathname;

  banner.append(label, description, exitLink);
  document.body.prepend(banner);
}

if (MANOR_TEST_MODE) {
  mountManorTestBanner();
  openGarden();
  showToast("测试版已开启：八座岛都能直接体验艾比守关战斗");
}
