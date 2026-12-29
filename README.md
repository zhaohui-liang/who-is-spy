![谁是卧底 · Who’s the Spy?](./cover.svg)

# 谁是卧底 · Who’s the Spy?

**[中文版开局](https://who-is-spy.party404.workers.dev/?lang=zh) · [Play in English](https://who-is-spy.party404.workers.dev/?lang=en)**

3–20 人，一部手机，轮流看词。你拿到的是「豆浆」，旁边的人说“我每天早餐都会喝”。他和你拿到的一样，还是拿到了「牛奶」？

Pass one phone around a group of 3–20. Your word is **pancakes**. The next player says, “I drown mine in maple syrup.” Great clue. But did they get **waffles**?

[中文玩法](#中文玩法) · [How to play](#how-to-play) · [本地运行与部署](#本地运行与部署) · [Run and deploy](#run-and-deploy)

## 中文玩法

第一次玩可以选 **6 人、1 名卧底、0 名白板、综合随机**。玩家围坐，按座位顺序填写昵称，也可以直接用编号。游戏在一台设备上进行，无需账号。分别打开链接会开始各自的对局。

1. **看词**。手机传到自己手上再翻牌，记住后盖牌。平民和卧底都只看到词，只有白板知道自己的身份。
2. **发言**。每人给一条新线索，不能说出原词。每次发言自动计时 60 秒，可暂停、重置。最后 5 秒有心跳提示，时间到后手动切换下一位。
3. **投票**。轮流匿名投票，可以弃票，不能投自己。最高票者出局并公开身份。平票者再发言，由其他人复投。全员平票时全员复投。再次平票或全员弃票则无人出局。
4. **猜词**。普通投票和加赛时，轮到你且还没投票，可以用「挑战猜词」代替投票。提交后本轮选票作废，猜错的卧底或提交答案的平民立即出局。白板有单独的猜词机会。

| 身份 | 拿到什么 | 如何获胜 |
| --- | --- | --- |
| 平民 | 同一个词 | 淘汰全部卧底，且没有白板猜中平民词 |
| 卧底 | 另一个相近的词 | 占存活人数至少一半，或任一卧底猜中平民词，全队获胜 |
| 白板 | 没有词 | 被投出时可猜一次。最后一名卧底出局时，仍在场的白板按座号各猜一次。首位猜中者独赢 |

开局时平民必须过半。首页点 **English** 切换语言，发牌后语言固定到本局结束。中英文各有独立的 **600 组词、16 个主题**。综合随机只抽取其中 540 组，成人向 60 组需要单独选择。可按简单、普通、困难或搞笑筛选，也可以让不参与本局的朋友自定义两个词。

**声音**　右上角喇叭可调整音效和背景音乐。iPhone 没声音时，打开「兼容播放」再点「试听翻牌声」。这种模式在静音时也可能出声，并可能暂停其他应用的音乐。

## How to play

For a first game, try **6 players, 1 spy, 0 blanks, Shuffle**. Sit in a circle and use seat numbers or enter names. Everyone shares one phone. No account is needed. Opening the link on separate phones starts independent games.

1. **Read your card privately.** Memorize the word, hide the card and pass the phone. Only blanks know their role for sure.
2. **Give a clue.** Say something new without naming the word. Each speaker gets a fresh 60-second timer with pause, reset and a heartbeat in the last five seconds. Tap to move on when ready.
3. **Vote in secret.** Choose someone else or abstain. The player with the most votes is out and reveals their role. Tied players give another clue and the others vote again. If everyone ties, everyone votes. A second tie or unanimous abstention eliminates nobody.
4. **Risk a guess.** Before voting, including in a runoff, tap **Guess instead** to submit the civilian word. This cancels the ballot. A spy who guesses wrong is out. A civilian who guesses is out even with the right word. Blanks have their own guessing turn.

| Role | Card | Win condition |
| --- | --- | --- |
| Civilian | The shared word | Eliminate every spy and survive any final guesses by blanks. |
| Spy | A related word | Make up at least half of the remaining players or have one spy guess the civilian word correctly. All spies win together. |
| Blank | No word | Guess once when voted out. When the last spy is out, surviving blanks get one guess each in seat order. The first correct guess wins solo. |

Civilians must start in the majority. Choose **English** or **中文** on the setup screen before dealing. Each language has **600 word pairs in 16 packs**. Shuffle draws from 540 pairs. The 60 pairs in After Dark are for adults and require an explicit selection. Filter by difficulty or choose Funny across all levels. A non-player can also enter a custom pair.

English guesses ignore case, spaces, hyphens and apostrophes. For example, `Five-second rule` matches `five second rule`. Use the full phrase. Synonyms do not count.

**Sound**　Use the speaker button to adjust effects and music separately. If your iPhone stays silent, enable **Compatibility mode** and tap **Test sound**. This may play audio in silent mode and interrupt other music.

## 本地运行与部署

在项目根目录运行下面的命令，然后打开 [中文首页](http://localhost:8000/?lang=zh) 或 [英文首页](http://localhost:8000/?lang=en)。无需安装前端依赖或运行构建命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

部署时把下方四个运行文件放在同一公开目录。已连接 Cloudflare Workers 的仓库可以沿用现有部署配置。提交到配置的生产分支后，检查最新提交是否已部署，再分别打开两个语言入口。自行部署时请把本页顶部的链接改为自己的网址。

## Run and deploy

Run the command above from the repository root with Python 3. Open [English](http://localhost:8000/?lang=en) or [Chinese](http://localhost:8000/?lang=zh). There is no frontend build step or package installation.

Serve the four runtime files below from the same directory on a static host. For an existing Cloudflare Workers Git connection, keep the current deploy settings and check the active deployment after pushing to the production branch. If you fork the game, replace the play links above with your own URL.

| File | Purpose |
| --- | --- |
| `index.html` | 页面与响应式样式 · Layout and responsive styles |
| `party-v3.js` | V5 游戏逻辑、双语词库与兼容音效 · Game logic, both word banks and fallback sounds. The filename is kept for upgrades. |
| `cues.mp3` | 翻牌和胜利音效 · Card flip and victory cues |
| `lounge.mp3` | 可选背景音乐 · Optional background music |

`cover.svg` 是本页的封面图。游戏用浏览器本地存储记住语言和声音偏好，用会话存储保存本局进度。设备持有人能查看本地数据，轮到自己时再看屏幕。

`cover.svg` is the README artwork. Language and sound preferences use local storage. Each language keeps its game in session storage. Anyone with access to browser storage can inspect the hidden roles and words, so play on a trusted device.
