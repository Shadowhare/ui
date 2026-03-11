import Image from "next/image";

export const metadata = {
    title: "Shadowhare — Brand System",
    description: "Brand guidelines, color palette, typography, and iconography for Shadowhare.",
};

export default function BrandPage() {
    return (
        <div className="brandPage">
            {/* Header */}
            <header className="brandHeader">
                <div className="container">
                    <a href="/" className="brandBackLink">← Back to site</a>
                    <h1 className="brandPageTitle">Brand System</h1>
                    <p className="brandPageSubtext">
                        Identity guidelines derived from the Shadowhare mark. Angular geometry,
                        controlled color, monospaced precision.
                    </p>
                </div>
            </header>

            {/* Logo */}
            <section className="brandSection">
                <div className="container">
                    <p className="sectionLabel">LOGO</p>
                    <h2 className="sectionTitle">Primary Mark</h2>
                    <div className="brandLogoShowcase">
                        <div className="brandLogoPanel brandLogoDark">
                            <Image src="/logo.png" alt="Shadowhare logo" width={320} height={320} className="brandLogoImg" />
                            <span className="brandLogoCaption">Primary — Dark background</span>
                        </div>
                        <div className="brandLogoPanel brandLogoLight">
                            <Image src="/logo.png" alt="Shadowhare logo" width={320} height={320} className="brandLogoImg" />
                            <span className="brandLogoCaptionDark">Primary — Light background</span>
                        </div>
                    </div>
                    <div className="brandLogoRules">
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Minimum Size</h4>
                            <p className="brandRuleText">32px height for digital, 12mm for print. The red eye must remain distinguishable.</p>
                        </div>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Clear Space</h4>
                            <p className="brandRuleText">Maintain minimum clear space equal to the height of the eye element on all sides.</p>
                        </div>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Do Not</h4>
                            <p className="brandRuleText">Do not rotate, stretch, recolor, add effects, or place on busy backgrounds that obscure the mark.</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container"><hr className="divider" /></div>

            {/* Color Palette */}
            <section className="brandSection">
                <div className="container">
                    <p className="sectionLabel">COLOR PALETTE</p>
                    <h2 className="sectionTitle">Derived from the Mark</h2>
                    <p className="brandSectionDesc">
                        The palette is extracted directly from the logo. Faceted blacks and greys form the base.
                        The red eye is the only accent — used sparingly for critical emphasis.
                    </p>

                    <h3 className="brandGroupTitle">Core Backgrounds</h3>
                    <div className="brandColorGrid">
                        <ColorSwatch color="#0E1117" name="Deep Graphite" token="--bg-primary" usage="Page background" />
                        <ColorSwatch color="#111318" name="Surface I" token="--surface-1" usage="Cards, panels" />
                        <ColorSwatch color="#161B22" name="Surface II" token="--surface-2" usage="Elevated surfaces, headers" />
                        <ColorSwatch color="#1C2128" name="Surface III" token="--surface-3" usage="Hover states, active panels" />
                    </div>

                    <h3 className="brandGroupTitle">Accent</h3>
                    <div className="brandColorGrid">
                        <ColorSwatch color="#FF3B3B" name="Red Eye" token="--accent" usage="Critical severity, primary CTA, eye pulse" dark />
                        <ColorSwatch color="#E03535" name="Red Eye Hover" token="--accent-hover" usage="Button hover, pressed state" dark />
                        <ColorSwatch color="#CC2F2F" name="Red Eye Deep" token="--accent-deep" usage="Active / focus ring" dark />
                    </div>

                    <h3 className="brandGroupTitle">Text</h3>
                    <div className="brandColorGrid">
                        <ColorSwatch color="#E6EDF3" name="Primary Text" token="--text-primary" usage="Headlines, body copy" dark />
                        <ColorSwatch color="#8B949E" name="Muted Text" token="--text-muted" usage="Secondary copy, labels" dark />
                        <ColorSwatch color="#6E7681" name="Disabled" token="--text-disabled" usage="Inactive elements" dark />
                    </div>

                    <h3 className="brandGroupTitle">Severity System</h3>
                    <div className="brandColorGrid">
                        <ColorSwatch color="#FF3B3B" name="Critical" token="--severity-critical" usage="P0 findings, blockers" dark />
                        <ColorSwatch color="#D29922" name="High" token="--severity-high" usage="P1 findings" dark />
                        <ColorSwatch color="#388BFD" name="Medium" token="--severity-medium" usage="P2 findings, code highlights" dark />
                        <ColorSwatch color="#8B949E" name="Low" token="--severity-low" usage="P3 findings, informational" dark />
                    </div>

                    <h3 className="brandGroupTitle">Borders &amp; Structure</h3>
                    <div className="brandColorGrid">
                        <ColorSwatch color="#21262D" name="Border" token="--border" usage="Dividers, card borders" dark />
                        <ColorSwatch color="#30363D" name="Border Active" token="--border-active" usage="Focus rings, hover borders" dark />
                    </div>
                </div>
            </section>

            <div className="container"><hr className="divider" /></div>

            {/* Typography */}
            <section className="brandSection">
                <div className="container">
                    <p className="sectionLabel">TYPOGRAPHY</p>
                    <h2 className="sectionTitle">Type System</h2>
                    <p className="brandSectionDesc">
                        Three typefaces mapped to function. The wordmark uses a heavy geometric sans.
                        The site matches that energy with Space Grotesk for structure, Inter for legibility,
                        and JetBrains Mono for technical precision.
                    </p>

                    <div className="brandTypeGrid">
                        <div className="brandTypeCard">
                            <span className="brandTypeRole">HEADLINES</span>
                            <span className="brandTypeName" style={{ fontFamily: "var(--font-headline), 'Space Grotesk', sans-serif" }}>
                                Space Grotesk
                            </span>
                            <span className="brandTypeSample" style={{ fontFamily: "var(--font-headline), 'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600 }}>
                                Exploit Detection
                            </span>
                            <span className="brandTypeWeights">SemiBold 600 · Medium 500</span>
                            <span className="brandTypeNote">
                                Angular letterforms complement the faceted logo geometry. Used for all headings,
                                section titles, and the navbar wordmark.
                            </span>
                        </div>

                        <div className="brandTypeCard">
                            <span className="brandTypeRole">BODY</span>
                            <span className="brandTypeName" style={{ fontFamily: "var(--font-body), 'Inter', sans-serif" }}>
                                Inter
                            </span>
                            <span className="brandTypeSample" style={{ fontFamily: "var(--font-body), 'Inter', sans-serif", fontSize: 17, lineHeight: 1.6 }}>
                                Deterministic artifact-level scanning for Starknet smart contracts.
                                Detect exploit patterns before deployment.
                            </span>
                            <span className="brandTypeWeights">Regular 400 · Medium 500 · SemiBold 600</span>
                            <span className="brandTypeNote">
                                High legibility at small sizes on dark backgrounds. Used for all body text,
                                descriptions, and UI labels.
                            </span>
                        </div>

                        <div className="brandTypeCard">
                            <span className="brandTypeRole">CODE</span>
                            <span className="brandTypeName" style={{ fontFamily: "var(--font-mono), 'JetBrains Mono', monospace" }}>
                                JetBrains Mono
                            </span>
                            <span className="brandTypeSample" style={{ fontFamily: "var(--font-mono), 'JetBrains Mono', monospace", fontSize: 14 }}>
                                shadowhare scan ./artifacts --fail-on-new
                            </span>
                            <span className="brandTypeWeights">Regular 400 · Medium 500</span>
                            <span className="brandTypeNote">
                                Terminal blocks, CLI commands, YAML configs, code references, severity chips,
                                and inline code elements.
                            </span>
                        </div>
                    </div>

                    <h3 className="brandGroupTitle">Scale</h3>
                    <div className="brandTypeScaleTable">
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">H1</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-headline), 'Space Grotesk', sans-serif", fontSize: 44, fontWeight: 600 }}>44px / 600</span>
                        </div>
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">H2</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-headline), 'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 600 }}>28px / 600</span>
                        </div>
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">H3</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-headline), 'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600 }}>16px / 600</span>
                        </div>
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">Body</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-body), 'Inter', sans-serif", fontSize: 15 }}>15px / 400</span>
                        </div>
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">Label</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-body), 'Inter', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>11px / 600 / +0.08em</span>
                        </div>
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">Code</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-mono), 'JetBrains Mono', monospace", fontSize: 13 }}>13px / 400</span>
                        </div>
                        <div className="brandTypeScaleRow">
                            <span className="brandTypeScaleLabel">Chip</span>
                            <span className="brandTypeScaleValue" style={{ fontFamily: "var(--font-mono), 'JetBrains Mono', monospace", fontSize: 10, fontWeight: 500 }}>10px / 500</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container"><hr className="divider" /></div>

            {/* Iconography */}
            <section className="brandSection">
                <div className="container">
                    <p className="sectionLabel">ICONOGRAPHY</p>
                    <h2 className="sectionTitle">System Icons</h2>
                    <p className="brandSectionDesc">
                        Icons use 1.5px stroke weight on a 24×24 grid. No fills, no rounded caps.
                        Angular geometry mirrors the logo&apos;s faceted construction. Contained in 48×48
                        bordered panels when used in UI contexts.
                    </p>

                    <div className="brandIconGrid">
                        <IconCard name="Artifact" desc="File & package discovery">
                            <path d="M3 7V17L12 22L21 17V7L12 2L3 7Z" />
                            <path d="M3 7L12 12L21 7" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Compatibility" desc="Version validation">
                            <rect x="3" y="3" width="18" height="18" />
                            <path d="M3 9H21" opacity="0.5" />
                            <path d="M9 9V21" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Detector" desc="Pattern execution">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 3V12L17 17" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Severity" desc="Impact classification">
                            <path d="M4 4L20 20" />
                            <path d="M4 20L20 4" />
                            <rect x="8" y="8" width="8" height="8" opacity="0.3" />
                        </IconCard>
                        <IconCard name="Baseline" desc="Fingerprint filtering">
                            <path d="M4 12H20" />
                            <path d="M12 4V20" opacity="0.5" />
                            <path d="M8 8L16 16" opacity="0.3" />
                        </IconCard>
                        <IconCard name="Output" desc="Report generation">
                            <path d="M4 4H14L20 10V20H4V4Z" />
                            <path d="M14 4V10H20" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Shield" desc="Security & trust">
                            <path d="M12 2L3 7V12C3 17.5 6.8 22.7 12 24C17.2 22.7 21 17.5 21 12V7L12 2Z" />
                        </IconCard>
                        <IconCard name="Terminal" desc="CLI interface">
                            <rect x="2" y="4" width="20" height="16" />
                            <path d="M6 9L10 12L6 15" opacity="0.7" />
                            <path d="M12 15H18" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Pipeline" desc="CI/CD flow">
                            <circle cx="5" cy="12" r="2" />
                            <circle cx="12" cy="12" r="2" />
                            <circle cx="19" cy="12" r="2" />
                            <path d="M7 12H10M14 12H17" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Fingerprint" desc="Deterministic hash">
                            <rect x="3" y="3" width="18" height="18" />
                            <path d="M3 9H21M9 3V21" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Warning" desc="Finding alert">
                            <path d="M12 2L22 20H2L12 2Z" />
                            <path d="M12 10V14" opacity="0.5" />
                            <circle cx="12" cy="17" r="0.5" opacity="0.5" />
                        </IconCard>
                        <IconCard name="Check" desc="Validation pass">
                            <path d="M5 12L10 17L19 7" />
                        </IconCard>
                    </div>

                    <h3 className="brandGroupTitle">Icon Rules</h3>
                    <div className="brandLogoRules">
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Stroke Only</h4>
                            <p className="brandRuleText">All icons use 1.5px stroke, no fill. This maintains consistency with the logo&apos;s outlined geometry.</p>
                        </div>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Color</h4>
                            <p className="brandRuleText">Default: #E6EDF3 on dark backgrounds. Muted: #8B949E for secondary contexts. Never use accent red on icons.</p>
                        </div>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Container</h4>
                            <p className="brandRuleText">48×48 bordered box with 4px radius and --surface-1 background. 1px --border stroke.</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container"><hr className="divider" /></div>

            {/* Components */}
            <section className="brandSection">
                <div className="container">
                    <p className="sectionLabel">COMPONENTS</p>
                    <h2 className="sectionTitle">UI Elements</h2>

                    <h3 className="brandGroupTitle">Buttons</h3>
                    <div className="brandComponentRow">
                        <div className="brandComponentItem">
                            <a className="btn btnPrimary">Run Scan</a>
                            <span className="brandComponentLabel">Primary — Accent fill, white text</span>
                        </div>
                        <div className="brandComponentItem">
                            <a className="btn btnOutline">View Documentation</a>
                            <span className="brandComponentLabel">Outline — Border only, muted hover</span>
                        </div>
                        <div className="brandComponentItem">
                            <a className="btn btnPrimary btnSm">Run Scan</a>
                            <span className="brandComponentLabel">Small — Navbar CTA</span>
                        </div>
                    </div>

                    <h3 className="brandGroupTitle">Severity Chips</h3>
                    <div className="brandComponentRow">
                        <div className="brandComponentItem">
                            <span className="chip chipCritical">Critical</span>
                            <span className="brandComponentLabel">#FF3B3B / 12% bg</span>
                        </div>
                        <div className="brandComponentItem">
                            <span className="chip chipHigh">High</span>
                            <span className="brandComponentLabel">#D29922 / 12% bg</span>
                        </div>
                        <div className="brandComponentItem">
                            <span className="chip chipMedium">Medium</span>
                            <span className="brandComponentLabel">#388BFD / 12% bg</span>
                        </div>
                        <div className="brandComponentItem">
                            <span className="chip chipLow">Low</span>
                            <span className="brandComponentLabel">#8B949E / 12% bg</span>
                        </div>
                        <div className="brandComponentItem">
                            <span className="chip chipConfidenceHigh">High confidence</span>
                            <span className="brandComponentLabel">Neutral / 8% bg</span>
                        </div>
                    </div>

                    <h3 className="brandGroupTitle">Cards</h3>
                    <div className="brandCardDemo">
                        <div className="detectorCard">
                            <div className="detectorCardHeader">
                                <span className="detectorCardName">Example detector finding</span>
                                <div className="detectorCardChips">
                                    <span className="chip chipCritical">Critical</span>
                                    <span className="chip chipConfidenceHigh">High confidence</span>
                                </div>
                            </div>
                            <div className="detectorCardBody">
                                <div className="detectorCardRow">
                                    <span className="detectorCardLabel">Trigger</span>
                                    <span className="detectorCardValue">Pattern description goes here with <code>inline_code</code> references</span>
                                </div>
                                <div className="detectorCardRow">
                                    <span className="detectorCardLabel">Safe pattern</span>
                                    <span className="detectorCardValue">Remediation guidance with <code>code_example</code></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container"><hr className="divider" /></div>

            {/* Spacing */}
            <section className="brandSection">
                <div className="container">
                    <p className="sectionLabel">SPACING &amp; LAYOUT</p>
                    <h2 className="sectionTitle">Grid &amp; Scale</h2>
                    <div className="brandSpacingGrid">
                        {[
                            { name: "sp-1", value: "8px" },
                            { name: "sp-2", value: "16px" },
                            { name: "sp-3", value: "24px" },
                            { name: "sp-4", value: "32px" },
                            { name: "sp-5", value: "40px" },
                            { name: "sp-6", value: "48px" },
                            { name: "sp-8", value: "64px" },
                            { name: "sp-10", value: "80px" },
                            { name: "sp-12", value: "96px" },
                        ].map((s) => (
                            <div key={s.name} className="brandSpacingRow">
                                <span className="brandSpacingLabel">{s.name}</span>
                                <div className="brandSpacingBar" style={{ width: s.value }}></div>
                                <span className="brandSpacingValue">{s.value}</span>
                            </div>
                        ))}
                    </div>
                    <div className="brandLogoRules" style={{ marginTop: 40 }}>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Grid</h4>
                            <p className="brandRuleText">12 columns, 1200px max-width, 24px gutter.</p>
                        </div>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Radius</h4>
                            <p className="brandRuleText">4px maximum. No rounded corners. Mirrors the sharp facets of the logo mark.</p>
                        </div>
                        <div className="brandRuleCard">
                            <h4 className="brandRuleTitle">Borders</h4>
                            <p className="brandRuleText">1px solid #21262D. No double borders, no dashed lines.</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="brandFooter">
                <div className="container">
                    <span className="footerCopy">&copy; 2025 Shadowhare. Brand System v1.0</span>
                </div>
            </footer>
        </div>
    );
}

/* ─── Sub-Components ─── */

function ColorSwatch({ color, name, token, usage, dark }) {
    return (
        <div className="brandColorSwatch">
            <div className="brandSwatchBlock" style={{ background: color }}>
                {dark && <span className="brandSwatchText">Aa</span>}
            </div>
            <div className="brandSwatchInfo">
                <span className="brandSwatchName">{name}</span>
                <code className="brandSwatchHex">{color}</code>
                <code className="brandSwatchToken">{token}</code>
                <span className="brandSwatchUsage">{usage}</span>
            </div>
        </div>
    );
}

function IconCard({ name, desc, children }) {
    return (
        <div className="brandIconCard">
            <div className="pipelineIcon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E6EDF3" strokeWidth="1.5">
                    {children}
                </svg>
            </div>
            <span className="brandIconName">{name}</span>
            <span className="brandIconDesc">{desc}</span>
        </div>
    );
}
