(function(){
'use strict';
// Each row contains easy, standard or difficult pairs. A star marks a comedy pick.
const adultDeck='成人向';
const mixDeck='综合随机';
const levels=['简单','普通','困难'];
const modes=['全部',...levels,'搞笑'];
const rawDecks={
  "美食饮品": [
    "豆浆/牛奶 饺子/馄饨 火锅/麻辣烫 可乐/雪碧 包子/馒头 面包/蛋糕 土豆/红薯 炒饭/炒面 汉堡/三明治 奶茶/咖啡 *臭豆腐/螺蛳粉 *榴莲/臭鸡蛋",
    "章鱼小丸子/鱼丸 绿茶/红茶 芒果/木瓜 西瓜/哈密瓜 辣条/牛肉干 酸奶/奶昔 煎饼/手抓饼 油条/麻花 果冻/布丁 *香菜/折耳根 *大蒜/大葱 *猪蹄/鸡爪",
    "冰淇淋/雪糕 柠檬/青柠 拿铁/卡布奇诺 葡萄/提子 烤肉/烧烤 椰汁/椰奶 *无糖可乐/零卡奶茶 *变态辣/微辣 黑巧克力/可可粉 生煎包/锅贴 皮蛋/咸鸭蛋 冰美式/冷萃咖啡"
  ],
  "日常生活": [
    "牙膏/洗面奶 手套/袜子 风扇/空调 口罩/眼罩 拖鞋/凉鞋 浴缸/泳池 水杯/水壶 梳子/牙刷 台灯/手电筒 *马桶/蹲坑 *拖把/假发 *闹钟/公鸡",
    "毛巾/浴巾 沙发/躺椅 纸巾/湿巾 枕头/抱枕 锅铲/勺子 口红/唇膏 香水/花露水 日历/时钟 脸盆/水桶 烤箱/微波炉 *吸尘器/吹风机 *痒痒挠/自拍杆",
    "雨伞/遮阳伞 洗发水/沐浴露 窗帘/门帘 洗衣机/洗碗机 镜子/玻璃 洗衣液/柔顺剂 发胶/护发素 *眼袋/卧蚕 *泡脚桶/火锅盆 网络密码/门锁密码 感应灯/声控灯 乳胶枕/记忆枕"
  ],
  "动物自然": [
    "蝴蝶/飞蛾 大熊猫/北极熊 乌龟/蜗牛 企鹅/鸭子 老虎/狮子 蚊子/苍蝇 斑马/长颈鹿 月亮/太阳 雨/雪 闪电/雷声 *哈士奇/狼 *树懒/考拉",
    "海豚/鲸鱼 猴子/猩猩 松鼠/仓鼠 蜜蜂/马蜂 鳄鱼/蜥蜴 兔子/龙猫 猫头鹰/老鹰 竹子/甘蔗 大海/湖泊 彩虹/极光 *孔雀/火鸡 *河马/水豚",
    "海狮/海豹 绵羊/山羊 樱花/桃花 沙漠/戈壁 流星/彗星 萤火虫/发光水母 雾/霾 *羊驼/骆驼 *臭鼬/黄鼠狼 *海胆/刺猬 海鸥/信天翁 珊瑚/海葵"
  ],
  "休闲娱乐": [
    "篮球/足球 钢琴/电子琴 溜冰/滑雪 自行车/滑板车 漫画/动画 过山车/海盗船 游乐园/动物园 电影院/剧院 扑克/麻将 话筒/音箱 *蹦迪/广场舞 *跳水/蹦极",
    "网球/羽毛球 吉他/贝斯 剧本杀/密室逃脱 露营/野餐 魔术/杂技 游泳/潜水 相声/小品 瑜伽/体操 直播/短视频 骰子/硬币 *抢麦/抢答 *脱口秀/单口相声",
    "钓鱼/捕鱼 象棋/围棋 唱歌/哼歌 爬山/徒步 弹幕/评论 预告片/花絮 主持人/解说员 *跑调/破音 *划水/躺赢 *假唱/对口型 角色扮演/模仿秀 排位赛/晋级赛"
  ],
  "校园职场": [
    "学生/老师 课本/笔记本 粉笔/铅笔 书包/公文包 同学/同事 放学/下班 食堂/餐厅 校服/制服 医生/护士 电脑/平板 *班主任/宿管阿姨 *罚站/面壁",
    "考试/面试 作业/试卷 班长/组长 迟到/早退 奖金/奖学金 图书馆/书店 警察/保安 演员/导演 飞行员/宇航员 厨师/美食家 *加班/补课 *开会/罚坐",
    "快递员/外卖员 会议/讲座 请假/放假 打印机/复印机 绩效/提成 实习期/试用期 简历/自我介绍 *年终总结/检讨书 *调休/补班 *团建/军训 选修课/旁听课 笔试/机考"
  ],
  "脑洞挑战": [
    "失眠/熬夜 迷路/走丢 惊喜/惊吓 拥抱/牵手 过去/未来 童话/神话 微笑/傻笑 自拍/偷拍 约会/相亲 生气/吃醋 *做梦/梦游 *装睡/赖床",
    "秘密/谎言 运气/实力 勇敢/冲动 假装/模仿 偶遇/重逢 习惯/爱好 社恐/害羞 流浪/旅行 规则/法律 *健忘/装傻 *尴尬/心虚 *许愿/画饼",
    "暗恋/单恋 梦想/愿望 记忆/回忆 笑话/冷笑话 道歉/认错 好奇/八卦 *真诚/嘴快 *幽默/嘴欠 *惊艳/惊悚 幻觉/错觉 仪式感/形式主义 默契/巧合"
  ],
  "搞笑整活": [
    "*放屁/打嗝 *脱发/秃头 *打呼噜/磨牙 *流鼻涕/流口水 *脚臭/口臭 *便秘/拉肚子 *踩狗屎/踩口香糖 *抠鼻屎/掏耳朵 *裤子开线/鞋底脱胶 *假牙/假发片 *笑出声/哭出声 *扭屁股/抖腿",
    "*拍马屁/抱大腿 *尬聊/冷场 *撞衫/撞脸 *憋笑/憋尿 *社死/丢脸 *装病/装忙 *假摔/碰瓷 *嘴硬/犟嘴 *吃瓜/看戏 *抢镜/挡镜头 *偷吃/偷懒 *走错厕所/上错车",
    "*笑场/忘词 *美颜过度/滤镜失灵 *群发祝福/自动回复 *啤酒肚/游泳圈 *假装听懂/假装信了 *体重秤坏了/裤子缩水了 *没带纸/没带钥匙 *自拍翻车/抓拍翻车 *电梯放屁/会议打嗝 *老板查岗/老师点名 *当众表白/当众处刑 *群里发错话/点赞前任"
  ],
  "情感关系": [
    "前任/现任 初恋/初吻 相亲/求婚 恋爱/结婚 分手/离婚 情书/情歌 红玫瑰/巧克力 *情侣装/亲子装 *闺蜜/兄弟 *前男友/前夫 单身/异地恋 拒绝/表白",
    "*备胎/舔狗 暧昧/恋爱 吃醋/占有欲 吵架/冷战 拉黑/删除 复合/和好 暗示/明示 *恋爱脑/事业脑 *查手机/查岗 纪念日/情人节 网恋/暗恋 牵手/十指相扣",
    "心动/心安 依赖/习惯 喜欢/崇拜 体贴/讨好 信任/纵容 遗憾/后悔 *断联/欲擒故纵 *官宣/秀恩爱 *灵魂伴侣/饭搭子 放不下/不甘心 友情以上/恋人未满 日久生情/一见钟情"
  ],
  "网络热梗": [
    "*画饼/吹牛 *内卷/躺平 *显眼包/社牛 *打工人/牛马 *打卡/打榜 *网红/主播 *表情包/动图 *吃瓜群众/围观路人 *点赞/收藏 *水军/黑粉 *潜水/窥屏 *带货/种草",
    "*内卷/内耗 *摆烂/摸鱼 *破防/上头 *社恐/社牛 *凡尔赛/炫富 *嘴替/捧哏 *电子榨菜/下饭视频 *纯爱战士/恋爱脑 *人设/滤镜 *翻车/塌房 *阴阳怪气/指桑骂槐 *已读不回/消息免打扰",
    "*松弛感/钝感力 *反向安慰/精准补刀 *抽象/离谱 *接梗/抖机灵 *冷知识/废话文学 *赛博许愿/电子烧香 *情绪价值/精神胜利 *互联网嘴替/键盘侠 *发疯文学/咆哮体 *清醒地摆烂/努力地躺平 *蹭热度/带节奏 *人间清醒/看破红尘"
  ],
  "影视人物": [
    "孙悟空/猪八戒 唐僧/沙僧 白雪公主/灰姑娘 小红帽/白雪公主 哪吒/红孩儿 福尔摩斯/柯南 蝙蝠侠/蜘蛛侠 奥特曼/超人 *海绵宝宝/派大星 *蜡笔小新/大雄 *光头强/灰太狼 *哪吒/葫芦娃",
    "甄嬛/华妃 林黛玉/薛宝钗 诸葛亮/周瑜 曹操/刘备 关羽/张飞 白素贞/小青 黄蓉/小龙女 杨过/郭靖 哈利波特/赫敏 *容嬷嬷/灭绝师太 *如来佛祖/玉皇大帝 *钢铁侠/蝙蝠侠",
    "孙悟空/六耳猕猴 甄嬛/如懿 令狐冲/杨过 刘姥姥/王熙凤 许仙/宁采臣 贾宝玉/段誉 唐伯虎/祝枝山 白骨精/蜘蛛精 *齐天大圣/弼马温 *沙僧/白龙马 *小丑/小丑女 *包租婆/火云邪神"
  ],
  "朋友聚会": [
    "*真心话/大冒险 *喝醉/装醉 *干杯/碰杯 *唱歌/跳舞 *奶茶局/火锅局 *寿星/主持人 *聚餐/野餐 *朋友/同事 *蛋糕/披萨 *猜拳/掷骰子 *请客/买单 *合照/自拍",
    "*迟到/放鸽子 *起哄/鼓掌 *东道主/气氛组 *麦霸/话痨 *拼车/代驾 *零食/下酒菜 *酒量/胆量 *包场/包厢 *聚会/团建 *敬酒/罚酒 *玩手机/低头吃饭 *狼人杀/谁是卧底",
    "*散场/转场 *暖场/救场 *微醺/上头 *快到了/刚出门 *下次一定/再说吧 *随便吃点/你们定吧 *抢着买单/假装掏钱 *组局人/最后到的人 *酒后真言/醉话 *点歌不唱/唱歌不点 *主角/背景板 *群里话痨/线下社恐"
  ],
  "留学生专属": [
    "导师/老板 博士/博后 论文/专利 签证/护照 留学/旅游 机场/火车站 宿舍/公寓 奖学金/助学金 *室友/房东 *方便面/速冻水饺 *时差/熬夜 *毕业照/证件照",
    "答辩/面试 推荐信/录取信 交换生/访问学者 组会/学术会议 截稿日/考试周 选课/抢票 助教/助研 学费/房租 *邮件/催命符 *代购/人肉快递 *转机/转学 *口音/方言",
    "开题/预答辩 本科毕设/硕士论文 期刊/会议论文 一作/通讯作者 大修/拒稿 延毕/休学 文献综述/读书报告 同行评审/匿名举报 *审稿人二号/甲方 *组会汇报/周一早会 *实验成功/代码能跑 *全奖博士/带薪上班"
  ],
  "抽象概念": [
    "孤独/自由 选择/放弃 希望/失望 分享/炫耀 自信/自恋 胆小/谨慎 诚实/直白 善良/软弱 *努力/瞎忙 *天才/疯子 *省钱/抠门 *低调/没存在感",
    "安全感/归属感 自律/自虐 理解/认同 体面/尊严 共情/同情 期待/执念 妥协/包容 耐心/忍耐 逃避/放下 *果断/草率 *仪式感/瞎折腾 *随性/任性",
    "理想主义/完美主义 宿命/因果 公平/平等 怀旧/美化过去 幸福/满足 自我接纳/自我合理化 沉默/默认 清醒/麻木 意义感/存在感 *边界感/冷漠 *真性情/低情商 *自我感动/精神内耗"
  ],
  "精神状态": [
    "*周一早上/周五晚上 *开学第一天/放假最后一天 *午睡/昏迷 *脑子一片空白/手机突然黑屏 *饿到发疯/困到失语 *起床气/路怒症 *忘带手机/手机没电 *断网/停电 *盼下班/等外卖 *睡过头/坐过站 *钱包空了/冰箱空了 *考前突击/临时抱佛脚",
    "*已读乱回/答非所问 *人还在工位/心已经下班 *间歇性努力/持续性摆烂 *无效早起/报复性熬夜 *反复开冰箱/反复刷消息 *洗澡开演唱会/睡前开辩论赛 *突然想辞职/突然想出家 *社交电量耗尽/手机电量告急 *熬夜养生/边吃边减肥 *嘴上说随便/心里有答案 *回家瘫倒/原地关机 *奶茶续命/咖啡续命",
    "*礼貌性微笑/战略性沉默 *精神离职/灵魂出窍 *情绪稳定/反应迟钝 *大脑宕机/信号丢失 *假装松弛/强装镇定 *无痛早起/彻夜未眠 *过度思考/提前焦虑 *选择性失忆/间歇性耳聋 *自我和解/破罐破摔 *表面配合/内心叛逆 *清醒地做梦/认真地发呆 *对着空气吵架/事后想出金句"
  ],
  "离谱联想": [
    "*水母/透明雨伞 *云朵/棉花糖 *西兰花/迷你树 *月亮/大饼 *豆腐/海绵 *猫爪/肉球 *烤肠/手指 *向日葵/花洒 *毛毛虫/扭扭棒 *甜甜圈/游泳圈 *蜗牛/房车 *刺猬/仙人掌",
    "*闹钟/催债电话 *火锅/温泉 *牙套/铁丝网 *打喷嚏/火山爆发 *降落伞/蒲公英 *章鱼/插线板 *冰箱/冷宫 *黑眼圈/熊猫眼 *地铁/沙丁鱼罐头 *鸽子/失约的朋友 *蚊子/半夜的消息 *电风扇/直升机",
    "*乙方/许愿池里的王八 *简历/交友简介 *婚礼/大型团建 *前任/过期优惠券 *到账的工资/划过的流星 *人生/开盲盒 *健身卡/收藏品 *朋友圈/个人广告位 *撤回消息/时光倒流 *上班打卡/每日签到任务 *梦境/平行宇宙 *共享文档/接力赛"
  ],
  "成人向": [
    "接吻/拥抱 法式热吻/蜻蜓点水 唇印/吻痕 内衣/泳衣 睡袍/浴巾 香水/体香 性感/可爱 红酒/香槟 酒吧/夜店 蜜月/婚礼 大床房/双床房 约会/约炮 同居/合租 *浴室约会/烛光晚餐 *暧昧对象/相亲对象 *床头灯/氛围灯 *双人床/水床 *情侣酒店/主题酒店 *真丝睡衣/蕾丝睡衣 *壁咚/公主抱",
    "一夜情/炮友 开放式关系/多角恋 肉体出轨/精神出轨 情趣内衣/角色扮演 安全套/避孕药 前戏/调情 性吸引力/性张力 暧昧短信/露骨情话 床伴/恋人 禁欲/性冷淡 初夜/新婚夜 暗送秋波/抛媚眼 *深夜邀约/酒后电话 *暧昧拉扯/直球示爱 *种草莓/蚊子包 *干柴烈火/细水长流 *办公室恋情/地下恋情 *前任来电/现任查岗 *洗澡自拍/健身自拍 *情趣玩具/按摩器",
    "生理性喜欢/精神共鸣 性幻想/春梦 欲望/冲动 情欲/爱意 亲密感/依赖感 暧昧期/热恋期 暧昧搭子/长期床伴 性默契/情感默契 床上聊心事/深夜谈人生 重温旧梦/旧情复燃 婚前协议/财产公证 蓝颜知己/秘密情人 *贤者时间/突然清醒 *半夜发在吗/凌晨说想你 *留宿/借宿 *成年人打直球/酒后说真话 *谈情不谈钱/谈钱不谈情 *亲完装没事/醒来装失忆 *床头吵架/床尾和好 *吊桥效应/酒精作用"
  ]
};
const decks=Object.fromEntries(Object.entries(rawDecks).map(([name,rows])=>[
 name,rows.flatMap((row,i)=>row.split(' ').map(entry=>({
   pair:entry.replace(/^\*/, '').split('/'),level:levels[i],funny:entry.startsWith('*')
 })))
]));
const mixedCards=Object.entries(decks).filter(([name])=>name!==adultDeck).flatMap(([,cards])=>cards);
function wordPool(name,mode='全部'){
 const cards=decks[name]??mixedCards;
 if(mode==='全部')return cards;
 return cards.filter(card=>mode==='搞笑'?card.funny:card.level===mode);
}

;
'use strict';
const defaults=()=>({n:6,spy:1,blank:0,names:[],deck:mixDeck,mode:'全部',custom:['','']});
const roleName={spy:'卧底',civil:'平民',blank:'白板'};
function maxSpecial(n){return Math.floor((n-1)/2)}
function limits(c,key){
 if(key==='n')return [3,20];
 if(key==='spy')return [1,maxSpecial(c.n)-c.blank];
 return [0,maxSpecial(c.n)-c.spy];
}
function adjust(c,key,delta){
 const [min,max]=limits(c,key);
 c[key]=Math.max(min,Math.min(max,c[key]+delta));
 if(key==='n'){
  c.spy=Math.min(c.spy,maxSpecial(c.n));
  c.blank=Math.min(c.blank,maxSpecial(c.n)-c.spy);
 }
}
function shuffled(items){
 let a=items.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
function pickWords(c,recent){
 if(c.deck==='自定义')return c.custom.slice();
 const pool=wordPool(c.deck,c.mode).map(card=>card.pair);
 const seen=new Map(recent.map((key,i)=>[key,i]));
 let available;
 if(pool.length<=20){
  // Draw a complete round of a short list before starting another.
  const list=c.deck+'|'+c.mode;
  if(c.bag?.list!==list||!c.bag.left.length)c.bag={list,left:pool.map(p=>p.join('/'))};
  available=pool.filter(p=>c.bag.left.includes(p.join('/')));
 }else{
  delete c.bag;
  available=pool;
 }
 const fresh=available.filter(p=>!seen.has(p.join('/')));
 const rank=p=>seen.get(p.join('/'));
 // Prefer the oldest entries when the complete shortlist is already in recent.
 const choices=fresh.length?fresh:available.sort((a,b)=>rank(a)-rank(b)).slice(0,Math.max(1,Math.floor(available.length/2)));
 const pair=choices[Math.floor(Math.random()*choices.length)];
 const key=pair.join('/');
 if(c.bag)c.bag.left=c.bag.left.filter(v=>v!==key);
 const pos=recent.indexOf(key);
 if(pos>=0)recent.splice(pos,1);
 recent.push(key);
 if(recent.length>20)recent.shift();
 return shuffled(pair);
}
function makeGame(c,recent){
 const [civil,spy]=pickWords(c,recent);
 const roles=shuffled(Array.from({length:c.n},(_,i)=>i<c.spy?'spy':i<c.spy+c.blank?'blank':'civil'));
 return {phase:'deal',word:{civil,spy,blank:'白板'},players:roles.map((role,i)=>({id:i,role,out:false})),round:1,turn:0,history:[],first:0};
}
function living(g,role){return g.players.filter(p=>!p.out&&(!role||p.role===role)).map(p=>p.id)}
function speak(g){
 g.phase='talk';g.turn=0;g.tie=false;
 const ids=living(g);
 if(g.round===1)g.first=shuffled(ids.filter(id=>g.players[id].role!=='blank'))[0];
 else g.first=ids.find(id=>id>g.first)??ids[0];
 const j=ids.indexOf(g.first);
 g.order=ids.slice(j).concat(ids.slice(0,j));
}
function vote(g){
 g.phase='vote';g.turn=0;
 g.candidates=g.tie?g.order.slice():living(g);
 g.voters=living(g).filter(id=>!g.tie||!g.candidates.includes(id));
 if(!g.voters.length)g.voters=living(g);
 g.tally={};
}
// A submitted challenge replaces the whole ballot. Never store the proposed word.
function challenge(g,answer){
 if(g.phase!=='vote'||!normalized(answer))return false;
 const id=g.voters[g.turn], player=g.players[id];
 if(!player||player.out||player.role==='blank')return false;
 const won=player.role==='spy'&&normalized(answer)===normalized(g.word.civil);
 g.tally={};
 g.last={round:g.round,tie:g.tie,challenger:id,won,out:won?null:id,pk:[],tally:{}};
 g.history.push(g.last);
 if(won)finish(g,'spy','猜中了平民词，卧底阵营立即获胜！',id);
 else {
  player.out=true;
  g.phase='count';
 }
 return true;
}
function cast(g,id){
 if(g.phase!=='vote'||(id!==-1&&(!g.candidates.includes(id)||g.voters[g.turn]===id)))throw Error('无效票');
 g.tally[id]=(g.tally[id]||0)+1;
 if(++g.turn<g.voters.length)return;
 const highest=Math.max(...g.candidates.map(i=>g.tally[i]||0));
 const tied=g.candidates.filter(i=>g.tally[i]===highest);
 const out=tied.length===1?tied[0]:null;
 g.last={round:g.round,tie:g.tie,tally:g.tally,out,pk:!g.tie&&tied.length>1?tied:[],abstain:!highest};
 g.history.push(g.last);
 if(out!==null)g.players[out].out=true;
 g.phase='count';
}
function finish(g,winner,why,guesser=null){Object.assign(g,{winner,why,guesser,phase:'end'})}
function advance(g){
 if(g.last.pk.length){g.tie=true;g.turn=0;g.order=g.last.pk;g.phase='talk';return}
 const out=g.players[g.last.out];
 g.guesses=out?.role==='blank'?[out.id]:[];
 if(!living(g,'spy').length)g.guesses.push(...living(g,'blank'));
 settle(g);
}
function settle(g){
 if(g.guesses.length){g.phase='guess';return}
 const spies=living(g,'spy').length;
 if(!spies)finish(g,'civil','全部卧底已出局，平民守住了秘密！');
 else if(spies*2>=living(g).length)finish(g,'spy','卧底人数已达到场上存活人数的一半。');
 else {g.round++;speak(g)}
}
function normalized(s){return s.normalize('NFKC').replace(/\s/g,'').toLowerCase()}
function guess(g,s){
 const id=g.guesses.shift();
 if(normalized(s)===normalized(g.word.civil))finish(g,'blank','猜中了平民词，独自获胜！',id);
 else g.phase='miss';
}

;
'use strict';
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal');
const paths={
 book:'<path d="M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4Q17 2 12 6v15"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q7 8 0 16"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 shrink:'<path d="M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6"/>',
 edit:'<path d="m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5M14 21h7"/>',
 exit:'<path d="M5 21V9l7-6 7 6v12h-5v-7h-4v7zM2 12 12 3l10 9"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',chev:'<path d="m9 5 7 7-7 7"/>',
 play:'<path d="M5 4Q5 1 8 3l13 8q2 1 0 2L8 21Q5 23 5 20Z" fill="currentColor"/>',
 eye:'<path d="M2 12q10-16 20 0-10 16-20 0z"/><circle cx="12" cy="12" r="3"/>',
 check:'<path d="m3 12 6 6L21 5"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 4v3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
};
function icon(k,size=22){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]}</svg>`}
const art={
 n:'<path d="M23 34Q23 21 32 21T42 32Q42 36 39 36H23Z" fill="#ffc933"/><circle cx="32" cy="14" r="6.7" fill="#ffdb42"/><path d="M3 35Q4 22 17 22T31 35Q31 39 27 39H7Q3 39 3 35Z" fill="#6496ff"/><circle cx="17" cy="14" r="9.3" fill="#84b4ff"/><path d="M9 32Q9 30 13 29" stroke="white" stroke-width="2.5"/>',
 spy:'<path d="M12 18Q10 11 15 5Q16 3 21 5Q23 6 27 4Q31 3 33 17" fill="#fa5973"/><path d="M11 20Q21 14 33 20L37 35Q22 42 7 35Z" fill="#141420"/><path d="M3 20Q3 15 21 15T41 20Q41 24 21 23T3 20Z" fill="#ff7287"/><path d="M5 27 21 40 4 36ZM39 27 23 40 40 36Z" fill="#ff7287"/><path d="M12 25 20 27Q14 34 12 25M32 25 24 27Q30 34 32 25" fill="white" stroke="none"/>',
 blank:'<path d="M6 36V20C6-1 37-1 37 20V36Q37 41 33 38L28 34 23 39Q21 41 19 39L14 34 9 38Q6 40 6 36Z" fill="white"/><path d="M33 19V34L28 30Q32 25 30 14Z" fill="#ced4ed" stroke="none"/><path d="M15 19v4M26 19v4" stroke-width="4"/><path d="M19 28q2 2 4 0" stroke-width="2"/>',
 deck:'<rect x="7" y="7" width="23" height="31" rx="4" transform="rotate(-14 18 23)" fill="#aa8aff"/><rect x="15" y="6" width="23" height="32" rx="4" transform="rotate(11 26 22)" fill="#ffd344"/><path d="m27 13 2 6 6 2-5 4v6l-6-4-6 1 3-6-1-5 5 1Z" fill="white" stroke-width="2"/>',
 civil:'<path d="M5 36Q6 22 22 22T39 36Q39 39 35 39H9Q5 39 5 36Z" fill="#689aff"/><circle cx="22" cy="14" r="10.5" fill="#9fcbff"/><path d="M18 13v2M26 13v2"/>',
 hidden:'<rect x="9" y="4" width="26" height="36" rx="5" transform="rotate(8 22 22)" fill="#ffdb36"/><path d="M17 17C17 9 30 10 28 17Q27 19 23 21L22 24M21 30v.5" stroke-width="4"/>'
};
function pic(k,size=41){return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" fill="none" stroke="#141420" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art[k]}</svg>`}
function esc(s){return String(s).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')}
function button(action,label,cls='',attrs=''){return `<button type="button" class="${cls}" data-do="${action}" ${attrs}>${label}</button>`}
function tool(action,k,label,show=false){return button(action,icon(k)+(show?label:''),'tool'+(show?' text':''),`aria-label="${label}" title="${label}"`)}
const primary=(a,t,disabled=false)=>button(a,t,'primary',disabled?'disabled':'');
const secondary=(a,t)=>button(a,t,'secondary');
const actions=(...items)=>'<div class="actions">'+items.join('')+'</div>';
let dealClickAt=-1000;
let c=defaults(),g=null,sound=true,recent=[],revealed=false,selected=null,draft,seconds=60,timer=null,ctx,msg;
try{const old=JSON.parse(sessionStorage.getItem('spy-game-1'));if(old)({c,g,sound,recent}=old)}catch{}
c.mode??='全部';
function save(){try{sessionStorage.setItem('spy-game-1',JSON.stringify({c,g,sound,recent}))}catch{}}
// Keep preferences separate from the hidden game state.
const mix={fx:sound,music:false,fxLevel:80,musicLevel:38};
try{
 const prefs=JSON.parse(localStorage.getItem('spy-mix-1'));
 for(const k of Object.keys(mix)){
  if(typeof prefs?.[k]===typeof mix[k])mix[k]=typeof mix[k]==='boolean'?prefs[k]:Math.min(100,Math.max(0,prefs[k]));
 }
}catch{}
let fxBus,musicBus,loop,clipBank,theme;
const loading=new Map();
let audioError='';
const clips={flip:[0,.48],civil:[.5,1.49],spy:[2,1.49],blank:[3.5,2.3]};
function audioNote(message){
 audioError=message;
 const field=$('#soundMessage');
 if(field)field.textContent=message;
}
function loadAudio(file){
 if(!loading.has(file)){
  loading.set(file,fetch('./'+file).then(response=>{
   if(!response.ok)throw Error(file);
   return response.arrayBuffer();
  }).then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>{
   audioNote('声音文件加载失败，请刷新重试。');
   return null;
  }));
 }
 return loading.get(file);
}
function levelsForPhase(){
 if(!ctx)return;
 const now=ctx.currentTime;
 fxBus.gain.setTargetAtTime(mix.fx?mix.fxLevel/100:0,now,.008);
 const factor=g?.phase==='talk' ? .24 : g?.phase==='end' ? .12 : .60;
 musicBus.gain.setTargetAtTime(mix.music?mix.musicLevel/100*factor:0,now,.08);
}
function startLoop(){
 if(!mix.music||!theme||loop||document.hidden)return;
 loop=ctx.createBufferSource();
 loop.buffer=theme;
 loop.loop=true;
 loop.connect(musicBus);
 loop.start();
}
function activate(){
 try{
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   fxBus=ctx.createGain();musicBus=ctx.createGain();
   fxBus.connect(ctx.destination);musicBus.connect(ctx.destination);
   levelsForPhase();
   loadAudio('cues.mp3').then(buffer=>{clipBank=buffer});
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>audioNote('请检查浏览器的声音权限。'));
  if(mix.music&&!theme)loadAudio('lounge.mp3').then(buffer=>{theme=buffer;startLoop()});
  else startLoop();
 }catch{audioNote('此浏览器暂时无法播放声音。')}
}
// A restored round may be waiting for a browser gesture to enable audio.
document.addEventListener('click',()=>{if(!ctx)activate()},{once:true,capture:true});
function silence(){if(ctx)ctx.suspend().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence();else if(ctx)activate()});
window.addEventListener('pagehide',silence);
window.addEventListener('pageshow',()=>{if(ctx&&!document.hidden)activate()});
// Short interface sounds use the same Web Audio clock as the recorded cues.
function cue(name){
 if(!mix.fx||!ctx||document.hidden||!mix.fxLevel)return;
 try{
 const now=ctx.currentTime+.004;
 if(clipBank&&clips[name]){
  const src=ctx.createBufferSource();
  src.buffer=clipBank;src.connect(fxBus);
  src.start(now,...clips[name]);return;
 }
 function pulse(hz,end,duration,volume,delay=0,type='sine'){
  const o=ctx.createOscillator(),gain=ctx.createGain(),t=now+delay;
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+duration);
  gain.gain.setValueAtTime(0,t);
  gain.gain.linearRampToValueAtTime(volume,t+.007);
  gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
  o.connect(gain);gain.connect(fxBus);o.start(t);o.stop(t+duration+.01);
 }
 const heart=(t,level)=>{pulse(176,60,.26,level,t,'triangle');pulse(134,70,.20,level*.78,t+.16,'triangle')};
 switch(name){
  case 'heart':heart(0,.43);break;
  case 'alarm':pulse(880,880,.52,.24);pulse(1320,1320,.36,.11);pulse(740,740,.78,.24,.24);break;
  case 'flip':pulse(450,1200,.15,.19,0,'triangle');pulse(330,150,.17,.24,.10);break;
  case 'cover':pulse(420,125,.21,.29,0,'triangle');break;
  case 'start':pulse(425,660,.24,.21);pulse(680,950,.32,.22,.11);break;
  case 'turn':pulse(620,810,.23,.16);break;
  case 'vote':heart(0,.43);heart(.39,.48);pulse(220,150,.83,.15,0,'triangle');break;
  case 'stamp':pulse(570,250,.11,.29,0,'triangle');pulse(320,95,.18,.22,.06);break;
  case 'tie':pulse(540,640,.24,.18);pulse(540,640,.24,.18,.18);break;
  case 'out':pulse(390,105,.68,.30,0,'triangle');pulse(208,64,.52,.35,.14);break;
  case 'spy':case 'blank':case 'civil':pulse(410,1000,.58,.25);break;
  default:pulse(520,760,.127,.18);break;
 }
 }catch{} // A failed audio device must never block a turn.
}
function storeMix(){
 try{localStorage.setItem('spy-mix-1',JSON.stringify(mix))}catch{}
 sound=mix.fx;save();levelsForPhase();navbar();
}
function showMix(){
 const channel=(id,title,graphic)=>`<div class="channel ${id}">
  <div class="between"><h3>${graphic}${title}</h3>
  ${button('toggle'+id,'','switch',`role="switch" aria-label="${title}" aria-checked="${mix[id]}"`)}</div>
  <div class="between"><input aria-label="${title}音量" type="range" data-channel="${id}" min="0" max="100" value="${mix[id+'Level']}"><output>${mix[id+'Level']}%</output></div>
 </div>`;
 popup('声音设置',`<div class="mix">
  ${channel('fx','游戏音效',icon('sound'))}
  ${channel('music','背景音乐','<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5L21 2v14a4 3 0 1 1-3-3V8l-7 1.6V18a4 3 0 1 1-3-3Z"/></svg>')}
  <small>发言时，背景音乐会自动调低。最后 5 秒有心跳提示。</small>
  <p id="soundMessage" role="status">${esc(audioError)}</p>
  ${secondary('audition',icon('play',17)+'试听翻牌声')}
  ${primary('close','完成')}</div>`);
 $('#modal [data-do="audition"]').disabled=!mix.fx||!mix.fxLevel;
}
function updateChannel(id,on){
 mix[id]=on;
 if(on&&!mix[id+'Level'])mix[id+'Level']=id==='fx'?80:38;
 const btn=modal.querySelector('[data-do="toggle'+id+'"]');
 btn.setAttribute('aria-checked',on);
 const field=modal.querySelector('[data-channel="'+id+'"]');
 field.value=mix[id+'Level'];field.nextElementSibling.textContent=field.value+'%';
 modal.querySelector('[data-do="audition"]').disabled=!mix.fx||!mix.fxLevel;
 storeMix();
 if(id==='music'&&!on&&loop){loop.stop();loop=null}
 if(on)activate();
}
modal.addEventListener('input',e=>{
 const id=e.target.dataset.channel;
 if(!id)return;
 mix[id+'Level']=Number(e.target.value);
 updateChannel(id,mix[id+'Level']>0);
});
modal.addEventListener('change',e=>{if(e.target.dataset.channel==='fx')cue('flip')});
function toast(s){const el=$('#toast');el.textContent=s;el.style.display='block';clearTimeout(msg);msg=setTimeout(()=>el.style.display='none',2600)}
function navbar(){
 $('#tools').innerHTML=(g?tool('exit','exit','返回设置',true):tool('rules','book','玩法说明',true))+'<div class="group">'+(g?tool('rules','book','玩法说明'):'')+tool('sound',mix.fx||mix.music?'sound':'mute','声音设置')+(document.fullscreenEnabled?tool('fullscreen',document.fullscreenElement?'shrink':'expand',document.fullscreenElement?'退出全屏':'全屏显示'):'')+'</div>';
}
document.addEventListener('fullscreenchange',navbar);
function setting(key,title){
 const [lo,hi]=limits(c,key);
 const change=(inc)=>button(key+(inc?'+':'-'),icon(inc?'plus':'minus',23),'circle',`aria-label="${inc?'增加':'减少'}${title}" ${(inc?c[key]>=hi:c[key]<=lo)?'disabled':''}`);
 return `<div class="row"><span class="label">${pic(key)}${title}</span><div class="step">${change(false)}<output class="num" id="${key}">${c[key]}</output>${change(true)}</div></div>`;
}
function home(){
 app.innerHTML=`<h1 class="hero"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgNjAwIDU4MCIgZmlsbD0iIzEyMTIxYyIgc3Ryb2tlPSIjMTIxMjFjIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgo8ZGVmcz4KPHBhdHRlcm4gaWQ9ImRvdCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjgiIGhlaWdodD0iOCIgcGF0dGVyblRyYW5zZm9ybT0icm90YXRlKDMwKSI+PGNpcmNsZSBjeD0iNCIgY3k9IjQiIHI9IjEuNiIgc3Ryb2tlPSJub25lIiBmaWxsPSIjMTExMzIxIiBvcGFjaXR5PSIuMjUiLz48L3BhdHRlcm4+CjxwYXRoIGlkPSJmbGFzaCIgZD0iTTAgLTI2UTMgLTMgMjAgMFEzIDMgMCAyNlEtMyAzIC0yMCAwUS0zIC0zIDAgLTI2WiIvPgo8cGF0aCBpZD0ic3RhciIgZD0iTTAgLTI1IDcgLTggMjQgLTYgMTEgNiAxNCAyMyAwIDE0IC0xNiAyMyAtMTIgNiAtMjUgLTcgLTcgLThaIi8+CjxwYXRoIGlkPSJjMCIgZD0iTTgwIDc2MkMxMzUgNzE0IDIwNiA2NDUgMjM3IDYwMEwzMTkgNjgzQzI4NSA3MjcgMjEyIDc5MSAxNTcgODM1Wk02NjkgMzY5VjI4NEg1MzRWMzY5Wk02NDIgNzk4QzY2NSA3NTkgNjg4IDcxMCA3MDIgNjcxSDU1NUM1NzggNzE5IDU5OSA3NjcgNjE2IDgxNEw0OTggODQ2QzQ2MiA3MjggMzg1IDU3MyAyOTcgNDgyQzMxOSA0NTggMzUxIDQxMyAzNjggMzg3QzM4NyA0MDYgNDA1IDQyOCA0MjIgNDUxVi05MUg1MzRWLTI1SDk2NlY4Nkg3ODFWMTc3SDkyMFYyODRINzgxVjM2OUg5MjBWNDc2SDc4MVY1NjNIOTQ0VjY3MUg3NTFMODE0IDcwMEM4MDEgNzM5IDc3MyA3OTcgNzQzIDg0MFpNNjY5IDQ3Nkg1MzRWNTYzSDY2OVpNNjY5IDE3N1Y4Nkg1MzRWMTc3Wk0zNSA1NDFWNDI2SDE1M1YxMzhDMTUzIDc2IDExNiAyOCA5MSA1QzExMSAtMTAgMTUwIC00OSAxNjMgLTcyQzE4MSAtNDcgMjE0IC0xOCAzOTggMTM5QzM4MyAxNjIgMzYxIDIwOCAzNTEgMjQwTDI3MCAxNzFWNTQxWiIvPgo8cGF0aCBpZD0iYzEiIGQ9Ik0yNjcgNjAySDcyNlY1NTJIMjY3Wk0yNjcgNzMwSDcyNlY2ODFIMjY3Wk0xNTEgODE2VjQ2N0g4NDhWODE2Wk0yMDkgMjk2QzE4NSAxNjIgMTI0IDU1IDIyIC03QzQ5IC0yNSA5NSAtNjkgMTEzIC05MUMxNzAgLTUxIDIxNyAzIDI1MyA2OEMzMzggLTQ4IDQ2MiAtNzQgNjQ2IC03NEg5MzJDOTM4IC0zOSA5NTYgMTQgOTcyIDQxQzkwMSAzOCA3MDggMzggNjUyIDM4QzYyNCAzOCA1OTcgMzkgNTcyIDQxVjEzOEg4ODBWMjQySDU3MlYzMTdIOTQ0VjQyMkg1OFYzMTdINDUwVjYxQzM4NSA4MiAzMzYgMTIwIDMwNSAxODhDMzE0IDIxNyAzMjIgMjQ3IDMyOCAyNzlaIi8+CjxwYXRoIGlkPSJjMiIgZD0iTTE5OCA0NDFINDE1VjMzM0gxOThaTTE5OCAyMjJIMzA4VjYzSDE5OFpNMTk4IDU1M1Y2OTZIMzA5VjU1M1pNNTYyIDgwOEg3OVYtNTBINTcyVjYzSDQyMFYyMjJINTM1VjU1M0g0MjBWNjk2SDU2MlpNNjI0IDgzOFYtODBINzQ2VjQwN0M3OTkgMzUyIDg1MiAyOTIgODgyIDI1MUw5NjkgMzI4QzkyNyAzODEgODQ1IDQ2MyA3NzYgNTI1TDc0NiA1MDJWODM4WiIvPgo8cGF0aCBpZD0iYzMiIGQ9Ik00OTQgMTc0QzUyOSA5MyA1NjggLTEzIDU4MiAtNzdMNjc4IC0zOEM2NjIgMjUgNjIwIDEyOCA1ODMgMjA3Wk0yOTMgLTgzQzMxNCAtNjcgMzQ4IC01MyA1MjQgLTJDNTIxIDIzIDUyMCA2OSA1MjIgMTAxTDQxMCA3M1YyNjBINjE5QzY1NyA2MyA3MzAgLTgwIDgzOSAtODBDOTE3IC04MCA5NTQgLTQ1IDk3MCAxMDdDOTQxIDExNyA5MDEgMTQwIDg3NiAxNjNDODczIDc0IDg2NSAzMyA4NDcgMzNDODA3IDMzIDc2NCAxMjYgNzM3IDI2MEg5MzFWMzY1SDcxOUM3MTQgNDA4IDcxMCA0NTMgNzA4IDQ5OUM3ODEgNTA4IDg1MSA1MTggOTEyIDUzMkw4MjIgNjIzQzY5NiA1OTUgNDg0IDU3OCAyOTkgNTcyVjc1QzI5OSAzNiAyNzUgMjAgMjU2IDExQzI3MSAtMTAgMjg4IC01NiAyOTMgLTgzWk02MDMgMzY1SDQxMFY0NzdDNDcwIDQ4MCA1MzEgNDgzIDU5MiA0ODhDNTk0IDQ0NiA1OTggNDA1IDYwMyAzNjVaTTQ2NCA4MjJDNDc1IDgwMyA0ODYgNzc5IDQ5NSA3NTZIMTExVjQ3NEMxMTEgMzI3IDEwNCAxMTggMjEgLTI1QzQ4IC0zNyAxMDAgLTcyIDEyMiAtOTJDMjEzIDYzIDIyOCAzMTAgMjI4IDQ3NFY2NDlIOTYwVjc1Nkg2MjZDNjE1IDc4OSA1OTcgODI3IDU3NyA4NTdaIi8+CjxnIGlkPSJ0eXBlIj4KPHVzZSB4bGluazpocmVmPSIjYzAiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE5IDE0MSkgcm90YXRlKC02KSBzY2FsZSguMTQxIC0uMTU0KSIvPgo8dXNlIHhsaW5rOmhyZWY9IiNjMSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTU2IDEyMikgcm90YXRlKC0yKSBzY2FsZSguMTM5IC0uMTQ2KSIvPgo8dXNlIHhsaW5rOmhyZWY9IiNjMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjkzIDExNSkgcm90YXRlKC0xKSBzY2FsZSguMTQgLS4xNDgpIi8+Cjx1c2UgeGxpbms6aHJlZj0iI2MzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MjcgMTEyKSByb3RhdGUoNCkgc2NhbGUoLjE0NiAtLjE2KSIvPgo8L2c+CjwvZGVmcz4KPCEtLSBsZXR0ZXJpbmcgLS0+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyIDQ1KSBza2V3WCgtNikiPgo8dXNlIHhsaW5rOmhyZWY9IiN0eXBlIiBzdHJva2Utd2lkdGg9IjE0NyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMSAxNCkiLz4KPHVzZSB4bGluazpocmVmPSIjdHlwZSIgc3Ryb2tlLXdpZHRoPSIxNDQiLz4KPHVzZSB4bGluazpocmVmPSIjdHlwZSIgc3Ryb2tlLXdpZHRoPSIxOCIgc3Ryb2tlPSIjZmZmZGY1IiBmaWxsPSIjZmZmZGY1Ii8+CjxnIHN0cm9rZT0iI2ZmZGIzNiIgZmlsbD0iI2ZmZGIzNiIgc3Ryb2tlLXdpZHRoPSIyNiI+Cjx1c2UgeGxpbms6aHJlZj0iI2MyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOTMgMTE1KSByb3RhdGUoLTEpIHNjYWxlKC4xNCAtLjE0OCkiLz4KPHVzZSB4bGluazpocmVmPSIjYzMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQyNyAxMTIpIHJvdGF0ZSg0KSBzY2FsZSguMTQ2IC0uMTYpIi8+CjwvZz4KPC9nPgo8ZyBzdHJva2Utd2lkdGg9IjYiPgo8cGF0aCBmaWxsPSIjZmZkYjM2IiBkPSJNMzMgNTUgNSAzNyAxNSAzMCA4IDExIDQzIDI5IDMxIDM2IDQ3IDUyWiIvPgo8cGF0aCBmaWxsPSIjZmZmZGY1IiBkPSJNNTUwIDI4IDU2MyAyIDU3NSA4IDU2MiAzM1ogTTU3NCAzOCA1OTMgMjYgNTk3IDM3IDU3OSA0N1oiIHN0cm9rZS13aWR0aD0iNCIvPgo8L2c+CjwhLS0gYmFja2dyb3VuZCBpbmsgYW5kIG1vdGlvbiAtLT4KPGVsbGlwc2UgY3g9IjMxMCIgY3k9IjU1MSIgcng9IjE4MiIgcnk9IjExIiBmaWxsPSIjMTAxNDU2IiBvcGFjaXR5PSIuNDUiIHN0cm9rZT0ibm9uZSIvPgo8ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZkZjgiIHN0cm9rZS13aWR0aD0iNiI+CjxwYXRoIGQ9Ik03NiA0MzAgUTg5IDQ1MCAxMTMgNDU4IE02NyA0NTIgODYgNDY3IE01MzYgMzc3IFE1MzAgMzkyIDUwOSA0MTAgTTU1MiAzODAgNTM5IDQwMCIvPgo8cGF0aCBkPSJNMTgzIDI0MyAxNjEgMjE2TTIwNiAyMzMgMTk1IDIwNk00MDkgMjA1IDQyNCAxODRNNDI1IDIyMiA0NTEgMjA2Ii8+CjwvZz4KPHVzZSB4bGluazpocmVmPSIjZmxhc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDg5IDIzNykgcm90YXRlKDEyKSIgc3Ryb2tlLXdpZHRoPSI0IiBmaWxsPSIjZmZmIi8+Cjx1c2UgeGxpbms6aHJlZj0iI3N0YXIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU1NyAyMjEpIHJvdGF0ZSgxNykgc2NhbGUoLjkzKSIgc3Ryb2tlLXdpZHRoPSI1IiBmaWxsPSIjZmZkYzMxIi8+Cjx1c2UgeGxpbms6aHJlZj0iI3N0YXIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExMSA1MDMpIHJvdGF0ZSgtMTMpIHNjYWxlKC43NCkiIHN0cm9rZS13aWR0aD0iNiIgZmlsbD0iI2ZmZGMzMSIvPgo8dXNlIHhsaW5rOmhyZWY9IiNmbGFzaCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTEzIDQ2NSkgc2NhbGUoMS4wOCkiIHN0cm9rZS13aWR0aD0iNCIgZmlsbD0id2hpdGUiLz4KPHVzZSB4bGluazpocmVmPSIjZmxhc2giIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0NiA0MzUpIHNjYWxlKC40NSkiIHN0cm9rZS13aWR0aD0iNiIgZmlsbD0id2hpdGUiLz4KPCEtLSBzZWNyZXQgY2FyZHMgLS0+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgzIDM1MCkgcm90YXRlKC0yNCkiIHN0cm9rZS13aWR0aD0iNiI+CjxyZWN0IHg9Ii00NyIgeT0iLTYxIiB3aWR0aD0iMTAxIiBoZWlnaHQ9IjEzNiIgcng9IjEzIi8+CjxyZWN0IHg9Ii01MCIgeT0iLTY4IiB3aWR0aD0iMTAxIiBoZWlnaHQ9IjEzNiIgcng9IjEzIiBmaWxsPSIjZmZmZWY3Ii8+CjxyZWN0IHg9Ii00MCIgeT0iLTU4IiB3aWR0aD0iODEiIGhlaWdodD0iMTE2IiByeD0iNyIgc3Ryb2tlLXdpZHRoPSIzIiBmaWxsPSIjZmY2ODdjIi8+CjxwYXRoIGQ9Ik0tMzkgNTFWLTlMNDEgMjZWNTJRNDEgNTggMzMgNThILTMzUS0zOSA1OCAtMzkgNTEiIGZpbGw9InVybCgjZG90KSIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Ik0tMjcgLTE1US0yNiAtNDAgMSAtNDBDMjkgLTQwIDM1IC0xNiAxOCAtMlE4IDUgOCAxM0gtOVEtMTEgMCAxIC0xMEMxMiAtMjAgMyAtMjYgLTQgLTIzUS05IC0yMSAtMTAgLTEzWiIgZmlsbD0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxjaXJjbGUgcj0iMTAiIGN5PSIyOSIgZmlsbD0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjwvZz4KPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTAzIDMwNikgcm90YXRlKDIyKSIgc3Ryb2tlLXdpZHRoPSI2Ij4KPHJlY3QgeD0iLTQ1IiB5PSItNTkiIHdpZHRoPSI5NiIgaGVpZ2h0PSIxMzEiIHJ4PSIxMiIvPgo8cmVjdCB4PSItNDgiIHk9Ii02NiIgd2lkdGg9Ijk2IiBoZWlnaHQ9IjEzMSIgcng9IjEyIiBmaWxsPSIjZmZmZWY3Ii8+CjxyZWN0IHg9Ii0zOCIgeT0iLTU2IiB3aWR0aD0iNzYiIGhlaWdodD0iMTExIiByeD0iNiIgc3Ryb2tlLXdpZHRoPSIzIiBmaWxsPSIjOTJkY2ZmIi8+CjxwYXRoIGQ9Ik0tMzcgNTBWMjBMMzcgLTExVjUwUTM3IDU0IDMzIDU0SC0zM1EtMzcgNTQgLTM3IDUwIiBmaWxsPSJ1cmwoI2RvdCkiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNLTMwIC0xMFEwIC0xNyAzMCAtMTBRMzEgMjcgNiAxNFEwIDkgLTYgMTRRLTMxIDI3IC0zMCAtMTBaIiBzdHJva2Utd2lkdGg9IjMiLz4KPHBhdGggZD0iTS0yNCAtNCAtNiAxUS0xOSAxNyAtMjQgLTRNMjQgLTQgNiAxUTE5IDE3IDI0IC00IiBzdHJva2U9Im5vbmUiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0wIC00M1YtMjlNLTcgLTM2SDdNMCAzMFY0Mk0tNiAzNkg2IiBzdHJva2Utd2lkdGg9IjQiLz4KPC9nPgo8IS0tIGRldGVjdGl2ZSAtLT4KPGcgc3Ryb2tlLXdpZHRoPSI4Ij4KPHBhdGggZmlsbD0iI2ZmY2MyMCIgZD0iTTEyOSA0OTFRMTQwIDQ1MSAyMDggNDI5TDM2OCA0MDFRNDU2IDQyNiA0NzcgNDk1UTQyMCA1NDQgMzA4IDU0MlExOTQgNTQzIDEyOSA0OTFaIi8+CjxwYXRoIGZpbGw9InVybCgjZG90KSIgc3Ryb2tlPSJub25lIiBkPSJNMTMwIDQ5MFExNTYgNDQ5IDIwOCA0MzJMMzE2IDU0MFExOTUgNTM5IDEzMCA0OTBNNDIxIDQzMlE0NjYgNDUwIDQ3NSA0OTVMNDE3IDUyNVoiLz4KPHBhdGggZD0iTTE4MSAzMzFRMTgzIDQ0OCAyNzQgNDgzTDMxOSA1MjAgMzgxIDQzOFE0MjQgMzk3IDQxMiAzMDZaIi8+CjwhLS0gY29sbGFyIC0tPgo8cGF0aCBkPSJNMTMyIDM3OVExMzkgMzY5IDE2NCAzNzJRMjM3IDM4MyAyOTkgNDU5TDM0NyA1MzdRMzA0IDU0NyAyNTcgNTM3TDE3NSA0ODEgMjE1IDQ2OFoiIGZpbGw9IiNmZmRjMzAiLz4KPHBhdGggZD0iTTEzNyAzNzhRMTc0IDM2OSAyMzYgNDA3TDI3NCA0NDFRMTkyIDM5NCAxNTQgNDAwWiIgZmlsbD0iI2ZmZjA4MCIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Ik0xODEgNDgwIDIxNiA0NjkgMjQ0IDQ5OFoiIGZpbGw9IiNmODljMTciIHN0cm9rZS13aWR0aD0iMyIvPgo8cGF0aCBkPSJNMjkxIDUzOVEzNDAgNDI3IDQzOSAzNjVMNDY1IDM2NCA0MDkgNDU1IDQ0OSA0NjggMzUzIDU0MFoiIGZpbGw9IiNmZmRjMzAiLz4KPHBhdGggZD0iTTQ2MiAzNjRRNDExIDM1NiAzNTkgNDI3TDMzNyA0NjEgNDM0IDM5MFoiIGZpbGw9IiNmZmYwODAiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNNDQ0IDQ2OSA0MTAgNDU3IDM4OCA0OTFaIiBmaWxsPSIjZjg5YzE3IiBzdHJva2Utd2lkdGg9IjMiLz4KPHBhdGggZD0iTTIyMSA0MTggMjQ1IDQzM00yNTUgNDQxIDI2MCA0NDVNMzk3IDQxNSA0MTEgNDAzIiBzdHJva2Utd2lkdGg9IjUiIGZpbGw9Im5vbmUiLz4KPCEtLSBoYXQgLS0+CjxnIHRyYW5zZm9ybT0icm90YXRlKC03IDI5NiAzMTkpIj4KPHBhdGggZD0iTTE4MCAzMDUgMTk5IDIxOFEyMDQgMTk2IDIyNCAxOTdRMjQxIDE5NyAyNzAgMjA3UTI4NCAyMTMgMzA1IDIwNlEzNjIgMTg1IDM3NSAyMjNMNDA1IDMwOFoiIGZpbGw9IiMyOTJhM2MiLz4KPHBhdGggZD0iTTIwMyAyMjRRMjExIDIwNCAyMjUgMjA3TDI3MyAyMjJRMjUyIDIyMSAyMjYgMjE4UTIxOCAyMTggMjEzIDIzMUwyMDggMjQ0IDE5NyAyNDVaIiBmaWxsPSIjNTQ1Nzc1IiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTMxNCAyMTRRMzY3IDE5MyAzNzUgMjM5TDM5MSAyODJIMzQ1UTM1NiAyMjMgMzE0IDIxNFoiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNMTkwIDI2MlEyNjUgMjczIDM5MCAyNjBMNDAyIDMwMSAxNzkgMzA1WiIgZmlsbD0iI2ZmZGEzNiIvPgo8cGF0aCBkPSJNMzUyIDI2OCAzODYgMjY0IDM5NCAyOTMgMzU4IDI5NloiIHN0cm9rZT0ibm9uZSIgZmlsbD0iI2Y1OTQxNiIvPgo8cGF0aCBkPSJNMTAxIDMzMFE5OCAzMTEgMTc4IDI5MlEyOTYgMjc2IDQwNyAyODhRNDg3IDI5OCA0OTEgMzE0UTQ5NiAzMzggMzkyIDM0M0wxODQgMzQ2UTEwNCAzNTIgMTAxIDMzMFoiIGZpbGw9IiMyOTJhM2MiLz4KPHBhdGggZD0iTTExMyAzMjdRMTczIDI5MiAzMTQgMjk3UTE3NSAzMDUgMTMxIDMyOVoiIHN0cm9rZT0ibm9uZSIgZmlsbD0iIzU1NTg3MyIvPgo8ZWxsaXBzZSBjeD0iMjk4IiBjeT0iMzQwIiByeD0iMTc0IiByeT0iMTkiIHN0cm9rZS13aWR0aD0iMiIvPgo8L2c+CjwhLS0gZXllcyAtLT4KPGcgc3Ryb2tlLXdpZHRoPSI0IiBmaWxsPSIjZmZmZWY2Ij4KPHBhdGggZD0iTTIyMCAzNjFRMjU0IDM1OCAyODkgMzY5QzI3NyA0MTMgMjIwIDQwNyAyMjAgMzYxWiIvPgo8cGF0aCBkPSJNMzA4IDM2OFEzNDcgMzQ5IDM4MiAzNDVDMzgzIDM5MCAzMzEgNDExIDMwOCAzNjhaIi8+CjwvZz4KPGVsbGlwc2UgY3g9IjI2OSIgY3k9IjM3NSIgcng9IjExIiByeT0iMTYiIHN0cm9rZT0ibm9uZSIvPgo8ZWxsaXBzZSBjeD0iMzU5IiBjeT0iMzY1IiByeD0iMTEiIHJ5PSIxNiIgc3Ryb2tlPSJub25lIi8+CjwhLS0gc2hoaCBnbG92ZSAtLT4KPHBhdGggZD0iTTI4NiA1MzRDMjU3IDUxOCAyMjYgNDg4IDIzNSA0NjhRMjM3IDQ1NyAyNTEgNDU3UTI0NiA0NDAgMjYzIDQzNVEyNzAgNDMxIDI4MSA0MzZMMjc5IDQxNEMyNzggMzkxIDMxMCAzODkgMzE0IDQxMUwzMjMgNDUxUTM1MCA0MzAgMzU4IDQ1NFEzNjYgNDcwIDM1MiA0OTJRMzQxIDUwOSAzMzcgNTMxWiIgZmlsbD0iI2ZmZmRmNiIvPgo8cGF0aCBkPSJNMjUzIDQ2MFEyODkgNDcyIDI3NCA0ODdRMjY2IDQ5NSAyNTYgNDg3TTI3OSA0MzZRMzE0IDQ1MyAyOTUgNDY5UTI4NCA0NzYgMjc2IDQ2N00zMjIgNDUxIDMwNSA0NzVNMjgyIDQ0MCAyNzggNDE5IiBzdHJva2Utd2lkdGg9IjYiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTM1NCA0NTlRMzU1IDQ4MSAzMjkgNTAzTDMwMCA0ODhRMzM1IDUwMiAzNTQgNDU5TTI0NSA0NzlRMjYxIDQ5NyAyODUgNTAwTDI3OCA1MTRRMjU3IDUwMiAyNDUgNDc5IiBmaWxsPSIjZDZkYWYyIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTI2NCA1MzcgMjg0IDUwM1EyOTAgNDk2IDMwMCA1MDBMMzUxIDUxNlEzNTkgNTIwIDM1NCA1NDJRMzEwIDU1NCAyNjQgNTM3WiIgZmlsbD0iI2ZmYzgyNiIvPgo8Y2lyY2xlIGN4PSIzMzIiIGN5PSI1MzAiIHI9IjYiIHN0cm9rZS13aWR0aD0iMSIvPgo8L2c+Cjwvc3ZnPgo=" alt="谁是卧底" width="600" style="height:auto"></h1>
 <section class="panel home"><div class="panelhead"><h2 class="mark">对局设置</h2>${button('names',icon('edit',17)+'玩家昵称','edit')}</div>
 ${setting('n','玩家人数')}${setting('spy','卧底人数')}${setting('blank','白板人数')}
 <div class="row"><span class="label">${pic('deck')}游戏词库</span>${button('deck',deckLabel()+icon('chev',18),'choice','aria-label="选择游戏词库"')}</div>
 ${primary('start',icon('play',23)+'开始游戏')}</section>`;
}
function popup(heading,body){
 modal.innerHTML=`<div class="dialoghead"><h2 id="heading" class="mark">${heading}</h2>${button('close',icon('close'),'close','aria-label="关闭"')}</div>`+body;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function rules(){
 popup('玩法说明',`<div class="rules"><p>一部手机轮流传，按座位顺序编号。支持 3–20 人，开局时平民人数必须过半。</p>
 <div class="line">${pic('civil')}平民 · ${c.n-c.spy-c.blank} 人</div><p>大家拿到同一个词。找出所有卧底，并防止白板猜中平民词。</p>
 <div class="line">${pic('spy')}卧底 · ${c.spy} 人</div><p>拿到相近的另一个词。卧底占存活人数的一半或更多，或任一卧底猜中平民词，卧底阵营获胜。</p>
 <div class="line">${pic('blank')}白板 · ${c.blank} 人</div><p>没有词，靠其他人的描述推理。被投出时可猜一次平民词。最后一名卧底出局时，仍在场的白板按座号依次猜一次。先猜中者独赢，猜错即出局。</p>
 <h3>1. 传手机看词</h3><p>只有白板知道自己的身份。其他人只看到词语，看完请先盖牌再传给下一位。</p>
 <h3>2. 轮流描述</h3><p>首轮从随机一位有词的玩家开始，按座号轮流描述。不能直接说出词语，也不能重复别人的描述。每位玩家自动计时 60 秒，可暂停或重置。时间到后手动切换下一位。</p>
 <h3>3. 匿名投票</h3><p>每人一票，可以弃票，不能投自己。最高票出局并公开身份。平票时由并列者发言，其他人复投。若全员并列则全员复投。再平票或全员弃票，本轮无人出局。</p>
 <h3>4. 挑战猜词</h3><p>普通投票和加赛时，轮到你投票且还没交票，就可以用一次猜词机会代替投票。输入完整的平民词。卧底猜中，全体卧底立即获胜。卧底猜错，或平民提交任何答案，挑战者立即出局，本次投票作废，本轮结束。白板只按白板规则猜词。</p></div>`+actions(primary('close','知道了')));
}
function names(){
 popup('玩家昵称',`<p>按座位顺序填写，留空会使用默认编号。</p><div class="names">${Array.from({length:c.n},(_,i)=>`<label><span>${i+1} 号</span><input maxlength="6" autocomplete="off" value="${esc(c.names[i]||'')}" placeholder="${i+1} 号玩家"></label>`).join('')}</div>`+actions(primary('saveNames','保存昵称')));
}
const name=id=>c.names[id]?esc(c.names[id]):(id+1)+' 号玩家';
const tag=id=>c.names[id]?(id+1)+' · '+esc(c.names[id]):(id+1)+' 号';
const full=id=>c.names[id]?(id+1)+' 号 · '+name(id):name(id);
let draftMode;
function deckLabel(){
 const sub=[c.deck===adultDeck?'18+':'',c.mode==='全部'?'':c.mode].filter(Boolean).join(' · ');
 return `<span class="deckLabel">${esc(c.deck)}${sub?'<small>'+sub+'</small>':''}</span>`;
}
function updatePicker(){
 const custom=draft==='自定义',adult=draft===adultDeck;
 $('#custom').hidden=!custom;
 $('#deckHint').hidden=custom;
 $('#deckHint').textContent=adult?'仅供成年玩家选择，含亲密关系和性话题。':'综合随机不含成人向。搞笑模式可跨难度抽词。';
 $('#deckHint').classList.toggle('mature',adult);
 modal.querySelectorAll('[data-mode]').forEach(b=>{
  b.disabled=custom;
  b.setAttribute('aria-pressed',String(!custom&&b.dataset.mode===draftMode));
 });
 modal.querySelectorAll('[data-name]').forEach(b=>{
  const name=b.dataset.name,active=name===draft;
  b.setAttribute('aria-pressed',String(active));
  b.classList.toggle('selected',active);
  if(name!=='自定义')b.querySelector('small').textContent=wordPool(name,draftMode).length+' 组';
 });
 const label=custom?'保存自定义词':(adult?'确认选择成人向':'确定')+' · '+wordPool(draft,draftMode).length+' 组';
 modal.querySelector('[data-do="saveDeck"]').textContent=label;
}
function deck(){
 draft=c.deck;draftMode=c.mode;
 const all=[mixDeck,...Object.keys(decks),'自定义'];
 popup('游戏词库',`<div class="picker">
 <div class="filters" role="group" aria-label="筛选词组">${modes.map(m=>button('filter',m,'filter',`data-mode="${m}"`)).join('')}</div>
 <div class="deckgrid">${all.map(d=>button('choose',`<span>${d}${d===adultDeck?' <b>18+</b>':''}</span><small>${d==='自定义'?'自己出题':''}</small>`,'option',`data-name="${d}"`)).join('')}</div>
 <p id="deckHint" aria-live="polite"></p>
 <div id="custom" hidden><p>请让不参与本局的朋友出题，两词应相近但不同。</p>
 ${['平民词','卧底词'].map((s,i)=>`<label class="field">${s}<input type="text" value="${esc(c.custom[i])}" autocomplete="off" maxlength="12" placeholder="请输入${s}"></label>`).join('')}<div class="err" role="alert"></div></div>
 </div><div class="commit">${primary('saveDeck','确定')}</div>`);
 updatePicker();
 if(draft==='自定义')$('#custom').scrollIntoView({block:'nearest'});
}
function heading(title,desc){return `<div class="panelhead"><b>${title}</b><span class="badge">${desc}</span></div>`}
function progress(n){return '<div class="progress">'+Array.from({length:n},(_,i)=>`<i class="${i<=g.turn?'done':''}"></i>`).join('')+'</div>'}
function avatar(k){return '<div class="avatar">'+pic(k,80)+'</div>'}
function pass(id,action,label){
 return avatar('hidden')+`<p>请把设备交给</p><h1>${full(id)}</h1><p>确认只有自己能看到屏幕</p>`+actions(primary(action,icon('eye')+label));
}
function deal(){
 const id=g.turn,role=g.players[id].role;
 return heading('秘密看词',(id+1)+' / '+c.n)+progress(c.n)+(revealed?
 `<b>${full(id)}</b><div class="secret">${role==='blank'?pic('blank',53):'<strong>你的词语是</strong>'}<div class="big">${esc(g.word[role])}</div></div><p>${role==='blank'?'你没有词，听其他人的描述再随机应变。':'记住这个词，别让其他人看到。'}</p>`+
 actions(primary('cover',icon('lock')+'我记住了，盖牌')):pass(id,'reveal','查看我的词'));
}
function talk(){
 const id=g.order[g.turn];
 return heading('第 '+g.round+' 轮 · '+(g.tie?'平票加赛':'轮流发言'),(g.turn+1)+' / '+g.order.length)+
 `<p>${g.tie?'请为自己辩解':'现在请这位玩家发言'}</p><h1>${full(id)}</h1>
 <div class="players">${g.order.map((it,i)=>`<span class="chip ${i===g.turn?'now':i<g.turn?'past':''}">${tag(it)}</span>`).join('')}</div>
 <p>描述你的词，不要直接说出词语。</p>
 <div class="timer">${icon('clock',21)}<b role="timer" id="seconds">01:00</b>${button('timer','暂停','','id="timebtn"')}${button('reset','重置')}<span class="bar" aria-hidden="true"></span></div>`+
 actions(primary('next',g.turn===g.order.length-1?'发言完毕，进入投票':'下一位发言'),button('skip','大家都说完了，直接投票','link'));
}
function challengeDialog(){
 if(!revealed||g.phase!=='vote')return;
 const id=g.voters[g.turn];
 if(g.players[id].role==='blank'){
  popup('白板猜词','<p>白板本轮只能投票。被投出或最后一名卧底出局时，你可以猜一次平民词。</p>'+actions(primary('close','返回投票')));
  return;
 }
 popup('挑战猜词',`<div class="challengeBody">
 <b>${full(id)}</b><p>如果你认为自己是卧底，可以放弃投票，猜一次平民词。</p>
 <div class="stakes"><b>卧底猜中</b>　卧底阵营立即获胜<br><b>卧底猜错</b>　你立即出局<br><b>平民提交</b>　无论答案对错都出局</div>
 <label class="field">你猜的平民词<input id="challengeWord" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="32" placeholder="输入完整词语"></label>
 <div id="challengeErr" class="err" role="alert"></div>
 <p>提交后不能撤回，本轮投票作废。</p></div>`+
 actions(primary('commitChallenge','确认提交猜词'),secondary('close','取消，返回投票')));
 $('#challengeWord').focus();
}
function clearChallenge(){
 const field=$('#challengeWord');
 if(field)field.value='';
}
modal.addEventListener('close',clearChallenge);
function ballot(){
 const id=g.voters[g.turn];
 return heading('第 '+g.round+' 轮 · '+(g.tie?'加赛投票':'匿名投票'),(g.turn+1)+' / '+g.voters.length)+progress(g.voters.length)+
 (revealed?`<h2>${full(id)}</h2><p style="margin-top:10px">你认为谁是卧底？</p>
 ${button('challenge',pic('spy',27)+'挑战猜词','challengeBtn')}
 <div class="grid vote">${g.candidates.map(i=>button('pick'+i,tag(i),'person',i===id?'disabled':'')).join('')}${button('pick-1','弃票','person wide')}</div>`+actions(primary('cast','确认投票',true)):pass(id,'reveal','我要投票'));
}
function votes(r){
 if(r.challenger!=null){
  const p=g.players[r.challenger];
  return `<div class="list"><div class="line"><b>${full(p.id)} · ${roleName[p.role]}</b><span>${r.won?'猜中获胜':'挑战出局'}</span></div></div>`;
 }
 const ids=Object.keys(r.tally).map(Number).sort((a,b)=>r.tally[b]-r.tally[a]);
 return '<div class="list">'+ids.map(i=>`<div class="line"><b>${i<0?'弃票':full(i)}</b><span>${r.tally[i]} 票</span></div>`).join('')+'</div>';
}
function count(){
 const r=g.last,out=g.players[r.out];
 if(r.challenger!=null){
  const lastSpy=!living(g,'spy').length;
  return heading('第 '+g.round+' 轮','挑战失败')+avatar(out.role)+
   `<h1>${full(out.id)} 出局</h1><p>${out.role==='civil'?'该玩家是平民，提交答案即出局。':'该玩家是卧底，未猜中平民词。'}</p><p>本轮投票作废，猜词内容保密。</p>`+
   actions(primary('advance',lastSpy&&living(g,'blank').length?'白板猜词':lastSpy||living(g,'spy').length*2>=living(g).length?'查看结果':'进入下一轮'));
 }
 return heading('第 '+g.round+' 轮',g.tie?'加赛结果':'投票结果')+
 (out?avatar(out.role)+`<h1>${full(r.out)} 出局</h1><p>身份是 <b>${roleName[out.role]}</b></p>`:
 `<h1>${r.pk.length?'平票，进入加赛':r.abstain?'全员弃票':'再次平票'}</h1><p>${r.pk.length?r.pk.map(tag).join('、')+' 再次发言':'本轮无人出局'}</p>`)+votes(r)+actions(primary('advance',r.pk.length?'开始加赛':out?.role==='blank'||(out?.role==='spy'&&!living(g,'spy').length&&living(g,'blank').length)?'白板猜词':'继续'));
}
function guessing(){
 const id=g.guesses[0];
 return heading('白板猜词','仅有 1 次机会')+avatar('blank')+`<h1>${full(id)}</h1><p>请避开其他人的视线，输入完整的平民词。</p>
 <input id="answer" style="margin-top:16px;text-align:center" type="text" autocomplete="off" spellcheck="false" maxlength="20" placeholder="输入完整的平民词" aria-label="猜平民词"><div class="err" role="alert"></div>`+
 actions(primary('submitGuess','确认猜词'),button('giveUp','放弃机会','link'));
}
function end(){
 return heading('本局结束','共 '+g.round+' 轮')+avatar(g.winner)+`<h1><span class="mark" style="position:relative;isolation:isolate">${roleName[g.winner]}获胜！</span></h1>
 <p>${g.guesser!=null?full(g.guesser)+' ':''}${g.why}</p>
 <div class="results"><div>平民词<b>${esc(g.word.civil)}</b></div><div>卧底词<b>${esc(g.word.spy)}</b></div></div>
 ${actions(primary('again',gDeckCustom()?'更换词语再玩':'再来一局'),secondary('home','返回设置'))}
 <div class="list">${g.players.map(p=>`<div class="line"><b>${full(p.id)}</b><span>${p.out?'<span class="eliminated">已出局　</span>':''}<em class="${p.role}">${roleName[p.role]}</em></span></div>`).join('')}</div>
 ${button('log',icon('book',17)+'查看各轮记录','link')}`;
}
const gDeckCustom=()=>c.deck==='自定义';
function log(){
 popup('各轮记录',g.history.map(r=>`<h3>第 ${r.round} 轮${r.tie?' · 加赛':''}</h3>`+votes(r)).join('')+secondary('close','关闭'));
}
// Store an absolute deadline. Tab throttling and reloads cannot extend a turn.
function stop(){clearInterval(timer);timer=null}
function paintClock(){
 const el=$('#seconds');
 if(!el)return;
 const box=el.closest('.timer');
 el.textContent=seconds===60?'01:00':'00:'+String(seconds).padStart(2,'0');
 box.classList.toggle('urgent',seconds<=5);
 box.classList.toggle('paused',!timer&&seconds>0);
 box.querySelector('.bar').style.transform='scaleX('+seconds/60+')';
 $('#timebtn').textContent=timer?'暂停':seconds?'继续':'时间到';
 $('#timebtn').disabled=!seconds;
}
function tick(){
 if(g?.phase!=='talk'||!g.clock?.until)return stop();
 const left=Math.max(0,Math.ceil((g.clock.until-Date.now())/1000));
 if(left===seconds&&left>0)return;
 seconds=left;
 if(!seconds){
  stop();g.clock={left:0};save();cue('alarm');
 }else if(seconds<=5)cue('heart');
 paintClock();
}
function startClock(ms=60000){
 stop();
 g.clock={until:Date.now()+ms};
 seconds=Math.ceil(ms/1000);
 timer=setInterval(tick,120);
 paintClock();save();
}
function toggleTimer(){
 if(!timer){if(g.clock.left)startClock(g.clock.left);return}
 const left=Math.max(0,g.clock.until-Date.now());
 if(!left)return tick();
 stop();g.clock={left};seconds=Math.ceil(left/1000);
 paintClock();save();
}
function restoreClock(){
 if(g?.phase!=='talk')return;
 if(!g.clock)return startClock();
 if(g.clock.until){
  seconds=-1;timer=setInterval(tick,120);tick();
 }else{seconds=Math.ceil(g.clock.left/1000);paintClock()}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&timer)tick()});
