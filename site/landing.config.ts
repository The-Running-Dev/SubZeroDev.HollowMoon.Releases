import { defineLandingPage } from "subzerodev-platform-ui-landing-page";

const releases = "https://github.com/The-Running-Dev/SubZeroDev.HollowMoon.Releases/releases";
const download = `${releases}/latest`;

const shot = (file: string, width: number, height: number, alt: string, caption: string) => `
      <figure>
        <img src="/shots/${file}" width="${width}" height="${height}" alt="${alt}" loading="lazy">
        <figcaption>${caption}</figcaption>
      </figure>`;

const body = `
<header class="bar">
  <span class="mark">&#9682; Hollow Moon</span>
  <nav>
    <a class="guide-link" href="/docs/">Guide</a>
    <a href="#combat">Combat</a>
    <a href="#install">Install</a>
    <a class="button small" href="${download}">Download</a>
  </nav>
</header>
<main>
  <section class="hero">
    <p class="eyebrow">Free open beta &middot; Windows</p>
    <h1>A knight&rsquo;s last road</h1>
    <p class="lead">A gothic action-adventure with painted monster duels, 3D encounters and a campaign that remembers where you fell.</p>
    <p class="actions">
      <a class="button" href="${download}">Download for Windows</a>
      <span class="note">No account. No license key.</span>
    </p>
    <img class="wide" src="/shots/dragon.jpg" width="1212" height="606" alt="The knight raises a sword against the Cinder Wyrm in a moonlit forest clearing">
  </section>

  <section id="combat">
    <h2>Read the wind-up. Make your opening.</h2>
    <div class="columns">
      <div>
        <h3>Every attack commits you</h3>
        <p>Cuts, overhead chops, lunges and rising thrusts. Watch the enemy, step around the swing, then punish the recovery.</p>
      </div>
      <div>
        <h3>Guard costs stamina</h3>
        <p>Block at the last moment to parry. Hold the shield too long and it gives way. Some attacks cannot be blocked at all.</p>
      </div>
      <div>
        <h3>Five painted monsters</h3>
        <p>Crypt Executioner, Thornbound Witch, Carrion Hound, Belfry Gargoyle and Cinder Wyrm, each with two distinct attacks.</p>
      </div>
    </div>
    <div class="gallery">${shot("witch.jpg", 1212, 606, "The knight faces the Thornbound Witch", "Thornbound Witch")}${shot("gargoyle.jpg", 1212, 606, "The knight faces the Belfry Gargoyle", "Belfry Gargoyle")}
    </div>
  </section>

  <section>
    <h2>The Hollow March</h2>
    <p class="lead">Travel from the town of Briarhaven through woods, fens and crypts. Clear three lairs to win the moon seals, open the Hollow Keep and face what rules it. Rest, buy equipment and choose which road to risk.</p>
    ${shot("map.jpg", 1280, 800, "Campaign map showing Briarhaven, the lairs and the Hollow Keep", "The campaign map")}
  </section>

  <section id="install">
    <h2>Install</h2>
    <div class="columns two">
      <div>
        <h3>What you need</h3>
        <ul>
          <li>64-bit Windows with a keyboard; a mouse is optional</li>
          <li>Nothing else to install: .NET is included, and Setup fetches Microsoft WebView2 if it is missing (this needs internet once)</li>
          <li>Setup installs for the current user and adds an uninstall entry. An MSI and a portable ZIP are also on the release page</li>
        </ul>
        <p class="warning">The installer is not yet signed with a Windows publisher certificate, so Windows may warn you before it runs.</p>
      </div>
      <div>
        <h3>Controls</h3>
        <dl>
          <dt><kbd>W A S D</kbd> or arrows</dt><dd>Move</dd>
          <dt><kbd>J</kbd> or left mouse</dt><dd>Strike</dd>
          <dt><kbd>K</kbd> or right mouse</dt><dd>Guard</dd>
          <dt><kbd>Space</kbd></dt><dd>Dodge</dd>
          <dt><kbd>Esc</kbd></dt><dd>Pause</dd>
          <dt><kbd>F11</kbd></dt><dd>Fullscreen</dd>
        </dl>
      </div>
    </div>
  </section>

  <section>
    <h2>What the beta is</h2>
    <p>All current gameplay is available while Hollow Moon is in evaluation and open beta. Saves stay on your PC and can be exported and imported; there is no cloud save. The app can update itself, and asks you before it restarts.</p>
    <p>Not here yet: controller remapping, touch controls and Steam integration.</p>
    <p><a href="${releases}">All releases and notes</a></p>
  </section>
</main>
<footer>Hollow Moon by <a href="https://subzerodev.com/">SubZeroDev</a></footer>
`;

