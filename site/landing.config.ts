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
  ],
});