function render(){
 save();navbar();
 app.className=g?'play':'';
 if(!g)return home();
 const pages={deal,ready:()=>heading('看词完毕',c.n+' 人')+avatar('n')+'<h1>全员就绪！</h1><p>把设备放在大家都能看到的地方。</p>'+actions(primary('begin','开始发言')),talk,vote:ballot,count,guess:guessing,miss:()=>heading('白板猜词','机会已用完')+avatar('blank')+'<h1>未猜中平民词</h1><p>白板出局，平民词仍然保密。</p>'+actions(primary('settle','继续')),end};
 app.innerHTML='<section class="panel board">'+pages[g.phase]()+'</section>';
}
function next(){
 $('#toast').style.display='none';
 stop();seconds=60;revealed=false;selected=null;
 if(g)delete g.clock;
 if(modal.open)modal.close();
 render();window.scrollTo(0,0);
 levelsForPhase();
 if(g?.phase==='talk')startClock();
 switch(g?.phase){
  case 'talk':cue('turn');break;
  case 'vote':cue(g.turn===0?'vote':'stamp');break;
  case 'count':cue(g.last.out==null?'tie':'out');break;
  case 'guess':cue('vote');break;
  case 'miss':cue('out');break;
  case 'end':cue(g.winner);break;
 }
}
function start(){g=makeGame(c,recent);if(gDeckCustom())c.custom=['',''];next()}
function hide(){
 if(modal.open&&$('#challengeWord')){clearChallenge();modal.close()}
 if(g&&revealed){revealed=false;selected=null;render()}
 if($('#answer'))$('#answer').value='';
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
window.addEventListener('pagehide',hide);
window.addEventListener('blur',()=>{if(g?.phase==='deal'&&revealed)hide()});
document.addEventListener('click',async e=>{
 const el=e.target.closest('button[data-do]');if(!el||el.disabled)return;
 const a=el.dataset.do;
 if(g?.phase==='deal'&&(a==='cover'||a==='reveal')){
  const now=performance.now();
  if(now-dealClickAt<350)return;
  dealClickAt=now;
 }
 activate();
 if(a==='reveal')cue('flip');
 else if(a==='cover')cue('cover');
 else if(a==='start'||a==='again')cue('start');
 else if(!['sound','togglefx','togglemusic','audition','begin','next','voting','cast','advance','submitGuess','passGuess','settle','commitChallenge'].includes(a))cue('tap');
 if(/^(n|spy|blank)[+-]$/.test(a)){
 const key=a.slice(0,-1),old=c.spy+c.blank;
 adjust(c,key,a.endsWith('+')?1:-1);save();home();
 if(key==='n'&&old!==c.spy+c.blank)toast('为保证平民过半，已同步减少特殊角色');
 else if(c.spy+c.blank===maxSpecial(c.n)&&a.endsWith('+')&&key!=='n')toast('当前平民 '+(c.n-c.spy-c.blank)+' 人，开局时平民需过半');
 const replace=app.querySelector('[data-do="'+a+'"]');
 if(e.detail===0&&!replace.disabled)replace.focus();
 return;
 }
 if(a==='filter'){draftMode=el.dataset.mode;updatePicker();return}
 if(a==='choose'){
 draft=el.dataset.name;updatePicker();
 if(draft==='自定义')$('#custom').scrollIntoView({block:'nearest'});
 else if(draft===adultDeck)$('#deckHint').scrollIntoView({block:'nearest'});
 return;
 }
 if(a.startsWith('pick')){
 selected=Number(a.slice(4));app.querySelectorAll('.person').forEach(b=>b.classList.toggle('selected',b===el));app.querySelector('[data-do="cast"]').disabled=false;return;
 }
 switch(a){
 case 'fullscreen':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('此浏览器暂不支持全屏')}break;
 case 'sound':if(revealed&&g?.phase==='deal')hide();showMix();break;
 case 'togglefx':updateChannel('fx',!mix.fx);cue('tap');break;
 case 'togglemusic':updateChannel('music',!mix.music);break;
 case 'audition':cue('flip');break;
 case 'rules':if(revealed)hide();rules();break;
 case 'names':names();break;
 case 'saveNames':modal.querySelectorAll('.names input').forEach((input,i)=>c.names[i]=input.value.trim());save();modal.close();break;
 case 'deck':deck();break;
 case 'saveDeck':
 if(draft==='自定义'){
 const w=Array.from(modal.querySelectorAll('input')).map(el=>el.value.trim());
 if(!w.every(Boolean)||normalized(w[0])===normalized(w[1])||w.includes('白板')){$('.err').textContent='请填写两个不同的词，不能使用“白板”。';return}
 c.custom=w;
 }else c.custom=['',''];
 c.deck=draft;c.mode=gDeckCustom()?'全部':draftMode;modal.close();modal.innerHTML='';save();home();break;
 case 'close':modal.close();break;
 case 'start':start();break;
 case 'reveal':revealed=true;render();break;
 case 'cover':if(++g.turn===c.n)g.phase='ready';next();break;
 case 'begin':speak(g);next();break;
 case 'timer':toggleTimer();break;
 case 'reset':startClock();break;
 case 'next':if(++g.turn>=g.order.length)vote(g);next();break;
 case 'skip':popup('提前进入投票？','<p>确认所有人都发言完毕后，再开始匿名投票。</p>'+actions(primary('voting','开始投票'),secondary('close','继续发言')));break;
 case 'voting':vote(g);next();break;
 case 'challenge':challengeDialog();break;
 case 'commitChallenge':{
  const field=$('#challengeWord');
  if(!field||!modal.open||!revealed||g.phase!=='vote')break;
  if(!normalized(field.value)){$('#challengeErr').textContent='请先输入你猜的平民词。';field.focus();break}
  if(challenge(g,field.value)){clearChallenge();next()}
  break;
 }
 case 'cast':if(selected!==null){cast(g,selected);next()}break;
 case 'advance':advance(g);next();break;
 case 'submitGuess':if(!$('#answer').value.trim()){$('.err').textContent='请先输入你的答案。';return}guess(g,$('#answer').value);next();break;
 case 'giveUp':popup('放弃猜词？','<p>放弃后你将失去本局的猜词机会。</p>'+actions(primary('passGuess','确认放弃'),secondary('close','继续猜词')));break;
 case 'passGuess':guess(g,'');next();break;
 case 'settle':settle(g);next();break;
 case 'log':log();break;
 case 'again':if(gDeckCustom()){g=null;c.custom=['',''];c.deck='综合随机';next();deck();modal.querySelector('[data-name="自定义"]').click()}else start();break;
 case 'exit':if(g.phase!=='end'){hide();popup('要结束本局吗？','<p>当前进度将被清除，玩家和人数设置会保留。</p>'+actions(primary('home','结束并返回设置'),secondary('close','继续游戏')));break}
 case 'home':g=null;if(gDeckCustom())c.deck='综合随机';next();break;
 }
});
render();restoreClock();

})();