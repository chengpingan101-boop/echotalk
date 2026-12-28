'use strict'
const filmInfo=[
 ['campus','初到校园，认识新同学','校园','A0','用简短的问候开启第一次交谈','嗨，我是米娅。|这个座位有人吗？|我是新来的。|你叫什么名字？|很高兴认识你。|明天见！'],
 ['travel','在机场办理登机','旅行','A2','选座、找登机口，处理行李问题'],
 ['work','在会议中表达观点','职场','B1','自然接话，表达不同意见'],
 ['shop','在服装店退换货','生活','A2','解释尺码问题，礼貌提出退款','我想退这件外套。|穿着不太合身。|有小一号的吗？|我是周二在这里买的。|这是小票。|能改成退款吗？'],
 ['talk','让数据讲出一个故事','校园','B2','用清晰的汇报结构解释研究发现','我先说一个意外的发现。|我们最初的假设错了。|我来说明一下背景。|这些数据反映了不同的情况。|我们得重新考虑轻重缓急。|欢迎大家提问。'],
 ['deal','与客户协商交付时间','职场','C1','回应顾虑，提出让步，确认共识','我理解你对截止日期的担忧。|我们能稍微缩小范围吗？|这样我们就有点余地了。|我们还是得征得客户同意。|我愿意在时间安排上让步。|我们把约定写下来吧。'],
 ['cafe','在咖啡店点单','生活','A1','点一杯喜欢的咖啡，再试试换奶和打包']
]
const lines=[["Hi, I'm Mia.","Is this seat free?","I'm new here.","What's your name?","Nice to meet you.","See you tomorrow!"],["Where can I check in?","Could I have a window seat?","I only have a carry-on.","Which gate should I go to?","Has the flight been delayed?","What time does boarding start?","Where is the baggage claim area?","I seem to have lost my bag."],["Can I add something here?","Let me give you an example.","I see what you mean.","Could you walk me through it?","What if we try a different approach?","I'm not sure I agree.","That works for me.","Let's pick this up tomorrow."],["I'd like to return this jacket.","It doesn't fit quite right.","Do you have it in a smaller size?","I bought it here on Tuesday.","Here's the receipt.","Could I get a refund instead?"],["I'll start with a surprising finding.","Our initial assumption was wrong.","Let me put that into perspective.","The figures tell a different story.","We need to rethink our priorities.","I'm happy to take questions."],["I understand your concerns about the deadline.","Could we narrow the scope a little?","That would give us some breathing room.","We'd still need approval from the client.","I'm willing to compromise on the timeline.","Let's put that agreement in writing."]]
const levels=['A0','A1','A2','B1','B2','C1'],skills=['口语','听力','发音','词汇','实用表达','语法']
const levelsZH=['零基础','入门','初级','中级','中高级','高级']
const topics=['生活','旅行','职场','校园']
const units=`
生活|见面打招呼|先问候，再报名字，最后向对方提问。|Hello, I'm Jo.~你好，我是乔。|How are you?~你好吗？|And you?~你呢？
校园|听懂教室指令|先听动作，再听名词。open 和 close 意思相反。|Open your book.~打开书。|Close the door.~关上门。|Listen to me.~听我说。
生活|长短元音|sheep 的 /iː/ 嘴角向两边展开，ship 的 /ɪ/ 更短、更放松。|It's a ship.~这是一艘船。|I see a sheep.~我看到一只羊。|Sit in this seat.~坐这个座位。
旅行|辨认方位|left 和 right 可以搭配 turn；straight 表示直行。|Turn left.~向左转。|Turn right.~向右转。|Go straight.~直走。
职场|礼貌求助|用 please 让简短的请求更客气。|Help me, please.~请帮帮我。|One moment, please.~请等一下。|Thank you so much.~非常感谢你。
校园|认识 be 动词|I 配 am，you 配 are，单数的 she 配 is。|I am a student.~我是学生。|You are my teacher.~你是我的老师。|She is my friend.~她是我的朋友。
生活|介绍我的一天|用时间词把早、中、晚三个动作连起来。|I get up at seven.~我七点起床。|I have lunch at noon.~我中午吃午饭。|I read before bed.~睡前我会看书。
旅行|听车次和时间|辨别 thirteen 的末尾重音和 thirty 的开头重音。|The bus leaves at nine.~公交车九点发车。|Take bus thirteen.~坐十三路车。|It takes thirty minutes.~需要三十分钟。
职场|分清 /v/ 和 /w/|发 v 时上齿轻触下唇，发 w 时收圆嘴唇。|We work here.~我们在这里工作。|Visit our office.~来我们的办公室看看。|We have five visitors.~我们有五位访客。
生活|超市采购|遇到不可数名词，用容器或包装来表示数量。|A bottle of water, please.~请给我一瓶水。|I need a bag of rice.~我需要一袋米。|How much is this loaf of bread?~这条面包多少钱？
校园|借用物品|borrow 表示借入，lend 表示借出。|Can I borrow a pen?~我能借支笔吗？|Can you lend me yours?~你能把你的借给我吗？|Here you are.~给你。
生活|简单问句|一般现在时问日常习惯，用 do 或 does 加动词原形。|Do you like tea?~你喜欢茶吗？|Does he drink coffee?~他喝咖啡吗？|What do they eat?~他们吃什么？
旅行|酒店入住|用 under 加姓名说明预订登记在谁名下。|I have a booking under Lee.~我用李这个姓订了房。|Is breakfast included?~含早餐吗？|When do I check out?~我什么时候退房？
职场|听清改期|听到 instead 时留意替代方案，说出原时间和新时间。|We planned to meet on Monday.~我们原计划周一见。|Can we meet on Friday instead?~能改到周五吗？|The room is free after three.~三点后会议室有空。
生活|辅音接元音|连读 pick_it_up，词与词之间不要额外加元音。|Pick it up.~把它捡起来。|Turn it off.~关掉它。|Can you put it on?~你能穿上它吗？
校园|图书馆借阅|区分 due 到期、renew 续借和 overdue 逾期。|When is this book due?~这本书什么时候到期？|I'd like to renew it.~我想续借。|Is it overdue?~它过期了吗？
旅行|在餐厅点餐|用 could 和 would 引入要求，再补上具体细节。|Could we see the menu?~能给我们看看菜单吗？|I'd like the soup without cream.~我想要不加奶油的汤。|Could we pay separately?~我们可以分开付吗？
生活|讲述过去|一般过去时用过去式，did 后还原动词。|I went to the market yesterday.~我昨天去了市场。|I bought some apples.~我买了些苹果。|Did you go there too?~你也去了吗？
职场|汇报项目进度|按已完成、待解决、下一步的顺序汇报。|We've finished the first draft.~我们已完成初稿。|We're still waiting for feedback.~我们还在等反馈。|I'll send the update tomorrow.~明天我会发更新。
校园|听懂讨论立场|先猜说话人是否同意，再留意 but 后的转折。|Your idea sounds promising.~你的想法很有希望。|But we have limited time.~但我们的时间有限。|Let's try a smaller experiment.~我们试个规模小点的实验吧。
旅行|句子重音|用重音纠正对方误听的信息，重点读 blue、two 和 tonight。|I booked the blue car.~我订的是蓝色的车。|We need two rooms.~我们要两间房。|We're leaving tonight.~我们今晚走。
职场|团队分工|take care of 表示负责；cover 在这里是代班。|I'll take care of the budget.~我来负责预算。|Can you cover my shift?~你能替我值班吗？|Let's split the workload.~我们分担一下工作吧。
生活|礼貌拒绝邀请|先感谢，再给简短理由，最后提出替代时间。|Thanks for inviting me.~谢谢你邀请我。|I'm afraid I can't make it.~恐怕我去不了。|How about next weekend?~下周末怎么样？
校园|真实条件句|if 从句用现在时，主句用 will 表达可能结果。|If it rains, we'll stay inside.~如果下雨，我们就待在室内。|I'll call if I need help.~需要帮忙的话我会打电话。|What will you do if you're late?~迟到了你会怎么做？
校园|陈述并举证|区分观点、证据和限制，避免把关联说成因果。|The data suggests a link.~数据表明两者有关联。|Attendance rose after the change.~变动后出勤率提高了。|We can't prove what caused it.~我们无法证明原因。
旅行|听懂转机安排|抓住 unless、otherwise 引出的条件和后果。|Your luggage goes straight through.~您的行李将直接托运至终点。|Stay in transit unless instructed otherwise.~除非另有指示，请留在中转区。|Allow an hour for the connection.~留出一小时转机。
职场|意群与停顿|在引导语后短暂停顿，让主要信息更突出。|As far as I know, the deal is final.~据我所知，协议已定。|To be fair, we were late too.~平心而论，我们也迟到了。|In the long run, it will save time.~长远看这能节省时间。
生活|精确表达感受|用 relieved、overwhelmed 和 uneasy 代替笼统的 good 或 bad。|I was relieved to hear the news.~听到消息我松了一口气。|I feel overwhelmed by the choices.~这么多选项让我不知所措。|Something about it makes me uneasy.~这件事让我有些不安。
职场|处理分歧|复述对方关注点，再提出可执行的折中办法。|I take your point about cost.~我理解你对成本的看法。|My main concern is quality.~我主要担心质量。|Could we meet halfway?~我们能各让一步吗？
校园|假设与建议|用 if 加过去式，搭配 would 表达假设。|If I were you, I'd ask for help.~换作我会求助。|We'd learn more if we tested it.~若能测试，我们会了解更多。|What would change if we waited?~如果等一等，会有什么变化？
职场|回应尖锐提问|先承认疑问，再限定结论，最后说明还需要什么证据。|That's a legitimate concern.~这个担忧有道理。|Our findings are preliminary at best.~我们的发现最多只是初步的。|A larger sample would clarify the issue.~更大的样本有助于厘清问题。
校园|识别隐含保留|听出表面赞同后的范围限制，留意 in principle 和 provided。|I support the proposal in principle.~我原则上支持这份提案。|That holds only under certain conditions.~那只在特定条件下成立。|It could work provided we secure funding.~只要有经费就有可能成功。
职场|用语调传达保留|让让步部分稍微上扬，主张部分降调收尾。|While the estimate is reasonable, it's incomplete.~这个估算合理，但不完整。|Granted, the risks are substantial.~诚然，风险很大。|On balance, I'd proceed with caution.~综合考虑，我会谨慎推进。
生活|细化观点强度|distinguish 表示区分；arguably 表示有理由认为，避免绝对化。|We should distinguish preference from necessity.~应把偏好与必要性区分开。|The alternative is arguably more sustainable.~另一个方案可能更可持续。|I have reservations about the trade-offs.~我对这些取舍持保留意见。
旅行|协商突发变更|明确原有预期，用 would appreciate 请求可接受的补救措施。|We were assured the fare was refundable.~对方曾保证票款可退。|I'd appreciate a written explanation.~希望能得到书面解释。|What compensation would you consider appropriate?~您认为怎样的补偿合适？
职场|复盘过去的决策|用 had 加过去分词表达过去未满足的条件，再用 would have 回顾可能结果。|Had we known earlier, we would have intervened.~早知道的话我们就会介入。|We might have avoided the delay.~我们本来也许可以避免延误。|What would you have done differently?~你原本会做出什么不同的选择？
`.trim().split('\n').map((line,i)=>{
 const [type,title,tip,...pairs]=line.split('|')
 return {id:'unit'+i,title,type,tip,level:levels[Math.floor(i/6)],skill:skills[i%6],rows:pairs.map(p=>{const [en,zh]=p.split('~');return {en,zh,tip}})}
})
function filmsFor(defaults){
 return filmInfo.map(([id,title,type,level,tip,zh],n)=>{
 const base=defaults.find(l=>l.id===id)
 const rows=base?.rows||lines[n].map((en,i)=>({en,zh:zh.split('|')[i]}))
 return {id,title,type,level,tip,film:true,rows:rows.map((r,i)=>({...r,...timing[id][i]})),duration:timing[id].at(-1).end}
 })
}