const guide = `
<header class="bar">
  <a class="mark" href="/">&#9682; Hollow Moon</a>
  <nav>
    <a class="guide-link" href="/docs/" aria-current="page">Guide</a>
    <a href="/#combat">Combat</a>
    <a href="/#install">Install</a>
    <a class="button small" href="${download}">Download</a>
  </nav>
</header>
<main class="guide">
  <section class="hero">
    <p class="eyebrow">Guide &middot; version 0.1.5</p>
    <h1>How to play</h1>
    <p class="lead">Installing, the controls, the journey across the March, and where your saves live.</p>
    <ul class="toc">
      <li><a href="#start">First start</a></li>
      <li><a href="#controls">Controls</a></li>
      <li><a href="#fighting">Fighting</a></li>
      <li><a href="#journey">The journey</a></li>
      <li><a href="#monsters">Monsters</a></li>
      <li><a href="#saves">Saves and updates</a></li>
      <li><a href="#trouble">Troubleshooting</a></li>
    </ul>
  </section>

  <section id="start">
    <h2>First start</h2>
    <p>Run Setup from the <a href="${download}">latest release</a>. It installs for the current Windows user, adds shortcuts and an uninstall entry, and starts the game. If Microsoft WebView2 is missing, Setup fetches it, which needs internet once. For the portable ZIP, extract all of it and run <kbd>Hollow Moon.exe</kbd> from its root, keeping <kbd>Update.exe</kbd> and the <kbd>current</kbd> folder beside it.</p>
    <p>Home offers <strong>Continue journey</strong> and <strong>Combat practice</strong>. Settings has a dark, light or system appearance, a switch to mute the game and one to turn off blood and gore.</p>
  </section>

  <section id="controls">
    <h2>Controls</h2>
    <dl>
      <dt><kbd>W A S D</kbd> or arrows</dt><dd>Move, including up and down the floor</dd>
      <dt><kbd>J</kbd> or left mouse</dt><dd>Quick cut; hold to repeat</dd>
      <dt><kbd>W</kbd> + strike</dt><dd>Heavy overhead chop</dd>
      <dt><kbd>A</kbd> / <kbd>D</kbd> + strike</dt><dd>Lunge that way</dd>
      <dt><kbd>S</kbd> + strike</dt><dd>Rising thrust, with extra damage to the dragon</dd>
      <dt><kbd>K</kbd> or right mouse</dt><dd>Guard the way you face; raise it just before impact to parry</dd>
      <dt><kbd>S</kbd> + guard</dt><dd>Crouch under fire (claws and bites still connect)</dd>
      <dt><kbd>Space</kbd> + direction</dt><dd>Dodge; with no direction, dodge forward</dd>
      <dt><kbd>H</kbd></dt><dd>Drink a red draught during a journey fight</dd>
      <dt><kbd>Esc</kbd> / <kbd>F11</kbd></dt><dd>Pause / fullscreen</dd>
    </dl>
    <p>Desktop keyboard and mouse only. There is no controller support or remapping.</p>
  </section>

  <section id="fighting">
    <h2>Fighting</h2>
    <ul>
      <li><strong>Line up first.</strong> Strikes reach only a narrow band in front of you, so match your foe&rsquo;s height on the floor. <strong>Blade guide</strong> draws the reach and names the target.</li>
      <li><strong>Attacks commit you.</strong> You cannot turn or cancel once the wind-up starts. The same is true of your enemies, which is your opening.</li>
      <li><strong>Watch the tells.</strong> Amber warns of a swing you can block. Red marks fire or a grab: leave the lane, dodge, or crouch under fire.</li>
      <li><strong>Parry.</strong> A parry staggers the attacker and makes your next hit stronger for a moment.</li>
      <li><strong>Mind your stamina.</strong> Guarding drains it and dodging costs it. Release your shield and circle to recover.</li>
    </ul>
  </section>

  <section id="journey">
    <h2>The journey</h2>
    <p>You travel between connected places on the map, starting in Briarhaven. Three lairs (Thorn camp, Ironmaw quarry and the Hollow crypt) hold the moon seals. All three open the Hollow Keep and the Hollow King.</p>
    <ul>
      <li><strong>Briarhaven:</strong> rest for free and buy weapons, armour, a charm and draughts from the blacksmith. Equip what you buy from the satchel.</li>
      <li><strong>Waves:</strong> many places send more than one. You can heal between them but change equipment only on the map.</li>
      <li><strong>Detours:</strong> the Silver spring restores you once per journey, and the Wyrm&rsquo;s Barrow holds Moonsteel.</li>
      <li><strong>Discoveries and hidden fights:</strong> clear a place, then search it. Some finds lead to optional encounters with named relics.</li>
      <li><strong>Death is permanent.</strong> Start a new journey to try again. Practice never changes your journey&rsquo;s rewards.</li>
    </ul>
  </section>

  <section id="monsters">
    <h2>Monsters</h2>
    <dl>
      <dt>Crypt Executioner</dt><dd>Sidestep the slow chop, dodge the sweep, then punish the recovery.</dd>
      <dt>Thornbound Witch</dt><dd>When the staff rises, step out of the hex and dodge the briar snare.</dd>
      <dt>Carrion Hound</dt><dd>Guard the close snap. It gathers itself before a lunge: sidestep and counter the landing.</dd>
      <dt>Belfry Gargoyle</dt><dd>Block the stone rake or evade the rush, then strike after it lands.</dd>
      <dt>Cinder Wyrm</dt><dd>Guard the bite, close in behind the flame, crouch beneath fire or leave its lane.</dd>
    </dl>
  </section>

  <section id="saves">
    <h2>Saves and updates</h2>
    <p>Saves and settings are kept in <kbd>%LOCALAPPDATA%\\SubZeroDev\\HollowMoon</kbd>, apart from the installed game, and a replaced save leaves a backup. A fight you leave resumes at the start of its wave. <strong>Export journey</strong> and <strong>Import browser save</strong> move a journey as a JSON file. There is no cloud save.</p>
    <p>Updates has Stable and Preview channels and an option to check at startup. Nothing installs without your confirmation, and a restart waits until the fight is over and the journey is saved.</p>
  </section>

  <section id="trouble">
    <h2>Troubleshooting</h2>
    <dl>
      <dt>Windows warns about Setup</dt><dd>The installer is not yet signed with a Windows publisher certificate.</dd>
      <dt>The game does not start</dt><dd>Use <strong>Retry game startup</strong>, or <strong>Get Microsoft WebView2 Runtime</strong> on the Home screen.</dd>
      <dt>The fight froze after switching windows</dt><dd>Switching away pauses combat. Choose <strong>Play / resume</strong>.</dd>
      <dt>The saved journey cannot be read</dt><dd>Your files are kept. Import a valid save or begin a new journey.</dd>
    </dl>
    <p>Found a bug? <a href="https://subzerodev.com/contact/">Get in touch</a>.</p>
  </section>
</main>
<footer>Hollow Moon by <a href="https://subzerodev.com/">SubZeroDev</a></footer>`;

export default defineLandingPage({
  styles: ["site/page.css"],
  routes: [
    {
      path: "/",
      body,
      metadata: {
        title: "Hollow Moon: a gothic action-adventure for Windows",
        description: "Painted monster duels, 3D encounters and a persistent campaign. Free open beta for Windows.",
        canonicalUrl: "https://hollowmoon.subzerodev.com/",
      },
    },
    {
      path: "/docs/",
      body: guide,
      metadata: {
        title: "How to play Hollow Moon",
        description: "Controls, the journey, monsters, saves and troubleshooting.",
        canonicalUrl: "https://hollowmoon.subzerodev.com/docs/",
      },
    },
  ],
});
