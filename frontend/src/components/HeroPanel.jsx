
import { Link } from "react-router-dom";

function HeroPanel({
    id,
    number,
    subtitle,
    title,
    description,
    buttonText,
    image,
    hoverImage,
    path,
    index,
    isActive,
    isInactive,
    onHover,
    onLeave,
}) {
    return (
        <Link
            to={path}
            data-panel={id}
            onMouseEnter={onHover}
            onFocus={onHover}
            onBlur={onLeave}
            data-active={isActive}
            data-inactive={isInactive}
            className="
        hero-panel group relative isolate
        flex min-h-[460px] min-w-0
        flex-1 flex-col justify-end
        overflow-hidden text-white
        outline-none md:min-h-0
      "
            style={{
                "--panel-delay": `${index * 180}ms`,
            }}
        >
            {/* Default background */}
            {image && (
                <div className="hero-image-wrapper absolute inset-0 -z-30">
                    <img
                        src={image}
                        alt=""
                        draggable="false"
                        className="hero-image hero-image-default"
                    />

                    {/* Hover background */}
                    {hoverImage && (
                        <img
                            src={hoverImage}
                            alt=""
                            draggable="false"
                            className="hero-image hero-image-hover"
                        />
                    )}
                </div>
            )}

            {/* Dark overlays */}
            <div
                className="
          absolute inset-0 -z-20
          bg-gradient-to-t
          from-[#1b110c]/95
          via-[#1b110c]/25
          to-[#1b110c]/15
        "
            />

            <div
                className="
          hero-dark-overlay absolute inset-0
          -z-10 bg-black/30
        "
            />

            {/* Decorative border */}
            <div
                aria-hidden="true"
                className="
          hero-frame pointer-events-none
          absolute inset-4 border sm:inset-5
          border-white/20 md:inset-8
        "
            />

            {/* Top number */}
            <div
                className="
          hero-enter absolute left-8 top-8
          flex items-center gap-4
          md:left-14 md:top-14
        "
                style={{ "--item-delay": "200ms" }}
            >
                <span
                    className="
            font-serif text-[26px]
            font-light italic text-white/80
          "
                >
                    {number}
                </span>

                <span className="h-px w-10 bg-white/40" />
            </div>

            {/* Main content */}
            <div
                className="
          hero-content relative z-10
          px-8 pb-10 pt-20 sm:px-10 sm:pb-14 sm:pt-24
          md:px-14 md:pb-20
          lg:px-20 lg:pb-24
        "
            >
                <div
                    className="hero-enter"
                    style={{ "--item-delay": "350ms" }}
                >
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-8 bg-[#d7b58c]" />

                        <span
                            className="
                text-[10px] font-medium
                tracking-[0.3em] text-[#e0bf99]
                md:text-[11px]
              "
                        >
                            {subtitle}
                        </span>
                    </div>
                </div>

                <div
                    className="hero-enter"
                    style={{ "--item-delay": "480ms" }}
                >
                    <h2
                        className="
              hero-title mb-5
              text-[42px] font-normal sm:text-[48px]
              leading-[1.05]
              tracking-[-0.035em]
              text-[#fff8ed]
              md:text-[clamp(3rem,5vw,6rem)]
            "
                    >
                        {title}
                        <span className="text-[#d4ac7f]">.</span>
                    </h2>
                </div>

                <div
                    className="hero-enter"
                    style={{ "--item-delay": "610ms" }}
                >
                    <p
                        className="
              mb-6 max-w-[350px] sm:mb-8
              text-sm font-light leading-relaxed
              text-[#f5e9dc]/75 md:text-base
            "
                    >
                        {description}
                    </p>
                </div>

                {/* Animated CTA */}
                <div
                    className="hero-enter"
                    style={{ "--item-delay": "740ms" }}
                >
                    <div
                        className="
              inline-flex items-center gap-5
              border-b border-[#d7b58c]/60
              pb-3
            "
                    >
                        <span
                            className="
                text-[12px] font-medium
                tracking-[0.12em] text-[#fff8ed]
              "
                        >
                            {buttonText}
                        </span>

                        <span
                            className="
                hero-arrow flex h-10 w-10
                items-center justify-center
                rounded-full border border-white/30
              "
                        >
                            <svg
                                className="hero-arrow-icon"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M7 17L17 7" />
                                <path d="M7 7H17V17" />
                            </svg>
                        </span>
                    </div>
                </div>
            </div>

            {/* Opening reveal */}
            <div
                aria-hidden="true"
                className="
          hero-reveal pointer-events-none
          absolute inset-0 z-40 bg-[#f5f2eb]
        "
            />
        </Link>
    );
}

export default HeroPanel;
