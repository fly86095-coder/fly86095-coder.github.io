(() => {
  const catalog = window.REVIEW_ROLEPLAY_CATALOG;
  if (!catalog || !Array.isArray(catalog.courses)) return;

  const publishedOn = "2026-11-27";
  const courses = [
    {
      id: "review-27",
      order: 27,
      level: "A2",
      publishedOn,
      title: "A Sketch during the Lunch Break",
      titleZh: "午休时一起画速写",
      patterns: ["s-a2-1", "s-a1-4", "s-a1-99", "s-a2-119", "s-a2-53"],
      words: [
        { en: "a quick sketch", zh: "一张速写" },
        { en: "during lunch", zh: "午休时" },
        { en: "the outline", zh: "轮廓" },
        { en: "light lines", zh: "轻轻画的线条" },
        { en: "the handle", zh: "把手" },
        { en: "start over", zh: "重新来一次" }
      ],
      roles: [
        { name: "Role A · Beginner", nameZh: "角色 A · 初学者", en: "You want to draw during lunch and ask a coworker for a quick tip.", zh: "你想在午休时画画，向同事请教一个小技巧。" },
        { name: "Role B · Coworker", nameZh: "角色 B · 同事", en: "You draw for fun. Show A how you start a sketch.", zh: "画画是你的兴趣。示范一下你怎么开始画速写。" }
      ],
      lines: [
        { speaker: "A", en: "I've been trying to _____ lately.", zh: "我最近一直在试着_____。", hints: [
          { en: "draw a little every day", zh: "每天画一点" },
          { en: "get better at drawing everyday things", zh: "把生活里的东西画得更好一些" }
        ] },
        { speaker: "B", en: "I usually _____ after work.", zh: "我下班后通常会_____。", hints: [
          { en: "draw whatever's on my desk", zh: "画桌上随手能看到的东西" },
          { en: "spend ten minutes with my sketchbook", zh: "花十分钟画速写" }
        ] },
        { speaker: "A", en: "I only have a few minutes now. I thought I'd draw this cup.", zh: "我现在只有几分钟，想画一下这个杯子。" },
        { speaker: "B", en: "Good choice. You can see the handle clearly from here.", zh: "选得不错。从这里能看清杯把。" },
        { speaker: "A", en: "Could you show me how to _____?", zh: "你能示范一下怎么_____吗？", hints: [
          { en: "draw the handle", zh: "画杯把" },
          { en: "get the shape of the cup right", zh: "把杯子的形状画准" }
        ] },
        { speaker: "B", en: "Sure. I used _____ instead of _____ on this one.", zh: "可以。这张我用的是_____，不是_____。", hints: [
          { en: "a pencil / a pen", zh: "铅笔／钢笔" },
          { en: "light lines / a dark outline", zh: "轻轻画几笔／画一条很深的轮廓线" }
        ] },
        { speaker: "A", en: "Oh, so I can change the shape without starting over.", zh: "哦，这样就可以改形状，不用重画了。" },
        { speaker: "B", en: "Exactly. Feel free to _____.", zh: "对。你可以_____，不用客气。", hints: [
          { en: "use my pencil", zh: "用我的铅笔" },
          { en: "turn the cup a little", zh: "把杯子转一下" }
        ] },
        { speaker: "A", en: "Thanks. I'll try it from this side first.", zh: "谢谢。我先从这边试着画。" },
        { speaker: "B", en: "Nice. We can compare our sketches after lunch.", zh: "好啊。午饭后可以看看我们各自画得怎么样。" }
      ]
    },
    {
      id: "review-28",
      order: 28,
      level: "A2",
      publishedOn,
      title: "Finding a Spot to Hear the Street Band",
      titleZh: "找个地方听街头乐队",
      patterns: ["s-a2-61", "s-a2-44", "s-a1-92", "s-a1-8", "s-a2-17"],
      words: [
        { en: "the front row", zh: "最前排" },
        { en: "a street band", zh: "街头乐队" },
        { en: "an empty bench", zh: "空着的长椅" },
        { en: "a better view", zh: "更好的视野" },
        { en: "a bit farther back", zh: "稍微靠后一点" },
        { en: "stay for one song", zh: "留下来听一首歌" }
      ],
      roles: [
        { name: "Role A · Visiting Friend", nameZh: "角色 A · 来玩的朋友", en: "You want to hear the band and see the musicians.", zh: "你想听乐队演奏，也想看清乐手。" },
        { name: "Role B · Local Friend", nameZh: "角色 B · 住在附近的朋友", en: "You want somewhere less crowded and know the square well.", zh: "你想找个人少一点的地方，而且熟悉这个广场。" }
      ],
      lines: [
        { speaker: "A", en: "I wasn't sure whether to _____ or _____.", zh: "我原本不确定该_____，还是_____。", hints: [
          { en: "go closer / stay back here", zh: "走近一点／留在后面" },
          { en: "find a bench / stand by the fountain", zh: "找张长椅／站在喷泉旁边" }
        ] },
        { speaker: "B", en: "I'm not really in the mood for _____.", zh: "我今天不太想_____。", hints: [
          { en: "a big crowd", zh: "挤在人群里" },
          { en: "being right next to the speakers", zh: "站在音箱旁边" }
        ] },
        { speaker: "A", en: "Fair enough. I just want to see who's playing the guitar.", zh: "可以啊。我只是想看看是谁在弹吉他。" },
        { speaker: "B", en: "Could we sit somewhere _____?", zh: "我们可以坐在比较_____的地方吗？", hints: [
          { en: "quieter", zh: "安静" },
          { en: "less crowded", zh: "人少" }
        ] },
        { speaker: "A", en: "I prefer _____ because _____.", zh: "我更喜欢_____，因为_____。", hints: [
          { en: "that bench / we can see the whole band", zh: "那张长椅／能看到整个乐队" },
          { en: "the steps / there's room to sit together", zh: "台阶那边／有地方一起坐" }
        ] },
        { speaker: "B", en: "I think there's space on the other side of the fountain, too.", zh: "我觉得喷泉另一边也有地方坐。" },
        { speaker: "A", en: "We might hear better there. Shall we have a look?", zh: "那边可能听得更清楚。过去看看吗？" },
        { speaker: "B", en: "Why don't we _____ instead?", zh: "不如我们改成_____吧？", hints: [
          { en: "try the spot by the tree", zh: "去树旁边试试" },
          { en: "stay here for one song and see how it sounds", zh: "先在这里听一首，看看效果怎么样" }
        ] },
        { speaker: "A", en: "Sure. We can move if we can't hear well.", zh: "好啊。听不清楚的话再换地方。" },
        { speaker: "B", en: "Good idea. They're about to start.", zh: "好主意。他们快开始了。" }
      ]
    },
    {
      id: "review-29",
      order: 29,
      level: "A2",
      publishedOn,
      title: "Old Photos at the Family Picnic",
      titleZh: "家庭野餐时翻看旧照片",
      patterns: ["s-a2-120", "s-a2-104", "s-a1-35", "s-a1-105", "s-a2-121"],
      words: [
        { en: "an old print", zh: "一张旧照片" },
        { en: "a picnic table", zh: "野餐桌" },
        { en: "a photo album", zh: "相册" },
        { en: "the same spot", zh: "同一个地方" },
        { en: "stand beside me", zh: "站在我旁边" },
        { en: "a striped shirt", zh: "条纹衬衫" }
      ],
      roles: [
        { name: "Role A · Younger Cousin", nameZh: "角色 A · 年纪较小的表亲", en: "You recognize the place in an old photo but want to hear more about it.", zh: "你认出了旧照片里的地方，想听听当时的事。" },
        { name: "Role B · Older Cousin", nameZh: "角色 B · 年纪较大的表亲", en: "You remember the old family picnics and brought a few photos.", zh: "你记得以前的家庭野餐，还带来了几张照片。" }
      ],
      lines: [
        { speaker: "A", en: "I haven't seen _____ since _____.", zh: "自从_____以后，我就没见过_____了。", hints: [
          { en: "this photo / we moved out of Grandma's old house", zh: "我们从奶奶的老房子搬走／这张照片" },
          { en: "this picture of Dad / our last picnic", zh: "上次野餐／这张爸爸的照片" }
        ] },
        { speaker: "B", en: "I used to _____ every _____.", zh: "我以前每_____都会_____。", hints: [
          { en: "bring that basket here / summer", zh: "年夏天／把那个篮子带到这里" },
          { en: "take a photo by this tree / time we came here", zh: "次来这里／在这棵树旁拍一张照" }
        ] },
        { speaker: "A", en: "Wait, is that Dad in the striped shirt?", zh: "等等，穿条纹衬衫的是爸爸吗？" },
        { speaker: "B", en: "Yes, and that's you on his shoulders.", zh: "对，坐在他肩上的是你。" },
        { speaker: "A", en: "Can you take a picture of _____?", zh: "你可以拍一张_____的照片吗？", hints: [
          { en: "me by the same tree", zh: "我站在同一棵树旁" },
          { en: "the whole family", zh: "我们全家" }
        ] },
        { speaker: "B", en: "Sure. Please put _____ in the _____.", zh: "请把_____放进_____。", hints: [
          { en: "the old photo / album", zh: "旧照片／相册里" },
          { en: "the extra prints / envelope", zh: "剩下的照片／信封里" }
        ] },
        { speaker: "A", en: "Done. I think everyone can fit under the tree.", zh: "放好了。我看大家都能站在树下。" },
        { speaker: "B", en: "Let's try it. Ask your dad to stand beside you.", zh: "试试看。叫你爸爸站到你旁边。" },
        { speaker: "A", en: "I'm glad we decided to _____.", zh: "我很高兴我们决定_____。", hints: [
          { en: "come back to this park", zh: "回到这个公园" },
          { en: "bring the old photos along", zh: "把这些旧照片带来" }
        ] },
        { speaker: "B", en: "Me too. Let's take another one next year.", zh: "我也是。明年我们再拍一张吧。" }
      ]
    },
    {
      id: "review-30",
      order: 30,
      level: "A2",
      publishedOn,
      title: "Making Lunch with What's Already at Home",
      titleZh: "用家里现有的食材做午饭",
      patterns: ["s-a1-115", "s-a2-76", "s-a2-67", "s-a2-122", "s-a1-113"],
      words: [
        { en: "a can of beans", zh: "一罐豆子" },
        { en: "some chopped vegetables", zh: "一些切好的蔬菜" },
        { en: "use up what we have", zh: "把现有的东西用完" },
        { en: "split it between us", zh: "我们两个人分" },
        { en: "toast a slice of bread", zh: "烤一片面包" },
        { en: "save some for later", zh: "留一点晚点吃" }
      ],
      roles: [
        { name: "Role A · Roommate Who's Cooking", nameZh: "角色 A · 准备做饭的室友", en: "You'd like to make lunch with things you already have.", zh: "你想用家里现有的食材做午饭。" },
        { name: "Role B · Roommate Who Has a Plan", nameZh: "角色 B · 有安排的室友", en: "You can help, but you want to keep part of lunch for later.", zh: "你可以帮忙，不过想留一部分晚点吃。" }
      ],
      lines: [
        { speaker: "A", en: "Do we have any _____ left?", zh: "我们还有_____吗？", hints: [
          { en: "rice", zh: "米饭" },
          { en: "vegetables", zh: "蔬菜" }
        ] },
        { speaker: "B", en: "I've set aside _____ for _____.", zh: "我已经留了_____，打算用来_____。", hints: [
          { en: "some rice / lunch", zh: "一些米饭／做午饭" },
          { en: "the chopped vegetables / soup", zh: "切好的蔬菜／煮汤" }
        ] },
        { speaker: "A", en: "Nice. There's a can of beans here, too.", zh: "太好了。这里还有一罐豆子。" },
        { speaker: "B", en: "We could add the beans to the vegetables. Would that be enough for both of us?", zh: "可以把豆子加到蔬菜里。这样够我们两个人吃吗？" },
        { speaker: "A", en: "Probably. I used to _____, but now I _____.", zh: "应该够。我以前会_____，不过现在会_____。", hints: [
          { en: "make more than I needed / start with a small amount", zh: "做得比需要的多／先少做一点" },
          { en: "buy lunch out / use up what we have first", zh: "出去买午饭／先把现有的食材用完" }
        ] },
        { speaker: "B", en: "I usually _____ unless _____.", zh: "我通常会_____，除非_____。", hints: [
          { en: "have a light lunch / I won't be home for dinner", zh: "午饭少吃一点／晚上不回家吃饭" },
          { en: "toast a slice of bread / there's already some rice", zh: "烤片面包／已经有米饭了" }
        ] },
        { speaker: "A", en: "Let's split the vegetables. We can add bread or rice if we want more.", zh: "蔬菜我们分着吃。不够的话，再加面包或米饭。" },
        { speaker: "B", en: "Please save _____ for me.", zh: "请帮我留_____。", hints: [
          { en: "a small bowl for later", zh: "一小碗，我晚点吃" },
          { en: "a bit of the rice", zh: "一点米饭" }
        ] },
        { speaker: "A", en: "Sure. I'll put some in a separate bowl before we eat.", zh: "好。开吃前我先盛一点到另一个碗里。" },
        { speaker: "B", en: "Thanks. I'll get the bowls out.", zh: "谢谢。我来拿碗。" }
      ]
    }
  ];

  const existing = new Set(catalog.courses.map(course => course.id));
  catalog.courses.push(...courses.filter(course => !existing.has(course.id)));
  catalog.version = "1127_review_patterns_1";
  catalog.publishedOn = publishedOn;
})();
