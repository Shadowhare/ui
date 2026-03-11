import Navbar from "./components/Navbar";
import NoiseCanvas from "./components/NoiseCanvas";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="hero" id="hero">
        <NoiseCanvas />
        <Image
          src="/logo.png"
          alt=""
          width={800}
          height={800}
          className="heroBgLogo"
          aria-hidden="true"
        />
        <div className="container heroInner">
          <div className="heroContent">
            <h1 className="heroHeadline">
              Static Analysis
              <br />
              for Cairo/Starknet.
            </h1>
            <p className="heroSubtext">
              <span className="statHighlight">71</span> detectors powered by CFG, taint analysis, and call graph engines — operating directly on Sierra IR.
            </p>
            <div className="heroInstall">
              <div className="heroInstallBlock">
                <span className="heroInstallLabel">Install</span>
                <code className="heroInstallCmd">cargo install shadowhare</code>
              </div>
              <div className="heroInstallBlock">
                <span className="heroInstallLabel">Run</span>
                <code className="heroInstallCmd">shdr detect ./target/dev/</code>
              </div>
            </div>
            <div className="heroCtas">
              <a href="#" className="btn btnOutline" id="hero-docs">
                View Documentation
              </a>
            </div>
          </div>
          <div className="heroVisual">
            <Image
              src="/logo-mark-cropped.png"
              alt="Shadowhare mark"
              width={520}
              height={582}
              className="heroMark"
              priority
            />
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="section sectionWithBg" id="pipeline">
        <Image
          src="/logo.png"
          alt=""
          width={600}
          height={600}
          className="sectionBgLogo sectionBgLogoLeft"
          aria-hidden="true"
        />
        <div className="container">
          <p className="sectionLabel reveal">HOW IT WORKS</p>
          <h2 className="sectionTitle reveal reveal-d1">Analysis Pipeline</h2>
          <div className="pipeline reveal reveal-d2">
            <PipelineStep
              icon={<><path d="M3 7V17L12 22L21 17V7L12 2L3 7Z" /><path d="M3 7L12 12L21 7" opacity="0.5" /></>}
              name="Artifact Discovery"
              desc="Sierra JSON loading with automatic version negotiation"
            />
            <PipelineStep
              icon={<><rect x="3" y="3" width="18" height="18" /><path d="M3 9H21" opacity="0.5" /><path d="M9 9V21" opacity="0.5" /></>}
              name="Compatibility Tier"
              desc="Sierra version and contract interface validation"
            />
            <PipelineStep
              icon={<><circle cx="12" cy="12" r="9" /><path d="M12 3V12L17 17" opacity="0.5" /></>}
              name="Detector Execution"
              desc="71 detectors via CFG, taint analysis, and call graph engines"
            />
            <PipelineStep
              icon={<><path d="M4 4L20 20" /><path d="M4 20L20 4" /><rect x="8" y="8" width="8" height="8" opacity="0.3" /></>}
              name="Severity Ranking"
              desc="Finding classification by impact and confidence"
            />
            <PipelineStep
              icon={<><path d="M4 12H20" /><path d="M12 4V20" opacity="0.5" /><path d="M8 8L16 16" opacity="0.3" /></>}
              name="Baseline Filtering"
              desc="Fingerprint-based suppression of known findings"
            />
            <PipelineStep
              icon={<><path d="M4 4H14L20 10V20H4V4Z" /><path d="M14 4V10H20" opacity="0.5" /></>}
              name="Output"
              desc="Human, JSON, and SARIF-formatted output"
              isLast
            />
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      {/* DETECTOR INTELLIGENCE */}
      <section className="section" id="detectors">
        <div className="container">
          <p className="sectionLabel reveal">DETECTOR INTELLIGENCE</p>
          <h2 className="sectionTitle reveal reveal-d1">Pattern Coverage</h2>
          <p className="heroSubtext reveal reveal-d2" style={{ marginTop: -32, marginBottom: 40 }}>71 detectors across 4 severity levels — showing representative examples</p>

          <h3 className="detectorGroupTitle reveal">Arithmetic &amp; Precision</h3>
          <div className="detectorGrid reveal reveal-d1">
            <DetectorCard
              name="Unchecked felt252 overflow"
              severity="medium"
              confidence="low"
              trigger="Arithmetic on felt252 without range check or bounded cast"
              safePattern={<>Use <code>u256</code> or wrap with <code>check_range</code> before arithmetic</>}
            />
            <DetectorCard
              name="Division before multiplication"
              severity="medium"
              confidence="medium"
              trigger="Division operation precedes multiplication in the same expression context"
              safePattern={<>Reorder to multiply first: <code>(a * b) / c</code></>}
            />
          </div>

          <h3 className="detectorGroupTitle reveal">Access Control</h3>
          <div className="detectorGrid reveal reveal-d1">
            <DetectorCard
              name="Missing caller validation on state mutation"
              severity="high"
              confidence="low"
              trigger={<>External function writes to storage without <code>get_caller_address</code> assertion</>}
              safePattern={<>Assert <code>get_caller_address() == owner</code> before <code>storage_write</code></>}
            />
            <DetectorCard
              name="Unprotected initializer"
              severity="high"
              confidence="medium"
              trigger="Constructor or initializer function callable more than once without guard"
              safePattern={<>Use <code>initialized</code> storage flag with assertion at entry</>}
            />
          </div>

          <h3 className="detectorGroupTitle reveal">L1/L2 Messaging</h3>
          <div className="detectorGrid reveal reveal-d1">
            <DetectorCard
              name="Unvalidated L1 message origin"
              severity="high"
              confidence="high"
              trigger={<>L1 handler processes message without asserting <code>from_address</code> matches expected L1 contract</>}
              safePattern={<>Assert <code>from_address == known_l1_contract</code> in <code>l1_handler</code></>}
            />
            <DetectorCard
              name="Missing message nonce tracking"
              severity="high"
              confidence="medium"
              trigger="Cross-layer message handler lacks replay protection via nonce or consumed-message check"
              safePattern="Track consumed message hashes in storage map"
            />
          </div>

          <h3 className="detectorGroupTitle reveal">Storage Integrity</h3>
          <div className="detectorGrid reveal reveal-d1">
            <DetectorCard
              name="Unchecked transfer return value"
              severity="medium"
              confidence="medium"
              trigger={<>ERC-20 <code>transfer</code> or <code>transferFrom</code> return value ignored after call</>}
              safePattern={<>Assert the boolean return: <code>assert(token.transfer(to, amount))</code></>}
            />
            <DetectorCard
              name="Write after external call"
              severity="high"
              confidence="medium"
              trigger="Storage write occurs after an external contract call without reentrancy guard"
              safePattern="Checks-effects-interactions: write state before external calls"
            />
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      {/* CLI EXPERIENCE */}
      <section className="section" id="cli">
        <div className="container">
          <p className="sectionLabel reveal">CLI EXPERIENCE</p>
          <h2 className="sectionTitle reveal reveal-d1">Terminal-Native Workflow</h2>
          <div className="terminal reveal reveal-d2">
            <div className="terminalHeader">
              <span className="terminalDot terminalDotRed"></span>
              <span className="terminalDot terminalDotYellow"></span>
              <span className="terminalDot terminalDotGreen"></span>
              <span className="terminalTitle">shdr</span>
            </div>
            <div className="terminalBody">
              <pre><code><span className="termPrompt">$</span> shdr detect ./target/dev/{"\n\n"}<span className="termMuted">loading 4 artifacts...</span>{"\n"}<span className="termMuted">running 71 detectors...</span>{"\n\n"}<span className="termWhite">17 findings</span>{"\n"}<span className="termAmber"> 4 high</span>{"\n"}<span className="termBlue"> 6 medium</span>{"\n"}<span className="termMuted"> 5 low</span>{"\n"}<span className="termMuted"> 2 info</span>{"\n\n"}<span className="termMuted">output: ./shadowhare-report.json</span>{"\n"}<span className="termMuted">sarif:  ./shadowhare-report.sarif</span>{"\n"}<span className="termCursor"></span></code></pre>
            </div>
          </div>

          <div className="cliFlags reveal reveal-d3">
            <h3 className="cliFlagsTitle">Common Flags</h3>
            <div className="cliFlagsGrid">
              <div className="cliFlag">
                <code className="cliFlagName">--fail-on-new-only</code>
                <span className="cliFlagDesc">Exit non-zero only if findings are not present in the baseline. Designed for CI gating.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--min-severity (info|low|medium|high)</code>
                <span className="cliFlagDesc">Filter output to findings at or above the specified severity threshold.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--baseline .shadowhare-baseline.json</code>
                <span className="cliFlagDesc">Load a fingerprint baseline file for differential analysis.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--format human|json|sarif</code>
                <span className="cliFlagDesc">Output format. Human-readable, JSON, or SARIF v2.1 for GitHub Code Scanning.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--detectors &lt;list&gt;</code>
                <span className="cliFlagDesc">Run only the specified comma-separated detectors.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--exclude &lt;list&gt;</code>
                <span className="cliFlagDesc">Exclude specific detectors from the analysis run.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--strict</code>
                <span className="cliFlagDesc">No fallback downgrades for unknown Sierra types. Strict type handling mode.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--plugin &lt;path&gt;</code>
                <span className="cliFlagDesc">Load a custom detector plugin from the given path.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--manifest &lt;PATH&gt;</code>
                <span className="cliFlagDesc">Path to Scarb.toml for workspace-aware artifact discovery.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--verbose / -v</code>
                <span className="cliFlagDesc">Enable verbose output with additional diagnostic information.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--quiet / -q</code>
                <span className="cliFlagDesc">Suppress all output except findings and errors.</span>
              </div>
              <div className="cliFlag">
                <code className="cliFlagName">--no-color</code>
                <span className="cliFlagDesc">Disable colored output for non-terminal environments.</span>
              </div>
            </div>
          </div>

          <div className="cliSubcommands reveal reveal-d3">
            <h3 className="cliFlagsTitle">Subcommands</h3>
            <div className="cliSubcommandGrid">
              <div className="terminal terminalCompact">
                <div className="terminalHeader">
                  <span className="terminalDot terminalDotRed"></span>
                  <span className="terminalDot terminalDotYellow"></span>
                  <span className="terminalDot terminalDotGreen"></span>
                  <span className="terminalTitle">detect-diff</span>
                </div>
                <div className="terminalBody">
                  <pre><code><span className="termPrompt">$</span> shdr detect-diff \{"\n"}    old.json new.json{"\n\n"}<span className="termMuted">Compare findings between two{"\n"}artifact versions by fingerprint.{"\n"}Shows added, removed, and{"\n"}unchanged findings.</span></code></pre>
                </div>
              </div>
              <div className="terminal terminalCompact">
                <div className="terminalHeader">
                  <span className="terminalDot terminalDotRed"></span>
                  <span className="terminalDot terminalDotYellow"></span>
                  <span className="terminalDot terminalDotGreen"></span>
                  <span className="terminalTitle">print</span>
                </div>
                <div className="terminalBody">
                  <pre><code><span className="termPrompt">$</span> shdr print --mode callgraph \{"\n"}    ./target/dev/contract.json{"\n\n"}<span className="termMuted">7 structural printers:{"\n"}summary, callgraph,{"\n"}attack-surface, data-dependence,{"\n"}storage-layout, function-signatures,{"\n"}ir-dump</span></code></pre>
                </div>
              </div>
              <div className="terminal terminalCompact">
                <div className="terminalHeader">
                  <span className="terminalDot terminalDotRed"></span>
                  <span className="terminalDot terminalDotYellow"></span>
                  <span className="terminalDot terminalDotGreen"></span>
                  <span className="terminalTitle">list-detectors</span>
                </div>
                <div className="terminalBody">
                  <pre><code><span className="termPrompt">$</span> shdr list-detectors{"\n\n"}<span className="termMuted">Lists all 71 detectors with{"\n"}severity, confidence, and{"\n"}description. Useful for{"\n"}--detectors/--exclude flag{"\n"}reference.</span></code></pre>
                </div>
              </div>
            </div>
          </div>

          <div className="heroCtas" style={{ marginTop: 48 }}>
            <a href="#" className="btn btnOutline">View Documentation</a>
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      {/* SCARB INTEGRATION */}
      <section className="section" id="scarb">
        <div className="container">
          <p className="sectionLabel reveal">SCARB INTEGRATION</p>
          <h2 className="sectionTitle reveal reveal-d1">Zero-Config Build Tool Plugin</h2>

          <div className="ciGrid reveal reveal-d2">
            <div>
              <h3 className="ciBlockTitle">Scarb.toml Configuration</h3>
              <div className="terminal terminalCompact">
                <div className="terminalHeader">
                  <span className="terminalDot terminalDotRed"></span>
                  <span className="terminalDot terminalDotYellow"></span>
                  <span className="terminalDot terminalDotGreen"></span>
                  <span className="terminalTitle">Scarb.toml</span>
                </div>
                <div className="terminalBody">
                  <pre><code><span className="termBlue">[tool.shadowhare]</span>{"\n"}<span className="termBlue">detectors</span> = [<span className="termAmber">&quot;all&quot;</span>]{"\n"}<span className="termBlue">exclude</span>  = [<span className="termAmber">&quot;felt252-overflow&quot;</span>]{"\n"}<span className="termBlue">severity</span> = <span className="termAmber">&quot;medium&quot;</span>{"\n"}<span className="termBlue">format</span>   = <span className="termAmber">&quot;sarif&quot;</span></code></pre>
                </div>
              </div>
              <div className="terminal terminalCompact" style={{ marginTop: 16 }}>
                <div className="terminalHeader">
                  <span className="terminalDot terminalDotRed"></span>
                  <span className="terminalDot terminalDotYellow"></span>
                  <span className="terminalDot terminalDotGreen"></span>
                  <span className="terminalTitle">terminal</span>
                </div>
                <div className="terminalBody">
                  <pre><code><span className="termPrompt">$</span> scarb shadowhare{"\n"}<span className="termPrompt">$</span> scarb shdr  <span className="termMuted"># shorthand alias</span></code></pre>
                </div>
              </div>
            </div>

            <div>
              <h3 className="ciBlockTitle">How It Works</h3>
              <p className="ciBlockText">
                Shadowhare ships plugin binaries <code>scarb-shadowhare</code> and <code>scarb-shdr</code> that
                Scarb auto-discovers when installed. Running <code>scarb shadowhare</code> builds artifacts
                and analyzes them in a single step with zero configuration required.
              </p>
              <h3 className="ciBlockTitle" style={{ marginTop: 32 }}>Manifest Override</h3>
              <p className="ciBlockText">
                Use the <code>--manifest &lt;PATH&gt;</code> flag to point to a specific <code>Scarb.toml</code> when
                working outside the project root or in monorepo setups. The <code>[tool.shadowhare]</code> section
                in your manifest controls detector selection, severity thresholds, and output format.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      {/* CI INTEGRATION */}
      <section className="section" id="ci">
        <div className="container">
          <p className="sectionLabel reveal">CI INTEGRATION</p>
          <h2 className="sectionTitle reveal reveal-d1">Automate in Your Pipeline</h2>

          <div className="ciGrid reveal reveal-d2">
            <div>
              <h3 className="ciBlockTitle">GitHub Actions</h3>
              <div className="terminal terminalCompact">
                <div className="terminalHeader">
                  <span className="terminalDot terminalDotRed"></span>
                  <span className="terminalDot terminalDotYellow"></span>
                  <span className="terminalDot terminalDotGreen"></span>
                  <span className="terminalTitle">.github/workflows/shadowhare.yml</span>
                </div>
                <div className="terminalBody">
                  <pre><code><span className="termBlue">name</span>: Shadowhare Scan{"\n"}<span className="termBlue">on</span>: [push, pull_request]{"\n\n"}<span className="termBlue">jobs</span>:{"\n"}  <span className="termBlue">scan</span>:{"\n"}    <span className="termBlue">runs-on</span>: ubuntu-latest{"\n"}    <span className="termBlue">steps</span>:{"\n"}      - <span className="termBlue">uses</span>: actions/checkout@v4{"\n\n"}      - <span className="termBlue">name</span>: Build Starknet Artifacts{"\n"}        <span className="termBlue">run</span>: scarb build{"\n\n"}      - <span className="termBlue">name</span>: Install Shadowhare{"\n"}        <span className="termBlue">run</span>: cargo install shadowhare{"\n\n"}      - <span className="termBlue">name</span>: Run Shadowhare{"\n"}        <span className="termBlue">run</span>: |{"\n"}          shdr detect ./target/dev/ \{"\n"}            --baseline .shadowhare-baseline.json \{"\n"}            --fail-on-new-only \{"\n"}            --format sarif{"\n\n"}      - <span className="termBlue">name</span>: Upload SARIF{"\n"}        <span className="termBlue">uses</span>: github/codeql-action/upload-sarif@v3{"\n"}        <span className="termBlue">with</span>:{"\n"}          <span className="termBlue">sarif_file</span>: shadowhare-report.sarif</code></pre>
                </div>
              </div>
            </div>

            <div>
              <h3 className="ciBlockTitle">SARIF Integration</h3>
              <p className="ciBlockText">
                Shadowhare outputs findings in SARIF v2.1 format, compatible with GitHub Code Scanning,
                Azure DevOps, and any SARIF-consuming tool. Each finding includes a stable fingerprint
                derived from the detector ID, artifact hash, and pattern location.
              </p>
              <h3 className="ciBlockTitle" style={{ marginTop: 32 }}>Baseline Fingerprint Gating</h3>
              <p className="ciBlockText">
                The <code>--fail-on-new-only</code> flag compares the current scan&apos;s fingerprints against a
                stored baseline file. Only findings with fingerprints not present in the baseline will
                trigger a non-zero exit code. This enables regression-safe CI: existing acknowledged
                findings pass, while any new pattern match blocks the pipeline.
              </p>
              <p className="ciBlockText">
                Baselines are updated explicitly via <code>shdr update-baseline</code>, ensuring
                suppression decisions are version-controlled and auditable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container"><hr className="divider" /></div>

      {/* TRUST */}
      <section className="section sectionWithBg" id="trust">
        <Image
          src="/logo.png"
          alt=""
          width={600}
          height={600}
          className="sectionBgLogo sectionBgLogoRight"
          aria-hidden="true"
        />
        <div className="container">
          <p className="sectionLabel reveal">METHODOLOGY</p>
          <h2 className="sectionTitle reveal reveal-d1">Transparency &amp; Limitations</h2>
          <div className="trustGrid reveal reveal-d2">
            <TrustCard
              icon={<path d="M12 2L3 7V12C3 17.5 6.8 22.7 12 24C17.2 22.7 21 17.5 21 12V7L12 2Z" />}
              title="Multi-Engine Analysis"
              text="Shadowhare combines CFG traversal, taint analysis, call graph resolution, and dominator tree computation with Rayon-parallelized execution across Sierra IR. It does not perform formal verification or symbolic execution."
            />
            <TrustCard
              icon={<><circle cx="12" cy="12" r="10" /><path d="M12 6V12L16 14" /></>}
              title="Not Guaranteed Exploits"
              text="Findings represent potential vulnerability patterns, not confirmed exploits. Each finding requires manual review to determine actual exploitability in context."
            />
            <TrustCard
              icon={<path d="M4 4L20 20M4 20L20 4" />}
              title="False Positives Expected"
              text="Static analysis inherently produces false positives. Confidence indicators and baseline filtering are provided to manage signal-to-noise ratio over time."
            />
            <TrustCard
              icon={<><rect x="3" y="3" width="18" height="18" /><path d="M3 9H21M9 3V21" opacity="0.5" /></>}
              title="Deterministic Fingerprinting"
              text="Every finding is assigned a stable fingerprint based on detector ID, artifact hash, and pattern location. This enables repeatable baselines and regression control across builds."
            />
            <TrustCard
              icon={<><path d="M4 6H20M4 12H20M4 18H20" /><circle cx="8" cy="6" r="2" opacity="0.5" /><circle cx="14" cy="12" r="2" opacity="0.5" /><circle cx="10" cy="18" r="2" opacity="0.5" /></>}
              title="Compatibility Tiers"
              text="Three-tier Sierra version support: Tier 1 (~2.16) is fully supported with all detectors. Tier 2 (~2.15) has full analysis with minor limitations. Tier 3 (~2.14) provides best-effort coverage with graceful fallbacks."
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section sectionCta" id="cta-final">
        <div className="container ctaFinalInner">
          <h2 className="ctaFinalHeadline reveal">Analyze your Cairo contracts.</h2>
          <div className="heroInstall reveal reveal-d1" style={{ margin: '24px auto 24px' }}>
            <div className="heroInstallBlock">
              <span className="heroInstallLabel">Install</span>
              <code className="heroInstallCmd">cargo install shadowhare</code>
            </div>
            <div className="heroInstallBlock">
              <span className="heroInstallLabel">Run</span>
              <code className="heroInstallCmd">shdr detect ./target/dev/</code>
            </div>
          </div>
          <div className="heroCtas">
            <a href="#" className="btn btnOutline">View Documentation</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <hr className="divider" />
          <div className="footerInner">
            <div>
              <span className="footerBrand">Shadowhare</span>
              <span className="footerCopy">&copy; 2026 Shadowhare. All rights reserved.</span>
            </div>
            <div>
              <span className="footerHeading">Product</span>
              <a href="#pipeline" className="footerLink">How It Works</a>
              <a href="#detectors" className="footerLink">Detectors</a>
              <a href="#cli" className="footerLink">CLI</a>
              <a href="#scarb" className="footerLink">Scarb Integration</a>
              <a href="#ci" className="footerLink">CI Integration</a>
            </div>
            <div>
              <span className="footerHeading">Resources</span>
              <a href="#" className="footerLink">Documentation</a>
              <a href="#" className="footerLink">Changelog</a>
              <a href="#" className="footerLink">Status</a>
            </div>
            <div>
              <span className="footerHeading">Legal</span>
              <a href="#" className="footerLink">Privacy</a>
              <a href="#" className="footerLink">Terms</a>
              <a href="#" className="footerLink">Security</a>
            </div>
          </div>
        </div>
      </footer>

      {/* DIGITAL HEXA CREDIT */}
      <div className="dhCreditBar">
        <div className="container dhCreditInner">
          <span className="dhCreditText">Designed & managed by</span>
          <a href="https://digitalhexa.in" className="dhCreditLink" target="_blank" rel="noopener noreferrer">
            <svg className="dhCreditLogo" viewBox="0 0 40 40" width="28" height="28" fill="none">
              <path d="M20 2L36 11V29L20 38L4 29V11L20 2Z" fill="#7A2555" />
              <circle cx="20" cy="20" r="9" stroke="#E67E22" strokeWidth="2" fill="none" />
              <path d="M20 13C17 13 15 16 15 20C15 24 17 27 20 27C23 27 25 24 25 20C25 16 23 13 20 13Z" stroke="#E67E22" strokeWidth="1.5" fill="none" />
              <line x1="14" y1="9" x2="11" y2="6" stroke="#E67E22" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="26" y1="9" x2="29" y2="6" stroke="#E67E22" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="8" y1="17" x2="4" y2="17" stroke="#E67E22" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="32" y1="17" x2="36" y2="17" stroke="#E67E22" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="14" y1="31" x2="11" y2="34" stroke="#E67E22" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="26" y1="31" x2="29" y2="34" stroke="#E67E22" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="dhCreditName">Digital Hexa</span>
          </a>
        </div>
      </div>
    </>
  );
}

