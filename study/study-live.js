(()=>{window.irisBundle=true;window.irisWorkerURL=new URL('trial-python.js',document.baseURI).href;

const lessons = {
  en: [
    {
      title: '清晨的十五分钟',
      paragraphs: [
        ['Every morning, Lin opens a small notebook before breakfast. She reads one short story in English and writes down a question. Her brother usually studies at night, but Lin likes the quiet morning.', '先抓时间 every morning（每天早晨）。opens、reads、writes 都描述反复发生的动作，主语是 she，所以动词用第三人称单数。but 把两人的习惯放在一起对比。'],
        ['Lin does not look up every new word. She first reads the whole story. Then she returns to the words that help her understand the main idea. This takes about fifteen minutes.', 'look up 是“查阅”。does not 后接动词原形。that help her understand the main idea 修饰 words，说明她会回头查哪些词。This 指前面整套阅读过程。']
      ],
      quiz: [
        ['When does Lin read?', ['Before breakfast.', 'After lunch.', 'Before bed.'], 0, '第一段的 before breakfast 直接说明阅读发生在早餐前。'],
        ['Which words does Lin return to?', ['Only the longest words.', 'Words important to the main idea.', 'Every new word.'], 1, '第二段用 that 引出限制条件，指出她挑选影响理解主旨的词。']
      ]
    },
    {
      title: '图书馆的一则通知',
      paragraphs: [
        ['The reading room on the second floor will close at four this Friday. Workers need to fix the lights. The rest of the library will stay open until eight, as usual.', 'will close 表示将要发生的安排。主语是 reading room，on the second floor 说明是哪间阅览室。the rest of 是“其余的”，因此四点关闭的范围仅限这间阅览室。'],
        ['Students can return books at the front desk before eight. After that, please use the blue box beside the main door. The reading room will open again on Monday morning.', 'return books 是“还书”。After that 承接 before eight，表示八点以后。beside 是“在……旁边”，区别于可表示“此外”的 besides。']
      ],
      quiz: [
        ['Which place closes early?', ['The whole library.', 'The front desk.', 'The second-floor reading room.'], 2, '第一句的主语限定为二楼阅览室。'],
        ['Where should you return a book at nine on Friday night?', ['At the front desk.', 'In the blue box.', 'In the reading room.'], 1, '九点晚于八点，应按第二段 After that 后面的指示行动。']
      ]
    },
    {
      title: '一个雨天的周末',
      paragraphs: [
        ['Last Sunday, Mei planned to visit a park with her cousin. When they left home, it started to rain. They walked to a small museum instead and bought two tickets.', 'Last Sunday 把叙述放在过去。planned、started、walked 是规则过去式，left 和 bought 分别来自 leave 和 buy。instead 表示改做了另一件事。'],
        ['Inside, a guide showed them old photos of their town. Mei found a picture of the street where her grandmother lived. She took a photo of it and called her grandmother that evening.', 'showed them old photos 表示“给他们看老照片”。where her grandmother lived 修饰 street。it 指前一句的那张图片，that evening 是那个星期日晚上。']
      ],
      quiz: [
        ['Why did they change their plan?', ['The park was closed.', 'It began to rain.', 'Tickets were cheap.'], 1, '出门时下雨，随后 instead 表明他们改去了博物馆。'],
        ['What did Mei photograph?', ['A picture of a familiar street.', 'The museum guide.', 'Her cousin at the park.'], 0, 'a photo of it 中的 it 指那张有祖母住过的街道的图片。']
      ]
    },
    {
      title: '坐公交还是骑车',
      paragraphs: [
        ['Bo can get to school by bus or by bike. On a sunny day, cycling takes twenty minutes. The bus ride itself takes only fifteen minutes, but Bo usually waits ten minutes for the bus.', 'by bus 和 by bike 表示交通方式。cycling 在句中作主语。itself 强调十五分钟只计算乘车过程，but 后面补上了候车时间。'],
        ['Cycling is usually faster for Bo if he counts the waiting time. On rainy days, however, he chooses the bus because he can keep his books dry.', 'faster 是 fast 的比较级。if 引出条件“如果算上等待时间”。however 表示转折，because 引出雨天选择公交的原因。keep his books dry 中 dry 描述书保持的状态。']
      ],
      quiz: [
        ['How long does the bus journey usually take, including the wait?', ['Ten minutes.', 'Fifteen minutes.', 'Twenty-five minutes.'], 2, '车程十五分钟加上候车十分钟，总共二十五分钟。'],
        ['Why does Bo take the bus in the rain?', ['To keep his books dry.', 'To meet a friend.', 'To avoid waiting.'], 0, '第二段 because 后面给出原因。']
      ]
    },
    {
      title: '把手机放远一点',
      paragraphs: [
        ['Nina often checked her phone while she was doing homework. A short message could turn into ten minutes of reading. As a result, she sometimes finished her work very late.', 'while she was doing homework 表示“做作业期间”。turn into 是“变成”，这里指看一条消息变成长时间阅读。As a result 引出这种习惯造成的结果。'],
        ['This week she tried a small change. She put her phone in another room for the first twenty minutes of study. Because the phone was out of reach, she found it easier to finish one task before taking a break.', 'out of reach 是“够不到”。Because 从句交代原因。found it easier to finish 中，it 占位，真正觉得更容易做的事是 finish one task。']
      ],
      quiz: [
        ['What often made Nina finish late?', ['A long walk home.', 'Reading on her phone.', 'Studying without breaks.'], 1, '第一段说明消息会引她继续阅读，接着用 As a result 说明后果。'],
        ['What did she change?', ['She put her phone in another room at first.', 'She stopped taking breaks.', 'She studied only on weekends.'], 0, '第二段明确限定在学习开始的二十分钟。']
      ]
    },
    {
      title: '便宜的水杯',
      paragraphs: [
        ['At a shop, Jun saw two cups. The green one cost less, and he liked its color. Although he wanted to buy it at first, he noticed that its lid did not close tightly.', 'one 指代 cup，避免重复。Although 引出让步，解释他本来很想买。主句 he noticed 才是句子重心，that 后面的内容是他注意到的问题。'],
        ['The other cup was more expensive, but its lid worked well. Jun carried a laptop in his bag every day, so he chose the second cup. A dry bag mattered more to him than his favorite color.', 'the other 指两者中的另一个。so 引出选择的结果。mattered more to him than 表示“对他来说比……更重要”，最后一句说明衡量两个选择的标准。']
      ],
      quiz: [
        ['What was wrong with the green cup?', ['It was too heavy.', 'It cost more.', 'Its lid was loose.'], 2, 'did not close tightly 表示盖子盖不紧，对应 loose。'],
        ['What mattered most to Jun?', ['Keeping his bag dry.', 'Buying his favorite color.', 'Getting the lowest price.'], 0, '最后一句明确把干燥的书包放在颜色前面，他的选择也说明价格并非首要因素。']
      ]
    },
    {
      title: '学完一周之后',
      paragraphs: [
        ['On Monday, Ada read a story and understood only the beginning. Each day she wrote one sentence about what she had read. By Friday, her notes showed her which parts she often missed.', 'Each day 表示每天反复进行。what she had read 指“她读过的内容”，which parts she often missed 表示她经常漏掉哪些部分。By Friday 表示到周五这个时间点为止。'],
        ['On Sunday, Ada read the first story again. This time she could explain the ending. Her notes had helped her notice small changes that were hard to see from one day to the next.', 'This time 与周一的第一次阅读相对照。that were hard to see 修饰 small changes。from one day to the next 指紧挨着的两天，作者强调短期内变化不易察觉。']
      ],
      quiz: [
        ['What did Ada write each day?', ['A whole new story.', 'One sentence about her reading.', 'A list of dates.'], 1, '第一段第二句直接给出记录的内容和长度。'],
        ['Which title best fits the story?', ['Why endings are always easy', 'A day without homework', 'How short notes showed progress'], 2, '两段围绕记录、发现遗漏和重读后的进步展开，第三个标题覆盖全文。']
      ]
    }
  ],
  math: [
    {title:'函数记号与代入求值',problems:[['设 f(x)=2x²−3x+1，求 f(−2)。','15'],['设 g(t)=1/(t+2)，求 g(0)+g(2)。','3/4'],['已知 f(x)=x²−1，求 f(a+1)−f(a)。','2a+1']]},
    {title:'表达式的定义域',problems:[['求 f(x)=1/(x−3) 的实数定义域。','(−∞,3)∪(3,+∞)'],['求 g(x)=√(2x+4) 的实数定义域。','[−2,+∞)'],['求 h(x)=√(x+1)/(x−2) 的实数定义域。','[−1,2)∪(2,+∞)']]},
    {title:'读图与值域',problems:[['折线图依次用直线段连接 A(−2,1)、B(0,3)、C(2,−1)，三个端点均包含。求 f(0) 与 f(1)。','f(0)=3，f(1)=1'],['同一折线图依次连接 (−2,1)、(0,3)、(2,−1)，三个点均包含。写出定义域和值域。','定义域 [−2,2]，值域 [−1,3]'],['抛物线 y=x² 的图像只保留 −1≤x≤2 的部分，它的最低点在哪里？值域是什么？','最低点 (0,0)，值域 [0,4]']]},
    {title:'分段函数与分界点',problems:[['f(x) 在 x<1 时取 2x，在 x≥1 时取 x+3。求 f(0)、f(1)、f(2)。','分别为 0、4、5'],['g(x) 在 x≤0 时取 −x，在 x>0 时取 x²。求 g(−2)+g(2)。','6'],['h(x) 在 x<2 时取 x+1，在 x=2 时取 0，在 x>2 时取 x−1。求所有满足 h(x)=1 的 x。','只有 x=0']]},
    {title:'函数的单调性',problems:[['线段图像从 (−3,4) 连到 (2,−1)。在整个定义域内函数是严格递增还是严格递减？','在 [−3,2] 上严格递减'],['折线依次连接 (−2,0)、(0,3)、(3,1)。分别写出严格递增和严格递减区间。','严格递增 [−2,0]，严格递减 [0,3]'],['f(x)=(x−1)²。分别写出顶点两侧的单调区间。','在 (−∞,1] 上严格递减，在 [1,+∞) 上严格递增']]},
    {title:'函数的奇偶性',problems:[['在全体实数上，f(x)=x⁴−2x² 是奇函数、偶函数还是非奇非偶函数？','偶函数，f(−x)=f(x)'],['在全体实数上，g(x)=x³−x 的奇偶性如何？','奇函数，g(−x)=−g(x)'],['h(x)=x²，定义域限定为 [−1,2]。它是偶函数吗？','非奇非偶，定义域关于原点不对称']]},
    {title:'函数基础综合练习',problems:[['f(x)=√(4−x²)。写出实数定义域、值域及奇偶性。','定义域 [−2,2]，值域 [0,2]，偶函数'],['g(x) 在 x<0 时取 x²，在 x≥0 时取 x+1。求 g(−2)−g(0)，并判断奇偶性。','差为 3，非奇非偶'],['h(x)=1/(x²+1)。求 h(0)，并写出最大值和实数范围上的值域。','h(0)=1，最大值为 1，值域 (0,1]']]}
  ],
  fin: [
    {title:'本金和利息从哪里来',sections:[['把一笔钱分成两部分','假设存入 1,000 元，一年到期取回 1,020 元。起初交付的 1,000 元是本金，按约定额外得到的 20 元是利息。'],['算一算','在没有费用、税费或中途存取的例子里，到期金额等于本金加利息。已知到期金额时，用它减去本金也能反推出利息。']],check:['存入 800 元，到期共取回 816 元，利息是多少？','816−800=16 元。']},
    {title:'年利率 2% 是什么意思',sections:[['先看时间单位','年利率 2%，表示在约定条件下每 100 元本金按一年计算产生 2 元利息。比较利率时先看它对应一年、一个月还是整段期限。'],['把百分号放进算式','以单利且按年等比例计息为例，2,000 元存半年，利息为 2,000×0.02×0.5=20 元。具体产品按合同规定日期和规则计算。']],check:['同样按单利计算，3,000 元以年利率 2% 存一年，利息是多少？','3,000×0.02=60 元。']},
    {title:'单利与复利',sections:[['用同一笔钱比较','1,000 元，年利率 5%，持有两年。单利每年都按最初的 1,000 元计息，每年 50 元，两年后共 1,100 元。'],['第二年的本金发生了什么','每年末利息并入本金时，第一年末有 1,050 元。第二年利息是 1,050×5%=52.5 元，到期共 1,102.5 元。多出的 2.5 元来自第一年的利息也参与计息。']],check:['按年复利、年利率 10%，100 元两年后有多少？','100×1.1×1.1=121 元。']},
    {title:'通胀和购买力',sections:[['同样的钱可以买多少','假设一篮固定商品从 100 元涨到 105 元。手上有 100 元时，原来可以买一篮，现在只够买约 0.952 篮。通胀衡量总体物价水平的变化，单件商品涨价不能直接代表整个经济的通胀率。'],['金额增加也要考虑价格','若存款一年从 100 元增加至 102 元，而这篮商品涨至 105 元，实际能买 102÷105≈0.971 篮。账户金额增加了，按这篮商品衡量的购买力下降了约 2.86%。']],check:['原价 50 元的一篮商品涨到 55 元，手里的 110 元能买几篮？','110÷55=2 篮。']},
    {title:'收益与收益率',sections:[['收益是金额','假设一笔投入从 500 元变成 525 元，全程没有追加、取出、分红和费用。这笔收益为 25 元。'],['收益率是比例','收益率为收益除以初始投入，这里是 25÷500=5%。若另一笔 2,000 元赚了 60 元，收益金额更高，但收益率为 3%。比较收益率还要留意持有时间与风险。']],check:['在相同条件下，800 元投入变成 760 元，收益率是多少？','(760−800)÷800=−5%，即亏损 5%。']},
    {title:'风险、预期与实际结果',sections:[['同一笔投入可能有不同结果','设想一个简化情形：投入 100 元，一年后有一半机会得到 120 元，一半机会得到 90 元。两种情况下收益率分别为 20% 和 −10%。'],['预期是加权平均','按给定概率计算，预期收益率为 0.5×20%+0.5×(−10%)=5%。单次参与可能赚也可能亏。例子里的概率是已知的教学假设，现实中的概率通常只能估计。']],check:['在这个例子里，一年后一定能拿到 105 元吗？','不能。105 元是两种结果的概率加权平均，单次结果设定为 120 元或 90 元。']},
    {title:'用一笔储蓄串起全周',sections:[['设定一个可复算的例子','假设存入 1,000 元，固定年利率 3%，持有一年且没有费用，到期本息共 1,030 元，名义收益率为 3%。'],['看一年后的实际购买力','若同期整体物价涨 2%，到期金额折合年初购买力约 1,030÷1.02=1,009.80 元，实际收益率约 0.98%。若物价涨 5%，同样的到期金额折合约 980.95 元。即使约定利息明确，未来购买力仍受物价变化影响。']],check:['若物价完全不变，这个例子的实际收益率是多少？','3%。物价不变时，购买力增长与金额增长相同。']}
  ]
};

lessons.en[0] = {
 title:'Why Waiting Feels Longer',
 paragraphs:[
 ['When a screen appeared at the bus stop outside a small library, passengers soon began to say that the service had improved. The buses, however, were following exactly the same timetable. The screen had changed what people knew about the wait. Had it also changed what they meant by a better service?', '首段把乘客的判断与时刻表并置。however 后面的事实排除了一个直观解释：公交按计划发车的频率没变。what they meant by a better service 指乘客用什么标准判断服务好坏。末句把问题留给下文。'],
 ['Before the screen arrived, one passenger would sometimes leave the stop to buy coffee, only to return just as her bus pulled away. On other mornings she stayed where she was, afraid to open a book in case she missed the bus. A five-minute wait could fill her whole attention even when it took up very little of her day.', 'would sometimes 表示过去偶尔重复的行为。only to return… 写出买咖啡后的意外结果；just as 把她回来与车开走放在同一瞬间。最后一句用 fill her whole attention 和 take up very little of her day 区分注意力成本与钟表时间。'],
 ['Now she could read if the next bus was twelve minutes away and put her book back when it was two minutes away. What the screen gave her, then, may have been less a sense of speed than a sense of control. To find out whether others felt the same way, the library would need to hear from the passengers who never stopped to tell their stories.', '两个 if 条件展示信息怎样改变行动。less A than B 把解释的重心从速度移到掌控感。may have been 表明作者在提出解释。最后一句指出证据边界：主动讲述体验的人可能与沉默的乘客有不同感受。']
 ],
 quiz:[
 ['哪条证据最直接支持“掌控感提升”？',['乘客说服务变好了','乘客根据倒计时决定何时读书、何时收书','站牌在图书馆外'],1,'根据分钟数安排动作说明信息改变了乘客的选择。第一项只报告评价。'],
 ['only to return 在第二段起什么作用？',['解释买咖啡的目的','表示她主动决定错过车','引出与她期待相反的结果'],2,'她原想在空档买杯咖啡，回来却正遇上车开走。'],
 ['作者为何保留 may？',['单个乘客的经验支持一种解释，尚不足以概括所有人','无法确认屏幕是否安装','作者怀疑公交有时刻表'],0,'第三段从个案推断心理原因，最后一句进一步提醒我们听取不同乘客的经验。'],
 ['哪项调查最能检验作者的解释？',['只数安装后的乘客人数','询问不同乘客是否更能安排等待时间，并比较实际候车时间','比较咖啡价格'],1,'同时观察可支配时间的体验与实际等待，才有机会区分掌控感与速度。']
 ]};
lessons.math[0]={title:'一点的函数值，能改变极限吗？',problems:[
 ['设 x≠1 时 f(x)=(x²−1)/(x−1)，f(1)=5。分别求 f(0.99)、f(1.01)、f(1)。','1.99，2.01，5。'],
 ['设 x≠1 时 f(x)=(x²−1)/(x−1)，f(1)=5。求 x→1 时的左极限、右极限与双侧极限。','左极限、右极限与双侧极限均为 2。'],
 ['设 x≠1 时 f(x)=(x²−1)/(x−1)，f(1)=5。判断 f 在 1 处是否连续。若仅改变 f(1)，应取什么值才能连续？','当前不连续。取 f(1)=2 时连续。'],
 ['变式：x<1 时 g(x)=x+1，x>1 时 g(x)=3−x，g(1)=a。求使 g 在 1 处连续的 a。若右侧改为 4−x，还存在这样的 a 吗？','原式 a=2。改动后左右极限分别为 2 与 3，不存在这样的 a。']
 ]};
lessons.fin[0]={title:'利息跑赢通胀了吗？',sections:[
 ['同一笔钱，一年以后','你把 1,000 元存一年，年利率 2%，到期一次还本付息。你平常买的一篮子商品今天卖 100 元，一年后同一篮卖 103 元。本题忽略税费，允许用小数篮衡量购买力。'],
 ['先选比较尺度','账户余额以元计，购买力可以用“能买几篮相同商品”计。先各算一次，再用一句话解释两个结果为何方向不同。']
 ],tasks:[
 ['到期利息和账户余额分别是多少？','利息 1,000 × 2% = 20 元；余额 1,020 元。'],
 ['存款前和到期后各能买几篮？购买力变化百分之几？','起初 10 篮；到期 1,020 ÷ 103 ≈ 9.903 篮。相对变化约 −0.97%。'],
 ['用自己的话解释：余额变多，为什么能买的东西变少？如果商品仍卖 100 元，结论会怎样？','本例中存款增长 2%，商品价格增长 3%，每元钱换到的商品减少。若价格仍为 100 元，则可以买 10.2 篮，购买力增加 2%。']
 ]};



// Each case starts with a clean namespace. Only the specified initial values vary.
const sample = (input, output) => ({input, output: String(output)});
const vary = (variables, output) => ({variables, output: String(output)});
const functionCheck = (name, ...checks) => ({
  functions: checks.map(([args, expected]) => [name, args, expected])
});
const requires = (nodes, hint) => ({requires: [[nodes, hint]]});
const loop = requires('For|While|ListComp|GeneratorExp', '请让程序重复处理每个数据。');
const listWork = requires('List|ListComp|list', '请建立列表，把数据存进去后再处理。');
const pyCases = {
  'pbook-02': {
    guide0: [vary({n:2},'5\n10')],
    guide1: [vary({a:'5',b:'9'},'95\n4')],
    guide2: [vary({name:'Mint'},'i\nn\nMi')],
    guide3: [vary({items:9,size:3},'3盒，剩0颗')],
    modify: [vary({name:'  river  '}, 'RIVER')],
    debug: [vary({name:'  Town '}, 'Town')],
    independent: [vary({lessons:3, minutes:35},105),vary({lessons:0,minutes:50},0)],
    transfer: [vary({code:'042', temp:-5},'042:-5')]
  },
  'pbook-03': {
    modify: [vary({names:['D','E']},'D')],
    debug: [vary({names:['Y','Z','A']},'C')],
    independent: [vary({colors:['ink','sky','sea']},'sky\n2')],
    transfer: [vary({names:['Z','Q','P']},'P\nZ')]
  },
  'pbook-04': {
    guide0: [vary({total:5},'7\n10\n14'),vary({total:1},'3\n6\n10')],
    guide2: [vary({bag:['灯','纸']},'灯 橡皮')],
    guide3: [vary({nums:[0,-2,7,1]},'[0, -4, 14, 2]')],
    modify: [vary({values:[0,7,1,2]},7),vary({values:[3,9]},12)],
    debug: [vary({values:[1,5,7,6]},13),vary({values:[-5,4]},-1)]
  },
  'pbook-05': {
    guide0: [vary({score:59},'再试'),vary({score:61},'通过')],
    guide1: [vary({temp:-2},'冻结'),vary({temp:3},'正温')],
    guide2: [vary({has_card:false},'稍后再来'), vary({is_open:false},'稍后再来')],
    guide3: [vary({score:69},'再试'),vary({score:70},'通过'),vary({score:90},'优秀')],
    modify: [vary({score:11},'继续'),vary({score:12},'达标'),vary({score:16},'达标')],
    debug: [vary({score:9},'继续'),vary({score:11},'达标')],
    independent: [vary({temp:-2},'冻结'),vary({temp:3},'正温'),vary({temp:-7},'冻结'),vary({temp:12},'正温')],
    transfer: [vary({alerts:['rain']},'开放'),vary({alerts:['wind']},'开放'),vary({alerts:[]},'开放'),vary({alerts:['wind','rain']},'暂停')]
  },
  'pbook-06': {
    modify: [vary({counts:{A:5}},9)],
    debug: [vary({counts:{A:10}},11)],
    transfer: [vary({data:{A:[5,6],B:[1,2]}},'6\n2')]
  },
  'pbook-07': {
    guide0: [sample('-4',-8),sample('0',0)],
    guide2: [sample('3\n2\nend',10),sample('end',0)],
    modify: [vary({n:1},1),vary({n:4},'4\n3\n2\n1')],
    debug: [vary({n:0},''),vary({n:2},'2\n1')],
    independent: [sample('1\n0\n8\nend\n40',9)],
    transfer: [sample('9\n10\n11\n-1\n23',2)]
  },
  'pbook-08': {
    independent: [sample('17',51)],
    transfer: [sample(' MiXeD  \n  A b ', 'mixed\na b')]
  },
  'pbook-10': {
    modify: [vary({text:'{"level": 12}'},12)],
    debug: [vary({text:'{"level": 0}'},0)],
    transfer: [sample('-4',-3),sample('0.1','格式错误')]
  },
  'pbook-12': {
    modify: [vary({x:14,speed:4},15)],
    debug: [vary({x:1,speed:3},4)],
    transfer: [vary({heights:[4,2,8]},'2\n6'),vary({heights:[0,1,2]},'')]
  },
  'pbook-13': {
    modify: [vary({xs:[1,4,10]},7)],
    debug: [vary({xs:[1,3,6]},9)]
  },
  'pbook-14': {
    modify: [vary({hits:0},20),vary({hits:4},60)],
    debug: [vary({hits:1},25)]
  },
  'pbook-15': {
    modify: [vary({steps:[-1,6]},10)],
    debug: [vary({steps:[3,-5]},-2)]
  },
  'pbook-16': {
    modify: [vary({rows:[{temp:'1'},{temp:'0'}]},1)],
    debug: [vary({rows:[{temp:'2'},{temp:'9'}]},9)],
    transfer: [sample('{"type":"Point","coordinates":[120,-7]}','-7\n120')]
  },
  'pbook-17': {
    modify: [vary({data:{items:[{stars:8},{stars:2},{stars:13}]}},13)],
    debug: [vary({data:{items:[{stars:0},{stars:2},{stars:7}]}},9)]
  },
  'pbook-18': {
    modify: [vary({topics:[{id:1,title:'日照'},{id:2,title:'水温'}]},'水温')],
    debug: [vary({topics:[{id:1,title:'风速'},{id:2,title:'湿度'}]},'风速')]
  },
  'pbook-19': {
    modify: [vary({rows:[['lin','北'],['iris','南']]},'北')],
    debug: [vary({rows:[['lin','北'],['iris','南']]},'南')]
  },
  'pbook-20': {
    modify: [vary({checks:{样式:true,迁移:false,数据:true,发布:true}},3)],
    debug: [vary({checks:{样式:false,迁移:false}},0)]
  },
  'py-01': {
    modify: [vary({first:4,second:9},13)],
    debug: [vary({reading:10,coding:9},19)],
    independent: [vary({morning:45,evening:10},'55\n1208')],
    transfer: [vary({a:'02',b:'06',short:2,long:6},'0206\n4')]
  },
  'py-02': {
    modify: [sample('0\n5',5)],
    debug: [sample('2\n9',7),sample('0\n0',0)]
  },
  'py-03': {
    modify: [sample('19','继续'),sample('21','超过')],
    debug: [sample('20','达标'),sample('17','继续')]
  },
  'py-04': {
    modify: [vary({records:[3,10,20]},30)],
    debug: [vary({records:[]},0),vary({records:[9,2]},11)]
  },
  'py-05': {
    modify: [vary({records:[['金融',9],['数学',9]]},1)],
    debug: [vary({records:[['数学',3],['数学',2]]},5)]
  },
  'py-07': {
    modify: [vary({totals:{数学:5,金融:2}},'数学 5\n英语 0\n金融 2')]
  }
};
const pyContracts = {
  'pbook-02': {transfer: requires('JoinedStr','试着使用 f 字符串，把编号和温度放进花括号。')},
  'pbook-03': {independent:listWork, transfer:listWork},
  'pbook-04': {
    guide0:loop,
    guide1:{requires:[['For','让 for 循环依次取出 2、4、6。'],['range','用 range 改变步长。']]},
    guide3:loop,
    independent: {requires:[['For','用 for 依次取出每个数。'],['range','用 range 给出起点、终点和步长。']]},
    transfer: requires('ListComp','题目要求用列表推导式建立平方列表。')
  },
  'pbook-06': {
    independent: {requires: [...loop.requires,['Dict|DictComp|dict|Counter','把次数记录在字典里。']]}
  },
  'pbook-07': {modify:loop,debug:loop,independent:loop,transfer:loop},
  'pbook-08': {
    modify: functionCheck('gap',[[5,7],-2],[[0,0],0]),
    debug: functionCheck('gap',[[21,3],18],[[4,9],-5]),
    independent: functionCheck('fee',[[2],6],[[4,5],20],[[0,8],0]),
    transfer: functionCheck('clean',[['  A b  '],'a b'],[['  '],''])
  },
  'pbook-09': {
    modify:{classes:['Meter']}, debug:{classes:['Meter']},
    independent:{classes:['Box']}, transfer:{classes:['Sensor','DistanceSensor']}
  },
  'pbook-10':{independent:{file:true}},
  'pbook-11':{
    modify: {...functionCheck('left',[[5,6],0],[[9,5],4]), assertions:2},
    debug: {...functionCheck('left',[[1,4],0],[[4,1],3]), assertions:1},
    independent: {...functionCheck('double',[[0],0],[[-3],-6],[[9],18]), assertions:2},
    transfer: {...functionCheck('eligible',[[4],false],[[5],true],[[8],true]), ...loop}
  },
  'pbook-13':{independent:loop},
  'pbook-15':{independent:loop},
  'py-04': {
    independent:{requires:[...loop.requires,...listWork.requires]},
    transfer:{requires:[...loop.requires,...listWork.requires]}
  },
  'py-06': {
    modify:functionCheck('total_minutes',[[[2,3,4],3],7]),
    debug:functionCheck('total_minutes',[[[2,3]],5],[[[]],0]),
    independent:functionCheck('count_met',[[[1,2,5],2],2],[[[],7],0]),
    transfer:functionCheck('remaining',[[2,[1,4]],0],[[9,[]],9])
  },
  'py-07': {
    debug:requires('FunctionDef','把更新字典的逻辑写入函数。'),
    independent:requires('FunctionDef','请把汇总步骤封装成函数。'),
    transfer:requires('FunctionDef','请定义函数按科目累计。')
  }
};

function exerciseCases(id, step, exercise) {
  const base = exercise.tests || [sample(exercise.input || '',exercise.output ?? '')];
  const extra = pyCases[id]?.[step] || [];
  const contract = pyContracts[id]?.[step] || {};
  return [...base,...extra].map((test,i) => i === 0 ? {...test,...contract} : test);
}



const warmups = [
  {
    title:'变量怎么变', prompt:'初始值 n = 4。让 n 在原来的基础上增加 3，再打印 n。',
    starter:'n = 4\n', solution:'n = 4\nn = n + 3\nprint(n)',
    tests:[sample('',7),vary({n:10},13),vary({n:-3},0)].map(t=>({...t,finalValues:{n:Number(t.output)}})),
    hint:'先算等号右边，再把新值存回 n。', back:'pbook-02/guide0'
  },
  {
    title:'数字和文字', prompt:'第一行把文字 a 和 b 接起来，第二行把它们转成整数再相加。各打印一次。',
    starter:'a = "2"\nb = "3"\n', solution:'a = "2"\nb = "3"\nprint(a + b)\nprint(int(a) + int(b))',
    tests:[sample('','23\n5'),vary({a:'4',b:'8'},'48\n12'),vary({a:'03',b:'1'},'031\n4')],
    hint:'引号里的数字可以拼接。要计算，用 int() 分别转换两个值。',back:'pbook-02/guide1'
  },
  {
    title:'读入一个数',prompt:'从输入区读一个整数，给它加 1 再输出。试试先输入 8。',
    starter:'s = input()\n',solution:'s = input()\nprint(int(s) + 1)',
    tests:[sample('8',9),sample('0',1),sample('-4',-3)],
    hint:'input() 交给你一段文字。先把它变成整数，再做加法。',back:'pbook-07/guide0'
  },
  {
    title:'找到首尾字符',prompt:'name 保存一个非空单词。第一行显示第一个字符，第二行显示最后一个字符。',
    starter:'name = "Iris"\n',solution:'name = "Iris"\nprint(name[0])\nprint(name[-1])',
    tests:[sample('','I\ns'), vary({name:'Town'},'T\nn'),vary({name:'A'},'A\nA')],
    hint:'从左边数，第一个位置是 0。从右边数，最后一个位置是 −1。',back:'pbook-02/guide2'
  },
  {
    title:'刚好 60 分',prompt:'满 60 分就打印“通过”，否则打印“再试”。把分数存进 score。先想想 59、60、61 分别走哪条路。',
    starter:'score = 60\n', solution:'score = 60\nif score >= 60:\n    print("通过")\nelse:\n    print("再试")',
    tests:[sample('','通过'),vary({score:59},'再试'),vary({score:61},'通过'),vary({score:0},'再试')],
    hint:'“满 60”包括刚好 60。把等号放在比较符号后面。',back:'pbook-05/guide0'
  }
];

function pythonTask(n, step) {
  if (n.warmup) return warmups[Number(step.slice(4))];
  if (step.startsWith('guide')) {
    const guide = n.guides[Number(step.slice(5))];
    return {...guide, starter:guide.exercise, tests:[sample(guide.input,guide.expected)]};
  }
  return n[step];
}

function launchWorker() {
  return new Worker(window.irisWorkerURL || '/runner.js');
}

function runBatch(code, cases, trace, signal) {
  return new Promise((resolve,reject) => {
    const worker = launchWorker();
    let timer;
    function finish(results,error) {
      clearTimeout(timer);
      worker.terminate();
      signal?.removeEventListener('abort',cancel);
      if (error) reject(Error(error));
      else resolve(results);
    }
    const cancel = () => finish(null,'已停止运行，代码已保留。');
    signal?.addEventListener('abort',cancel,{once:true});
    timer = setTimeout(() => finish(null,window.irisBundle?'Python 启动时间过长。请用新版 Chrome 或 Edge 打开完整文件。':'Python 环境加载较慢，请联网后重试。'), 60000);
    worker.onerror = () => finish(null,'运行环境暂时不可用，请重试。');
    worker.onmessage = ({data:message}) => {
      if (message.ready) {
        clearTimeout(timer);
        timer = setTimeout(() => finish(null,'执行超时。检查循环条件有没有改变，再试一次。'),8000);
      } else {
        finish(message.results,message.error);
      }
    };
    worker.postMessage({code,cases,trace});
  });
}

async function execute(code, inputs) {
  const [result] = await runBatch(code,[{input:inputs}],false);
  if (result.error) throw Error(result.error);
  return result.output;
}

function caseInput(test) {
  if (test.variables) return Object.entries(test.variables).map(([name,v]) =>
    name + ' = ' + JSON.stringify(v)).join('\n');
  return test.input || '使用题目初值';
}

function labMarkup(n,step) {
  const task = pythonTask(n,step);
  const cases = exerciseCases(n.id,step,task);
  const names = [...new Set(cases.flatMap(t=>Object.keys(t.variables || {})))];
  const field = key(n.id,step);
  const code = task.starter ?? task.code ?? '';
  const sampleCase = cases[0];
  const intro = task.walk ? `
    <section class="demonstration">
      <h3>先猜一猜，屏幕上会出现什么？</h3>
      <pre>${esc(task.code)}</pre>
      ${task.input ? `<p>试用输入　${esc(task.input)}</p>` : ''}
      ${area(key(n.id,step+'-guess'),'我的预测','','short-answer')}
      <button id="demo">运行示例，跟踪变化</button>
      <div id="demo-result" aria-live="polite"></div>
      <details><summary>一行一行读</summary><ol>${task.walk.map(text=>`<li>${esc(text)}</li>`).join('')}</ol></details>
    </section>` : '';
  const link = task.back ? anchor('#py/'+task.back,'回到这一步的讲解 ↗','text-link') : '';
  const vars = names.length ? `<p class="note">保留起始变量 <code>${esc(names.join('、'))}</code> 的单独赋值。验证时会替换初值，看其他情况是否也能算对。</p>` : '';
  return `${intro}${step==='example'? `<p>${esc(n.lesson)}</p><p>${esc(n.guide)}</p>`:''}
    <section class="lab">
      <h3>${task.walk?'轮到你改写':'动手试试'}</h3>
      <p>${esc(task.prompt || '先预测输出，再运行示例。')}</p>
      ${link}${vars}
      <div class="source-tools"><button id="indent">缩进 4 格</button><button id="reset-code">恢复起始代码</button></div>
      ${area(field,'Python 代码',code,'source')}
      <details class="stdin" ${sampleCase.input?'open':''}><summary>测试输入 · 每行一项</summary>
        ${area(key(n.id,step+'-input'),'运行时读取',sampleCase.input||'','short-answer')}
      </details>
      <div class="lab-actions">
        <button id="run">运行代码</button><button id="tests">${cases.length===1?'核对本题':'验证 '+cases.length+' 组数据'}</button>
        <button id="stop-code" hidden>停止</button>
      </div>
      <div id="output" aria-live="polite"></div>
      <details><summary>样例与预期输出</summary><pre>${esc(caseInput(sampleCase))}\n\n期望输出\n${esc(sampleCase.output)}</pre></details>
      ${task.hint?helpPanel(task.hint,'给我一点提示'):''}
      ${task.solution ? `<details data-help><summary>看参考代码与讲解</summary><pre>${esc(task.solution)}</pre><p>${esc(task.explanation||task.hint||'')}</p></details>` : ''}
    </section>`;
}

function showTrace(host, result, code) {
  host.innerHTML = `<pre>${esc(result.output || '（无输出）')}</pre>`;
  if (result.error) host.innerHTML += `<p class="incorrect">${esc(result.error)}</p>`;
  const history = result.history;
  if (!history?.length) return;
  const viewer = document.createElement('section');
  viewer.className = 'trace';
  host.append(viewer);
  let cursor = 0;
  function draw() {
    const state = history[cursor];
    const values = Object.entries(state.values).map(([k,v])=>`<code>${esc(k)} = ${esc(v)}</code>`).join(' ');
    viewer.innerHTML = `<div class="trace-bar"><button data-prev ${cursor?'':'disabled'}>上一步</button>
      <strong>${cursor+1} / ${history.length}</strong>
      <button data-next ${cursor+1<history.length?'':'disabled'}>下一步</button></div>
      <p>${state.after?'本段执行结束':'即将执行第 '+state.line+' 行'}</p>
      <pre>${esc(code.split('\n')[state.line-1])}</pre>
      <p>当前变量　${values||'尚未赋值'}</p>
      <p>此时输出　${esc(state.output||'尚未打印')}</p>
      ${history.length===80?'<small>跟踪显示前 80 步。</small>':''}`;
    viewer.querySelector('[data-prev]').onclick = () => {cursor--;draw()};
    viewer.querySelector('[data-next]').onclick = () => {cursor++;draw()};
  }
  draw();
}

function markReports(results, cases) {
  const passed = results.map((result,i)=> !result.error && !result.problem &&
    result.output.trimEnd() === String(cases[i].output).trimEnd());
  const count = passed.filter(Boolean).length;
  const rows = results.map((result,i)=>{
    const test = cases[i];
    const out = result.output || '（无输出）';
    const matching = result.output?.trimEnd() === String(test.output).trimEnd();
    const detail = result.problem && matching ? '输出相符　'+out+'\n再检查题目要求的做法。' :
      '预期　'+(test.output||'（无输出）')+'\n实际　'+out;

    const clue = result.error || result.problem ||
      (test.output === '边界' ? '刚好是零时，看看第一个条件有没有把零也包括进去。' :
      '对照第一行不同的输出，检查变量、条件和打印位置。');
    return `<details ${passed[i]?'':'open'}><summary>${passed[i]?'✓ 通过':'再试一次'}　测试 ${i+1}</summary>
      <pre>${esc(caseInput(test))}\n${esc(detail)}</pre>
      ${passed[i]?'':`<p class="incorrect">${esc(clue)}</p>`}</details>`;
  }).join('');
  return {ok:count===cases.length,html:`<h3>通过 ${count} / ${cases.length} 组</h3>${rows}`};
}

let activeRun;
function wireLab(n, step) {
  const root = $('.lab');
  if (!root) return;
  const task = pythonTask(n,step);
  const editor = root.querySelector('.source');
  const input = root.querySelector('.stdin textarea');
  const out = $('#output');
  const stop = $('#stop-code');
  let undo;
  const reset = $('#reset-code');
  const changed = () => {
    editor.dispatchEvent(new Event('input',{bubbles:true}));
    editor.focus();
  };
  reset.onclick = () => {
    const previous = editor.value;
    editor.value = undo ?? task.starter ?? task.code ?? '';
    undo = undo == null ? previous : undefined;
    reset.textContent = undo == null ? '恢复起始代码' : '撤销恢复';
    changed();
  };
  $('#indent').onclick = () => {
    editor.setRangeText('    ', editor.selectionStart,editor.selectionStart,'end');
    changed();
  };
  editor.addEventListener('keydown',e=>{
    if (e.key==='Tab' && !e.shiftKey) {
      e.preventDefault();
      $('#indent').click();
    }
  });
  editor.autocapitalize = 'off'; editor.setAttribute('autocomplete','off');
  editor.setAttribute('autocorrect','off');
  const buttons = [$('#run'),$('#tests'),$('#demo')].filter(Boolean);
  const invalidate = () => {
    activeRun?.abort();
    out.textContent = '已修改，重新运行或验证。';
  };
  editor.oninput = input.oninput = invalidate;
  for (const button of buttons) button.onclick = async () => {
    const testing = button.id==='tests';
    const demo = button.id==='demo';
    const target = demo?$('#demo-result'):out;
    const source = demo ? task.code : editor.value;
    if (!source.trim()) {target.textContent='先写一行代码吧。';return}
    const cases = testing ? exerciseCases(n.id,step,task) : [{input:demo?task.input:input.value}];
    const controller = new AbortController();
    activeRun = controller;
    stop.hidden = false;
    stop.onclick = () => controller.abort();
    buttons.forEach(b=>b.disabled=true);
    target.textContent = '正在准备 Python 环境…';
    try {
      const results = await runBatch(source,cases,!testing,controller.signal);
      if (!target.isConnected || controller.signal.aborted) return;
      if (testing) {
        const report = markReports(results,cases);
        target.innerHTML = report.html;
        assess(n,step,report.ok ? 'passed' : 'retry');
      } else {
        showTrace(target, results[0],source);
        if (!demo && !results[0].error && !recordFor(n,step)) assess(n,step,'ran');
      }
    } catch (err) {
      target.textContent = err.message;
    } finally {
      buttons.forEach(b=>b.disabled=false);
      stop.hidden = true;
      if (activeRun===controller) activeRun=null;
    }
  };
}



const drillGroups = [
  [0,4,'第一轮 · 先练四题'],[4,8,'巩固基础'],[8,14,'换个条件'],
  [14,18,'找到错因'],[18,20,'联系应用'],[20,22,'隔天复测'],[22,24,'一周复测']
];

function helpPanel(value,label) {
  return `<details data-help><summary>${esc(label)}</summary><p>${esc(value)}</p></details>`;
}

const foundations = [
  null,
  ['读懂区间和数轴','−1 < x ≤ 2，两头的数都能取吗？','把 −1 代入左边，−1 比自己小吗？不成立，所以画空心圈。把 2 代回两边，两句都成立，在 2 画实心点。中间连起来，写成 (−1, 2]。'],
  ['用两点求斜率','从 (1, 3) 走到 (4, 9)，平均每向右走一格要升几格？','横向一共走 4−1＝3 格，纵向升 9−3＝6 格。6÷3＝2。先认清分母是横向变化，再让两个点慢慢靠近。'],
  ['判断一个乘积的正负','当 x 在 1 和 3 之间时，(x−1)(x−3) 是正还是负？','两处零点把数轴分成三段。中间取 2，两个因子分别为 1 和 −1。在整个中间段，第一个始终为正，第二个始终为负，乘积就始终为负。'],
  ['倒着想求导','哪些函数求导后得到 2x？','x² 求导得到 2x，x²＋7 也一样，因为常数没有变化。用 C 代表任意常数，在一个区间里把这一族答案写作 x²＋C。'],
  ['把许多小块加起来','长 3 米、宽 2 米的长方形，等分成 6 个竖条后面积是多少？','每条宽 3÷6＝0.5 米，高 2 米，面积 1 平方米。6 条合起来正好是 6 平方米。若顶边弯曲，各条的高度要分别估计。'],
  ['分清长度、面积和体积','一张纸板面积 6 平方厘米，厚 0.2 厘米，一张占多少空间？','底面积乘厚度得 6×0.2＝1.2 立方厘米。把物体切成许多薄片时，先问每片的面积，再乘薄片的厚度。'],
  ['把函数代回等式','y=x²＋1 满足 y′=2x 吗？还满足 y(0)=0 吗？','先求导，得到 2x，符合第一句。代 x=0 得 y=1，第二句不符合。一道题同时列出两项要求，就要逐项检查。'],
  ['区分位置和移动','从 A(1, 2, 0) 走到 B(4, 1, 2)，每个方向各走了多少？','终点减起点，分量依次为 4−1、1−2、2−0，得到 (3, −1, 2)。负号表示第二个方向往回走。'],
  ['先让一个变量不动','f(x,y)=x²＋xy，先把 y 固定为 3，还剩几个变量？','代入 y=3，剩下 x²＋3x，只有 x 会动。现在像一元函数那样求导，得到 2x＋3。固定一个量的想法会反复用到。'],
  ['切开平面区域','三角形满足 0≤y≤x≤2。固定 x=1 时，y 从哪里走到哪里？','把 x 换成 1，得到 0≤y≤1。在纸上画一条从 (1,0) 到 (1,1) 的竖线。若改成 x=1.5，竖线就长到 1.5。'],
  ['区分路程与位移','沿数轴从 0 走到 3，再走回 1，总路程和位移分别是多少？','第一段走 3，回程走 2，路程 3＋2＝5。算位移时回程带负号，3−2＝1。积分前也要想清是否计入方向。'],
  ['把一项与前几项的和分开','依次加 1/2、1/4、1/8，第三项和前三项的和各是多少？','第三项是 1/8。把前三项都换成八分之几，得到 4/8＋2/8＋1/8＝7/8。讨论级数收敛时，跟踪的是这些部分和。']
];
function foundation(n) {
  const [title,question,walk]=foundations[n.chapter];
  return '<details class="foundation"><summary>先补一小步 · '+esc(title)+'</summary><p>'+esc(question)+'</p><details><summary>想好了，看看怎么算</summary><p>'+esc(walk)+'</p></details></details>';
}

function mathIntro(n) {
  const unit = n.unit;
  let visual = '';
  if (n.id==='math-1-1') {
    visual = `<section class="notebook">
      <h3>根号和分母，哪一步会卡住？</h3>
      <p class="formula">f(x) = √(x − 2) ÷ (x − 3)</p>
      <p>点一个数代进去试试。开平方要保证根号里至少是 0，做除法时分母必须避开 0。</p>
      <div class="number-track">${[1,2,3,4,5].map(x=>`<button data-point="${x}">${x}</button>`).join('')}</div>
      <div id="point-result" aria-live="polite"></div>
      <details><summary>把所有可用的数写成一个区间</summary>
        <p>先留下 x ≥ 2 的部分，再拿掉 3。答案是 [2, 3) ∪ (3, +∞)。方括号表示包含端点，圆括号表示跳过端点，∪ 把两段合起来。</p>
      </details>
    </section>`;
  }
  return `<p class="lead">${esc(unit.intro)}</p>${foundation(n)}${visual}
    <section class="worked"><h3>跟着做一遍</h3><p>${esc(unit.demo)}</p></section>
    <h3>第一轮，先试 4 道</h3>${drillLinks(n,0,4)}
    <p class="note">余下 20 道按需要选做。打开本节目录，可以直接挑变式、辨错或复测。</p>
    ${anchor(route('math',n,'explore'),'选做小探究 →','text-link')}`;
}

function drillLinks(n,start,end) {
  return n.unit.items.slice(start,end).map((q,i)=>{
    const step = 'drill'+(start+i);
    return `<a class="question-link" href="${route('math',n,step)}"><b>${start+i+1}</b><span>${esc(q.prompt)}</span><small>${stateText(n,step)||'›'}</small></a>`;
  }).join('');
}

function inquiry(n) {
  const square = n.id==='math-1-1';
  const research = square ? `
    <h3>数越大，平方就一定越大吗？</h3>
    <p>先看 1、2、3。它们的平方依次是 1、4、9。现在给这张表补上负数。横轴放原数，纵轴放平方，试着画出七个点。</p>
    <div class="squares">${[-3,-2,-1,0,1,2,3].map(x=>`<button data-square="${x}"><span style="height:${x*x*8+2}px"></span>${x}</button>`).join('')}</div>
    <p id="square-result" aria-live="polite">点一个柱子读出对应的平方。</p>` : '';
  return `${research}<p>${square?'找一对原数，看看原来排在前面的数，平方以后能不能排到后面。试着给猜想补上一个条件。':esc(n.unit.explore)}</p>
    ${area(key(n.id,'conjecture'),'最初的猜想')}
    ${area(key(n.id,'evidence'),'支持它的证据，或推翻它的反例')}
    ${area(key(n.id,'conclusion'),'加上什么条件，结论才成立？')}
    ${square? helpPanel('−3 < −2，但 9 > 4，一个反例就能推翻原来的说法。换成 0 ≤ a < b，因为 b − a 和 b + a 都是正数，所以 (b − a)(b + a) = b² − a² > 0。这一步解释了为什么所有非负数都符合。','看反例和推导'):''}`;
}

function mathDrill(n,step) {
  const index = Number(step.slice(5));
  const q = n.unit.items[index];
  const checked = q.check != null && String(q.check).trim() !== '';
  return `<small class="eyebrow">${drillGroups.find(([a,b])=>index>=a&&index<b)[2]}</small>
    <div class="problem"><h2 id="problem">${esc(q.prompt)}</h2><button id="copy">复制题目</button></div>
    ${area(key(n.id,step+'-draft'),'写下推理和计算过程')}
    ${checked?`<div class="quick-check"><label>最后的数值<input id="numeric" type="text" inputmode="text" placeholder="小数或分数" data-key="${key(n.id,step+'-value')}" value="${esc(data[key(n.id,step+'-value')])}"></label>
        <button id="verify-value">核对数值</button></div><p id="number-result" role="status"></p>`:
        '<p class="note">这道题按步骤自评。先写下自己的答案，再与下面的过程对照。</p>'}
    ${helpPanel(q.hint,'提示 · 从哪里开始')}${foundation(n)}
    <details data-help><summary>逐步看推导</summary><ol class="reasoning">
      ${q.steps.map(line=>`<li>${esc(line)}</li>`).join('')}</ol>
    </details>
    ${helpPanel(q.answer,'核对答案')}
    ${index===3?`<div class="notebook"><h3>四题练完后，按需要继续</h3><p id="round-advice" aria-live="polite"></p>
      ${anchor(route('math',n,'drill8'),'练一道变式','action')}
      ${anchor(route('math',n,'drill14'),'找一道错因','action')}
      ${anchor(route('math',n,'explore'),'试试小探究','action')}</div>`:''}`;
}

function asNumber(value) {
  const raw = String(value).normalize('NFKC').replaceAll('−','-').replace(/\s*\/\s*/g,'/').trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(raw)) return NaN;
  const [a,b=1] = raw.split('/').map(Number);
  return a/b;
}

function financeVisual(n,step) {
  if (n.id==='bank-23' && ['topic1','topic2','topic3'].includes(step)) {
    return `<section class="notebook"><h3>同样的 1,000 元，怎么分给两家店？</h3>
      <p>晴天冰店涨 20%，伞店跌 10%。雨天两家正好反过来。把滑块拉到最左端、正中、最右端，对照两种天气的结果。</p>
      <label>分给冰店的金额（元）<input type="range" id="ice" min="0" max="1000" step="50" value="${step==='topic2'?800:500}"></label>
      <div id="weather" aria-live="polite"></div>
      <details><summary>算得一样，就一定没有风险吗？</summary><p>两家店开在同一条街。暴雨封路时，若两家都跌 20%，怎样分都只剩 800 元。想想模型漏掉了哪种情况。</p></details>
    </section>`;
  }
  if (step!=='case' && step!=='topic0') return '';
  if (n.id==='bank-22' && step==='topic0') return `<section class="notebook">
    <h3>从明年往今天倒着算</h3>
    <p>想象一只只放一年的存钱罐。今天放的钱加上这一年的利息，要刚好凑够明年的 105 元。先猜，利率升高，今天需要放进去的钱会变多还是变少？</p>
    <label>年折现率（%）<input type="range" id="discount" min="0" max="15" value="5"></label>
    <p id="today-value" aria-live="polite"></p>
  </section>`;
  if (n.id==='bank-02') return `<section class="notebook">
    <h3>一本书标价 20 美元</h3><p>先按每美元 7 元算一遍，再试试明天涨到 7.2 元会怎样。</p>
    <label>一美元换多少元人民币？<input id="exchange" type="range" min="60" max="80" value="70"></label>
    <p id="conversion" aria-live="polite"></p>
    <p>忽略手续费。拖动滑块，看看只改汇率会怎样。手上已有 20 美元时，需要付出的美元数会变吗？</p>
    </section>`;
  if (n.id==='bank-03') return `<section class="notebook">
    <h3>书店今天收货，谁在等这笔钱？</h3>
    <div class="switches"><button data-credit="0">今天结清</button><button data-credit="1">60 天后结清</button><button data-credit="2">向银行借款</button></div>
    <p id="credit-story" aria-live="polite"></p>
    </section>`;
  return '';
}

function financeLesson(n,step) {
  const lesson = n.topics[Number(step.slice(5))];
  return `<div class="worked"><h3>先看情境</h3><p>${esc(lesson.example)}</p></div>
    ${financeVisual(n,step)}
    <h3>为什么会这样？</h3><p>${esc(lesson.explain)}</p>
    <h3>换你来判断</h3><p>${esc(lesson.prompt)}</p>
    ${area(key(n.id,step+'-draft'),'写下你想到的原因、数字或条件')}
    ${helpPanel(lesson.answer,'核对思路和结论')}
    <details><summary>回看本章概念</summary>${n.reading.map(r=>`<h4>${esc(r.title)}</h4><p>${esc(r.text)}</p>`).join('')}</details>`;
}

function updateRound(n) {
  const advice=$('#round-advice');
  if (!advice) return;
  const states=[0,1,2,3].map(i=>recordFor(n,'drill'+i)?.state);
  const first=states.findIndex(state=>!stateIsDone(state));
  const independent=states.filter(state=>state==='independent').length;
  advice.innerHTML=first>=0 ? '已完成 '+states.filter(stateIsDone).length+' / 4。'+anchor(route('math',n,'drill'+first),'先完成第 '+(first+1)+' 题') :
    independent===4?'四题都能独立完成了。可以试试变式，或者先停在这里，隔天复测。':
    '四题已练完，独立完成 '+independent+' 道。'+anchor(route('math',n,'drill4'),'再练一道基础题')+'，看看关掉提示后能否讲清楚。';
}
function wirePractice(n,step) {
  updateRound(n);
  const verify = $('#verify-value');
  if (verify) verify.onclick = () => {
    const q = n.unit.items[Number(step.slice(5))];
    const answer = asNumber($('#numeric').value);
    const expected = asNumber(q.check);
    const result = $('#number-result');
    if (!Number.isFinite(answer)) {
      result.textContent = '输入一个数字或分数，例如 0.5 或 1/2。';
      return;
    }
    const correct = Math.abs(answer-expected) <= 1e-8*Math.max(1,Math.abs(expected));
    result.textContent = correct ? '数值相符。再对照推导，确认每一步都能解释。' : '数值有出入。'+q.hint;
    if (!correct) save(key(n.id,'help-'+step),true);
    assess(n,step,correct?'passed':'retry');
  };
  const points = document.querySelectorAll('[data-point]');
  for (const button of points) button.onclick = () => {
    for (const other of points) other.setAttribute('aria-pressed',other===button);
    const x=Number(button.dataset.point);
    const explanation = x===1 ? '根号里是 −1。实数乘自己只能得到正数或零，这一步算不下去。' :
      x===2 ? '√0 得到 0，分母是 −1。0 除以 −1 仍是 0，负数可以当分母。' :
      x===3 ? '根号里是 1，但分母为 0。没有一个数乘 0 能得到 1，所以这里要去掉 3。' :
      '根号里是 '+(x-2)+'，分母是 '+(x-3)+'。两个条件都满足，可以代入。';
    $('#point-result').textContent = '代入 '+x+'　'+explanation;
  };
  points[0]?.click();
  for (const bar of document.querySelectorAll('[data-square]')) bar.onclick = () => {
    const x=Number(bar.dataset.square);
    $('#square-result').textContent = `原数 ${x} 的平方是 ${x*x}，图上对应点 (${x}, ${x*x})。`;
  };
  const ice=$('#ice');
  if (ice) {
    ice.oninput=()=>{
      const a=Number(ice.value),b=1000-a;
      const sunny=Math.round(1.2*a+.9*b),rain=Math.round(.9*a+1.2*b);
      $('#weather').innerHTML=`<p>冰店 ${a} 元，伞店 ${b} 元。</p>
        <p>晴天　${a} × 1.2 ＋ ${b} × 0.9 ＝ ${sunny} 元<br>雨天　${a} × 0.9 ＋ ${b} × 1.2 ＝ ${rain} 元</p>
        <p>两种结果相差 ${Math.abs(sunny-rain)} 元。若晴雨各占一半，平均为（${sunny}＋${rain}）÷ 2 ＝ 1,050 元。平均值相同，波动大小会随分配改变。</p>`;
    };
    ice.oninput();
  }
  const rateInput=$('#discount');
  if (rateInput) {
    rateInput.oninput=()=>{
      const r=Number(rateInput.value),factor=1+r/100;
      $('#today-value').textContent=`按年利率 ${r}% 算，今天的 1 元到明年变为 ${factor.toFixed(2)} 元。所以今天需要 105 ÷ ${factor.toFixed(2)} ≈ ${(105/factor).toFixed(2)} 元。试试 0%，这时等一年能多拿多少利息？`;
    };
    rateInput.oninput();
  }
  const exchange = $('#exchange');
  if (exchange) {
    exchange.oninput = () => {
      const rate=Number(exchange.value)/10;
      exchange.setAttribute('aria-valuetext',rate.toFixed(1)+' 元人民币');
      const diff=Math.round(20*rate-140);
      $('#conversion').textContent = `20 × ${rate.toFixed(1)} = ${Math.round(20*rate)} 元。与每美元 7 元时的 140 元相比，${diff===0?'价格一样':(diff>0?'多':'少')+'付 '+Math.abs(diff)+' 元'}。`;
    };
    exchange.oninput();
  }
  const choices = document.querySelectorAll('[data-credit]');
  for (const button of choices) button.onclick = () => {
    for (const other of choices) other.setAttribute('aria-pressed',other===button);
    $('#credit-story').textContent = [
      '今天拿到书，就付给供货商 20,000 元，货款结清。',
      '今天留下 20,000 元，60 天后付 20,400 元。多付 400 元，平均每 100 元多付 2 元。400 ÷ 20,000 = 2%，对应这 60 天。供货商在等，是商业信用。',
      '向银行借 20,000 元，今天就付清货款。假设 60 天后向银行还 20,300 元，没有其他费用。利息 300 元，比赊购少花 100 元。等着收款的人换成了银行，这叫银行信用。'
    ][Number(button.dataset.credit)];
  };
  choices[0]?.click();
}



const practiceStates = {
  ran:'运行过', passed:'验证通过', guided:'跟练完成', independent:'独立完成',
  retry:'需要再练', compared:'已自评', draft:'草稿'
};

function prepareCourses(c,m,content) {
  for (const n of m) {
    n.unit = content.math[n.id];
    if (n.unit) n.diagnostic.explanation = n.unit.diagnostic;
  }
  for (const n of c.python) n.guides = content.guides[n.id];
  for (const n of c.finance) n.topics = content.finance[n.id];
  const placement = {
    warmup:true, id:'py-start', title:'循环前自测',
    goal:'先独立试一试。卡住时，点题目下面的链接，只补这一小步。'
  };
  return {en:[...c.english,waiting()],math:m,py:[placement,...c.python],fin:c.finance};
}

function pathwaySteps(s,n) {
  if (n.warmup) return warmups.map((q,i)=>['test'+i,q.title,'五道起点题']);
  const extra = [];
  if (n.unit) {
    extra.push(['intro','概念与例题','开始学习']);
    for (const [start,end,title] of drillGroups) {
      for (let i=start;i<end;i++) extra.push(['drill'+i,'第 '+(i+1)+' 题',title]);
    }
    extra.push(['explore','观察、猜想和验证','选做探究']);
  }
  n.guides?.forEach((g,i)=>extra.push(['guide'+i,g.title,'逐行跟练']));
  n.topics?.forEach((t,i)=>extra.push(['topic'+i,t.title,'一步一步学']));
  const previous = steps(s,n).map(([id,title]) => {
    let group = '练习与应用';
    if (id.startsWith('short-') || id==='tutorial') group='教材精要';
    if (id==='bookwork' || s==='math' && id.startsWith('q')) group='原有教材与练习';
    return [id,title,group];
  });
  return [...extra,...previous];
}

function startStep(s,n) {
  if (n.legacy!=null || s==='en') return data[key(n.id,'stage')] || '';
  return data[key(n.id,'stage')] || pathwaySteps(s,n)[0][0];
}

function indexPathway(n,add) {
  if (n.warmup) warmups.forEach((q,i)=>add(q.title,q.prompt,'test'+i));
  if (n.unit) {
    add(n.title+' · 例题',n.unit.intro,'intro');
    n.unit.items.forEach((q,i)=>add(n.title+' · 第 '+(i+1)+' 题',q.prompt,'drill'+i));
    add(n.title+' · 小探究',n.unit.explore,'explore');
  }
  n.guides?.forEach((g,i)=>add(g.title,g.prompt+' '+g.code,'guide'+i));
  n.topics?.forEach((t,i)=>add(t.title,t.example+' '+t.prompt,'topic'+i));
}

function recordFor(n,step) {
  return data[key(n.id,'result-'+step)];
}

function stateText(n,step) {
  const state = recordFor(n,step)?.state;
  if (state) return practiceStates[state];
  if (data[key(n.id,step+'-done')]) return '曾经学过';
  return '';
}

function stateIsDone(state) {
  return ['independent','guided','passed','compared'].includes(state);
}

function dayAfter(days) {
  const date = new Date();
  date.setDate(date.getDate()+days);
  date.setHours(0,0,0,0);
  return date.getTime();
}

function rememberReview(n,step,state) {
  const slot = key(n.id,'review');
  const old = data[slot];
  const retryKey = key(n.id,'retry-'+step);
  if (state==='retry') {
    save(retryKey,{step,due:Date.now(),phase:'retry'});
    return;
  }
  if (!stateIsDone(state)) return;
  if (data[retryKey]) save(retryKey,null);
  if (old?.step===step && old.phase==='week' && state==='independent' && old.due<=Date.now()) {
    save(slot,null);
    return;
  }
  if (old && old.step!==step && old.phase==='retry') return;
  const week = old?.step===step && old.phase==='tomorrow' && old.due<=Date.now() && state==='independent';
  if (old && old.phase!=='retry' && !week) return;
  let target=step;
  if (n.unit) target=week?'drill22':'drill20';
  if (n.guides) target=week?'transfer':'independent';
  if (n.topics) target=week?'transfer':'reflection';
  save(slot,{step:target,due:dayAfter(week?6:1),phase:week?'week':'tomorrow'});
}

function assess(n,step,state,force=false) {
  const previous = recordFor(n,step);
  if (state==='draft' && previous?.state==='draft' && !force) return;
  if (state==='independent' && data[key(n.id,'help-'+step)]) state='guided';
  save(key(n.id,'result-'+step),{state,time:Date.now()});
  rememberReview(n,step,state);
  const badge = $('#step-state');
  if (badge) badge.textContent=practiceStates[state];
  const button = $('#self-done');
  if (button) button.textContent = state==='independent'?'已独立完成':data[key(n.id,'help-'+step)]?'记为跟练完成':'我能独立完成';
  const marker = $('.path-steps a.active small');
  if (marker) marker.textContent=stateText(n,step);
  if (n.warmup) updatePlacement(n);
  if (n.unit) updateRound(n);
  if ($('#redo')) $('#redo').hidden=!data[key(n.id,'help-'+step)];
}

function reviewLinks(s,nodes) {
  const reviews = [];
  for (const n of nodes) {
    if (n.legacy!=null) continue;
    const plan = data[key(n.id,'review')];
    for (const [step,title] of pathwaySteps(s,n)) {
      const item=data[key(n.id,'retry-'+step)] || (plan?.step===step ? plan:null);
      if (item) reviews.push({...item,n,title});
    }
  }
  reviews.sort((a,b)=>a.due-b.due);
  const due = reviews.filter(r=>r.due<=Date.now());
  const tasks = reviews.map(r=>{
    const when = r.due<=Date.now() ? (r.phase==='retry'?'重练':'今天') :
      new Date(r.due).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'});
    return `<a class="catalog-row" href="${route(s,r.n,r.step)}"><span>${esc(r.n.title)} · ${esc(r.title)}</span><small>${when}</small></a>`;
  }).join('');
  return reviews.length ? `<details class="review-list" ${due.length?'open':''}><summary>复习安排 · 今日 ${due.length} 项</summary>${tasks}</details>` : '';
}

function courseCallout(s,nodes) {
  if (s==='en') return '';
  const suggestions = {
    math: [['#math/math-1-1/intro','从定义域开始'],['#math/math-1-1/explore','试试小探究']],
    py: [['#py/py-start/test0','循环前自测'],['#py/pbook-04/guide0','跟着学第一次循环']],
    fin:[['#fin/bank-02/topic0','一本书的汇率'],['#fin/bank-03/topic0','书店晚付 60 天'],['#fin/bank-22/topic0','明年的 105 元'],['#fin/bank-23/topic1','冰店和伞店']]
  };
  return `<div class="suggestions">${suggestions[s].map(([url,label])=>anchor(url,label+' ›')).join('')}</div>${reviewLinks(s,nodes)}`;
}

function groupedSteps(s,n,parts,step) {
  const groups = new Map();
  for (const [id,title,group] of parts) {
    if (!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(`<a class="${step===id?'active':''}" ${step===id?'aria-current="step"':''} href="${route(s,n,id)}">${esc(title)}<small>${stateText(n,id)}</small></a>`);
  }
  return [...groups.entries()].map(([group,items])=>`<div><strong>${esc(group)}</strong>${items.join('')}</div>`).join('');
}

function updatePlacement(n) {
  const box = $('#placement');
  if (!box) return;
  const pending=warmups.findIndex((q,i)=>!stateIsDone(recordFor(n,'test'+i)?.state));
  const count=warmups.filter((q,i)=>stateIsDone(recordFor(n,'test'+i)?.state)).length;
  let followup = anchor('#py/pbook-04/guide0','准备好了，进入第一次循环 →');
  if (pending>=0) followup=anchor('#py/py-start/test'+pending,'接着做 · '+warmups[pending].title+' ›');
  box.innerHTML=`<strong>已核对 ${count} / 5</strong>${followup}`;
}

function activity(s,n,step) {
  if (n.unit) {
    if (step==='intro') return mathIntro(n);
    if (step==='explore') return inquiry(n);
    if (step.startsWith('drill')) return mathDrill(n,step);
  }
  if (s==='py' && (n.warmup || step.startsWith('guide') || pySteps.includes(step))) return labMarkup(n,step);
  if (step.startsWith('topic')) return financeLesson(n,step);
  return (s==='fin'?financeVisual(n,step):'') + content(s,n,step);
}

function pathwayLesson(s,n,target,onNavigation) {
  const parts=pathwaySteps(s,n);
  const requested = target || data[key(n.id,'stage')];
  const index=Math.max(0,parts.findIndex(([id])=>id===requested));
  const [step,title,group]=parts[index];
  if (onNavigation) save(key(n.id,'stage'),step);
  const next=courses[s][courses[s].indexOf(n)+1];
  const navItem = (part,label,cls='')=>part?anchor(route(s,n,part[0]),label,cls):'';
  const nextChapter = next && next.legacy==null ? anchor(route(s,next),'下一节 · '+esc(next.title)+' →','text-link') : '';
  const diagnosticLink = n.unit ? anchor('#check/'+n.id,'检验这一节','text-link'):'';
  const meta = n.warmup?'开始编程':groups(s,n);
  const page = n.page?'　教材第 '+n.page+' 页':'';
  const mathPage = n.unit?'　习题第 '+n.exercisePage+' 页':'';
  const questionTitle = step.startsWith('drill') ? title+' / 24' : title;
  const selfCheck = !['intro','tutorial','bookwork'].includes(step);
  const state = stateText(n,step);
  let footer = navItem(parts[index+1],'下一步 →','action');
  if (n.warmup && index===parts.length-1) footer=anchor('#py/pbook-04/guide0','试试第一次循环 →','action');
  if (step==='drill3') footer = navItem(parts[index+1],'再练一道','action');
  const heading = n.unit && step==='intro' ? '概念与例题' : questionTitle;
  return `<section class="study-body pathway" data-step="${step}">
    <div class="section-meta"><span>${esc(meta+page+mathPage)}</span>${diagnosticLink}</div>
    <h1>${esc(n.title)}</h1>
    <p class="goal">${esc(n.goal)}</p>
    <details class="lesson-menu"><summary>本节目录　<span>${esc(group)} · ${esc(heading)}</span></summary>
      <nav class="path-steps">${groupedSteps(s,n,parts,step)}</nav>
    </details>
    ${n.warmup?'<aside id="placement"></aside>':''}
    <article class="task"><header class="task-title"><h2>${esc(heading)}</h2><span id="step-state">${state}</span></header>
      ${activity(s,n,step)}
    </article>
    ${selfCheck?`<div class="reflection"><div>
      <button id="self-done">${state==='独立完成'?'已独立完成':data[key(n.id,'help-'+step)]?'记为跟练完成':'我能独立完成'}</button>
      <button id="retry-later">还需再练</button>
      <button id="redo" ${data[key(n.id,'help-'+step)]?'':'hidden'}>收起提示，独立重做</button></div><p id="assessment" role="status"></p></div>`:''}
    <details class="memo"><summary>记下卡住的地方</summary>${area(key(n.id,'memo'),'我从这一步开始不确定，因为……')}</details>
    <div class="flow-footer">${navItem(parts[index-1],'← 上一步') || anchor('#town/'+s,'返回目录')}${footer}</div>
    <div class="finish-row"><button id="finish">${done(n)?'本节已读完':'标记本节已读'}</button>${nextChapter}</div>
  </section>`;
}

function wirePathway(s,n) {
  const root=$('.pathway');
  if (!root) return;
  const step=root.dataset.step;
  activeRun?.abort();
  wirePractice(n,step);
  if (s==='py') wireLab(n,step);
  if (n.warmup) updatePlacement(n);
  const helpKey = key(n.id,'help-'+step);
  for (const panel of root.querySelectorAll('details[data-help]')) {
    panel.ontoggle = () => {
      if (!panel.open || !panel.isConnected || recordFor(n,step)?.state==='independent') return;
      save(helpKey,true);
      if ($('#redo')) $('#redo').hidden=false;
      if ($('#self-done')) $('#self-done').textContent='记为跟练完成';
    };
  }
  const mark=$('#self-done');
  if (!mark) return;
  root.querySelector('.task').addEventListener('input',e=>{
    if (e.target.dataset.key && !e.target.dataset.key.endsWith('-guess')) {
      assess(n,step,'draft');
      $('#assessment').textContent='';
      if ($('#number-result')) $('#number-result').textContent='';
    }
  });
  $('#redo').onclick=()=>{
    for (const panel of root.querySelectorAll('details[data-help]')) panel.open=false;
    save(helpKey,false);
    assess(n,step,'draft',true);
    const fields=[...root.querySelectorAll('.task [data-key]')].filter(e=>!e.dataset.key.endsWith('-guess') && !e.dataset.key.endsWith('-input'));
    const previous=fields.map(el=>el.value);
    const source=root.querySelector('.lab .source');
    for (const el of fields) {
      const task=el===source?pythonTask(n,step):null;
      el.value=task?.starter ?? task?.code ?? '';
      el.dispatchEvent(new Event('input',{bubbles:true}));
    }
    const notice=$('#assessment');
    notice.innerHTML='这次从头试试。<button type="button">恢复刚才的答案</button>';
    notice.querySelector('button').onclick=()=>{
      save(helpKey,true);
      fields.forEach((el,i)=>{
        el.value=previous[i];
        el.dispatchEvent(new Event('input',{bubbles:true}));
      });
      assess(n,step,'draft',true);
      notice.textContent='答案已恢复。';
    };
    (source || fields[0])?.focus();
  };
  mark.onclick = () => {
    const notice=$('#assessment');
    const state=recordFor(n,step)?.state;
    if (root.querySelector('.lab') || $('#verify-value')) {
      if (!['passed','guided','independent'].includes(state)) {
        notice.textContent = root.querySelector('.lab')?'请先运行本题验证。':'请先核对数值。';
        return;
      }
    } else {
      const fields=[...root.querySelectorAll('.task textarea')];
      if (fields.length && !fields.some(t=>t.value.trim())) {
        notice.textContent='先写下你的思路，哪怕只有一步。';
        fields[0].focus();
        return;
      }
    }
    assess(n,step,'independent');
    notice.textContent=stateText(n,step)+'。可在课程目录查看复习安排。';
  };
  $('#retry-later').onclick=()=>{
    assess(n,step,'retry');
    $('#assessment').textContent='已放入课程目录的复习安排。';
  };
}



const subjects = {en:'英语阅读',math:'高等数学',py:'Python 编程',fin:'金融入门'};
const $ = s => document.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const anchor = (href, label, cls='') => '<a class="'+cls+'" href="'+esc(href)+'">'+esc(label)+'</a>';
const route = (s,n,step='') => '#'+s+'/'+n.id+(step?'/'+step:'');
const guestStore = window.irisBundle ? 'irisPreviewV7' : 'irisGuest';
let courses={}, data={}, user='', writes=new Map(), saving=false, ready=false, revision=0;
const sessionKey=()=> 'iris-pending:'+user;
const getLocal=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return {}}};
async function api(path,body){
 const response=await fetch('/api/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});
 const result=await response.json();
 if(!response.ok) throw Error(result.error||'请求失败');
 return result;
}
function save(key,value){
 if(data[key]===value)return;
 revision++;data[key]=value;
 if(!user){
   try {localStorage.setItem(guestStore,JSON.stringify(data))}
   catch { $('#sync').textContent='浏览器存储不可用，本次记录仅在当前页面保留' }
   return;
 }
 writes.set(key,value);
 localStorage.setItem(sessionKey(),JSON.stringify(Object.fromEntries(writes)));
 void flush();
}
async function flush(){
 if(saving||!user||!writes.size)return;
 saving=true;
 try{
  while(writes.size){
   const [k,v]=writes.entries().next().value;
   await api('save',{k,v});
   if(writes.get(k)===v)writes.delete(k);
   localStorage.setItem(sessionKey(),JSON.stringify(Object.fromEntries(writes)));
  }
  $('#sync').textContent='';
 }catch{ $('#sync').textContent='更改已暂存，点此重试同步'; }
 finally{saving=false}
}
const key=(id,field)=>'study:'+id+':'+field;
function completionKey(n){return n.legacy!=null?(n.legacy===0?'trial-done-':'done-')+n.subject+n.legacy:n.id==='en-wait'?'trial-done-en0':key(n.id,'done')}
function done(n){return !!data[completionKey(n)]}
function current(s){return courses[s].find(n=>n.id===data[key(s,'current')])||courses[s][0]}
function workload(s,n){
 if(s==='math')return n.questions.length+' 道练习 · 1 道诊断题';
 if(s==='en')return n.questions.length+' 道理解题 · '+n.analysis.length+' 段精讲';
 if(n.bookTitle)return '1 章教程 · '+(s==='py'?'4 项编程练习':(n.tasks.length+2)+' 项案例练习')+(n.bookExercises?.length?' · '+n.bookExercises.length+' 道教材题':'');
 if(s==='py')return '1 次示例 · 1 次改写 · 1 次排错 · 2 道独立编程题';
 return '1 个案例 · '+n.tasks.length+' 道计算题 · 1 次解释 · 1 道迁移题';
}
function waiting(){
 const l=lessons.en[0];
 const stems=[
 ['Which detail most directly supports the idea that the passenger gained control?',['Passengers said the service improved.','She used the countdown to decide when to read and when to stop.','The stop was outside a library.']],
 ['What does “only to return” do in paragraph two?',['It explains her reason for buying coffee.','It suggests she chose to miss the bus.','It introduces an outcome contrary to her expectation.']],
 ['Why does the author use “may” in the final paragraph?',['One account supports the explanation but cannot establish it for everyone.','It is unclear whether the screen was installed.','The author doubts that buses have a timetable.']],
 ['Which study would best test the proposed explanation?',['Count passengers only after installation.','Compare actual waiting times and ask different riders how they used that time.','Compare coffee prices near the stop.']]
 ];
 return {id:'en-wait',title:l.title,goal:'区分乘客的经历、作者的推测和证据边界。',paragraphs:l.paragraphs.map(p=>p[0]),questions:stems.map(([prompt,options],i)=>({prompt,options,correct:l.quiz[i][2],explanation:l.quiz[i][3]})),analysis:l.paragraphs.map(([quote,note])=>({quote,note}))};
}
function bookChapter(n){return n.chapter===0?'导论':'第 '+n.chapter+' 章'}
function groups(s,n){if(n.bookTitle)return n.bookTitle+' · '+bookChapter(n);return s==='math'?n.volume+' · 第 '+n.chapter+' 章 '+n.chapterTitle:subjects[s]}
function area(k,label,initial='',cls='answer-space'){
 return '<label>'+esc(label)+'<textarea class="'+cls+'" data-key="'+esc(k)+'" maxlength="15000" spellcheck="false">'+esc(data[k]??initial)+'</textarea></label>';
}
function answer(value,label='展开最终答案'){return '<details data-help><summary>'+esc(label)+'</summary><p>'+esc(value)+'</p></details>'}
const pySteps=['example','modify','debug','independent','transfer'],pyNames=['运行示例','自己改写','动手排错','独立写题','迁移练习'];
function steps(s,n){
 const core=practiceSteps(s,n);
 const shorts=(n.micro||[]).map(q=>[q.id,q.title]);
 if(!n.bookTitle)return [...shorts,...core];
 const sequence=[...shorts,['tutorial','本章教程'],...core];
 if(n.bookExercises?.length)sequence.push(['bookwork','教材习题']);
 return sequence;
}
function practiceSteps(s,n){
 if(s==='py')return pySteps.map((id,i)=>[id,pyNames[i]]);
 if(s==='en')return [['read','读原文'],['questions','做题找依据'],['analysis','中文精讲'],...(n.output?[['output','一句话输出']]:[])];
 if(s==='math')return n.questions.map((q,i)=>['q'+i,q.kind+' '+(i+1)]);
 return [['case','阅读情境'],...n.tasks.map((q,i)=>['q'+i,(n.bookTitle?'练习 ':'计算 ')+(i+1)]),['reflection','写一句解释'],['transfer','换个案例']];
}
function english(n,step){
 if(step==='read')return n.paragraphs.map((p,i)=>'<p lang="en"><span class="paragraph-tag">P'+(i+1)+'</span> '+esc(p)+'</p>').join('');
 if(step==='output' && n.output){const v=({"en-seat":["shade","instead","seat"],"en-menu":["delivery","immediately","wonder"],"en-library":["owe","reminder","policy"],"en-cups":["disposable","reusable","consider"],"en-shortcut":["counter","queue","necessarily"],"en-messages":["tutor","reasoning","independently"]})[n.id];return '<h3>先自己写，再核对</h3><p>'+esc(n.output.prompt)+'</p>'+area(key(n.id,'output'),'我的英文句子')+answer(n.output.answer,'展开参考表达')+(v&&!window.irisBundle?'<p class="note">可带走的词：'+esc(v.join('、'))+'　'+anchor('/memo.html?words='+encodeURIComponent(v.join(',')),'带到墨墨')+'</p>':'');}
 if(step==='analysis' && n.level)return '<h2>逐段精讲</h2>'+n.analysis.map(({quote,note},i)=>'<section class="exercise"><h3>第 '+(i+1)+' 段</h3><blockquote lang="en">'+esc(quote)+'</blockquote><p>'+esc(note)+'</p></section>').join('')+'<h2>逐题找依据</h2>'+n.questions.map((q,i)=>answer(q.options[q.correct]+'。'+q.explanation,'第 '+(i+1)+' 题 · 答案和干扰项')).join('');
 if(step==='analysis')return n.analysis.map(({quote,note})=>'<blockquote lang="en">'+esc(quote)+'</blockquote><p>'+esc(note)+'</p>').join('');
 return '<p lang="en">Choose the best answer to each question. Use evidence from the article.</p>'+n.questions.map((q,i)=>{
 const k=n.id==='en-wait'?'trial-answer-0-'+i:key(n.id,'answer-'+i);
 return '<section class="exercise" data-question="'+i+'"><h3 lang="en">'+(i+1)+'. '+esc(q.prompt)+'</h3><div class="choices">'+q.options.map((o,j)=>'<button lang="en" data-choice="'+k+'" data-index="'+j+'" aria-pressed="'+(data[k]===j)+'" class="'+(data[k]===j?'selected':'')+'">'+esc(o)+'</button>').join('')+'</div>'+(data[k]!=null?'<p role="status">'+(data[k]===q.correct?'答对了。':'这项不对，先找原文再试。')+'</p>'+(n.level?'':answer(q.explanation,'查看依据')):'')+'</section>'}).join('');
}
function content(s,n,step){
 const short=n.micro?.find(q=>q.id===step);
 if(short){
  const original=n.reading?.find(o=>o.title===short.section);
  return '<small class="note">'+esc(short.section)+'</small><h2>'+esc(short.title)+'</h2><h3>先看例子</h3><pre>'+esc(short.example)+'</pre><p>'+esc(short.explain)+'</p><h3>轮到你</h3><p>'+esc(short.prompt)+'</p>'+area(key(n.id,step+'-draft'),'我的答案或推理')+answer(short.answer,'核对参考答案')+(original?answer(original.text,'回看原章知识点'):'');
 }
 if(step==='tutorial' && n.reading){
   return '<p class="note">'+esc(n.bookTitle)+' · '+bookChapter(n)+(n.page?' · 教材第 '+esc(n.page)+' 页':'')+'</p>'+n.reading.map((section,i)=>'<section class="exercise" data-reading="'+i+'"><h3>'+esc(section.title)+'</h3><p>'+esc(section.text)+'</p></section>').join('');
 }
 if(step==='bookwork'){
   const materials=s==='py'?'<p>'+anchor('https://ehmatthes.github.io/pcc_3e/solutions/','作者配套资源 · 部分习题参考解')+'</p>':'';
   const checked=n.bookExercises.filter(exercise=>data[key(n.id,'checked-'+exercise.id)]).length;
   return '<p>按原书题号和页码排列。展开一道题即可作答，草稿逐题保存。</p><p id="book-count" class="note">已核对 '+checked+' / '+n.bookExercises.length+' 题</p>'+materials+n.bookExercises.map((exercise,i)=>{
     const page=exercise.page?' · 第 '+esc(exercise.page)+' 页':'';
     const reviewed=!!data[key(n.id,'checked-'+exercise.id)];
     return '<details class="exercise" data-book-index="'+i+'"><summary><span class="book-mark">'+(reviewed?'✓　':'')+'</span>'+esc(exercise.label)+(exercise.topic?'　'+esc(exercise.topic):'')+page+'</summary>'
       +'<p class="book-prompt">'+esc(exercise.prompt)+'</p>'+area(key(n.id,'book-'+exercise.id),s==='py'?'我的代码或记录':'我的作答')
       +(s==='py'&&n.chapter<=11?area(key(n.id,'input-'+exercise.id),'测试输入（如有，每行一项）')+'<button type="button" data-book-run>运行代码</button><pre aria-live="polite">等待运行</pre>':'')
       +(exercise.answer?answer(exercise.answer,'核对参考思路'):'')
       +'<button data-review="'+i+'" aria-pressed="'+reviewed+'">'+(reviewed?'撤销已核对':'标记为已核对')+'</button></details>';
   }).join('');
 }
 if(s==='en')return english(n,step);
 if(s==='math'){
 let q=n.questions[Number(step.slice(1))];
 return '<h3>'+esc(q.kind)+'</h3><p id="problem">'+esc(q.prompt)+'</p><button id="copy">复制题目</button>'+area(key(n.id,q.id||step),'我的解题过程')+answer(q.answer);
 }
 if(step==='transfer'){const q=n.transfer;return '<h3>换个案例，独立判断</h3><p>'+esc(q.prompt)+'</p>'+area(key(n.id,step),'我的计算与判断')+answer(q.answer+'\n'+q.explanation,'核对参考结果')}
 let p=step==='reflection'?n.reflection:n.tasks[Number(step.slice(1))];
 let context='<p>'+esc(n.scenario)+'</p><ul>'+n.assumptions.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul>';
 return step==='case'?context+'<h3>'+esc(n.method.title)+'</h3><p>'+esc(n.method.example)+'</p>':'<details><summary>查看案例条件</summary>'+context+'</details><h3>'+esc(p.prompt)+'</h3>'+area(key(n.id,step),'我的计算或解释')+answer([p.answer,p.explanation].filter(Boolean).join('\n'),'核对参考结果');
}

const info=JSON.parse(document.getElementById('course-data').textContent);
if(info.nodeRef)info.n=window.irisChapter;data=getLocal(guestStore);
function restoreLinks(){
  for(const el of document.querySelectorAll('#view a[href^="#"]')){
    const value=el.getAttribute('href');
    if(/^#(py|math|fin)\//.test(value))el.setAttribute('href','/lesson/'+value.slice(1));
  }
}
function fixURLs(){for(const el of document.querySelectorAll('a[href^="/lesson/"]'))el.setAttribute('href',el.getAttribute('href').slice(1)+'.html')}
if(info.home) {
 const subject=data[key('town','last-subject')],id=data[key(subject,'current')],step=data[key(id,'stage')];
 if(['math','fin','py'].includes(subject)&&/^[a-z0-9-]+$/.test(id||'')&&/^[a-zA-Z0-9_-]+$/.test(step||'')){
   const link=document.createElement('a');link.href='/lesson/'+subject+'/'+id+'/'+step;
   link.textContent='继续上次的'+subjects[subject]+'练习';link.className='map-back';$('.welcome').append(link);
 }
} else if (info.directory){
 const plans=[];
 for (const n of info.nodes){
  const plan=data[key(n.id,'review')];
  for(const [step,title] of n.steps){
    const r=data[key(n.id,'retry-'+step)]||(plan?.step===step?plan:null);
    if(r)plans.push({...r,n,title});
  }
 }
 if(plans.length)$('#review').innerHTML='<h3>复习安排</h3>'+plans.sort((a,b)=>a.due-b.due).map(r=>anchor('/lesson/'+info.directory+'/'+r.n.id+'/'+r.step,r.n.title+' · '+r.title+'　'+(r.due<=Date.now()?'今天':new Date(r.due).toLocaleDateString('zh-CN')),'catalog-row')).join('');
} else {
 const {s,n,step,next}=info;
 courses[s]=[n,...(next?[next]:[])];
 save(key('town','last-subject'),s);save(key(s,'current'),n.id);save(key(n.id,'stage'),step);
 const root=$('#view');
 for (const field of root.querySelectorAll('input[data-key],textarea[data-key]')) {
   const v=data[field.dataset.key];
   if(typeof v==='string'&&!field.matches(':focus'))field.value=v;
 }
 root.addEventListener('input',e=>{if(e.target.dataset.key)save(e.target.dataset.key,e.target.value)});
 const state=stateText(n,step);
 $('#step-state').textContent=state;
 const helped=data[key(n.id,'help-'+step)];
 if($('#self-done'))$('#self-done').textContent=state==='独立完成'?'已独立完成':helped?'记为跟练完成':'我能独立完成';
 if($('#redo'))$('#redo').hidden=!helped;
 for(const el of root.querySelectorAll('.path-steps a,.question-link')){
   const stepId=el.pathname.split('/').pop().replace(/\.html$/,''),mark=el.querySelector('small');
   if(mark&&stateText(n,stepId))mark.textContent=stateText(n,stepId);
 }
 const finish=$('#finish');
 if(finish){
  finish.textContent=done(n)?'本节已读完':'标记本节已读';
  finish.onclick=()=>{save(completionKey(n),true);finish.textContent='本节已读完'};
 }
 if($('#copy'))$('#copy').onclick=async e=>{
  const b=e.currentTarget;
  try{await navigator.clipboard.writeText($('#problem').textContent);b.textContent='已复制'}
  catch{let r=document.createRange();r.selectNodeContents($('#problem'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='已选中，请复制'}
 };
 if(step==='bookwork'){
   const setBookMarks=()=>{
     const count=n.bookExercises.filter(q=>data[key(n.id,'checked-'+q.id)]).length;
     $('#book-count').textContent='已核对 '+count+' / '+n.bookExercises.length+' 题';
     for(const b of root.querySelectorAll('[data-review]')){
       const flag=!!data[key(n.id,'checked-'+n.bookExercises[Number(b.dataset.review)].id)];
       b.setAttribute('aria-pressed',String(flag));b.textContent=flag?'撤销已核对':'标记为已核对';
       b.closest('details').querySelector('.book-mark').textContent=flag?'✓　':'';
     }
   };
   setBookMarks();
   root.onclick=async e=>{
     const b=e.target.closest('button');if(!b)return;
     if(b.dataset.review!==undefined){
      const k=key(n.id,'checked-'+n.bookExercises[Number(b.dataset.review)].id);
      save(k,!data[k]);setBookMarks();
     }
     if(b.hasAttribute('data-book-run')){
      const row=b.closest('details'),fields=row.querySelectorAll('textarea'),out=row.querySelector('pre');
      b.disabled=true;out.textContent='正在运行 Python…';
      try{out.textContent=(await execute(fields[0].value,fields[1].value))||'（无输出）'}
      catch(error){out.textContent=error.message}finally{b.disabled=false}
     }
   };
 }
 wirePathway(s,n);
 restoreLinks();
 const refreshLinks=new MutationObserver(()=>{restoreLinks();fixURLs()});
 refreshLinks.observe(root,{childList:true,subtree:true});
 document.body.classList.add('ready');
}

fixURLs();
})();