import { ArrowUpRight, Check, ExternalLink, PlayCircle } from "lucide-react";
import { Link } from "wouter";
import { PageMeta, PageHeading, ProjectCTA } from "@/components/site/Layout";
import type { BimYoutubeChannel, FreeResourceCategory, ResourcePageContent } from "@/data/resourcePages";

function isConfiguredPlaylist(playlistId: string) {
  return playlistId && !playlistId.startsWith("REPLACE_");
}

function BimPlaylistPlayer({ channel }: { channel: BimYoutubeChannel }) {
  const configured = isConfiguredPlaylist(channel.playlistId);

  return (
    <article className="bim-playlist-card">
      <div className="bim-playlist-player">
        {configured ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${channel.playlistId}&rel=0&modestbranding=1&playsinline=1`}
            title={`${channel.name} BIM learning playlist`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className="bim-playlist-placeholder">
            <PlayCircle size={28} />
            <strong>Playlist embed ready</strong>
            <span>Add a verified public playlist ID in the resource data file.</span>
          </div>
        )}
      </div>
      <div className="bim-playlist-body">
        <div>
          <span className="overline">{channel.level}</span>
          <h3>{channel.name}</h3>
        </div>
        <p>{channel.focus}</p>
        <a className="text-link" href={channel.channelUrl} target="_blank" rel="noreferrer">
          Open YouTube channel <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

function FreeResourceCategories({ categories }: { categories: FreeResourceCategory[] }) {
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
      <div className="free-resource-category-list">
        {categories.map(category => (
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
      </div>
    </section>
  );
}

export default function ResourceHub({ page }: { page: ResourcePageContent }) {
  const hasBimLearning = Boolean(page.bimSoftware && page.bimSources && page.bimYoutubeChannels);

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

        {page.freeCategories && <FreeResourceCategories categories={page.freeCategories} />}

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

            <div className="bim-software-list">
              {page.bimSoftware?.map(skill => (
                <div className="bim-software-item" key={skill}>
                  <Check size={16} />
                  <span>{skill}</span>
                </div>
              ))}
            </div>

            <div className="bim-source-grid">
              {page.bimSources?.map(source => (
                <article className="bim-source-card" key={source.title}>
                  <span className="overline">{source.category}</span>
                  <h3>{source.title}</h3>
                  <p>{source.description}</p>
                  <a className="text-link" href={source.href} target="_blank" rel="noreferrer">
                    {source.actionLabel} <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>

            <div className="bim-video-heading">
              <div>
                <div className="eyebrow"><span />YOUTUBE PLAYLISTS</div>
                <h2>Learn through guided video practice.</h2>
              </div>
              <p>
                Playlist embeds use YouTube’s privacy-enhanced host. A player appears after a verified public playlist ID is added; channel URLs remain available for browsing in the meantime.
              </p>
            </div>
            <div className="bim-playlist-grid">
              {page.bimYoutubeChannels?.map(channel => (
                <BimPlaylistPlayer channel={channel} key={channel.name} />
              ))}
            </div>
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