/* ─── Inline Sub-Components ─── */

function PipelineStep({ icon, name, desc, isLast }) {
  return (
    <>
      <div className="pipelineStep">
        <div className="pipelineIcon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {icon}
          </svg>
        </div>
        <span className="pipelineName">{name}</span>
        <span className="pipelineDesc">{desc}</span>
      </div>
      {!isLast && <div className="pipelineConnector"></div>}
    </>
  );
}

function DetectorCard({ name, severity, confidence, trigger, safePattern }) {
  const severityLabels = { high: "High", medium: "Medium", low: "Low", info: "Info" };
  const severityClasses = { high: "chipHigh", medium: "chipMedium", low: "chipLow", info: "chipInfo" };
  const confidenceClasses = { high: "chipConfidenceHigh", medium: "chipConfidenceMedium", low: "chipConfidenceLow" };

  return (
    <div className="detectorCard">
      <div className="detectorCardHeader">
        <span className="detectorCardName">{name}</span>
        <div className="detectorCardChips">
          <span className={`chip ${severityClasses[severity]}`}>{severityLabels[severity]}</span>
          <span className={`chip ${confidenceClasses[confidence]}`}>
            {confidence.charAt(0).toUpperCase() + confidence.slice(1)} confidence
          </span>
        </div>
      </div>
      <div className="detectorCardBody">
        <div className="detectorCardRow">
          <span className="detectorCardLabel">Trigger</span>
          <span className="detectorCardValue">{trigger}</span>
        </div>
        <div className="detectorCardRow">
          <span className="detectorCardLabel">Safe pattern</span>
          <span className="detectorCardValue">{safePattern}</span>
        </div>
      </div>
    </div>
  );
}

function TrustCard({ icon, title, text }) {
  return (
    <div className="trustCard">
      <div className="trustCardIcon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          {icon}
        </svg>
      </div>
      <h3 className="trustCardTitle">{title}</h3>
      <p className="trustCardText">{text}</p>
    </div>
  );
}
