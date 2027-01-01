import { useMemo, useState } from "react";
import { AlertTriangle, ArrowUpRight, Check, ChevronDown, Download, ExternalLink, PlayCircle, Search, Terminal, Wrench } from "lucide-react";
import { Link } from "wouter";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import type { BimYoutubeResource, FreeResourceCategory, HatchGuideContent, HatchTroubleshootItem, ResourcePageContent } from "@/data/resourcePages";

function isConfiguredPlaylist(playlistId: string) {
  return playlistId && !playlistId.startsWith("REPLACE_");
}

function BimPlaylistPlayer({ resource }: { resource: BimYoutubeResource }) {
  const configured = isConfiguredPlaylist(resource.playlistId ?? "");

  return (
    <article className="bim-playlist-card">
      <div className="bim-playlist-player">
        {configured ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${resource.playlistId}&rel=0&modestbranding=1&playsinline=1`}
            title={`${resource.name} ${resource.software} learning playlist`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="bim-playlist-placeholder">
            <PlayCircle size={28} />
            <strong>YouTube channel</strong>
            <span>{resource.focus}</span>
          </div>
        )}
      </div>
      <div className="bim-playlist-body">
        <div>
          <span className="overline">{resource.level ? `${resource.software} · ${resource.level}` : resource.software}</span>
          <h3>{resource.name}</h3>
        </div>
        <p>{resource.focus}</p>
        <a className="text-link" href={resource.resourceUrl} target="_blank" rel="noreferrer">
          {configured ? "Open YouTube playlist" : "Open YouTube channel"} <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

function FreeResourceCategories({ categories }: { categories: FreeResourceCategory[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCategories = useMemo(() => categories
    .filter(category => activeCategory === "all" || category.id === activeCategory)
    .map(category => ({
      ...category,
      resources: category.resources.filter(resource => {
        if (!normalizedQuery) return true;
        return [category.title, resource.title, resource.description, resource.status, ...resource.notes]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    }))
    .filter(category => category.resources.length > 0), [activeCategory, categories, normalizedQuery]);

  return (
    <section className="free-resource-categories" aria-labelledby="free-resource-categories-title">
      <div className="free-resource-heading">
        <div>
          <div className="eyebrow"><span />CURATED DOWNLOAD SOURCES</div>
          <h2 id="free-resource-categories-title">CAD resources, sorted for practical use.</h2>
        </div>
        <p>
          Each category separates the purpose of the resource from the source website. Review file compatibility, security and licence terms before using downloaded content in a live project.
        </p>
      </div>
      <div className="resource-search-toolbar">
        <label className="resource-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search free resources</span>
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search Lisp, blocks, families or hatch patterns"
          />
        </label>
        <div className="resource-filter-tabs" role="group" aria-label="Filter free resource categories">
          <button type="button" className={activeCategory === "all" ? "is-active" : ""} onClick={() => setActiveCategory("all")}>All</button>
          {categories.map(category => (
            <button type="button" className={activeCategory === category.id ? "is-active" : ""} onClick={() => setActiveCategory(category.id)} key={category.id}>
              {category.title.split(" & ")[0]}
            </button>
          ))}
        </div>
      </div>
      <div className="free-resource-category-list">
        {filteredCategories.map(category => (
          <section className="free-resource-category" key={category.id} aria-labelledby={`free-resource-${category.id}`}>
            <div className="free-resource-category-heading">
              <h3 id={`free-resource-${category.id}`}>{category.title}</h3>
              <p>{category.description}</p>
            </div>
            <div className="free-resource-link-grid">
              {category.resources.map(resource => (
                <article className="free-resource-link-card" key={resource.title}>
                  <div>
                    <span className={`resource-status resource-status-${resource.status === "VERIFIED SOURCE" ? "verified" : "placeholder"}`}>
                      {resource.status}
                    </span>
                    <h4>{resource.title}</h4>
                    <p>{resource.description}</p>
                    <ul>
                      {resource.notes.map(note => <li key={note}>{note}</li>)}
                    </ul>
                  </div>
                  {resource.href ? (
                    <a className="text-link" href={resource.href} target="_blank" rel="noreferrer">
                      Visit source <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="resource-card-placeholder">Link will be added after review <ExternalLink size={15} /></span>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
        {filteredCategories.length === 0 && <p className="resource-empty">Result မတွေ့ပါ</p>}
      </div>
    </section>
  );
}

function BimPlaylistLibrary({ resources }: { resources: BimYoutubeResource[] }) {
  const sortedResources = [...resources].sort((a, b) => a.software.localeCompare(b.software) || a.name.localeCompare(b.name));

  return (
    <div className="bim-playlist-grid">
      {sortedResources.map(resource => <BimPlaylistPlayer resource={resource} key={`${resource.software}-${resource.name}`} />)}
    </div>
  );
}

function ResourceDownloadLibrary({ downloads }: { downloads: NonNullable<ResourcePageContent["libraryDownloads"]> }) {
  return (
    <section className="resource-downloads" aria-labelledby="resource-downloads-title">
      <div className="resource-downloads-heading">
        <div>
          <div className="eyebrow"><span />CAD &amp; REVIT LIBRARY</div>
          <h2 id="resource-downloads-title">Download the library by section.</h2>
        </div>
        <p>Block and Revit Family collections are grouped into separate ZIP files, so you can download only the library section needed for your current workflow.</p>
      </div>
      <div className="resource-download-grid">
        {downloads.map((download, index) => (
          <article className="resource-download-card" key={download.title}>
            <div className="resource-download-topline">
              <span className="resource-download-number">0{index + 1}</span>
              <span className="resource-status resource-status-verified">{download.status}</span>
            </div>
            <span className="overline">{download.category}</span>
            <h3>{download.title}</h3>
            <p>{download.description}</p>
            <div className="resource-download-footer">
              <span>{download.fileLabel}</span>
              <a className="resource-download-link" href={download.href} download>
                Download <Download size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HatchTroubleshootingTool({ items }: { items: HatchTroubleshootItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [completedFixes, setCompletedFixes] = useState<Record<number, number[]>>({});
  const normalizedQuery = query.trim().toLowerCase();
  const matchingItems = useMemo(() => items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !normalizedQuery || [item.issue, item.cause, ...item.fixes].join(" ").toLowerCase().includes(normalizedQuery)), [items, normalizedQuery]);
  const selected = matchingItems.find(({ index }) => index === selectedIndex) ?? matchingItems[0];
  const selectedItem = selected?.item;
  const selectedItemIndex = selected?.index ?? 0;
  const completed = completedFixes[selectedItemIndex] ?? [];
  const toggleFix = (fixIndex: number) => {
    setCompletedFixes(previous => {
      const current = previous[selectedItemIndex] ?? [];
      const next = current.includes(fixIndex) ? current.filter(index => index !== fixIndex) : [...current, fixIndex];
      return { ...previous, [selectedItemIndex]: next };
    });
  };

  return (
    <section className="hatch-tool motion-safe:animate-[hatch-fade-up_600ms_ease-out_both]" aria-labelledby="hatch-tool-title">
      <div className="hatch-tool-heading motion-safe:animate-[hatch-fade-up_600ms_120ms_ease-out_both]">
        <div>
          <div className="eyebrow"><span />INTERACTIVE TOOL</div>
          <h2 id="hatch-tool-title">Find the likely cause and work through a fix.</h2>
        </div>
        <p>ပြဿနာတစ်ခုကို ရွေးချယ်ပါ။ အောက်ပါ checklist အတိုင်း စစ်ဆေးပြီးသည့်အချက်များကို mark လုပ်နိုင်ပါတယ်။ လက်ရှိပြဿနာကို reset လုပ်ပြီး အသစ်တစ်ခုကိုလည်း ရွေးနိုင်ပါတယ်။</p>
      </div>
      <div className="hatch-tool-search-row motion-safe:animate-[hatch-fade-up_600ms_220ms_ease-out_both]">
        <label className="resource-search hatch-tool-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search hatch pattern errors</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search error, path, scale or boundary" />
        </label>
        <button type="button" className="hatch-tool-reset" onClick={() => { setQuery(""); setSelectedIndex(0); setCompletedFixes({}); }}>
          Reset tool
        </button>
      </div>
      <div className="hatch-tool-layout">
        <div className="hatch-tool-issues motion-safe:animate-[hatch-fade-up_600ms_300ms_ease-out_both]" role="listbox" aria-label="Common AutoCAD hatch errors">
          {matchingItems.map(({ item, index }) => {
            const isSelected = index === selectedItemIndex;
            const count = (completedFixes[index] ?? []).length;
            return (
              <button type="button" role="option" aria-selected={isSelected} className={`hatch-tool-issue motion-safe:animate-[hatch-fade-up_400ms_ease-out_both] ${isSelected ? "is-selected" : ""}`} onClick={() => setSelectedIndex(index)} key={item.issue}>
                <span><AlertTriangle size={15} />{item.issue}</span>
                <small>{count}/{item.fixes.length} checked</small>
              </button>
            );
          })}
          {matchingItems.length === 0 && <p className="resource-empty">Result မတွေ့ပါ</p>}
        </div>
        {selectedItem ? (
          <article className="hatch-tool-diagnosis motion-safe:animate-[hatch-slide-in_450ms_ease-out_both]" key={selectedItemIndex}>
            <div className="hatch-tool-diagnosis-topline">
              <span className="resource-status resource-status-verified">CHECK THIS FIRST</span>
              <span className="hatch-tool-progress">{completed.length}/{selectedItem.fixes.length} checked</span>
            </div>
            <h3>{selectedItem.issue}</h3>
            <p className="hatch-tool-cause"><strong>Likely cause:</strong> {selectedItem.cause}</p>
            <div className="hatch-tool-fixes">
              <span className="overline">STEP-BY-STEP CHECKLIST</span>
              {selectedItem.fixes.map((fix, fixIndex) => {
                const isComplete = completed.includes(fixIndex);
                return (
                  <button type="button" className={`hatch-tool-fix ${isComplete ? "is-complete" : ""}`} onClick={() => toggleFix(fixIndex)} key={fix}>
                    <span className="hatch-tool-fix-box">{isComplete && <Check size={13} />}</span>
                    <span>{fix}</span>
                  </button>
                );
              })}
            </div>
          </article>
        ) : (
          <p className="resource-empty">Search result ကို ရွေးချယ်ပါ</p>
        )}
      </div>
    </section>
  );
}

function HatchPatternGuide({ guide }: { guide: HatchGuideContent }) {
  return (
    <section className="hatch-guide-section" aria-labelledby="hatch-guide-title">
      <div className="hatch-guide-heading">
        <div>
          <div className="eyebrow"><span />WEB GUIDE · AUTOCAD</div>
          <h2 id="hatch-guide-title">Add a new hatch pattern — and fix the common problems.</h2>
        </div>
        <p>{guide.intro}</p>
      </div>

      <div className="hatch-guide-prerequisites">
        <div className="hatch-guide-panel-heading">
          <Terminal size={18} />
          <div>
            <span className="overline">BEFORE YOU START</span>
            <h3>Prepare these items first.</h3>
          </div>
        </div>
        <ul>
          {guide.prerequisites.map(item => <li key={item}><Check size={15} />{item}</li>)}
        </ul>
      </div>

      <div className="hatch-guide-steps" aria-label="Custom hatch pattern installation steps">
        {guide.steps.map(step => (
          <article className="hatch-guide-step" key={step.number}>
            <div className="hatch-guide-step-number">{step.number}</div>
            <div className="hatch-guide-step-copy">
              <div className="hatch-guide-step-title-row">
                <h3>{step.title}</h3>
                {step.command && <code>{step.command}</code>}
              </div>
              <p className="hatch-guide-step-summary">{step.summary}</p>
              <ul>
                {step.details.map(detail => <li key={detail}>{detail}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <HatchTroubleshootingTool items={guide.troubleshooting} />

      <div className="hatch-troubleshooting">
        <div className="hatch-guide-heading hatch-troubleshooting-heading">
          <div>
            <div className="eyebrow"><span />REFERENCE DETAILS</div>
            <h2>Keep these common fixes nearby.</h2>
          </div>
          <p>အောက်ပါအချက်များကို အစဉ်လိုက်စစ်ဆေးပါ။ Path ပြဿနာ၊ .PAT file ပြဿနာနှင့် drawing boundary ပြဿနာကို ခွဲခြားစစ်ဆေးလျှင် ဖြေရှင်းရ ပိုမြန်ပါသည်။</p>
        </div>
        <div className="hatch-troubleshooting-list">
          {guide.troubleshooting.map(item => (
            <details className="hatch-troubleshoot-item" key={item.issue}>
              <summary>
                <span><AlertTriangle size={16} />{item.issue}</span>
                <ChevronDown size={17} aria-hidden="true" />
              </summary>
              <div className="hatch-troubleshoot-body">
                <p><strong>Possible cause:</strong> {item.cause}</p>
                <div>
                  <strong>Try this:</strong>
                  <ul>{item.fixes.map(fix => <li key={fix}>{fix}</li>)}</ul>
                </div>
              </div>
            </details>
          ))}
        </div>
        <div className="hatch-guide-safety-note">
          <Wrench size={18} />
          <p><strong>Project handover tip:</strong> `.PAT` folder ကို drawing package ထဲမှာ ထည့်ပေးပြီး receiving computer တွေမှာ `Support File Search Path` ကို တစ်ကြိမ်စီ configure လုပ်ပါ။ External pattern များကို commercial project တွင် အသုံးမပြုမီ licence နှင့် redistribution terms ကို စစ်ဆေးပါ။</p>
        </div>
      </div>
    </section>
  );
}

export default function ResourceHub({ page }: { page: ResourcePageContent }) {
  const [resourceQuery, setResourceQuery] = useState("");
  const [resourceCategory, setResourceCategory] = useState("ALL");
  const hasBimLearning = Boolean(page.bimSoftware && page.bimSources && page.bimYoutubeResources);
  const normalizedResourceQuery = resourceQuery.trim().toLowerCase();
  const softwareCategories = Array.from(new Set((page.bimYoutubeResources ?? []).map(resource => resource.software))).sort((a, b) => a.localeCompare(b));
  const filteredSources = (page.bimSources ?? []).filter(source => {
    const matchesCategory = resourceCategory === "ALL" || resourceCategory === "OFFICIAL";
    const matchesQuery = !normalizedResourceQuery || [source.title, source.category, source.description, source.actionLabel, source.href].join(" ").toLowerCase().includes(normalizedResourceQuery);
    return matchesCategory && matchesQuery;
  });
  const filteredYoutubeResources = (page.bimYoutubeResources ?? []).filter(resource => {
    const matchesCategory = resourceCategory === "ALL" || resourceCategory === "YOUTUBE" || resource.software === resourceCategory;
    const matchesQuery = !normalizedResourceQuery || [resource.software, resource.name, resource.focus, resource.level ?? "", resource.resourceUrl].join(" ").toLowerCase().includes(normalizedResourceQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <PageMeta title={page.metaTitle} description={page.metaDescription} />
      <PageHeading
        eyebrow={page.eyebrow}
        title={page.title}
        accent={page.accent}
        description={page.description}
      />
      <section className="shell resource-hub-section">
        <div className="resource-hub-intro">
          <div className="eyebrow">
            <span />RESOURCE NOTE
          </div>
          <p>{page.intro}</p>
        </div>
        <div className={`resource-card-grid resource-card-grid-${page.cards.length}`}>
          {page.cards.map(card => (
            <article className="resource-card" key={card.title}>
              <div className="resource-card-image">
                <img src={card.image} alt={card.imageAlt} loading="lazy" decoding="async" />
                <span className="resource-card-status">{card.status}</span>
              </div>
              <div className="resource-card-body">
                <span className="overline">{card.category}</span>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <ul className="resource-card-details">
                  {card.details.map(detail => (
                    <li key={detail}>
                      <Check size={15} />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="resource-card-footer">
                  {card.href ? (
                    <Link className="text-link" href={card.href}>
                      {card.actionLabel ?? "Explore resource"} <ArrowUpRight size={17} />
                    </Link>
                  ) : (
                    <span className="resource-card-placeholder">
                      Details will be added soon <ExternalLink size={15} />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {page.libraryDownloads && <ResourceDownloadLibrary downloads={page.libraryDownloads} />}

        {page.freeCategories && <FreeResourceCategories categories={page.freeCategories} />}

        {page.hatchGuide && <HatchPatternGuide guide={page.hatchGuide} />}

        {hasBimLearning && (
          <section className="bim-learning-section" aria-labelledby="bim-learning-title">
            <div className="bim-learning-heading">
              <div>
                <div className="eyebrow"><span />BIM MODELLER ROADMAP</div>
                <h2 id="bim-learning-title">Build your BIM software foundation.</h2>
              </div>
              <p>
                A starting path for Revit, Navisworks, Dynamo and CAD/infrastructure workflows. Use the official references first, then practise with curated video playlists.
              </p>
            </div>

            <div className="resource-search-toolbar bim-playlist-toolbar">
              <label className="resource-search">
                <Search size={16} aria-hidden="true" />
                <span className="sr-only">Search recommended learning resources</span>
                <input
                  type="search"
                  value={resourceQuery}
                  onChange={event => setResourceQuery(event.target.value)}
                  placeholder="Search software, source or topic"
                />
              </label>
              <div className="resource-filter-tabs" role="group" aria-label="Filter recommended learning resources">
                {[
                  { value: "ALL", label: "All resources" },
                  { value: "OFFICIAL", label: "Official sources" },
                  { value: "YOUTUBE", label: "YouTube playlists" },
                  ...softwareCategories.map(software => ({ value: software, label: software })),
                ].map(category => (
                  <button
                    type="button"
                    className={resourceCategory === category.value ? "is-active" : ""}
                    onClick={() => setResourceCategory(category.value)}
                    key={category.value}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bim-software-list">
              {page.bimSoftware?.map(skill => (
                <div className="bim-software-item" key={skill}>
                  <Check size={16} />
                  <span>{skill}</span>
                </div>
              ))}
            </div>

            {filteredSources.length > 0 && <div className="bim-source-grid">
              {filteredSources.map(source => (
                <article className="bim-source-card" key={source.title}>
                  <span className="overline">{source.category}</span>
                  <h3>{source.title}</h3>
                  <p>{source.description}</p>
                  <a className="text-link" href={source.href} target="_blank" rel="noreferrer">
                    {source.actionLabel} <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>}

            {filteredYoutubeResources.length > 0 && (
              <>
                <div className="bim-video-heading">
                  <div>
                    <div className="eyebrow"><span />YOUTUBE PLAYLISTS</div>
                    <h2>Learn through guided video practice.</h2>
                  </div>
                  <p>
                    Browse playlists and channels grouped alphabetically by software. Playlist players use YouTube’s privacy-enhanced host; channel links open on YouTube.
                  </p>
                </div>
                <BimPlaylistLibrary resources={filteredYoutubeResources} />
              </>
            )}
            {filteredSources.length === 0 && filteredYoutubeResources.length === 0 && (
              <p className="resource-empty" role="status">No learning resources match your search. Try another term or category.</p>
            )}
          </section>
        )}

        <div className="editorial-note resource-hub-note">
          <span className="small-cross">+</span>
          <p>
            These pages are resource directories and learning references. Always review the original source, license, access terms and software version before using any external file or course.
          </p>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
