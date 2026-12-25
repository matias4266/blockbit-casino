import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/casino.category.engine-games.css?raw";

export const Route = createFileRoute("/casino_/category_/engine-games")({
  head: () => ({ meta: [{ title: "Engine Games - Play Online with Crypto - Thrill" }] }),
  staticData: { importedDocument: { html: { "className": "thrill-dark-theme", "dir": "ltr", "lang": "en", "style": { "--bl-left-nav-width": "var(--bl-left-nav-width-expanded)", "--bl-pop-out-tabs-offset-y": "0px", "--bl-right-panel-offset-x": "0px" } as import("react").CSSProperties }, body: { "className": "os-component-thrill", "data-overlayscrollbars-initialize": "", "data-site-import-popup-incomplete": "limit;document-menu-obstructed", "data-site-import-responsive-incomplete": "class-range-budget", "data-sveltekit-preload-data": "tap" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"1\"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"2\"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"3\"]{transform:none!important;}}}"}</style>
      <div id="root" data-site-import-carousel-root="1">
        <div className="fixed top-0 left-0 z-challenge h-dvh w-dvw items-center justify-center bg-surface-backdrop p-20 effect-blur-xxs hidden" role="dialog" aria-labelledby="fastly-challenge-title" aria-modal="true">
          <ImportedSectionSecurityCheck />
        </div>
        <div className={"bl-updated-left-nav min-h-dvh \x70t-(\x2d-bl-header-height) duration-300 ease-in-out \x6dr-(\x2d-bl-right-panel-offset-x) sm:ml-[var(--bl-left-nav-default-offset-x)] lg:ml-[var(--bl-left-nav-offset-x)] [transition-property:margin-left,margin-right] duration-300 ease-in-out"}>
          <ImportedHeader />
          <div className={"@container/page-frame mx-auto w-full \x6dax-w-(\x2d-bl-content-max-width)"}>
            <main className="@container/page-content z-content bl-content-padding">
              <div className="pt-24 sm:pt-48">
                <nav className="flex w-full text-control-primary-foreground-active items-center gap-16 sm:gap-24">
                  <button className="flex int-hover-scale-plus cursor-pointer items-center focusable transition-all duration-300" aria-label="Back to Casino">
                    <div className={"flex items-center justify-center rounded-12 \x62order-none p-12 transition-[background-color] duration-150 bg-control-primary hover:bg-control-primary-active"}>
                      <svg className="size-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                        <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M10.483 11.82c-.089.1-.089.25 0 .35.662.744 3.358 3.775 6.782 7.58.524.583.835 1.368.482 2.068a4 4 0 0 1-.724 1.001 3.9 3.9 0 0 1-1.125.813c-.608.285-1.285.06-1.814-.353-3.684-2.883-7.321-7.016-9.296-9.397a2.94 2.94 0 0 1 0-3.775C6.762 7.725 10.4 3.593 14.085.718c.527-.411 1.202-.634 1.809-.351.34.159.733.412 1.128.815.337.345.567.69.723 1 .354.7.044 1.486-.482 2.07-3.422 3.802-6.119 6.825-6.78 7.567" clipRule="evenodd" />
                      </svg>
                    </div>
                  </button>
                  <div className="flex min-w-0 items-center gap-12">
                    <h1 className="block min-w-0 typ-display-xsmall sm:typ-display-large min-w-0 font-bold uppercase text-control-primary-foreground-active select-none">
                      <span className="inline-block max-w-full min-w-0 truncate align-bottom">Engine Games</span>
                    </h1>
                  </div>
                </nav>
              </div>
              <div className="mb-32 sm:mb-48" />
              <div className="max-w-full sm:max-w-[calc(100%+4px)] sm:-ml-4 sm:pl-4 sm:-mr-4 sm:pr-4 mb-24 sm:mb-40 sm:pb-4 sm:-mt-4 sm:pt-4 overflow-x-auto overflow-y-hidden sm:overflow-x-hidden sm:overflow-y-hidden no-scrollbar">
                <div className="@container/search-content">
                  <div className={"relative flex w-full items-center \x73m:\x66lex-wrap sm:gap-16"}>
                    <div className={isMobile ? "relative w-full will-change-auto \x6dax-sm:\x74ransition-[\x6dax-width] \x6dax-sm:\x64uration-300 \x73m:\x67row sm:basis-0 max-w-40 sm:max-w-full sm:min-w-[218px]" : "relative w-full will-change-auto \x6dax-sm:\x74ransition-[\x6dax-width] \x6dax-sm:\x64uration-300 \x73m:\x67row sm:basis-0 sm:min-w-[218px] max-w-full sm:max-w-full sm:min-w-[218px]"}>
                      <label className={isMobile ? "group flex items-center justify-between transition-colors duration-300 h-40 w-full rounded-full bg-control-primary-solid sm:pr-20 sm:pl-4" : "group flex items-center justify-between transition-colors duration-300 h-40 w-full rounded-full bg-control-primary-solid pr-20 sm:pr-20 sm:pl-4"} htmlFor="casino-search-field">
                        <button className={isMobile ? "group flex size-40 items-center justify-center rounded-full cursor-pointer typ-paragraph-medium p-12 transition-all duration-300 bg-control-primary-solid" : "group flex size-40 items-center justify-center rounded-full cursor-default typ-paragraph-medium p-12 transition-all duration-300 bg-control-primary-solid"} aria-label="Search Engine Games" disabled>
                          <svg className="size-16 transition-colors duration-300 text-control-primary-foreground mb-px" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.75 11C.75 5.34 5.34.75 11 .75S21.25 5.34 21.25 11c0 2-.572 3.865-1.562 5.442l.303.252.034.027c.817.678 1.628 1.351 2.43 2.094.96.892 1.093 2.279.159 3.245a24 24 0 0 1-.553.553c-.966.936-2.352.803-3.243-.16-.743-.801-1.415-1.613-2.092-2.43l-.028-.034-.252-.304A10.2 10.2 0 0 1 11 21.25C5.34 21.25.75 16.66.75 11m2.5 0a7.75 7.75 0 1 1 15.5 0 7.75 7.75 0 0 1-15.5 0" clipRule="evenodd" />
                          </svg>
                        </button>
                        <input style={{ textBox: "unset" } as CSSProperties} className={isMobile ? "min-w-0 grow \x6futline-none typ-paragraph-medium text-foreground-primary \x70laceholder:\x74ext-foreground-muted-1 \x63aret-foreground-highlight-1 \x6dax-sm:\x68idden svelte-171rb7w" : "min-w-0 grow \x6futline-none typ-paragraph-medium text-foreground-primary \x70laceholder:\x74ext-foreground-muted-1 \x63aret-foreground-highlight-1 svelte-171rb7w"} id="casino-search-field" placeholder="Search Engine Games" name="casino-search-field" type="text" autoComplete="off" spellCheck="false" />
                      </label>
                    </div>
                    <div className={"relative ml-12 flex shrink-0 grow items-center \x73m:\x63ontents"}>
                      <div className={"sm:pl-12 empty:pl-0 flex grow items-center \x73m:\x63ontents"}>
                        <div className={"flex grow items-center gap-12 \x73m:\x63ontents"}>
                          <div>
                            <button className={"group/pill inline-flex items-center gap-8 px-16 py-12 rounded-40 bg-control-primary hover:bg-control-primary-active [&[\x64ata-state=\"\x6fpen\"]]:\x62g-control-primary-active text-control-primary-foreground hover:text-control-primary-foreground-active [&[\x64ata-state=\"\x6fpen\"]]:\x74ext-control-primary-foreground-active int-hover-scale cursor-pointer focusable transition-all duration-300 \x64ata-[\x73tate=\x6fpen]:\x65ffect-shadow-s"} id="bits-c845" aria-haspopup="menu" aria-expanded="false" data-state="closed" type="button"><svg className="size-16 min-w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24"><path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M1.878 1.605C2.935 1.565 5.608 1.5 12 1.5s9.065.064 10.122.105c.521.02 1.183.295 1.316 1.02.038.204.062.452.062.75s-.024.546-.062.75c-.133.725-.795 1-1.316 1.02-1.057.04-3.73.105-10.122.105s-9.065-.064-10.122-.105C1.357 5.125.695 4.85.562 4.125a4 4 0 0 1-.062-.75c0-.298.024-.546.062-.75.133-.725.795-1 1.316-1.02m2.535 5.74C5.373 7.303 7.49 7.25 12 7.25s6.628.054 7.587.094c.616.026 1.298.394 1.383 1.183q.03.254.03.598t-.03.598c-.085.789-.767 1.157-1.383 1.183-.96.04-3.076.094-7.587.094s-6.628-.053-7.587-.094c-.616-.026-1.298-.394-1.383-1.183A6 6 0 0 1 3 9.125q0-.344.03-.598c.085-.789.767-1.157 1.383-1.183M12 13c-2.752 0-4.246.04-5.042.077-.724.034-1.4.513-1.447 1.352a8 8 0 0 0 0 .892c.046.839.723 1.318 1.447 1.352.796.037 2.29.077 5.042.077s4.246-.04 5.042-.077c.724-.034 1.4-.513 1.447-1.352a8 8 0 0 0 0-.892c-.046-.839-.723-1.318-1.447-1.352C16.246 13.04 14.752 13 12 13m-2.535 5.8c.524-.027 1.322-.05 2.535-.05s2.011.023 2.535.05c.814.043 1.44.633 1.461 1.479a14 14 0 0 1 0 .692c-.02.846-.647 1.436-1.461 1.479-.524.027-1.322.05-2.535.05s-2.011-.023-2.535-.05c-.814-.043-1.44-.633-1.461-1.479a14 14 0 0 1 0-.692c.02-.846.647-1.436 1.461-1.479" clipRule="evenodd" /></svg>{" "}<span className="typ-label-medium font-extrabold uppercase"><span className={"\x73r-only \x73m:\x6eot-sr-only"}>Sort</span></span>{" "}<svg className={"size-8 min-w-8 transition-transform duration-300 \x67roup-data-[\x73tate=\x6fpen]/\x70ill:\x2drotate-180"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24"><path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 4.292c-5.102 0-8.225.22-9.978.41-.718.08-1.307.488-1.596 1.087-.29.6-.242 1.317.153 1.927.759 1.175 2.063 3.026 4.244 5.732 2.537 3.148 4.418 4.837 5.563 5.707a2.63 2.63 0 0 0 3.228 0c1.145-.87 3.025-2.56 5.563-5.707 2.182-2.706 3.486-4.558 4.245-5.732.394-.61.442-1.327.152-1.927-.289-.6-.878-1.008-1.596-1.086-1.752-.191-4.875-.411-9.978-.411" clipRule="evenodd" /></svg></button>
                          </div>
                          <div className={"flex gap-12 \x73m:\x63ontents"}>
                            <button className={"group/pill inline-flex items-center gap-8 px-16 py-12 rounded-40 bg-control-primary hover:bg-control-primary-active [&[\x64ata-state=\"\x6fpen\"]]:\x62g-control-primary-active text-control-primary-foreground hover:text-control-primary-foreground-active [&[\x64ata-state=\"\x6fpen\"]]:\x74ext-control-primary-foreground-active int-hover-scale cursor-pointer focusable transition-all duration-300 \x64ata-[\x73tate=\x6fpen]:\x65ffect-shadow-s"} id="bits-c846" aria-haspopup="menu" aria-expanded="false" data-state="closed" type="button"><svg className="size-16 min-w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24"><path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M9.5 4.5c0 1.303-.041 2.19-.087 2.774a1.56 1.56 0 0 1-1.531 1.463c-.24.008-.53.013-.882.013s-.643-.005-.882-.013a1.56 1.56 0 0 1-1.53-1.463 28 28 0 0 1-.074-1.524H1.5a1.25 1.25 0 0 1 0-2.5h3.014c.016-.652.044-1.15.073-1.524A1.56 1.56 0 0 1 6.118.263C6.358.255 6.648.25 7 .25s.643.005.882.013a1.56 1.56 0 0 1 1.53 1.463c.047.584.088 1.47.088 2.774m13 1.25H10.486a51 51 0 0 0 0-2.5H22.5a1.25 1.25 0 1 1 0 2.5m0 7.5h-3.014c-.016.652-.044 1.15-.073 1.524a1.56 1.56 0 0 1-1.531 1.463c-.24.008-.53.013-.882.013s-.643-.005-.882-.013a1.56 1.56 0 0 1-1.53-1.463A36 36 0 0 1 14.5 12c0-1.303.041-2.19.087-2.774a1.56 1.56 0 0 1 1.531-1.463c.24-.008.53-.013.882-.013s.643.005.882.013a1.56 1.56 0 0 1 1.53 1.463c.03.374.058.872.074 1.524H22.5a1.25 1.25 0 0 1 0 2.5m-21-2.5h12.014a52 52 0 0 0 0 2.5H1.5a1.25 1.25 0 0 1 0-2.5m9 8.75q0 .702-.014 1.25H22.5a1.25 1.25 0 0 0 0-2.5H10.486q.014.548.014 1.25m-9 1.25h3.014c.016.652.044 1.15.073 1.524a1.56 1.56 0 0 0 1.531 1.463c.24.008.53.013.882.013s.643-.005.882-.013a1.56 1.56 0 0 0 1.53-1.463c.047-.584.088-1.47.088-2.774 0-1.303-.041-2.19-.087-2.774a1.56 1.56 0 0 0-1.531-1.463c-.24-.008-.53-.013-.882-.013s-.643.005-.882.013a1.56 1.56 0 0 0-1.53 1.463c-.03.374-.058.872-.074 1.524H1.5a1.25 1.25 0 0 0 0 2.5" clipRule="evenodd" /></svg>{" "}<span className="typ-label-medium font-extrabold uppercase"><span className={"\x73r-only \x73m:\x6eot-sr-only"}>Filter</span></span>{" "}<svg className={"size-8 min-w-8 transition-transform duration-300 \x67roup-data-[\x73tate=\x6fpen]/\x70ill:\x2drotate-180"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24"><path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 4.292c-5.102 0-8.225.22-9.978.41-.718.08-1.307.488-1.596 1.087-.29.6-.242 1.317.153 1.927.759 1.175 2.063 3.026 4.244 5.732 2.537 3.148 4.418 4.837 5.563 5.707a2.63 2.63 0 0 0 3.228 0c1.145-.87 3.025-2.56 5.563-5.707 2.182-2.706 3.486-4.558 4.245-5.732.394-.61.442-1.327.152-1.927-.289-.6-.878-1.008-1.596-1.086-1.752-.191-4.875-.411-9.978-.411" clipRule="evenodd" /></svg></button>
                          </div>
                          <div className="ml-auto sm:ml-0">
                            <div className="flex items-center gap-2">
                              <button className={"relative flex h-40 items-center gap-8 pr-14 pl-18 \x72ounded-l-40 \x72ounded-r-2 bg-control-primary text-control-primary-foreground \x65nabled:\x68over:\x62g-control-primary-active \x65nabled:\x68over:\x74ext-control-primary-foreground-active int-hover-scale cursor-pointer focusable transition-all duration-300"} type="button"><span className="size-16"><span className={"absolute \x69nset-y-0 flex items-center transition-[left] duration-500 ease-out left-18"}><svg className="size-16 min-w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24"><path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.068 1.022C5.704.889 8.299.75 12 .75c3.7 0 6.296.139 7.932.272a3.296 3.296 0 0 1 3.046 3.046c.133 1.636.272 4.231.272 7.932 0 3.7-.139 6.296-.272 7.932a3.296 3.296 0 0 1-3.046 3.046c-1.636.133-4.231.272-7.932.272-3.7 0-6.296-.139-7.932-.272a3.296 3.296 0 0 1-3.046-3.046C.889 18.296.75 15.701.75 12c0-3.7.139-6.296.272-7.932a3.296 3.296 0 0 1 3.046-3.046M4.75 7a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0M17 4.75a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5M14.25 12a2.25 2.25 0 1 0-4.5 0 2.25 2.25 0 0 0 4.5 0M17 19.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5M4.75 17a2.25 2.25 0 1 0 4.5 0 2.25 2.25 0 0 0-4.5 0" clipRule="evenodd" /></svg></span></span>{" "}<span className={"typ-label-medium font-extrabold uppercase \x73r-only \x73m:\x6eot-sr-only transition-opacity duration-200"}>Random</span></button>
                              <button className={"relative flex h-40 items-center py-12 pr-14 pl-10 \x72ounded-l-2 \x72ounded-r-40 bg-control-primary \x65nabled:\x68over:\x62g-control-primary-active \x64ata-[\x73tate=\"\x6fpen\"]:\x62g-control-primary-active text-control-primary-foreground \x65nabled:\x68over:\x74ext-control-primary-foreground-active \x64ata-[\x73tate=\"\x6fpen\"]:\x74ext-control-primary-foreground-active cursor-pointer focusable transition-all duration-200 group disabled:cursor-auto int-hover-scale"} id="bits-c847" aria-haspopup="menu" aria-expanded="false" data-state="closed" type="button" aria-label="Random Game Filters">
                                <svg className={"size-16 min-w-16 \x67roup-disabled:\x6fpacity-30"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                  <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M9.5 4.5c0 1.303-.041 2.19-.087 2.774a1.56 1.56 0 0 1-1.531 1.463c-.24.008-.53.013-.882.013s-.643-.005-.882-.013a1.56 1.56 0 0 1-1.53-1.463 28 28 0 0 1-.074-1.524H1.5a1.25 1.25 0 0 1 0-2.5h3.014c.016-.652.044-1.15.073-1.524A1.56 1.56 0 0 1 6.118.263C6.358.255 6.648.25 7 .25s.643.005.882.013a1.56 1.56 0 0 1 1.53 1.463c.047.584.088 1.47.088 2.774m13 1.25H10.486a51 51 0 0 0 0-2.5H22.5a1.25 1.25 0 1 1 0 2.5m0 7.5h-3.014c-.016.652-.044 1.15-.073 1.524a1.56 1.56 0 0 1-1.531 1.463c-.24.008-.53.013-.882.013s-.643-.005-.882-.013a1.56 1.56 0 0 1-1.53-1.463A36 36 0 0 1 14.5 12c0-1.303.041-2.19.087-2.774a1.56 1.56 0 0 1 1.531-1.463c.24-.008.53-.013.882-.013s.643.005.882.013a1.56 1.56 0 0 1 1.53 1.463c.03.374.058.872.074 1.524H22.5a1.25 1.25 0 0 1 0 2.5m-21-2.5h12.014a52 52 0 0 0 0 2.5H1.5a1.25 1.25 0 0 1 0-2.5m9 8.75q0 .702-.014 1.25H22.5a1.25 1.25 0 0 0 0-2.5H10.486q.014.548.014 1.25m-9 1.25h3.014c.016.652.044 1.15.073 1.524a1.56 1.56 0 0 0 1.531 1.463c.24.008.53.013.882.013s.643-.005.882-.013a1.56 1.56 0 0 0 1.53-1.463c.047-.584.088-1.47.088-2.774 0-1.303-.041-2.19-.087-2.774a1.56 1.56 0 0 0-1.531-1.463c-.24-.008-.53-.013-.882-.013s-.643.005-.882.013a1.56 1.56 0 0 0-1.53 1.463c-.03.374-.058.872-.074 1.524H1.5a1.25 1.25 0 0 0 0 2.5" clipRule="evenodd" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="@container/games-grid grid">
                <div className={"grid grid-cols-3 gap-x-8 sm:gap-x-10 @\x6din-[\x3614px]/\x67ames-grid:\x67rid-cols-4 @\x6din-[\x3770px]/\x67ames-grid:\x67rid-cols-5 @\x6din-[\x3926px]/\x67ames-grid:\x67rid-cols-6 @\x6din-[\x31082px]/\x67ames-grid:\x67rid-cols-7 @\x6din-[\x31238px]/\x67ames-grid:\x67rid-cols-8 gap-y-16 sm:gap-y-20"}>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack">
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Santa Paws" href="/casino/play/vlksantapaws">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/71266a11c036a4ff.webp" alt="Santa Paws" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/d6ed110058ee888e.webp" alt="Santa Paws" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack">
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Santa Paws" href="/casino/play/vlksantapaws">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/71266a11c036a4ff.webp" alt="Santa Paws" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/d6ed110058ee888e.webp" alt="Santa Paws" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "20ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Candy Rain 1K" href="/casino/play/duecandyrain1k">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/1dcbd0ae6f3e9eab.webp" alt="Candy Rain 1K" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/561edebe14bbfbe7.webp" alt="Candy Rain 1K" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "20ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Candy Rain 1K" href="/casino/play/duecandyrain1k">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/1dcbd0ae6f3e9eab.webp" alt="Candy Rain 1K" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/561edebe14bbfbe7.webp" alt="Candy Rain 1K" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "40ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Roosters Reloaded" href="/casino/play/msvroostersreloaded">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/008cd439196eba1d.webp" alt="Roosters Reloaded" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/fed5dbe5625773a6.webp" alt="Roosters Reloaded" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "40ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Roosters Reloaded" href="/casino/play/msvroostersreloaded">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/008cd439196eba1d.webp" alt="Roosters Reloaded" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/fed5dbe5625773a6.webp" alt="Roosters Reloaded" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "60ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Wisp Keeper" href="/casino/play/metwispkeeper">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/50c1d03491364da5.webp" alt="Wisp Keeper" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/874a945f6325c2a8.webp" alt="Wisp Keeper" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "60ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Wisp Keeper" href="/casino/play/metwispkeeper">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/50c1d03491364da5.webp" alt="Wisp Keeper" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/874a945f6325c2a8.webp" alt="Wisp Keeper" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "80ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Drac's Stacks" href="/casino/play/msvdracsstacks">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/bc8ef51fb288be79.webp" alt="Drac's Stacks" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/9ced64e369a7b477.webp" alt="Drac's Stacks" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "80ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Drac's Stacks" href="/casino/play/msvdracsstacks">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/bc8ef51fb288be79.webp" alt="Drac's Stacks" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/9ced64e369a7b477.webp" alt="Drac's Stacks" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "100ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Hooked" href="/casino/play/vlkhooked">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/c2efc843289ce077.webp" alt="Hooked" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/f892e54f00486362.webp" alt="Hooked" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "100ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Hooked" href="/casino/play/vlkhooked">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/c2efc843289ce077.webp" alt="Hooked" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/f892e54f00486362.webp" alt="Hooked" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "120ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Gingy House" href="/casino/play/butgingyhouse">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/4a0df11a51936e97.webp" alt="Gingy House" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/a154ab130f12de99.webp" alt="Gingy House" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "120ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Gingy House" href="/casino/play/butgingyhouse">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/4a0df11a51936e97.webp" alt="Gingy House" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/a154ab130f12de99.webp" alt="Gingy House" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "140ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Final Impact" href="/casino/play/bdefinalimpact">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/2f23dd046bdd78cc.webp" alt="Final Impact" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/cac7f96fe23b8397.webp" alt="Final Impact" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "140ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Final Impact" href="/casino/play/bdefinalimpact">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/2f23dd046bdd78cc.webp" alt="Final Impact" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/cac7f96fe23b8397.webp" alt="Final Impact" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "160ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Midas Multiplier" href="/casino/play/vlkmidasmultiplier">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/ccddccd8b1765dcd.webp" alt="Midas Multiplier" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/2177903cf6dc25c9.webp" alt="Midas Multiplier" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "160ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Midas Multiplier" href="/casino/play/vlkmidasmultiplier">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/ccddccd8b1765dcd.webp" alt="Midas Multiplier" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/2177903cf6dc25c9.webp" alt="Midas Multiplier" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "180ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Altar of Souls" href="/casino/play/valaltarofsouls">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/999605b24043d89b.webp" alt="Altar of Souls" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/e6ac3ae935dc8f5a.webp" alt="Altar of Souls" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "180ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Altar of Souls" href="/casino/play/valaltarofsouls">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/999605b24043d89b.webp" alt="Altar of Souls" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/e6ac3ae935dc8f5a.webp" alt="Altar of Souls" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "200ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Hellborn" href="/casino/play/elehellborn">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/a1048730e2ab93be.webp" alt="Hellborn" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/db92faa79f2a22e4.webp" alt="Hellborn" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "200ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Hellborn" href="/casino/play/elehellborn">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/a1048730e2ab93be.webp" alt="Hellborn" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/db92faa79f2a22e4.webp" alt="Hellborn" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "220ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Tome Of Hades" href="/casino/play/vlktomeofhades">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/e3acfe0180f94c9e.webp" alt="Tome Of Hades" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/9fc690962e883287.webp" alt="Tome Of Hades" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "220ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Tome Of Hades" href="/casino/play/vlktomeofhades">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/e3acfe0180f94c9e.webp" alt="Tome Of Hades" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/9fc690962e883287.webp" alt="Tome Of Hades" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "240ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Dawn Bringer" href="/casino/play/metdawnbringer">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/230fc34e6a4f1610.webp" alt="Dawn Bringer" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/9f2e83c51c2f9256.webp" alt="Dawn Bringer" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "240ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Dawn Bringer" href="/casino/play/metdawnbringer">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/230fc34e6a4f1610.webp" alt="Dawn Bringer" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/9f2e83c51c2f9256.webp" alt="Dawn Bringer" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "260ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Midas Squares" href="/casino/play/papmidassquares">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/3178b2cc763c956c.webp" alt="Midas Squares" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/e0fa59418d05a38b.webp" alt="Midas Squares" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "260ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Midas Squares" href="/casino/play/papmidassquares">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/3178b2cc763c956c.webp" alt="Midas Squares" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/e0fa59418d05a38b.webp" alt="Midas Squares" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "280ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Ravens Revenge" href="/casino/play/valravensrevenge">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/a1adeaba8db35f86.webp" alt="Ravens Revenge" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/6af8a6b41850cc79.webp" alt="Ravens Revenge" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "280ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Ravens Revenge" href="/casino/play/valravensrevenge">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/a1adeaba8db35f86.webp" alt="Ravens Revenge" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/6af8a6b41850cc79.webp" alt="Ravens Revenge" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" data-site-import-desktop-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "300ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Book of Death" href="/casino/play/vlkbookofdeath">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/42dbe6c964340bdd.webp" alt="Book of Death" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/0a9f7f4dbd9c7b22.webp" alt="Book of Death" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" style={{ "--site-import-responsive-display": "block" } as CSSProperties} data-site-import-mobile-variant="">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "300ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Book of Death" href="/casino/play/vlkbookofdeath">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/42dbe6c964340bdd.webp" alt="Book of Death" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/0a9f7f4dbd9c7b22.webp" alt="Book of Death" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "320ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Hex Appeal" href="/casino/play/msvhexappeal">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/c819094e4bd84103.webp" alt="Hex Appeal" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/d33eea34efb52604.webp" alt="Hex Appeal" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "340ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Viking Roosh 1000" href="/casino/play/butvikingroosh1000">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/2ddb3bf733c4f043.webp" alt="Viking Roosh 1000" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/7941b3faaa92d637.webp" alt="Viking Roosh 1000" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "360ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Pots of Greed" href="/casino/play/metpotsofgreed">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/1abefb1e075545a4.webp" alt="Pots of Greed" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/a5de277dcd45c69f.webp" alt="Pots of Greed" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "380ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Prison Break" href="/casino/play/butprisonbreak">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/4b02ff8c20a2dd93.webp" alt="Prison Break" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/cfe749eb1d92322d.webp" alt="Prison Break" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "400ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Clown Cove" href="/casino/play/metclowncove">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/e2501f47acb934f5.webp" alt="Clown Cove" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/c57817f0f97c5ef9.webp" alt="Clown Cove" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "420ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Coasters Joyride" href="/casino/play/butcoastersjoyride">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/318d92f111879e73.webp" alt="Coasters Joyride" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/e4768b1a65408f4a.webp" alt="Coasters Joyride" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "440ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Journeys End TitanWays" href="/casino/play/vlkjourneysendtitanways">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/75ea30985a738097.webp" alt="Journeys End TitanWays" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/da08b1570842fb7d.webp" alt="Journeys End TitanWays" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "460ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Rooster's Revenge" href="/casino/play/msvroostersrevenge">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/d2290e1b3a49e436.webp" alt="Rooster's Revenge" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/b4fc929f595297fb.webp" alt="Rooster's Revenge" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "480ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Ghost House" href="/casino/play/msvghosthouse">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/02f43bea3b089e7f.webp" alt="Ghost House" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/aca4c42f345ebf41.webp" alt="Ghost House" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "500ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Coins and Cauldrons" href="/casino/play/metcoinsandcauldrons">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/b5345068eca8dba1.webp" alt="Coins and Cauldrons" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/f909f76b39460817.webp" alt="Coins and Cauldrons" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "520ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Blades of Honour" href="/casino/play/donbladesofhonour">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/92883abd04215afc.webp" alt="Blades of Honour" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/8e4d469ee3a9996d.webp" alt="Blades of Honour" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256">
                    <div className="group/game-tile size-full local-z-stack game-tile-animate" style={{ "--game-tile-animation-delay": "540ms" } as CSSProperties}>
                      <div className="int-hover-elevate">
                        <a className="relative block aspect-188/256 size-full" aria-label="Rooster Returns" href="/casino/play/msvroosterreturns">
                          <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                            <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                              <img className={"size-full \x62lur-lg"} translate="no" aria-hidden="true" src="/site-assets/c49b17186d18e7cf.webp" alt="Rooster Returns" />
                              <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" translate="no" loading="lazy" src="/site-assets/fe7ade4bc7d2137a.webp" alt="Rooster Returns" />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="aspect-188/256" />
                  <div className="aspect-188/256" />
                </div>
              </div>
              <div className="flex justify-center pt-40">
                <button className="tActionButton tActionButton--with-text tActionButton--secondary tActionButton--small min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale" type="button" tabIndex={0} aria-label="View more games">
                  <div className={"tActionButton__container rounded-40 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                    <div className="tActionButton__content flex items-center justify-center">
                      <span className="tActionButton__text whitespace-nowrap uppercase">View more games</span>
                    </div>
                  </div>
                </button>
              </div>
              <div className="mt-[28px] sm:mt-40">
                <div className="mt-[-84px] pt-[84px]" id="games-activities" />
                <div className={"flex flex-col gap-16 \x70age-content-661:\x67ap-20"} role="region" aria-label="Games activities" data-site-import-carousel-root="0">
                  <div className={"flex justify-between gap-16 \x70age-content-661:\x67ap-32"}>
                    <div className="relative w-full local-z-stack" role="menubar">
                      <div className="relative">
                        <div className={isMobile ? "flex gap-6 *:\x73hrink-0 no-scrollbar \x73nap-x \x73nap-mandatory overflow-x-scroll scroll-smooth -my-6 py-6 -ml-6 pl-6" : "flex gap-6 *:\x73hrink-0 no-scrollbar \x73nap-x \x73nap-mandatory overflow-x-scroll scroll-smooth -my-6 py-6 -ml-6 pl-6 -mr-6 pr-6"}>
                          <div className="flex overflow-hidden rounded-40 bg-field-background inline-flex max-w-full mr-4 shrink-0 sm:mr-6" role="radiogroup" aria-orientation="horizontal" tabIndex={-1}>
                            <div className="relative local-z-stack flex min-w-0 items-center gap-2 p-[5px]">
                              <div className="pointer-events-none absolute top-[5px] h-[26px] rounded-24 bg-surface-selected-secondary transition-all duration-300 ease-[ease]" style={{ width: "26px", left: "5px" }} />
                              <button className="relative flex items-center rounded-24 py-10 px-[5px] local-z-1 h-[26px] overflow-hidden max-w-full shrink-0 font-extrabold uppercase transition-all duration-300 ease-[ease] text-foreground-selected-secondary int-hover-scale cursor-pointer focusable" id="bits-c7" data-state="closed" tabIndex={0} type="button" role="radio" aria-checked="true" aria-label="Casino Activity">
                                <span className="flex w-full items-center justify-center overflow-hidden">
                                  <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M13.591.785a2.65 2.65 0 0 0-3.191 0 76 76 0 0 1-2.372 1.712l-.021.015C5.77 4.084 3.443 5.72 1.962 7.747l-.005.006C.84 9.381.474 11.4.961 13.278c.877 3.599 5.034 5.386 8.456 4.237-.348 1.581-.669 3.216-.822 4.463-.106.861.512 1.6 1.367 1.678a22.3 22.3 0 0 0 4.076 0c.855-.079 1.473-.817 1.367-1.678-.153-1.246-.474-2.88-.821-4.46 3.42 1.143 7.57-.645 8.446-4.24.485-1.874.174-3.924-1-5.53-1.482-2.028-3.81-3.664-6.046-5.235l-.021-.016c-.814-.572-1.617-1.136-2.372-1.712" clipRule="evenodd" />
                                  </svg>
                                </span>
                              </button>
                              <button className="relative flex items-center rounded-24 py-10 px-[5px] local-z-1 h-[26px] overflow-hidden max-w-full shrink-0 font-extrabold uppercase transition-all duration-300 ease-[ease] text-foreground-muted-1 int-hover-scale cursor-pointer focusable" id="bits-c8" data-state="closed" tabIndex={0} type="button" role="radio" aria-checked="false" aria-label="Sports Activity">
                                <span className="flex w-full items-center justify-center overflow-hidden">
                                  <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.504 3.283C5.394 1.393 7.993.257 11.037.06a1 1 0 0 0-.039.275V4.45q-.067.032-.133.068a22.5 22.5 0 0 0-2.64 1.71 27 27 0 0 0-2.632 2.23 3 3 0 0 0-.166.176L.942 7.436c.55-1.605 1.418-3.008 2.562-4.153m1.368 7.272L.45 9.375Q.251 10.53.25 11.779c0 3.46 1.167 6.41 3.254 8.496q.334.334.697.637l2.75-3.873a3 3 0 0 1-.068-.135 28 28 0 0 1-1.23-3.195 23.5 23.5 0 0 1-.78-3.154m3.656 7.717L5.853 22.04c1.751.968 3.835 1.49 6.147 1.49 2.287 0 4.352-.51 6.091-1.46l-2.804-3.742-.046.007c-.67.095-1.72.201-3.086.201-1.416 0-2.596-.114-3.339-.21a3 3 0 0 1-.288-.054m8.423-1.058 2.8 3.737a10 10 0 0 0 .745-.676c2.087-2.086 3.254-5.036 3.254-8.496q-.001-1.251-.2-2.406l-4.424 1.181-.009.057a23.5 23.5 0 0 1-.771 3.098 28 28 0 0 1-1.25 3.236 3 3 0 0 1-.145.27m1.62-8.582 4.487-1.198c-.55-1.604-1.418-3.007-2.562-4.15C18.606 1.392 16.006.256 12.96.06q.038.132.038.275V4.45q.068.03.135.067c.596.324 1.518.875 2.64 1.71a27 27 0 0 1 2.633 2.23q.087.085.165.176m-6.75-2.359a.37.37 0 0 1 .357 0c.52.284 1.361.785 2.401 1.558 1.1.818 1.943 1.586 2.436 2.063a.42.42 0 0 1 .131.38 21.5 21.5 0 0 1-.706 2.83 26 26 0 0 1-1.159 3.002.42.42 0 0 1-.322.25c-.586.082-1.542.18-2.804.18-1.312 0-2.405-.106-3.083-.193a.47.47 0 0 1-.372-.275 26 26 0 0 1-1.141-2.964 21.5 21.5 0 0 1-.707-2.83.42.42 0 0 1 .131-.38A25 25 0 0 1 9.42 7.83a20.5 20.5 0 0 1 2.401-1.558" clipRule="evenodd" />
                                  </svg>
                                </span>
                              </button>
                            </div>
                          </div>
                          <button className="px-16 py-12 group h-[34px] rounded-24 flex items-center justify-center gap-6 int-hover-scale transition-all duration-300 cursor-pointer focusable bg-surface-selected-secondary" type="button" aria-label="All bets" aria-current="true" data-active="true" {...({ active: "true", label: "All bets" } as any)}>
                            <div className="my-[-0.5em] grid grid-cols-1 grid-rows-1 place-items-center overflow-hidden py-[0.5em]">
                              <span className={"\x63ol-start-1 \x63ol-end-1 \x72ow-start-1 \x72ow-end-1 typ-label-medium font-extrabold uppercase whitespace-nowrap transition-all duration-300 text-foreground-selected-secondary"}>All bets</span>
                            </div>
                          </button>
                          <button className="px-16 py-12 group h-[34px] rounded-24 flex items-center justify-center gap-6 int-hover-scale transition-all duration-300 cursor-pointer focusable bg-control-primary hover:bg-control-primary-active" type="button" aria-label="High rollers" aria-current="false" {...({ active: "false", label: "High rollers" } as any)}>
                            <div className="my-[-0.5em] grid grid-cols-1 grid-rows-1 place-items-center overflow-hidden py-[0.5em]">
                              <span className={"\x63ol-start-1 \x63ol-end-1 \x72ow-start-1 \x72ow-end-1 typ-label-medium font-extrabold uppercase whitespace-nowrap transition-all duration-300 text-control-primary-foreground \x67roup-hover:\x74ext-control-primary-foreground-active"}>High rollers</span>
                            </div>
                          </button>
                          <button className="px-16 py-12 group h-[34px] rounded-24 flex items-center justify-center gap-6 int-hover-scale transition-all duration-300 cursor-pointer focusable bg-control-primary hover:bg-control-primary-active" type="button" aria-label="Races" aria-current="false" {...({ active: "false", label: "Races" } as any)}>
                            <div className="my-[-0.5em] grid grid-cols-1 grid-rows-1 place-items-center overflow-hidden py-[0.5em]">
                              <span className={"\x63ol-start-1 \x63ol-end-1 \x72ow-start-1 \x72ow-end-1 typ-label-medium font-extrabold uppercase whitespace-nowrap transition-all duration-300 text-control-primary-foreground \x67roup-hover:\x74ext-control-primary-foreground-active"}>Races</span>
                            </div>
                          </button>
                          <button className="px-16 py-12 group h-[34px] rounded-24 flex items-center justify-center gap-6 int-hover-scale transition-all duration-300 cursor-pointer focusable bg-control-primary hover:bg-control-primary-active" type="button" aria-label="Luckiest" aria-current="false" {...({ active: "false", label: "Luckiest" } as any)}>
                            <div className="my-[-0.5em] grid grid-cols-1 grid-rows-1 place-items-center overflow-hidden py-[0.5em]">
                              <span className={"\x63ol-start-1 \x63ol-end-1 \x72ow-start-1 \x72ow-end-1 typ-label-medium font-extrabold uppercase whitespace-nowrap transition-all duration-300 text-control-primary-foreground \x67roup-hover:\x74ext-control-primary-foreground-active"}>Luckiest</span>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-10">
                      <div className={"hidden \x70age-content-661:\x63ontents"}>
                        <button className="px-16 py-12 group h-[34px] rounded-24 flex items-center justify-center gap-6 int-hover-scale transition-all duration-300 cursor-pointer focusable bg-control-primary hover:bg-control-primary-active" id="bits-c9" aria-haspopup="menu" aria-expanded="false" data-state="closed" type="button" aria-label="10" aria-current="false" {...({ label: "10", active: "false" } as any)}>
                          <div className="my-[-0.5em] grid grid-cols-1 grid-rows-1 place-items-center overflow-hidden py-[0.5em]">
                            <span className={"\x63ol-start-1 \x63ol-end-1 \x72ow-start-1 \x72ow-end-1 typ-label-medium font-extrabold uppercase whitespace-nowrap transition-all duration-300 text-control-primary-foreground \x67roup-hover:\x74ext-control-primary-foreground-active"}>10</span>
                          </div>
                          <svg className={"size-8 transition-all duration-300 text-control-primary-foreground \x67roup-hover:\x74ext-control-primary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 4.292c-5.102 0-8.225.22-9.978.41-.718.08-1.307.488-1.596 1.087-.29.6-.242 1.317.153 1.927.759 1.175 2.063 3.026 4.244 5.732 2.537 3.148 4.418 4.837 5.563 5.707a2.63 2.63 0 0 0 3.228 0c1.145-.87 3.025-2.56 5.563-5.707 2.182-2.706 3.486-4.558 4.245-5.732.394-.61.442-1.327.152-1.927-.289-.6-.878-1.008-1.596-1.086-1.752-.191-4.875-.411-9.978-.411" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="relative overflow-hidden flex items-start local-z-stack" style={{ height: "738px" }}>
                    <div className="flex flex-col-reverse gap-2 will-change-transform w-full" style={{ transform: "translateY(0px)" }}>
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                      <div className={"flex h-[72px] max-w-full rounded-20 \x65ven:\x62g-skeleton-foreground"} role="row" />
                    </div>
                    <div className={"absolute -bottom-px left-0 h-[61px] w-full local-z-1 \x62g-linear-0 \x67radient-primary pointer-events-none"} role="presentation" />
                  </div>
                </div>
              </div>
            </main>
            <footer className="@container/page-content mt-56 mb-[100px] bl-content-padding sm:mb-40">
              <div className="flex flex-col items-center justify-start gap-48">
                <div className="relative flex w-full flex-col rounded-32 bg-background-secondary local-z-stack">
                  <div className="absolute top-0 right-0 bg-background-primary"><svg className={"\x66ill-background-secondary \x73m:\x68idden"} width="145" height="96" viewBox="0 0 145 96" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M-4.19629e-06 0L0 96L145 96L145 94C145 77.4315 131.569 64 115 64L62 64C45.4315 64 32 50.5685 32 34L32 30C32 13.4315 18.5685 -8.11657e-07 2 -8.74228e-08L-4.19629e-06 0Z" /></svg> <svg className={"\x66ill-background-secondary \x6dax-sm:\x68idden"} width="163" height="102" viewBox="0 0 163 102" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M-4.45856e-06 0L0 102L163 102L163 100C163 83.4315 149.569 70 133 70L62 70C45.4315 70 32 56.5685 32 40L32 30C32 13.4315 18.5685 -8.11657e-07 2 -8.74228e-08L-4.45856e-06 0Z" /></svg> <svg className="absolute top-18 right-24 h-[22px] w-[65px] text-foreground-primary sm:h-[28px] sm:w-[83px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 20" fill="none"><path className={"\x66ill-current"} d="M20.4266 4.56681H17.2569L16.2408 8.37525H15.9923V0.00105366H9.98967V14.9551H6.00264V9.32658H8.50104V4.56681H6.00264V0.00105366H0V16.1939C0 18.2921 1.72845 20 3.85371 20H8.52313L9.74196 15.4311H9.99046V20H15.9931V10.4719C15.9931 9.85328 16.5035 9.33983 17.1299 9.32736C17.7246 9.32736 18.2777 9.70749 18.2777 10.4711V20H24.2804V8.37291C24.2804 6.27391 22.5519 4.56681 20.4274 4.56681" /><path className={"\x66ill-current"} d="M43.1273 4.56624H37.1246V19.9994H43.1273V4.56624Z" /><path className={"\x66ill-current"} d="M43.1273 0.00102984H37.1247V3.25861H43.1273V0.00102984Z" /><path className={"\x66ill-current"} d="M58.5853 19.999H55.9678C54.2796 19.999 52.8043 18.9308 52.2955 17.3413L52.0273 16.503L51.0948 19.999H48.4718C46.3473 19.999 44.6181 18.2919 44.6181 16.1929V0H50.6207V14.954H52.1085V0H58.1112V14.954H59.9469L58.5853 19.999Z" /><path className={"\x66ill-current"} d="M32.0189 8.3747H31.7704V4.56626H25.7677V19.9995H31.7704V10.4425C31.7704 9.82702 32.2776 9.32681 32.9001 9.32681H35.6375V4.56704H33.0342L32.0181 8.37548L32.0189 8.3747Z" /></svg></div>
                  <div className={"grid w-full grid-cols-2 gap-x-16 gap-y-40 pt-[80px] pr-64 pb-40 pl-40 sm:pt-64 lg:grid-cols-4 lg:gap-32 lg:pt-48 lg:pr-[134px] \x70age-content-840:\x70b-64 \x70age-content-840:\x70l-48"}>
                    <div className="flex flex-col items-start justify-start gap-24 lg:gap-20 local-z-1">
                      <h6 className="typ-heading-medium font-extrabold text-foreground-primary uppercase lg:typ-heading-small lg:mb-4 lg:font-bold">Platform</h6>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/casino" rel="" tabIndex={0}>Casino</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/sports" rel="" tabIndex={0}>Sports</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/casino/providers" rel="" tabIndex={0}>Providers</a>
                    </div>
                    <div className="flex flex-col items-start justify-start gap-24 lg:gap-20 local-z-1">
                      <h6 className="typ-heading-medium font-extrabold text-foreground-primary uppercase lg:typ-heading-small lg:mb-4 lg:font-bold">Offers</h6>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="https://intercom.help/thrill/en/collections/13566255-rewards" rel="noopener noreferrer" tabIndex={0} target="_blank">Rewards</a>
                    </div>
                    <div className="flex flex-col items-start justify-start gap-24 lg:gap-20 local-z-1">
                      <h6 className="typ-heading-medium font-extrabold text-foreground-primary uppercase lg:typ-heading-small lg:mb-4 lg:font-bold">Legal</h6>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/policies/terms-and-conditions" rel="" tabIndex={0}>Terms of Service</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/policies/privacy-policy" rel="" tabIndex={0}>Privacy Policy</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/policies/anti-fraud-policy" rel="" tabIndex={0}>Anti Fraud Policy</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/policies/aml-policy" rel="" tabIndex={0}>AML Policy</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/policies/sports-rules" rel="" tabIndex={0}>Sports Rules</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="https://forms.gle/9AEJf9FiDn3AHypk9" rel="noopener noreferrer" tabIndex={0} target="_blank">Complaint Form</a>
                    </div>
                    <div className="flex flex-col items-start justify-start gap-24 lg:gap-20 local-z-1">
                      <h6 className="typ-heading-medium font-extrabold text-foreground-primary uppercase lg:typ-heading-small lg:mb-4 lg:font-bold">Support</h6>
                      <button className={"typ-paragraph-large cursor-pointer text-start font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium disabled:cursor-auto disabled:opacity-30 \x68yphens-auto"}>Live Support</button>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="https://intercom.help/thrill/en" rel="noopener noreferrer" tabIndex={0} target="_blank">Help Center</a>
                      <a className={"typ-paragraph-large font-regular text-foreground-tertiary lg:typ-label-medium lg:font-medium \x68yphens-auto"} href="/policies/responsible-gambling" rel="" tabIndex={0}>Responsible Gambling</a>
                      <button aria-label="Select Language" id="bits-c848" aria-haspopup="listbox" aria-expanded="false" data-state="closed" type="button">
                        <div className="flex h-40 cursor-pointer items-center gap-8 rounded-12 bg-background-primary px-16 transition-all"><svg className="size-16 shrink-0" xmlns="http://www.w3.org/2000/svg" role="img" width="24" height="24" aria-label="gb" viewBox="0 0 640 480"><path fill="#012169" d="M0 0h640v480H0z" /><path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z" /><path fill="#C8102E" d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z" /><path fill="#FFF" d="M241 0v480h160V0zM0 160v160h640V160z" /><path fill="#C8102E" d="M0 193v96h640v-96zM273 0v480h96V0z" /></svg> <span className="typ-label-medium font-semibold whitespace-nowrap text-foreground-secondary">English</span> <svg className="size-8 text-foreground-primary transition-all" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24"><path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 4.292c-5.102 0-8.225.22-9.978.41-.718.08-1.307.488-1.596 1.087-.29.6-.242 1.317.153 1.927.759 1.175 2.063 3.026 4.244 5.732 2.537 3.148 4.418 4.837 5.563 5.707a2.63 2.63 0 0 0 3.228 0c1.145-.87 3.025-2.56 5.563-5.707 2.182-2.706 3.486-4.558 4.245-5.732.394-.61.442-1.327.152-1.927-.289-.6-.878-1.008-1.596-1.086-1.752-.191-4.875-.411-9.978-.411" clipRule="evenodd" /></svg></div>
                      </button>
                    </div>
                  </div>
                  <div className={"p-20 pt-0 \x70age-content-840:\x70-24 \x70age-content-840:\x70t-0"}>
                    <div className={"flex w-full flex-col items-center items-start justify-between gap-24 rounded-24 bg-background-primary px-24 py-24 \x70age-content-840:\x66lex-row \x70age-content-840:\x69tems-center \x70age-content-840:\x67ap-14 \x70age-content-840:\x70y-20"}>
                      <div className="typ-heading-small shrink-0 font-extrabold text-foreground-primary uppercase">Payments</div>
                      <div className={"flex flex-1 flex-row flex-wrap items-center justify-start gap-10 \x70age-content-840:\x6austify-end \x70age-content-840:\x67ap-14"}>
                        <div className="shrink-0" title="Bitcoin">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 btcicon-1ihnke"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#btcicon-clip0_3118_1953_c12)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M23.189 14.02C23.503 11.924 21.906 10.797 19.724 10.045L20.432 7.205L18.704 6.775L18.014 9.54C17.56 9.426 17.094 9.32 16.629 9.214L17.324 6.431L15.596 6L14.888 8.839C14.512 8.753 14.142 8.669 13.784 8.579L13.786 8.57L11.402 7.975L10.942 9.821C10.942 9.821 12.225 10.115 12.198 10.133C12.898 10.308 13.024 10.771 13.003 11.139L12.197 14.374C12.245 14.386 12.307 14.404 12.377 14.431L12.194 14.386L11.064 18.918C10.978 19.13 10.761 19.449 10.271 19.328C10.289 19.353 9.015 19.015 9.015 19.015L8.157 20.993L10.407 21.554C10.825 21.659 11.235 21.769 11.638 21.872L10.923 24.744L12.65 25.174L13.358 22.334C13.83 22.461 14.288 22.579 14.736 22.691L14.03 25.519L15.758 25.949L16.473 23.083C19.421 23.641 21.637 23.416 22.57 20.75C23.322 18.604 22.533 17.365 20.982 16.558C22.112 16.298 22.962 15.555 23.189 14.02ZM19.239 19.558C18.706 21.705 15.091 20.544 13.919 20.253L14.869 16.448C16.041 16.741 19.798 17.32 19.239 19.558ZM19.774 13.989C19.287 15.942 16.279 14.949 15.304 14.706L16.164 11.256C17.139 11.499 20.282 11.952 19.774 13.989Z" />
                            </g>
                            <defs>
                              <clipPath id="btcicon-clip0_3118_1953_c12">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Ethereum">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 ethicon-1ymj13"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#ethicon-clip0_3118_1961_c13)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M16.498 4V12.87L23.995 16.22L16.498 4Z" />
                              <path style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} d="M16.498 4L9 16.22L16.498 12.87V4Z" />
                              <path style={{ fill: "var(--color-fill-4)", opacity: "var(--opacity-fill-4)" }} d="M16.498 21.968V27.995L24 17.616L16.498 21.968Z" />
                              <path style={{ fill: "var(--color-fill-5)", opacity: "var(--opacity-fill-5)" }} d="M16.498 27.995V21.967L9 17.616L16.498 27.995Z" />
                              <path style={{ fill: "var(--color-fill-6)", opacity: "var(--opacity-fill-6)" }} d="M16.498 20.573L23.995 16.22L16.498 12.872V20.573Z" />
                              <path style={{ fill: "var(--color-fill-7)", opacity: "var(--opacity-fill-7)" }} d="M9 16.22L16.498 20.573V12.872L9 16.22Z" />
                            </g>
                            <defs>
                              <clipPath id="ethicon-clip0_3118_1961_c13">
                                <rect style={{ fill: "var(--color-fill-8)", opacity: "var(--opacity-fill-8)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Litecoin">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 ltcicon-1khdk3"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#ltcicon-clip0_3118_2005_c14)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} fillRule="evenodd" clipRule="evenodd" d="M10.427 19.214L9 19.768L9.688 17.009L11.132 16.429L13.213 8H18.342L16.823 14.196L18.233 13.625L17.553 16.375L16.126 16.946L15.278 20.429H23L22.127 24H9.252L10.427 19.214Z" />
                            </g>
                            <defs>
                              <clipPath id="ltcicon-clip0_3118_2005_c14">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Tether">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 usdticon-dqb1mg"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#usdticon-clip0_3118_1989_c15)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} fillRule="evenodd" clipRule="evenodd" d="M17.922 17.383V17.381C17.812 17.389 17.245 17.423 15.98 17.423C14.97 17.423 14.259 17.393 14.009 17.381V17.384C10.121 17.213 7.219 16.536 7.219 15.726C7.219 14.917 10.121 14.24 14.009 14.066V16.71C14.263 16.728 14.991 16.771 15.997 16.771C17.204 16.771 17.809 16.721 17.922 16.711V14.068C21.802 14.241 24.697 14.918 24.697 15.726C24.697 16.536 21.802 17.211 17.922 17.383ZM17.922 13.793V11.427H23.336V7.819H8.595V11.427H14.009V13.792C9.609 13.994 6.3 14.866 6.3 15.91C6.3 16.954 9.609 17.825 14.009 18.028V25.61H17.922V18.026C22.315 17.824 25.616 16.953 25.616 15.91C25.616 14.867 22.315 13.996 17.922 13.793Z" />
                            </g>
                            <defs>
                              <clipPath id="usdticon-clip0_3118_1989_c15">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Dogecoin">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 dogeicon-15owlt"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#dogeicon-clip0_3118_2021_c16)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} fillRule="evenodd" clipRule="evenodd" d="M13.248 14.61H17.562V16.896H13.248V21.714H15.969C17.046 21.714 17.927 21.569 18.613 21.277C19.299 20.986 19.837 20.583 20.228 20.067C20.6279 19.5304 20.9001 18.9097 21.024 18.252C21.1685 17.5102 21.2388 16.7558 21.234 16C21.2388 15.2442 21.1685 14.4898 21.024 13.748C20.9003 13.0903 20.628 12.4695 20.228 11.933C19.837 11.417 19.298 11.014 18.613 10.723C17.927 10.431 17.046 10.286 15.969 10.286H13.248V14.611V14.61ZM10.482 16.896H9V14.611H10.482V8H17.031C18.241 8 19.288 8.21 20.173 8.627C21.058 9.046 21.78 9.617 22.341 10.342C22.901 11.066 23.318 11.914 23.591 12.885C23.864 13.856 24 14.895 24 16C24.0069 17.0522 23.8689 18.1004 23.59 19.115C23.318 20.085 22.901 20.934 22.34 21.658C21.78 22.383 21.058 22.954 20.173 23.373C19.288 23.791 18.24 24 17.031 24H10.482V16.896Z" />
                            </g>
                            <defs>
                              <clipPath id="dogeicon-clip0_3118_2021_c16">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Bitcoin Cash">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 bchicon-1ia49j"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#bchicon-clip0_3118_2103_c17)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M21.207 10.534C20.431 8.56199 18.485 8.38399 16.219 8.82399L15.412 6.01099L13.7 6.50199L14.486 9.24199C14.036 9.36999 13.578 9.51199 13.123 9.65199L12.333 6.89399L10.622 7.38399L11.427 10.197C11.059 10.311 10.697 10.423 10.342 10.525L10.339 10.515L7.977 11.192L8.502 13.022C8.502 13.022 9.76 12.634 9.745 12.664C10.439 12.465 10.78 12.803 10.945 13.132L11.865 16.336C11.912 16.323 11.975 16.307 12.049 16.296L11.868 16.348L13.155 20.838C13.187 21.065 13.159 21.45 12.675 21.59C12.702 21.603 11.429 21.946 11.429 21.946L11.676 24.089L13.904 23.449C14.319 23.332 14.729 23.222 15.13 23.109L15.947 25.954L17.657 25.464L16.85 22.649C17.3087 22.5273 17.7661 22.4006 18.222 22.269L19.024 25.072L20.737 24.581L19.923 21.741C22.754 20.75 24.561 19.447 24.036 16.671C23.614 14.437 22.312 13.759 20.565 13.835C21.413 13.045 21.778 11.976 21.207 10.534ZM20.557 17.304C21.167 19.431 17.457 20.233 16.297 20.567L15.216 16.797C16.376 16.464 19.92 15.087 20.556 17.305L20.557 17.304ZM18.235 12.214C18.789 14.149 15.688 14.794 14.721 15.071L13.741 11.652C14.707 11.375 17.656 10.197 18.235 12.215V12.214Z" />
                            </g>
                            <defs>
                              <clipPath id="bchicon-clip0_3118_2103_c17">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="XRP">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 xrpicon-16j2ou"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#xrpicon-clip0_3118_1981_c18)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M23.07 8H25.96L19.945 13.957C18.8934 14.9931 17.4763 15.5739 16 15.5739C14.5237 15.5739 13.1066 14.9931 12.055 13.957L6.035 8H8.93L13.5 12.523C14.1655 13.1799 15.0629 13.5482 15.998 13.5482C16.9331 13.5482 17.8305 13.1799 18.496 12.523L23.07 8ZM8.895 24.563H6L12.055 18.57C13.1066 17.5339 14.5237 16.9531 16 16.9531C17.4763 16.9531 18.8934 17.5339 19.945 18.57L26 24.562H23.105L18.5 20C17.8345 19.3431 16.9371 18.9748 16.002 18.9748C15.0669 18.9748 14.1695 19.3431 13.504 20L8.894 24.563H8.895Z" />
                            </g>
                            <defs>
                              <clipPath id="xrpicon-clip0_3118_1981_c18">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="TRON">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 trxicon-1pdvia"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#trxicon-clip0_3118_2075_c19)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M21.932 9.913L7.5 7.257L15.095 26.369L25.678 13.475L21.932 9.913ZM21.7 11.083L23.908 13.182L17.87 14.275L21.7 11.083ZM16.558 14.056L10.194 8.778L20.596 10.692L16.558 14.056ZM16.105 14.99L15.067 23.57L9.472 9.487L16.105 14.99ZM17.065 15.445L23.752 14.235L16.082 23.578L17.065 15.445Z" />
                            </g>
                            <defs>
                              <clipPath id="trxicon-clip0_3118_2075_c19">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Binance Coin">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 bnbicon-1faf05"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#bnbicon-clip0_3118_1997_c20)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M12.116 14.404L16 10.52L19.886 14.406L22.146 12.146L16 6L9.856 12.144L12.116 14.404ZM6 16L8.26 13.74L10.52 16L8.26 18.26L6 16ZM12.116 17.596L16 21.48L19.886 17.594L22.146 19.853L16 26L9.856 19.856L9.853 19.853L12.116 17.596ZM21.48 16L23.74 13.74L26 16L23.74 18.26L21.48 16ZM18.292 15.998H18.294V16L16 18.294L13.709 16.004L13.705 16L13.709 15.997L14.11 15.595L14.305 15.4L16 13.706L18.293 15.999L18.292 15.998Z" />
                            </g>
                            <defs>
                              <clipPath id="bnbicon-clip0_3118_1997_c20">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="USD Coin">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 usdcicon-pkuwpw"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#usdcicon-clip0_3118_2043_c21)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M20.022 18.124C20.022 16 18.742 15.272 16.182 14.968C14.354 14.725 13.989 14.24 13.989 13.39C13.989 12.54 14.599 11.994 15.817 11.994C16.914 11.994 17.524 12.358 17.828 13.269C17.8597 13.3571 17.9176 13.4334 17.9939 13.4875C18.0703 13.5417 18.1614 13.5712 18.255 13.572H19.23C19.2863 13.5735 19.3423 13.5636 19.3947 13.5428C19.4471 13.5219 19.4946 13.4907 19.5346 13.451C19.5745 13.4113 19.6059 13.3638 19.627 13.3116C19.648 13.2593 19.6582 13.2033 19.657 13.147V13.087C19.5378 12.4279 19.2044 11.8266 18.7083 11.3765C18.2123 10.9264 17.5815 10.6527 16.914 10.598V9.142C16.914 8.899 16.731 8.717 16.427 8.656H15.512C15.269 8.656 15.086 8.838 15.025 9.142V10.538C13.196 10.78 12.039 11.994 12.039 13.512C12.039 15.514 13.257 16.303 15.817 16.607C17.524 16.91 18.072 17.275 18.072 18.246C18.072 19.216 17.219 19.884 16.061 19.884C14.476 19.884 13.928 19.217 13.745 18.306C13.685 18.064 13.501 17.942 13.318 17.942H12.282C12.2258 17.9406 12.1698 17.9507 12.1176 17.9715C12.0654 17.9924 12.0179 18.0236 11.9781 18.0634C11.9383 18.1031 11.9069 18.1505 11.8859 18.2027C11.865 18.2549 11.8548 18.3108 11.856 18.367V18.427C12.099 19.945 13.075 21.037 15.086 21.341V22.798C15.086 23.04 15.269 23.223 15.573 23.283H16.488C16.731 23.283 16.914 23.101 16.975 22.798V21.34C18.804 21.037 20.022 19.762 20.022 18.123V18.124Z" />
                              <path style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} d="M12.892 24.497C8.138 22.797 5.7 17.517 7.468 12.844C8.382 10.294 10.393 8.353 12.892 7.442C13.136 7.321 13.257 7.139 13.257 6.835V5.985C13.257 5.743 13.136 5.561 12.892 5.5C12.831 5.5 12.709 5.5 12.648 5.56C11.2764 5.98832 10.0031 6.68373 8.90142 7.60617C7.79971 8.52862 6.89135 9.65988 6.22865 10.9348C5.56594 12.2098 5.16197 13.6032 5.04001 15.0349C4.91805 16.4666 5.08049 17.9083 5.518 19.277C6.614 22.677 9.235 25.287 12.648 26.379C12.892 26.5 13.136 26.379 13.196 26.136C13.257 26.076 13.257 26.014 13.257 25.893V25.043C13.257 24.861 13.075 24.619 12.892 24.497ZM19.352 5.561C19.108 5.439 18.864 5.561 18.804 5.803C18.743 5.864 18.743 5.925 18.743 6.046V6.896C18.743 7.139 18.925 7.381 19.108 7.503C23.862 9.203 26.3 14.483 24.532 19.156C23.618 21.706 21.607 23.647 19.108 24.558C18.864 24.679 18.743 24.861 18.743 25.165V26.015C18.743 26.257 18.864 26.439 19.108 26.5C19.169 26.5 19.291 26.5 19.352 26.44C20.7236 26.0117 21.9969 25.3163 23.0986 24.3938C24.2003 23.4714 25.1086 22.3401 25.7714 21.0652C26.4341 19.7902 26.838 18.3968 26.96 16.9651C27.082 15.5334 26.9195 14.0917 26.482 12.723C25.386 9.263 22.704 6.653 19.352 5.561Z" />
                            </g>
                            <defs>
                              <clipPath id="usdcicon-clip0_3118_2043_c21">
                                <rect style={{ fill: "var(--color-fill-4)", opacity: "var(--opacity-fill-4)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Dai">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 daiicon-40lavt"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#daiicon-clip0_3118_2029_c22)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} fillRule="evenodd" clipRule="evenodd" d="M9.277 8H15.829C19.814 8 22.835 10.116 23.959 13.194H26V15.055H24.389C24.42 15.349 24.436 15.649 24.436 15.953V15.999C24.436 16.341 24.416 16.679 24.376 17.009H26V18.869H23.92C22.767 21.905 19.77 24 15.83 24H9.277V18.869H7V17.009H9.277V15.055H7V13.195H9.277V8ZM11.108 18.869V22.331H15.828C18.742 22.331 20.906 20.944 21.913 18.869H11.108ZM22.474 17.009H11.108V15.055H22.478C22.519 15.362 22.541 15.677 22.541 15.999V16.044C22.541 16.373 22.518 16.694 22.474 17.008V17.009ZM15.83 9.665C18.756 9.665 20.927 11.089 21.928 13.193H11.108V9.666H15.828L15.83 9.665Z" />
                            </g>
                            <defs>
                              <clipPath id="daiicon-clip0_3118_2029_c22">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Chainlink">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 linkicon-1v71op"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#linkicon-clip0_3118_2083_c23)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M16 6L14.201 7.055L9.3 9.945L7.5 11V21L9.299 22.055L14.246 24.945L16.045 26L17.844 24.945L22.701 22.055L24.5 21V11L22.701 9.945L17.799 7.055L16 6ZM11.098 18.89V13.11L16 10.22L20.902 13.11V18.89L16 21.78L11.098 18.89Z" />
                            </g>
                            <defs>
                              <clipPath id="linkicon-clip0_3118_2083_c23">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Shiba Inu">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 shibicon-1ewsaq"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#shibicon-clip0_3118_2111_c24)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M23.4304 2.81525C22.5976 3.63867 21.8346 4.53112 21.1564 5.48274L20.942 5.41371C19.7053 5.01432 18.4237 4.76779 17.1321 4.68397C16.7431 4.65439 15.292 4.65439 14.8182 4.68397C13.387 4.77765 12.29 4.98967 11.0433 5.41864C10.9934 5.43836 10.9485 5.45315 10.9036 5.46794C10.2005 4.52126 9.41759 3.63374 8.55488 2.82018C12.6939 0.724648 17.536 0.473184 21.8695 2.12496C22.3333 2.29753 22.7871 2.49969 23.2309 2.71664L23.4304 2.81525Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M31.1499 21.5173C30.5215 23.2874 29.579 24.9293 28.3573 26.3592C27.694 27.1284 26.961 27.8334 26.1731 28.4744C24.328 29.9438 22.1737 30.994 19.8748 31.5462C17.3316 32.1527 14.6786 32.1527 12.1354 31.5462C9.83148 30.994 7.6822 29.9438 5.8371 28.4744C5.04919 27.8334 4.31613 27.1284 3.6529 26.3592C0.137235 22.2519 -0.929931 16.6112 0.860314 11.5277C1.19941 10.586 1.62329 9.67874 2.13194 8.81587C2.36631 8.42142 2.65555 7.97766 2.79518 7.79523C3.27391 9.83159 3.86234 11.6214 4.08176 12.2673C4.0668 12.3019 4.04685 12.3413 4.0269 12.3758C2.86499 14.7031 2.23666 16.9465 2.08706 19.333C2.08706 19.3626 2.08207 19.3971 2.08207 19.4267C2.04217 20.1416 2.06212 20.4818 2.1818 20.9305C2.55581 22.3358 3.70775 23.884 5.51296 25.4026C8.4701 27.8877 12.4795 29.6824 15.5164 29.8895C18.683 30.1015 23.3556 28.2723 26.4673 25.5998C26.956 25.1709 27.4148 24.7173 27.8436 24.2341C28.1528 23.879 28.6116 23.2676 28.5767 23.2676C28.5667 23.2676 28.5767 23.2578 28.5966 23.2479C28.6116 23.2381 28.6266 23.2233 28.6166 23.2134C28.6116 23.2085 28.6216 23.1937 28.6365 23.1888C28.6515 23.1838 28.6615 23.174 28.6565 23.1641C28.6515 23.1542 28.6565 23.1444 28.6764 23.1394C28.6914 23.1345 28.6964 23.1197 28.6914 23.1099C28.6864 23.1 28.6914 23.0901 28.7014 23.0901C28.7113 23.0901 28.7213 23.0753 28.7213 23.0655C28.7213 23.0556 28.7313 23.0408 28.7413 23.0408C28.7512 23.0408 28.7612 23.031 28.7612 23.0211C28.7762 22.9817 28.8011 22.9422 28.826 22.9077C28.9008 22.7943 29.2 22.2667 29.2399 22.178C29.5242 21.5419 29.7037 20.9749 29.7885 20.4079C29.8284 20.1367 29.8533 19.6387 29.8334 19.5203C29.8284 19.5006 29.8284 19.4661 29.8234 19.4119C29.8134 19.3133 29.8084 19.1653 29.7984 19.0174C29.7885 18.7955 29.7685 18.4849 29.7536 18.3321C29.5391 16.0935 28.9607 14.2643 27.8636 12.3265C27.8187 12.2525 27.7788 12.1786 27.7539 12.1194C27.7439 12.1046 27.7389 12.0898 27.7339 12.08C27.8885 11.6214 28.5218 9.70339 29.0255 7.50925L29.0355 7.51911L29.1103 7.61772C29.2399 7.7903 29.584 8.30308 29.7386 8.54962C30.4417 9.68367 30.9903 10.9015 31.3792 12.1737C32.2818 15.2356 32.207 18.4997 31.1499 21.5173Z" />
                              <path style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} d="M24.677 15.6251C24.6621 15.704 24.4277 15.9407 24.1933 16.1132C23.5052 16.6112 22.2734 17.0747 21.0218 17.2966C20.3087 17.4248 19.5955 17.4445 19.3811 17.341C19.2415 17.2719 19.2215 17.2177 19.2714 17.0402C19.3761 16.6704 19.7152 16.2661 20.2438 15.8864C20.5131 15.6941 21.6052 15.0383 22.1139 14.7622C22.9516 14.3086 23.6298 14.0374 24.0886 13.9733C24.2332 13.9536 24.4078 13.9487 24.4626 13.9733C24.5524 14.0078 24.6521 14.2692 24.692 14.5847C24.712 14.7524 24.702 15.492 24.677 15.6251Z" />
                              <path style={{ fill: "var(--color-fill-4)", opacity: "var(--opacity-fill-4)" }} d="M12.9283 17.2572C12.8983 17.3163 12.7487 17.3804 12.5792 17.4051C12.4096 17.4297 11.891 17.4149 11.5968 17.3804C10.5396 17.2424 9.41758 16.9219 8.59976 16.5274C8.14098 16.3055 7.81185 16.0837 7.5675 15.8421L7.42787 15.6991L7.41291 15.5117C7.38797 15.1863 7.39296 14.6735 7.43286 14.4911C7.45779 14.3382 7.51264 14.1903 7.58744 14.0571C7.62734 14.0078 7.62734 14.0078 7.80686 14.0078C8.02628 14.0078 8.21079 14.0424 8.50999 14.136C9.12336 14.3234 10.0359 14.777 11.148 15.4377C12.0655 15.9801 12.4096 16.2464 12.6739 16.6112C12.8535 16.838 12.9731 17.1585 12.9283 17.2572Z" />
                              <path style={{ fill: "var(--color-fill-5)", opacity: "var(--opacity-fill-5)" }} d="M19.9895 24.1206C19.9895 24.1354 19.9297 24.3721 19.8549 24.6532C19.7801 24.9342 19.7202 25.161 19.7202 25.1709C19.6654 25.1758 19.6155 25.1807 19.5606 25.1758H19.4011L19.1816 25.6886C19.062 25.9696 18.9523 26.231 18.9373 26.2704L18.9074 26.3394L18.8027 26.1718L18.6979 26.0042V24.6384L18.658 24.6482C18.5733 24.668 17.9699 24.7468 17.7056 24.7715C16.6135 24.88 15.5164 24.8553 14.4293 24.7025C14.2547 24.6778 14.1051 24.6581 14.1001 24.663C14.0952 24.6679 14.1001 24.9835 14.1101 25.373L14.1251 26.0732L14.0403 26.2014C13.9954 26.2704 13.9505 26.3296 13.9505 26.3345C13.9356 26.3493 13.8857 26.2704 13.771 26.0436C13.6464 25.8069 13.5566 25.5555 13.4918 25.2941L13.4569 25.1512L13.3023 25.161L13.1477 25.1758L13.1078 24.9934C13.0878 24.8948 13.0629 24.7419 13.0529 24.6581L13.038 24.5003L12.9083 24.3869C12.8335 24.3228 12.7587 24.2587 12.7438 24.2488C12.7188 24.2291 12.7088 24.1946 12.7088 24.165V24.1059L13.3322 24.1108L13.9555 24.1157L13.9755 24.1798L13.9954 24.2439L14.2099 24.2538C14.3295 24.2587 14.7085 24.2686 15.0476 24.2784L15.671 24.2932L15.8306 24.0467L15.9951 23.8002H16.2046L16.1996 23.2874L16.1946 22.7746L15.9203 22.6562C15.0377 22.2716 14.519 21.8328 14.3245 21.3003C14.2847 21.1918 14.2847 21.1524 14.2747 20.6593C14.2697 20.1712 14.2697 20.1268 14.3046 20.0183C14.3744 19.7718 14.5689 19.5795 14.8182 19.5154C14.903 19.4908 15.1274 19.4908 16.3043 19.4908L17.6906 19.4957L17.8452 19.5696C18.0297 19.6584 18.1145 19.7225 18.2192 19.8606C18.3389 20.0183 18.3738 20.1416 18.3738 20.4424C18.3738 20.8713 18.3439 21.2411 18.299 21.3891C18.2342 21.5912 18.1344 21.7835 18.0098 21.9561C17.7604 22.2716 17.3066 22.5872 16.8927 22.7302L16.773 22.7746L16.778 23.2923L16.783 23.81L16.8927 23.8199L17.0024 23.8297L17.152 24.0516L17.2967 24.2735H17.9649C18.3339 24.2735 18.658 24.2784 18.688 24.2834C18.7378 24.2932 18.7478 24.2883 18.7977 24.2045L18.8575 24.1157H19.431C19.8598 24.096 19.9895 24.1059 19.9895 24.1206Z" />
                              <path style={{ fill: "var(--color-fill-6)", opacity: "var(--opacity-fill-6)" }} d="M17.3565 25.5357C17.2617 25.59 17.1969 25.6146 17.182 25.6048C17.167 25.5998 17.0972 25.5407 17.0224 25.4864L16.8877 25.378L16.7481 25.5259C16.4439 25.8513 16.4339 25.8661 16.3442 25.871C16.2046 25.8858 16.1746 25.8612 16.0051 25.6097C15.9153 25.4815 15.8455 25.373 15.8455 25.373C15.8455 25.373 15.7807 25.3632 15.7059 25.3582L15.5663 25.3434L15.5014 25.4766L15.4366 25.6097L15.3219 25.5752C15.2321 25.5456 15.1424 25.5111 15.0576 25.4716L14.908 25.3977V25.1166L16.2345 25.1216L17.561 25.1265L17.5659 25.2596C17.5709 25.4174 17.5759 25.4125 17.3565 25.5357Z" />
                              <path style={{ fill: "var(--color-fill-7)", opacity: "var(--opacity-fill-7)" }} d="M29.8234 19.5204C29.8184 19.5006 29.8184 19.4661 29.8134 19.4119C28.6166 19.2837 25.2007 19.2048 22.0291 21.7934C22.0291 21.7934 21.0068 17.1586 16.2195 17.1586C11.4322 17.1586 9.65695 21.7934 9.65695 21.7934C6.97407 18.9385 3.38361 19.1456 2.08706 19.333C2.08706 19.3626 2.08207 19.3971 2.08207 19.4267C2.04217 20.1416 2.06212 20.4818 2.1818 20.9305C2.55581 22.3358 3.70775 23.884 5.51296 25.4026C8.4701 27.8877 12.4794 29.6825 15.5164 29.8895C18.683 30.1016 23.3556 28.2723 26.4673 25.5999C26.956 25.1709 27.4148 24.7173 27.8436 24.2341C28.1528 23.8791 28.6116 23.2677 28.5767 23.2677C28.5667 23.2677 28.5767 23.2578 28.5966 23.2479C28.6116 23.2381 28.6266 23.2233 28.6166 23.2134C28.6116 23.2085 28.6216 23.1937 28.6365 23.1888C28.6515 23.1838 28.6615 23.174 28.6565 23.1641C28.6515 23.1543 28.6565 23.1444 28.6764 23.1395C28.6914 23.1345 28.6964 23.1197 28.6914 23.1099C28.6864 23.1 28.6914 23.0902 28.7014 23.0902C28.7113 23.0902 28.7213 23.0754 28.7213 23.0655C28.7213 23.0556 28.7313 23.0408 28.7413 23.0408C28.7512 23.0408 28.7612 23.031 28.7612 23.0211C28.7762 22.9817 28.8011 22.9422 28.826 22.9077C28.9008 22.7943 29.2 22.2667 29.2399 22.178C29.5242 21.5419 29.7037 20.9749 29.7885 20.4079C29.8184 20.1367 29.8433 19.6387 29.8234 19.5204ZM17.3565 25.5358C17.2617 25.59 17.1969 25.6147 17.182 25.6048C17.167 25.5999 17.0972 25.5407 17.0224 25.4865L16.8877 25.378L16.7481 25.5259C16.4439 25.8513 16.4339 25.8661 16.3442 25.8711C16.2046 25.8858 16.1746 25.8612 16.0051 25.6097C15.9153 25.4815 15.8455 25.3731 15.8455 25.3731C15.8455 25.3731 15.7807 25.3632 15.7059 25.3583L15.5662 25.3435L15.5014 25.4766L15.4366 25.6097L15.3219 25.5752C15.2321 25.5456 15.1424 25.5111 15.0576 25.4717L14.908 25.3977V25.1167L16.2345 25.1216L17.561 25.1265L17.5659 25.2596C17.5709 25.4174 17.5759 25.4125 17.3565 25.5358ZM19.8499 24.6482C19.7751 24.9293 19.7152 25.1561 19.7152 25.166C19.6604 25.1709 19.6105 25.1758 19.5557 25.1709H19.3961L19.1816 25.6886C19.062 25.9697 18.9523 26.231 18.9373 26.2704L18.9074 26.3395L18.8027 26.1718L18.6979 26.0042V24.6384L18.658 24.6482C18.5733 24.668 17.9699 24.7469 17.7056 24.7715C16.6135 24.88 15.5164 24.8553 14.4293 24.7025C14.2547 24.6778 14.1051 24.6581 14.1001 24.663C14.0952 24.668 14.1001 24.9835 14.1101 25.3731L14.1251 26.0732L14.0403 26.2014C13.9954 26.2704 13.9505 26.3296 13.9505 26.3345C13.9356 26.3493 13.8857 26.2704 13.771 26.0436C13.6463 25.807 13.5566 25.5555 13.4918 25.2942L13.4569 25.1512L13.3023 25.161L13.1477 25.1758L13.1078 24.9934C13.0878 24.8948 13.0629 24.7419 13.0529 24.6581L13.038 24.5003L12.9083 24.3869C12.8335 24.3228 12.7587 24.2587 12.7437 24.2489C12.7188 24.2291 12.7088 24.1946 12.7088 24.165V24.1059L13.3322 24.1108L13.9555 24.1157L13.9755 24.1798L13.9954 24.2439L14.2099 24.2538C14.3295 24.2587 14.7085 24.2686 15.0476 24.2784L15.671 24.2932L15.8305 24.0467L15.9951 23.8002H16.2046L16.1996 23.2874L16.1946 22.7746L15.9203 22.6563C15.0377 22.2717 14.519 21.8328 14.3245 21.3003C14.2847 21.1919 14.2847 21.1524 14.2747 20.6593C14.2697 20.1712 14.2697 20.1268 14.3046 20.0184C14.3744 19.7718 14.5689 19.5795 14.8182 19.5154C14.903 19.4908 15.1274 19.4908 16.3043 19.4908L17.6906 19.4957L17.8452 19.5697C18.0297 19.6584 18.1145 19.7225 18.2192 19.8606C18.3389 20.0184 18.3738 20.1416 18.3738 20.4424C18.3738 20.8714 18.3439 21.2412 18.299 21.3891C18.2342 21.5912 18.1344 21.7835 18.0098 21.9561C17.7604 22.2717 17.3066 22.5872 16.8927 22.7302L16.773 22.7746L16.778 23.2923L16.783 23.81L16.8927 23.8199L17.0024 23.8298L17.152 24.0516L17.2966 24.2735H17.9649C18.3339 24.2735 18.658 24.2784 18.688 24.2834C18.7378 24.2932 18.7478 24.2883 18.7977 24.2045L18.8575 24.1157H19.431C19.8748 24.1157 20.0045 24.1207 20.0045 24.1355C19.9895 24.1305 19.9247 24.3721 19.8499 24.6482Z" />
                              <path style={{ fill: "var(--color-fill-8)", opacity: "var(--opacity-fill-8)" }} d="M29.7835 19.0174C29.7735 18.7955 29.7536 18.4849 29.7386 18.332C29.5242 16.0935 28.9457 14.2642 27.8486 12.3265C27.8037 12.2525 27.7638 12.1786 27.7389 12.1194C27.7289 12.1046 27.724 12.0898 27.719 12.08C27.8736 11.6214 28.5069 9.70337 29.0105 7.50923C29.6937 4.53111 30.1276 1.05006 28.8011 0.00476177C28.8011 0.00476177 26.5072 -0.162881 23.4354 2.81524C22.6026 3.63866 21.8396 4.53111 21.1614 5.48273L20.947 5.4137C19.7102 5.01431 18.4286 4.76778 17.1371 4.68396C16.7481 4.65438 15.297 4.65438 14.8232 4.68396C13.392 4.77764 12.2949 4.98966 11.0483 5.41863C10.9984 5.43835 10.9535 5.45314 10.9086 5.46794C10.2055 4.52125 9.42257 3.63373 8.55986 2.82017C5.36335 -0.172742 2.98467 -0.000169195 2.98467 -0.000169195C1.57841 1.07965 2.05714 4.71847 2.7852 7.79521C3.26393 9.83157 3.85237 11.6214 4.07178 12.2673C4.05682 12.3018 4.03688 12.3413 4.01693 12.3758C2.85502 14.7031 2.22668 16.9465 2.07708 19.333C3.37862 19.1456 6.9641 18.9336 9.65196 21.7934C9.65196 21.7934 11.4272 17.1585 16.2145 17.1585C21.0018 17.1585 22.0241 21.7934 22.0241 21.7934C25.1957 19.2048 28.6116 19.2886 29.8084 19.4118C29.8034 19.3132 29.7935 19.1653 29.7835 19.0174ZM5.01428 10.4085C5.01428 10.4085 3.14923 5.79829 3.62796 3.16532C3.70775 2.72156 3.85735 2.33203 4.09173 2.03619C4.09173 2.03619 6.20611 2.24328 9.61705 5.99059C9.61705 5.99059 8.96878 6.30122 8.10108 6.96193C8.10108 6.96193 8.09609 6.96686 8.09111 6.96686C7.14861 7.6818 5.94182 8.81586 5.01428 10.4085ZM12.9283 17.2572C12.8983 17.3163 12.7487 17.3804 12.5792 17.4051C12.4096 17.4297 11.891 17.4149 11.5968 17.3804C10.5396 17.2424 9.41759 16.9219 8.59976 16.5274C8.14098 16.3055 7.81185 16.0837 7.5675 15.842L7.42787 15.6991L7.41291 15.5117C7.38797 15.1863 7.39296 14.6735 7.43286 14.491C7.45779 14.3382 7.51264 14.1903 7.58744 14.0571C7.62734 14.0078 7.62734 14.0078 7.80686 14.0078C8.02628 14.0078 8.21079 14.0424 8.50999 14.136C9.12336 14.3234 10.0359 14.777 11.148 15.4377C12.0656 15.9801 12.4096 16.2464 12.6739 16.6112C12.8535 16.838 12.9731 17.1585 12.9283 17.2572ZM24.677 15.6251C24.6621 15.704 24.4277 15.9407 24.1933 16.1132C23.5052 16.6112 22.2734 17.0747 21.0218 17.2966C20.3087 17.4248 19.5955 17.4445 19.3811 17.341C19.2415 17.2719 19.2215 17.2177 19.2714 17.0402C19.3761 16.6704 19.7152 16.2661 20.2438 15.8864C20.5131 15.6941 21.6052 15.0384 22.1139 14.7622C22.9516 14.3086 23.6298 14.0374 24.0886 13.9733C24.2332 13.9536 24.4078 13.9487 24.4626 13.9733C24.5524 14.0078 24.6521 14.2692 24.692 14.5847C24.712 14.7524 24.702 15.492 24.677 15.6251ZM23.8492 6.96193L23.8393 6.957C23.0015 6.29629 22.3732 5.98565 22.3732 5.98565C25.6694 2.23835 27.709 2.03126 27.709 2.03126C27.9334 2.33203 28.078 2.71663 28.1578 3.16039C28.6216 5.79336 26.8214 10.4085 26.8214 10.4085C26.0684 9.08211 25.056 7.90861 23.8492 6.96193Z" />
                              <path style={{ fill: "var(--color-fill-9)", opacity: "var(--opacity-fill-9)" }} d="M28.1628 3.1604C27.7738 3.1111 25.9337 3.10123 23.8492 6.96194L23.8393 6.95701C23.0015 6.2963 22.3732 5.98567 22.3732 5.98567C25.6694 2.23837 27.709 2.03128 27.709 2.03128C27.9384 2.33205 28.083 2.71664 28.1628 3.1604Z" />
                              <path style={{ fill: "var(--color-fill-10)", opacity: "var(--opacity-fill-10)" }} d="M26.8263 10.4085C26.0684 9.07719 25.061 7.90863 23.8492 6.96194C25.9337 3.10123 27.7688 3.11109 28.1628 3.1604C28.6266 5.7983 26.8263 10.4085 26.8263 10.4085Z" />
                              <path style={{ fill: "var(--color-fill-11)", opacity: "var(--opacity-fill-11)" }} d="M9.61705 5.98567C9.61705 5.98567 8.96878 6.2963 8.10108 6.95701C8.10108 6.95701 8.09609 6.96194 8.09111 6.96194C5.93184 3.0963 4.03189 3.1111 3.62298 3.1604C3.70276 2.71664 3.85237 2.32712 4.08675 2.03128C4.09173 2.03128 6.20611 2.23837 9.61705 5.98567Z" />
                              <path style={{ fill: "var(--color-fill-12)", opacity: "var(--opacity-fill-12)" }} d="M8.09609 6.96194C7.14861 7.68182 5.94182 8.81094 5.01428 10.4085C5.01428 10.4085 3.14923 5.7983 3.62796 3.1604C4.03189 3.11109 5.93683 3.10123 8.09609 6.96194Z" />
                              <path style={{ fill: "var(--color-fill-13)", opacity: "var(--opacity-fill-13)" }} d="M3.62796 3.1604C3.60303 3.16539 3.57311 3.17037 3.54818 3.17536L3.62796 3.1604Z" />
                              <path style={{ fill: "var(--color-fill-14)", opacity: "var(--opacity-fill-14)" }} d="M21.7797 12.9675C21.7797 12.9675 20.184 13.0661 20.3835 11.8334C20.5829 10.6008 21.8296 10.4529 22.1787 10.5022C22.5278 10.5515 23.924 11.0445 23.6747 12.08C23.4254 13.1154 23.0763 12.9182 22.8768 12.9675C22.6774 13.0168 21.7797 12.9675 21.7797 12.9675Z" />
                              <path style={{ fill: "var(--color-fill-15)", opacity: "var(--opacity-fill-15)" }} d="M10.011 12.9675C10.011 12.9675 8.41524 13.0661 8.61471 11.8334C8.81418 10.6008 10.0609 10.4529 10.4099 10.5022C10.759 10.5515 12.1553 11.0445 11.906 12.08C11.6566 13.1154 11.3076 12.9182 11.1081 12.9675C10.9086 13.0168 10.011 12.9675 10.011 12.9675Z" />
                            </g>
                            <defs>
                              <clipPath id="shibicon-clip0_3118_2111_c24">
                                <rect style={{ fill: "var(--color-fill-16)", opacity: "var(--opacity-fill-16)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Polygon">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 policon-hcyxq2"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#policon-clip0_3118_2013_c25)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" />
                              <path style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} d="M21.092 12.693C20.723 12.478 20.244 12.478 19.838 12.693L16.959 14.347L15.004 15.425L12.125 17.078C11.756 17.294 11.277 17.294 10.871 17.078L8.583 15.784C8.214 15.569 7.956 15.174 7.956 14.742V12.19C7.956 11.759 8.177 11.364 8.583 11.148L10.833 9.89C11.203 9.674 11.683 9.674 12.089 9.89L14.339 11.148C14.709 11.364 14.967 11.759 14.967 12.19V13.844L16.922 12.729V11.076C16.9242 10.8613 16.8667 10.6502 16.756 10.4662C16.6453 10.2823 16.4857 10.1326 16.295 10.034L12.125 7.662C11.756 7.446 11.277 7.446 10.871 7.662L6.627 10.034C6.43629 10.1326 6.27671 10.2823 6.16601 10.4662C6.05531 10.6502 5.99784 10.8613 6 11.076V15.856C6 16.288 6.221 16.683 6.627 16.899L10.871 19.271C11.24 19.486 11.72 19.486 12.125 19.271L15.004 17.653L16.959 16.539L19.838 14.922C20.207 14.706 20.686 14.706 21.092 14.922L23.343 16.18C23.713 16.395 23.97 16.79 23.97 17.222V19.774C23.97 20.205 23.75 20.6 23.343 20.816L21.093 22.11C20.723 22.326 20.243 22.326 19.838 22.11L17.587 20.852C17.217 20.636 16.959 20.241 16.959 19.81V18.156L15.004 19.271V20.924C15.004 21.355 15.225 21.751 15.631 21.966L19.875 24.338C20.244 24.554 20.723 24.554 21.129 24.338L25.373 21.966C25.742 21.751 26 21.356 26 20.924V16.144C26.0022 15.9293 25.9447 15.7182 25.834 15.5343C25.7233 15.3503 25.5637 15.2006 25.373 15.102L21.093 12.693H21.092Z" />
                            </g>
                            <defs>
                              <clipPath id="policon-clip0_3118_2013_c25">
                                <rect style={{ fill: "var(--color-fill-3)", opacity: "var(--opacity-fill-3)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <div className="shrink-0" title="Solana">
                          <svg className={"size-[28px] \x70age-content-840:\x73ize-24 solicon-ceivp6"} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#solicon-clip0_3118_2061_c26)">
                              <path style={{ fill: "var(--color-fill-1)", opacity: "var(--opacity-fill-1)" }} d="M16 32.0006C24.8366 32.0006 32 24.8372 32 16.0006C32 7.16404 24.8366 0.000595093 16 0.000595093C7.16344 0.000595093 0 7.16404 0 16.0006C0 24.8372 7.16344 32.0006 16 32.0006Z" />
                              <path d="M23.9176 20.2566L21.2762 23.0469C21.2189 23.1074 21.1494 23.1558 21.0722 23.1889C20.995 23.2218 20.9117 23.2389 20.8276 23.2389H8.30662C8.24688 23.2389 8.18844 23.2217 8.13848 23.1894C8.08852 23.1572 8.04921 23.1112 8.0254 23.0572C8.00158 23.0032 7.99429 22.9436 8.00442 22.8856C8.01456 22.8276 8.04166 22.7737 8.08242 22.7308L10.7257 19.9405C10.783 19.8801 10.8522 19.8318 10.9292 19.7989C11.0061 19.7658 11.0891 19.7488 11.1731 19.7486H23.6933C23.753 19.7486 23.8116 19.7658 23.8616 19.7981C23.9114 19.8304 23.9508 19.8762 23.9747 19.9302C23.9984 19.9842 24.0057 20.0438 23.9956 20.1018C23.9854 20.1598 23.9584 20.2137 23.9176 20.2566ZM21.2762 14.6381C21.2189 14.5774 21.1494 14.5292 21.0722 14.4961C20.995 14.463 20.9117 14.4461 20.8276 14.4461H8.30662C8.24688 14.4461 8.18844 14.4633 8.13848 14.4956C8.08852 14.5278 8.04921 14.5738 8.0254 14.6277C8.00158 14.6817 7.99429 14.7413 8.00442 14.7993C8.01456 14.8573 8.04166 14.9112 8.08242 14.9542L10.7257 17.7444C10.783 17.8049 10.8522 17.853 10.9292 17.8861C11.0061 17.919 11.0891 17.9362 11.1731 17.9364H23.6933C23.753 17.9364 23.8116 17.9192 23.8616 17.8869C23.9114 17.8546 23.9508 17.8086 23.9747 17.7548C23.9984 17.7008 24.0057 17.641 23.9956 17.583C23.9854 17.525 23.9584 17.4713 23.9176 17.4282L21.2762 14.6381ZM8.30662 12.6339H20.8276C20.9117 12.6339 20.995 12.6169 21.0722 12.5838C21.1494 12.5508 21.2189 12.5025 21.2762 12.4419L23.9176 9.65169C23.9584 9.60867 23.9854 9.55485 23.9956 9.49685C24.0057 9.43887 23.9984 9.37921 23.9747 9.32524C23.9508 9.27128 23.9114 9.22533 23.8616 9.19307C23.8116 9.16079 23.753 9.1436 23.6933 9.1436H11.1731C11.0891 9.14373 11.0061 9.16084 10.9292 9.19387C10.8522 9.22688 10.783 9.27511 10.7257 9.33556L8.0831 12.1257C8.04238 12.1687 8.01529 12.2225 8.00513 12.2804C7.99498 12.3383 8.00221 12.3979 8.02594 12.4519C8.04968 12.5058 8.08886 12.5518 8.13873 12.5841C8.18858 12.6164 8.24693 12.6337 8.30662 12.6339Z" fill="url(#solicon-paint0_linear_3118_2061_c26)" />
                            </g>
                            <defs>
                              <linearGradient x1="9.35057" y1="23.5748" x2="22.2592" y2="8.80139" gradientUnits="userSpaceOnUse" id="solicon-paint0_linear_3118_2061_c26">
                                <stop offset="0.08" stopColor="#9945FF" />
                                <stop offset="0.3" stopColor="#8752F3" />
                                <stop offset="0.5" stopColor="#5497D5" />
                                <stop offset="0.6" stopColor="#43B4CA" />
                                <stop offset="0.72" stopColor="#28E0B9" />
                                <stop offset="0.97" stopColor="#19FB9B" />
                              </linearGradient>
                              <clipPath id="solicon-clip0_3118_2061_c26">
                                <rect style={{ fill: "var(--color-fill-2)", opacity: "var(--opacity-fill-2)" }} width="32" height="32" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"flex w-full flex-col items-center justify-start gap-48 px-16 \x6cg:\x66lex-row \x6cg:\x6austify-between \x6cg:\x62order-t \x6cg:\x62order-b \x6cg:\x62order-surface-1 lg:px-24 lg:py-48"}>
                  <div className={"flex flex-col items-center justify-start gap-32 \x6cg:\x66lex-row lg:gap-16"}>
                    <div className="typ-display-xsmall text-center font-bold text-foreground-primary uppercase lg:typ-display-small">How can we help?</div>
                    <button className={isMobile ? "tActionButton tActionButton--with-text tActionButton--primary tActionButton--medium min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale" : "tActionButton tActionButton--with-text tActionButton--primary tActionButton--small min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale"} type="button" tabIndex={0} aria-label="Contact Us">
                      <div className={"tActionButton__container rounded-40 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <span className="tActionButton__text whitespace-nowrap uppercase">Contact Us</span>
                        </div>
                      </div>
                    </button>
                  </div>
                  <div className={"flex items-center justify-center gap-16 \x6dax-lg:\x77-full \x6dax-lg:\x62order-b \x6dax-lg:\x62order-b-surface-1 \x6dax-lg:\x70b-48"}>
                    <a className="tActionButton tActionButton--secondary tActionButton--medium min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale-plus" aria-disabled="false" aria-label="Telegram" href="https://telegram.me/Thrillcom" id="telegram" rel="noopener noreferrer" tabIndex={0} target="_blank">
                      <div className={"tActionButton__container aspect-square rounded-64 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <svg className="tActionButton__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M22.497 1.943C22.534 1.25 21.966.664 21.25.76c-2.626.354-6.82 1.889-10.836 3.646C6.39 6.166 2.508 8.168.496 9.474c-.379.246-.54.638-.486 1.018.053.375.31.716.713.886l5.788 2.444a.75.75 0 0 0 .76-.106l.306-.245c1.944-1.555 4.538-3.631 6.696-5.27 1.08-.82 2.046-1.528 2.765-2.005.333-.222.607-.39.812-.496q-.06.1-.144.23c-.25.375-.645.888-1.146 1.5-1 1.22-2.396 2.81-3.83 4.441v.001a331 331 0 0 0-2.97 3.41.75.75 0 0 0 .044 1.019l6.71 6.609c.24.236.556.36.864.338a.94.94 0 0 0 .776-.513c.477-.91.968-2.338 1.438-4.034.473-1.7.93-3.688 1.336-5.727.814-4.076 1.43-8.376 1.57-11.03" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    </a>
                    <a className="tActionButton tActionButton--secondary tActionButton--medium min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale-plus" aria-disabled="false" aria-label="Discord" href="https://discord.gg/thrillcom" id="discord" rel="noopener noreferrer" tabIndex={0} target="_blank">
                      <div className={"tActionButton__container aspect-square rounded-64 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <svg className="tActionButton__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M8.627 2.756c.33-.01.62.203.72.509l.28.844c.043.129.192.219.349.19.43-.082 1.122-.176 2.031-.176.904 0 1.588.093 2.015.174.159.03.309-.06.352-.19l.278-.842c.101-.305.39-.52.722-.507 1.818.072 3.644.647 4.421.92.307.11.572.311.751.59.801 1.25 3.29 5.733 3.202 13.056-.006.44-.185.872-.541 1.161-.746.605-2.417 1.764-5.1 2.589-.434.134-.938.012-1.215-.394-.367-.538-.687-1.222-.903-1.733a.283.283 0 0 0-.342-.157c-.935.278-2.14.49-3.64.49-1.505 0-2.715-.214-3.653-.493a.283.283 0 0 0-.342.157c-.216.512-.537 1.197-.904 1.736-.277.406-.78.528-1.216.394C3.21 20.249 1.54 19.09.793 18.485a1.5 1.5 0 0 1-.54-1.16C.162 9.94 2.693 5.444 3.472 4.237c.167-.258.407-.448.69-.557.726-.277 2.464-.859 4.464-.925M10 12.5c0 1.38-1.007 2.5-2.25 2.5S5.5 13.88 5.5 12.5 6.507 10 7.75 10 10 11.12 10 12.5m4 0c0 1.38 1.007 2.5 2.25 2.5s2.25-1.12 2.25-2.5-1.007-2.5-2.25-2.5S14 11.12 14 12.5" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    </a>
                    <a className="tActionButton tActionButton--secondary tActionButton--medium min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale-plus" aria-disabled="false" aria-label="Instagram" href="https://www.instagram.com/thrill_com/" id="instagram" rel="noopener noreferrer" tabIndex={0} target="_blank">
                      <div className={"tActionButton__container aspect-square rounded-64 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <svg className="tActionButton__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M6.229.882C7.728.807 9.639.75 12 .75s4.272.057 5.772.132c2.945.148 5.198 2.402 5.346 5.347.075 1.499.132 3.41.132 5.771s-.057 4.272-.132 5.772c-.148 2.945-2.401 5.198-5.346 5.346-1.5.075-3.41.132-5.772.132s-4.272-.057-5.771-.132C3.284 22.97 1.03 20.717.882 17.772.807 16.272.75 14.362.75 12s.057-4.272.132-5.771C1.03 3.283 3.284 1.03 6.23.882M17.5 5a1 1 0 0 1 1-1h.5a1 1 0 1 1 0 2h-.5a1 1 0 0 1-1-1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8m-6 4a6 6 0 1 1 12 0 6 6 0 0 1-12 0" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    </a>
                    <a className="tActionButton tActionButton--secondary tActionButton--medium min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale-plus" aria-disabled="false" aria-label="X" href="https://x.com/Thrill_com" id="x" rel="noopener noreferrer" tabIndex={0} target="_blank">
                      <div className={"tActionButton__container aspect-square rounded-64 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <svg className="tActionButton__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M7.061 1.977a25 25 0 0 0-2.358-.042c-1.395.043-2.1 1.606-1.347 2.702 2.162 3.15 3.955 5.69 5.746 8.095l-6.388 7.097A1.25 1.25 0 1 0 4.573 21.5l6.065-6.74c1.54 2 3.153 3.999 5.061 6.28a2.68 2.68 0 0 0 1.811.956c.898.08 1.65.098 2.488.058 1.386-.067 2.035-1.62 1.305-2.689-2.522-3.69-4.538-6.56-6.526-9.203l5.436-6.04a1.25 1.25 0 0 0-1.859-1.672l-5.123 5.693a146 146 0 0 0-4.29-5.227 2.7 2.7 0 0 0-1.88-.94" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="flex w-full flex-col px-24">
                  <div className="typ-heading-small mb-24 font-extrabold text-foreground-primary uppercase">Play responsibly</div>
                  <div className="flex flex-col gap-32 text-foreground-tertiary">
                    <p className="typ-paragraph-small font-regular"><span translate="no"> Thrill.com </span> is operated by Gravity Unleashed Limitada, registration number: 3-102-923055, registered address: Barrio Dent, San Pedro, Ofident Building, Office 3, San Jose - Montes de Oca, Costa Rica. This website is licensed and regulated by the Government of the Autonomous Island of Anjouan, Union of Comoros under Licence No. ALSI-202506019-FI1 and is legally authorized to conduct gaming operations for all games of chance and wagering.</p>
                    <p className="typ-paragraph-small font-regular">2026 <span translate="no"> Thrill.com. </span> All rights reserved. This website and its mirrors are owned and operated by Gravity Unleashed Limitada.</p>
                    <div className="flex flex-wrap items-center gap-16 sm:gap-32">
                      <div className="p-[3px]">
                        <div className="flex h-64 w-[222px] items-center justify-center" id="trust-seal-container">
                          <a href="https://gamecheck.tech/en/seal-scan/cdcbf134-580b-4ddc-9cdf-c96c4a146b50?referrer=thrill.com" id="trust-seal-container-a" target="_blank" />
                        </div>
                      </div>
                      <div className="flex items-center gap-16">
                        <div id="anj-2cdd04c6-6cc7-43d5-a8a2-94b848482897">
                          <div style={{ display: "block", position: "relative", overflow: "hidden", maxWidth: "42px", minWidth: "32px", backgroundImage: "url(\"/site-assets/115ba8a698cf1573.png\")" }}>
                            <a href={"https://verification.anjouangamingboard.org/validate?domain=thrill.com&seal_id=1b8bf66dee4076f0f735afe37bf3259e75babfb9429dc22a18e20ec6d6635891f2611850914bfe343fe70627c2dedc06&stamp=97c3bc4ffc799c020fc50404a11c1f69"} rel="nonoopener" target="_blank">
                              <img style={{ width: "100%", height: "auto" }} alt="" src="/site-assets/196dfdba8af9263a.png" />
                            </a>
                          </div>
                        </div>
                        <svg className="size-[36px] text-foreground-muted-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} d="M4.03 6.661a1 1 0 0 1 1 1v7.679h1.029a1 1 0 0 1 0 2H2a1 1 0 0 1 0-2h1.03V10.65c-.322.116-.669.18-1.03.18a1 1 0 0 1 0-2 1.03 1.03 0 0 0 1.03-1.03v-.14a1 1 0 0 1 1-1m7.756 0a2.988 2.988 0 0 1 2.35 4.836 3.16 3.16 0 0 1 1 2.31v.362a3.17 3.17 0 0 1-3.17 3.17h-1.445a3.17 3.17 0 0 1-3.17-3.17v-.361a3.16 3.16 0 0 1 1-2.31 2.989 2.989 0 0 1 2.35-4.836zm-1.265 5.977a1.17 1.17 0 0 0-1.17 1.17v.36c0 .647.524 1.17 1.17 1.17h1.446a1.17 1.17 0 0 0 1.17-1.17v-.36a1.17 1.17 0 0 0-1.17-1.17H10.52M19.497 8c.621 0 .985.38.985 1.021v1.55h1.513c.628 0 1.005.348 1.005.929 0 .587-.383.936-1.017.937h-1.5v1.542c0 .642-.365 1.02-.986 1.021-.615 0-.98-.38-.98-1.028v-1.535h-1.519c-.628 0-.998-.35-.998-.937 0-.581.37-.93.998-.93h1.52V9.021c0-.642.37-1.021.98-1.021m-8.796.661a.988.988 0 0 0-.033 1.977h1.151a.989.989 0 0 0-.033-1.977z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
        <div className={"fixed top-0 left-0 \x7a-left-nav-overlay h-dvh w-dvw effect-blur-xxs transition-opacity \x6dax-sm:\x68idden \x6cg:\x68idden \x67radient-menu-overlay transition-opacity duration-300 ease-in-out opacity-0 pointer-events-none"} role="none" />
        <div className={isMobile ? "transition-all \x7a-left-nav fixed top-0 left-0 grid h-dvh w-[var(--bl-left-nav-offset-x)] max-w-[var(--bl-left-nav-offset-x)] \x2dtranslate-x-[\x76ar(\x2d-bl-left-nav-width-expanded)] \x6fverscroll-none py-[var(--bl-padding-y)] pl-[var(--bl-padding-x)] \x73m:\x2dtranslate-x-[\x30] duration-300 duration-300 ease-in-out local-z-stack" : "transition-all \x7a-left-nav-expanded fixed top-0 left-0 grid h-dvh w-[var(--bl-left-nav-offset-x)] max-w-[var(--bl-left-nav-offset-x)] \x2dtranslate-x-[\x76ar(\x2d-bl-left-nav-width-expanded)] \x6fverscroll-none py-[var(--bl-padding-y)] pl-[var(--bl-padding-x)] \x73m:\x2dtranslate-x-[\x30] duration-300 duration-300 ease-in-out local-z-stack"}>
          <nav className="grid">
            <div className="relative flex grow flex-col overflow-hidden rounded-32 bg-background-secondary pb-24">
              <div className="absolute top-[-470px] left-[-470px] opacity-20 pointer-events-none">
                <svg className="size-[690px] min-w-[690px]" viewBox="0 0 690 690" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g filter="url(#filter0_f_2869_12846)">
                    <path d="M200 345C200 264.919 264.919 200 345 200V200C425.081 200 490 264.919 490 345V345C490 425.081 425.081 490 345 490V490C264.919 490 200 425.081 200 345V345Z" fill="var(--color-effect-glassmorphism)" />
                  </g>
                  <defs>
                    <filter id="filter0_f_2869_12846" x="0" y="0" width="690" height="690" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                      <feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_2869_12846" />
                    </filter>
                  </defs>
                </svg>
              </div>
              <div className="flex w-full grow flex-col">
                <div className={isMobile ? "relative shrink-0 transition-all duration-300 ease-in-out h-[194px]" : "relative shrink-0 transition-all duration-300 ease-in-out h-[98px]"}>
                  <div className={isMobile ? "absolute top-0 duration-300 ease-in-out left-0 transition-[translate] \x74ranslate-x-[\x327px] \x74ranslate-y-[\x396px]" : "absolute top-0 duration-300 ease-in-out left-0 transition-[translate] \x74ranslate-x-[\x324px] \x74ranslate-y-[\x324px]"}>
                    <div className="flex rounded-40 bg-background-primary p-6 local-z-1 flex-row gap-4" style={{ transition: "none" }}>
                      <button className="flex items-center justify-center rounded-full focusable transition-[background-color,color,transform,scale] duration-150 ease-in-out enabled:cursor-pointer int-hover-scale bg-surface-selected-primary text-foreground-selected-primary h-[38px] w-[38px]" style={{ transition: "none" }} id="bits-c27" data-state="closed" tabIndex={0} type="button" aria-label="Casino">
                        <svg className="transition-[width,height] duration-300 size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M13.591.785a2.65 2.65 0 0 0-3.191 0 76 76 0 0 1-2.372 1.712l-.021.015C5.77 4.084 3.443 5.72 1.962 7.747l-.005.006C.84 9.381.474 11.4.961 13.278c.877 3.599 5.034 5.386 8.456 4.237-.348 1.581-.669 3.216-.822 4.463-.106.861.512 1.6 1.367 1.678a22.3 22.3 0 0 0 4.076 0c.855-.079 1.473-.817 1.367-1.678-.153-1.246-.474-2.88-.821-4.46 3.42 1.143 7.57-.645 8.446-4.24.485-1.874.174-3.924-1-5.53-1.482-2.028-3.81-3.664-6.046-5.235l-.021-.016c-.814-.572-1.617-1.136-2.372-1.712" clipRule="evenodd" />
                        </svg>
                      </button>
                      <button className="flex items-center justify-center rounded-full focusable transition-[background-color,color,transform,scale] duration-150 ease-in-out enabled:cursor-pointer int-hover-scale text-foreground-muted-1 hover:bg-surface-interactive hover:text-foreground-primary h-[38px] w-[38px]" style={{ transition: "none" }} id="bits-c28" data-state="closed" tabIndex={0} type="button" aria-label="Sports">
                        <svg className="transition-[width,height] duration-300 size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.504 3.283C5.394 1.393 7.993.257 11.037.06a1 1 0 0 0-.039.275V4.45q-.067.032-.133.068a22.5 22.5 0 0 0-2.64 1.71 27 27 0 0 0-2.632 2.23 3 3 0 0 0-.166.176L.942 7.436c.55-1.605 1.418-3.008 2.562-4.153m1.368 7.272L.45 9.375Q.251 10.53.25 11.779c0 3.46 1.167 6.41 3.254 8.496q.334.334.697.637l2.75-3.873a3 3 0 0 1-.068-.135 28 28 0 0 1-1.23-3.195 23.5 23.5 0 0 1-.78-3.154m3.656 7.717L5.853 22.04c1.751.968 3.835 1.49 6.147 1.49 2.287 0 4.352-.51 6.091-1.46l-2.804-3.742-.046.007c-.67.095-1.72.201-3.086.201-1.416 0-2.596-.114-3.339-.21a3 3 0 0 1-.288-.054m8.423-1.058 2.8 3.737a10 10 0 0 0 .745-.676c2.087-2.086 3.254-5.036 3.254-8.496q-.001-1.251-.2-2.406l-4.424 1.181-.009.057a23.5 23.5 0 0 1-.771 3.098 28 28 0 0 1-1.25 3.236 3 3 0 0 1-.145.27m1.62-8.582 4.487-1.198c-.55-1.604-1.418-3.007-2.562-4.15C18.606 1.392 16.006.256 12.96.06q.038.132.038.275V4.45q.068.03.135.067c.596.324 1.518.875 2.64 1.71a27 27 0 0 1 2.633 2.23q.087.085.165.176m-6.75-2.359a.37.37 0 0 1 .357 0c.52.284 1.361.785 2.401 1.558 1.1.818 1.943 1.586 2.436 2.063a.42.42 0 0 1 .131.38 21.5 21.5 0 0 1-.706 2.83 26 26 0 0 1-1.159 3.002.42.42 0 0 1-.322.25c-.586.082-1.542.18-2.804.18-1.312 0-2.405-.106-3.083-.193a.47.47 0 0 1-.372-.275 26 26 0 0 1-1.141-2.964 21.5 21.5 0 0 1-.707-2.83.42.42 0 0 1 .131-.38A25 25 0 0 1 9.42 7.83a20.5 20.5 0 0 1 2.401-1.558" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <button className={isMobile ? "absolute top-0 duration-300 ease-in-out right-0 flex items-center justify-center rounded-40 bg-control-secondary px-16 py-10 [--layout-icon-cutout:var(--color-control-secondary)] text-foreground-muted-3 hover:text-foreground-primary int-hover-scale-plus cursor-pointer focusable transition-all \x74ranslate-x-[\x2d26px] \x74ranslate-y-[\x332px]" : "absolute top-0 duration-300 ease-in-out right-0 flex items-center justify-center rounded-40 bg-control-secondary px-16 py-10 [--layout-icon-cutout:var(--color-control-secondary)] text-foreground-muted-3 hover:text-foreground-primary int-hover-scale-plus cursor-pointer focusable transition-all \x74ranslate-x-[\x2d24px] \x74ranslate-y-[\x329px]"} aria-label="Reduce left navigation" aria-expanded="true">
                    <svg className={isMobile ? "\x63ontainer right size-20" : "\x63ontainer left size-20"} id="emHaDAIWYTs1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24" shapeRendering="geometricPrecision" {...({ "text-rendering": "geometricPrecision" } as any)}>
                      <path d="M3.31785,22.2281c1.6358.1329,4.23145.272,7.93215.272c1.5462-.0528,5.9548-.1113,7.9321-.2719c1.6439-.1335,2.9124-1.4019,3.046-3.0459.1329-1.6358.2719-4.2314.2719-7.9322c0-3.70065-.139-6.2963-.2719-7.93209-.1336-1.64393-1.4021-2.91234-3.046-3.045905C17.7842,0.158525,12.7962,0.052785,11.25,0c-3.7007,0-6.29635.13904-7.93215.271945C1.67393,0.40551,0.405515,1.67392,0.271945,3.31784C0.13904,4.95365,0,7.5493,0,11.25s.139035,6.2964.271945,7.9321c.133565,1.644,1.401985,2.9124,3.045905,3.046Z" transform="translate(.775757 0.74995)" fill="currentColor" />
                      <g>
                        <path className="arrow transition-transform" id="emHaDAIWYTs4" d="M5.74814,3.50025c0-1.48814-.06404-2.39893-.11982-2.910189-.02285-.209476-.142-.38118-.31675-.46553-.17516-.084554-.38412-.070583-.5622.044523-.34249.22139-.88247.601825-1.67185,1.238036-.91805.73992-1.41067,1.28841-1.66431,1.62243-.21519.28339-.21516.65808.00005.94145.25363.33396.74624.88241,1.66425,1.62243.78948.6364,1.32949,1.01686,1.67199,1.23823.17806.11506.38698.129.56212.04446.17472-.08435.29384-.25604.31669-.46549.05578-.51121.11983-1.42205.11983-2.91035Z" clipRule="evenodd" fillRule="evenodd" fill="var(--layout-icon-cutout, var(--color-background-secondary))" />
                        <g className="vertical-line" id="emHaDAIWYTs6_to" transform="translate(15,0)" fill="var(--layout-icon-cutout, var(--color-background-secondary))">
                          <rect width="1.5" height="24" rx="0" ry="0" transform="translate(0,0)" />
                        </g>
                      </g>
                    </svg>
                  </button>
                </div>
                <div className="relative flex grow flex-col transition-all duration-300">
                  <div className={"absolute inset-0 flex \x77-(\x2d-bl-left-nav-width-expanded) grow flex-col"}>
                    <div className={"os-component-thrill os-component-thrill-fade \x64ark:\x6dask-(\x2d-scroll-mask-image) \x64ark:[\x2dwebkit-mask-image:\x76ar(\x2d-scroll-mask-image)] \x6fverscroll-none [&>.\x6fs-scrollbar-vertical]:\x6dt-(\x2d-scrollbar-offset-top) [&>.\x6fs-scrollbar-vertical]:\x6db-(\x2d-scrollbar-offset-bottom) *:\x64ata-overlayscrollbars-viewport:\x6fverscroll-none flex grow flex-col"} style={{ maskComposite: "intersect", "--scroll-mask-image": "linear-gradient(\n      to bottom,\n      black 0%,\n      black calc(100% - 24px), rgba(0,0,0,0) 100%\n    )" } as CSSProperties} data-overlayscrollbars-initialize="" data-overlayscrollbars="host">
                      <div style={{ marginRight: "0px", marginBottom: "0px", marginLeft: "0px", top: "0px", right: "auto", left: "0px", width: "calc(100% + 0px)", padding: "0px" }} data-overlayscrollbars-contents="" data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYScroll" tabIndex={-1}>
                        <div className={"flex grow flex-col items-center gap-4 \x6dax-sm:\x70x-20"}>
                          <div className={"w-full px-[38px] pt-12 pb-10 \x6eot-first:\x6dt-20"}>
                            <span className="typ-label-small block font-bold text-foreground-muted-1 uppercase">Christmas</span>
                          </div>
                          <div className="flex w-full flex-col items-center gap-4">
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M18.88 1.77c.012.336.022.74.023 1.2q.67.038 1.204.078c1.675.123 2.993 1.399 3.137 3.084.13 1.526.26 3.87.26 7.146 0 3.277-.13 5.62-.26 7.146-.144 1.686-1.462 2.961-3.137 3.085-1.67.122-4.323.251-8.107.251s-6.436-.129-8.106-.252C2.218 23.386.9 22.11.757 20.425c-.13-1.526-.26-3.869-.26-7.146s.13-5.62.26-7.146C.9 4.447 2.218 3.172 3.894 3.048a73 73 0 0 1 1.204-.078c0-.46.01-.864.023-1.2C5.15.99 5.651.306 6.49.257Q6.772.24 7.143.24t.653.018c.84.049 1.34.732 1.37 1.511.01.3.019.654.022 1.053a151 151 0 0 1 5.625 0c.003-.399.012-.753.023-1.053.028-.779.53-1.462 1.368-1.511q.282-.017.654-.018t.653.018c.839.049 1.34.732 1.369 1.511M6.376 9.954a1.79 1.79 0 1 0 0 3.579 1.79 1.79 0 0 0 0-3.58m0 5.624a1.79 1.79 0 1 0 0 3.58 1.79 1.79 0 0 0 0-3.58m9.46-3.835a1.79 1.79 0 1 1 3.578 0 1.79 1.79 0 0 1-3.579 0M12 9.954a1.79 1.79 0 1 0 0 3.58 1.79 1.79 0 0 0 0-3.58m-1.79 7.415a1.79 1.79 0 1 1 3.58 0 1.79 1.79 0 0 1-3.58 0" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Advent Calendar</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} d="M6.15 6A1 1 0 0 0 7 7.49h.41a.13.13 0 0 1 .13.08.14.14 0 0 1 0 .16.25.25 0 0 0 0 .27.24.24 0 0 0 .24.15h.9c3.34-.11 7.46-.24 9.3-1.23a1 1 0 0 0-.06-1 29.5 29.5 0 0 0-4.67-5.1L12.81.4a1 1 0 0 0-1.62 0l-.44.41A29.8 29.8 0 0 0 6.15 6M12 4.24a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M4.17 11.43a1 1 0 0 0 0 1A1 1 0 0 0 5 13h1.74q-.3.3-.6.66a.26.26 0 0 0 0 .27.24.24 0 0 0 .23.14c5.11-.18 12-1.3 13.49-2a.28.28 0 0 0 .15-.27 1.2 1.2 0 0 0-.17-.43 39 39 0 0 0-2.67-3 .24.24 0 0 0-.24-.07 40 40 0 0 1-8.27.79l-2.46.1a.25.25 0 0 0-.2.11 47 47 0 0 0-1.83 2.13M14.5 10a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5m-5 .75a.75.75 0 1 1-.75.75.75.75 0 0 1 .75-.76zM20.83 17.93A33.4 33.4 0 0 0 18 13.78a.24.24 0 0 0-.24-.08 75.4 75.4 0 0 1-12.62 1.39.26.26 0 0 0-.2.1c-.56.79-1.13 1.68-1.74 2.7a1 1 0 0 0-.09 1 1 1 0 0 0 .89.56h6.75a.25.25 0 0 1 .25.25V23a1 1 0 0 0 2 0v-3.26a.25.25 0 0 1 .25-.25H20a1 1 0 0 0 .89-.56 1 1 0 0 0-.06-1M7.09 18a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5m4.46-2.25a.75.75 0 1 1-.75.75.75.75 0 0 1 .75-.76zm4.7 1.75a.75.75 0 1 1 .75-.75.75.75 0 0 1-.75.74z" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Christmas Games</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.999.25q-.357 0-.632.033C2.31.4 1.89 1.342 1.866 2.077 1.821 3.414 1.749 6.44 1.749 12s.072 8.586.117 9.923c.024.735.444 1.677 1.5 1.794q.277.032.633.033.357 0 .632-.033c1.057-.117 1.477-1.059 1.501-1.794.03-.873.07-2.468.095-5.019.643.12 1.22.284 1.854.465q.403.115.853.237c1.296.347 2.799.654 5.065.654a17.9 17.9 0 0 0 6.409-1.221 2.77 2.77 0 0 0 1.741-2.158c.164-1.04.35-2.89.35-5.924 0-2.59-.136-4.316-.277-5.412-.197-1.525-1.681-2.224-2.953-1.885-1.41.377-3.542.85-5.27.85-2.314 0-3.676-.51-4.996-1.05l-.242-.099C7.586.877 6.34.364 4.551.274A6 6 0 0 0 4 .25m2.213 5.509c-.02-1.445-.044-2.496-.066-3.22.645.175 1.237.418 1.888.686l.211.086c.545.223 1.12.45 1.772.646v3.175a16 16 0 0 1-.648-.237 39 39 0 0 1-.756-.305c-.749-.308-1.513-.623-2.401-.831m9.287 2.915c-.509.054-1.015.087-1.5.087-1.178 0-2.145-.122-2.982-.309v3.703c.824.202 1.781.335 2.982.335.48 0 .986-.034 1.5-.093zm1 7.376v-2.78a29 29 0 0 0 2.22-.444c.675-.16 1.26-.322 1.681-.444-.065.996-.15 1.707-.227 2.189a.77.77 0 0 1-.497.607c-.706.277-1.813.644-3.177.872m0-8.522V4.296a32 32 0 0 0 3.287-.704.45.45 0 0 1 .341.03.22.22 0 0 1 .111.178c.083.642.168 1.552.217 2.793l-.303.09c-.412.12-.992.28-1.665.44a29 29 0 0 1-1.988.405M9.014 12.56c.319.123.65.243 1.003.354v2.904a21 21 0 0 1-.565-.144q-.368-.1-.744-.208c-.756-.215-1.547-.44-2.466-.588a559 559 0 0 0 .007-3.35c.676.18 1.278.428 1.927.695.269.11.545.223.838.337" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Holiday Race</p>
                            </button>
                          </div>
                          <div className={"w-full px-[38px] pt-12 pb-10 \x6eot-first:\x6dt-20"}>
                            <span className="typ-label-small block font-bold text-foreground-muted-1 uppercase">Games</span>
                          </div>
                          <div className="flex w-full flex-col items-center gap-4">
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 .25C18.49.25 23.75 5.51 23.75 12S18.49 23.75 12 23.75.25 18.49.25 12 5.51.25 12 .25M8.491 3.918v13.089a3.073 3.073 0 0 0 3.063 3.076h3.712l1.059-4.077h-3.062v-4.55h1.985V7.608h-1.985v-3.69z" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Originals</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M5.649 1.976a1 1 0 0 1 1.376-.327C8.87 2.785 10.8 3.282 12.882 3.456c1.908.16 4.475-.098 6.124-1.034a1 1 0 1 1 .988 1.74c-1.667.945-3.866 1.304-5.747 1.336.345 1.252.933 2.502 2.096 3.494a5.75 5.75 0 1 1-1.88.974c-1.238-1.288-1.85-2.792-2.198-4.138-2.848 1.144-4.513 2.872-5.11 5.038a5.75 5.75 0 1 1-2.047-.047c.54-2.525 2.108-4.5 4.485-5.904a13.7 13.7 0 0 1-3.617-1.563 1 1 0 0 1-.327-1.376M5.25 13.5a.75.75 0 0 1 .75-.75 3.75 3.75 0 0 1 3.75 3.75.75.75 0 0 1-1.5 0A2.25 2.25 0 0 0 6 14.25a.75.75 0 0 1-.75-.75M18 10.75a.75.75 0 0 0 0 1.5 2.25 2.25 0 0 1 2.25 2.25.75.75 0 0 0 1.5 0A3.75 3.75 0 0 0 18 10.75" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Slots</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M10.362 16.46a4.77 4.77 0 0 1-2.732-2.594 4.7 4.7 0 0 1-.363-2.276c.044-.513.17-1.002.363-1.455A4.74 4.74 0 0 1 12 7.25a4.74 4.74 0 0 1 4.37 2.885 4.7 4.7 0 0 1 .363 2.275 4.7 4.7 0 0 1-.363 1.456A4.74 4.74 0 0 1 12 16.75a4.7 4.7 0 0 1-1.639-.29M6.16 14.233a6.27 6.27 0 0 0 2.496 3.049c-1.368.619-2.972 1.247-4.53 1.62-1.897.457-3.504-.955-3.68-2.76A43 43 0 0 1 .25 12c0-1.635.09-3.046.197-4.141.176-1.806 1.783-3.218 3.68-2.762 1.558.374 3.161 1.002 4.529 1.621A6.27 6.27 0 0 0 6.16 9.767l-1.979-.494a.75.75 0 0 0-.364 1.455l1.98.495a6.3 6.3 0 0 0 0 1.555l-1.98.495a.75.75 0 0 0 .364 1.455zm11.678-4.466a6.27 6.27 0 0 0-2.495-3.048c1.368-.62 2.972-1.247 4.529-1.621 1.897-.456 3.504.956 3.68 2.762.107 1.095.197 2.506.197 4.14 0 1.635-.09 3.046-.197 4.141-.176 1.806-1.783 3.218-3.68 2.762-1.558-.374-3.162-1.002-4.53-1.621a6.27 6.27 0 0 0 2.496-3.049l1.98.495a.75.75 0 1 0 .363-1.455l-1.98-.495a6.3 6.3 0 0 0 0-1.555l1.98-.495a.75.75 0 1 0-.364-1.455z" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Live Casino</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M9.66 8.398 6.908 1.055q-.242.144-.606.396c-.629.442-1.52 1.15-2.61 2.24s-1.798 1.981-2.24 2.61q-.254.364-.396.606l7.343 2.754c.149-.189.344-.413.597-.666s.477-.448.666-.597m1.381-.59c.25-.033.567-.058.959-.058s.71.025.959.057l2.719-7.25-.249-.046C14.673.38 13.542.25 12 .25S9.327.379 8.57.511l-.247.046zm3.298.59c.189.149.413.344.666.597s.448.477.597.666l7.343-2.754q-.144-.242-.396-.606c-.442-.629-1.15-1.52-2.24-2.61s-1.981-1.798-2.61-2.24q-.364-.254-.606-.396zm1.854 2.643c.032.25.057.567.057.959s-.025.71-.057.959l7.25 2.719.046-.249c.133-.756.261-1.887.261-3.429s-.128-2.673-.261-3.43l-.046-.247zm-.591 3.298a8 8 0 0 1-.597.666 8 8 0 0 1-.666.597l2.754 7.343q.241-.144.606-.396c.629-.442 1.52-1.15 2.61-2.24s1.798-1.981 2.24-2.61q.253-.364.396-.606zm-2.643 1.854a7 7 0 0 1-.959.057c-.392 0-.71-.025-.959-.057l-2.718 7.25.248.046c.756.133 1.887.261 3.429.261s2.673-.128 3.43-.261l.248-.046zm-3.298-.591a8 8 0 0 1-.666-.597 8 8 0 0 1-.597-.666l-7.343 2.754q.144.241.396.606c.442.629 1.15 1.52 2.24 2.61s1.981 1.798 2.61 2.24q.364.253.606.396zm-1.854-2.643A7 7 0 0 1 7.75 12c0-.392.025-.71.057-.959L.557 8.323l-.046.248C.38 9.327.25 10.458.25 12s.129 2.673.261 3.43l.046.248zm2.947-3.506a2 2 0 0 1 .15-.098 2 2 0 0 1 .176-.037c.182-.032.485-.068.92-.068s.738.036.92.068q.123.023.175.037.048.027.15.098c.152.106.392.295.7.603.307.307.496.547.602.698q.072.104.098.15.014.053.037.176c.032.182.068.485.068.92s-.036.738-.068.92q-.023.123-.037.175a2 2 0 0 1-.098.15 5.4 5.4 0 0 1-.603.7 5.4 5.4 0 0 1-.698.602q-.104.072-.15.098-.053.014-.176.037a5.4 5.4 0 0 1-.92.068c-.435 0-.738-.036-.92-.068a2 2 0 0 1-.175-.037 2 2 0 0 1-.15-.098 5.4 5.4 0 0 1-.7-.603 5.4 5.4 0 0 1-.602-.698 2 2 0 0 1-.098-.15 2 2 0 0 1-.037-.176A5.4 5.4 0 0 1 9.25 12c0-.435.036-.738.068-.92a2 2 0 0 1 .037-.175 2 2 0 0 1 .098-.15c.106-.152.295-.392.603-.7.307-.307.547-.496.698-.602" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Game Shows</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M7.085 1.96c-1.93.516-3.341.983-4.31 1.34C1.417 3.799.703 5.178.984 6.56c.263 1.302.723 3.343 1.491 6.21.769 2.869 1.391 4.865 1.813 6.124.448 1.338 1.756 2.176 3.18 1.93a41 41 0 0 0 1.875-.373 5 5 0 0 1-.017-.226 62 62 0 0 1-.077-3.223c0-1.095.023-2.015.056-2.773a2 2 0 0 1-.265-.167 41 41 0 0 1-1.973-1.584 1.6 1.6 0 0 1-.469-1.75 40.399 40.399 0 0 1 .917-2.358c.21-.492.584-.826 1.032-.946s.94-.018 1.367.304a40 40 0 0 1 1.974 1.584q.19.166.317.368a4.8 4.8 0 0 1 1.57-.351c.737-.039 1.655-.07 2.769-.076l-.063-.235c-.768-2.868-1.391-4.865-1.813-6.124-.448-1.338-1.756-2.175-3.18-1.93-1.019.176-2.474.478-4.404.995m15.867 6.102c-.11.537-.251 1.199-.435 1.993a4.73 4.73 0 0 0-2.293-.726 57 57 0 0 0-2.126-.07l-.167-.63a117 117 0 0 0-1.538-5.29l.458.122c1.93.517 3.341.983 4.31 1.34 1.357.5 2.071 1.879 1.79 3.261M17 23.252c1.297 0 2.338-.032 3.145-.075a3.166 3.166 0 0 0 3.03-3.03c.043-.807.075-1.848.075-3.145s-.032-2.338-.075-3.145a3.166 3.166 0 0 0-3.03-3.03A60 60 0 0 0 17 10.752c-1.297 0-2.338.032-3.145.075a3.165 3.165 0 0 0-3.03 3.03 60 60 0 0 0-.075 3.145c0 1.297.033 2.338.075 3.145a3.165 3.165 0 0 0 3.03 3.03c.807.043 1.848.075 3.145.075m2.884-7.366a1.25 1.25 0 0 0-1.768-1.768l-.25.25a1.25 1.25 0 0 0 1.768 1.768zm-5.768 2.232a1.25 1.25 0 0 0 1.768 1.768l.25-.25a1.25 1.25 0 0 0-1.768-1.768z" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Table Games</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M15.002 19.754c-.524.42-1.188.503-1.76.15-.866-.536-2.413-1.7-4.93-4.216s-3.68-4.064-4.216-4.93c-.353-.572-.27-1.236.15-1.76.606-.756 1.79-2.11 4.066-4.385C12.444.48 20.002.48 21.761 2.24c1.758 1.758 1.758 9.316-2.374 13.448-2.276 2.276-3.629 3.46-4.385 4.065M13.875 7.124a3 3 0 1 0 0 6 3 3 0 0 0 0-6m2.518 14.963-.856-.887q.21-.124.403-.276c.814-.652 2.21-1.879 4.508-4.177a12 12 0 0 0 1.65-2.08c-.18 3.51-1.254 5.851-2.17 7.23-.423.637-1.068.97-1.75.977-.665.007-1.305-.29-1.785-.787M2.925 8.264a3 3 0 0 1 .15-.204c.652-.814 1.879-2.21 4.177-4.508a12 12 0 0 1 2.122-1.676c-3.468-.028-5.814.952-7.23 1.859-.684.438-1.025 1.125-1.019 1.84.006.697.334 1.369.878 1.859zm1.95 7.111c1.064 0 2.011.372 2.695 1.055.683.684 1.055 1.631 1.055 2.695s-.372 2.011-1.055 2.695c-.684.683-1.631 1.055-2.695 1.055-1.325 0-2.109-.115-2.548-.22a1.31 1.31 0 0 1-.983-.982c-.104-.44-.219-1.223-.219-2.548 0-1.064.372-2.011 1.055-2.695.684-.683 1.631-1.055 2.695-1.055" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Burst Games</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.535 3.448c1.523-.099 3.887-.198 7.215-.198s5.692.1 7.215.198c1.63.105 2.935 1.327 3.077 2.98q.044.505.083 1.136l.259.026c.955.097 1.89.721 2.116 1.801.133.637.25 1.511.25 2.617 0 1.103-.116 1.975-.25 2.611-.225 1.085-1.165 1.71-2.124 1.804l-.251.024q-.04.623-.083 1.125c-.142 1.653-1.447 2.876-3.077 2.98-1.523.099-3.887.198-7.215.198s-5.692-.1-7.215-.198C1.905 20.449.6 19.225.458 17.572.349 16.312.25 14.48.25 12s.1-4.311.208-5.572C.6 4.775 1.905 3.553 3.535 3.448m6.353 4.577a1.25 1.25 0 0 1 2.006.731l.357 1.783 2.445-.287c.998-.118 1.526 1.146.741 1.774l-4.171 3.337a1.25 1.25 0 0 1-2.007-.731l-.356-1.784-2.445.288c-.998.117-1.527-1.146-.742-1.774z" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Boosted RTP</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.25 12C.25 5.51 5.51.25 12 .25S23.75 5.51 23.75 12 18.49 23.75 12 23.75.25 18.49.25 12m18.29 3.707c.447 0 .83-.325.9-.768l.926-5.821a.75.75 0 0 0-1.482-.236l-.41 2.585-.389-1.94a.915.915 0 0 0-1.794 0l-.388 1.94-.412-2.585a.75.75 0 0 0-1.481.236l.926 5.82a.912.912 0 0 0 1.795.037l.457-2.286.457 2.286c.085.426.46.732.894.732M5.557 8.734a.75.75 0 0 0-1.433.31v5.958a.75.75 0 0 0 1.5 0v-2.495L6.9 15.31a.75.75 0 0 0 1.433-.31V9.043a.75.75 0 0 0-1.5 0v2.495zm3.994-.22a.75.75 0 0 1 .53-.22h2.708a.75.75 0 0 1 0 1.5h-1.958v1.208h1.416a.75.75 0 0 1 0 1.5h-1.416v1.75h1.958a.75.75 0 0 1 0 1.5h-2.708a.75.75 0 0 1-.75-.75V9.043a.75.75 0 0 1 .22-.53" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>New Arrivals</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M7.75.75a5 5 0 1 0 0 10 5 5 0 0 0 0-10m-3 5A.75.75 0 0 1 5.5 5H7V3.5a.75.75 0 0 1 1.5 0V5H10a.75.75 0 0 1 0 1.5H8.5V8A.75.75 0 0 1 7 8V6.5H5.5a.75.75 0 0 1-.75-.75m8.5 4a5 5 0 1 1 10 0 5 5 0 0 1-10 0M16 9a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5zM1.652 12.936a1.39 1.39 0 0 0-.97 1.194A36 36 0 0 0 .5 17.5c0 1.183.087 2.366.165 3.187.061.651.554 1.167 1.2 1.27C3.98 22.298 8.762 23 12.141 23c2.558 0 7.676-1.722 10.07-2.58.778-.28 1.352-1.044 1.098-1.832-.339-1.055-1.06-1.455-1.557-1.607-.34-.103-.697-.061-1.047 0-1.638.284-6.674 1.13-8.564 1.13-.891 0-2.108-.163-2.82-.271a.694.694 0 0 1-.587-.69.71.71 0 0 1 .767-.708l3.858.315c.873.07 1.641-.629 1.442-1.482a6 6 0 0 0-.393-1.145c-.297-.636-.916-1.018-1.597-1.193-1.404-.361-4.01-.937-6.349-.937-1.558 0-3.65.575-4.811.936" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Bonus Buys</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 .25a5.75 5.75 0 0 0-5.471 7.524 5.75 5.75 0 1 0 2.732 10.462c-.285 1.347-.536 2.684-.666 3.742-.106.861.512 1.6 1.367 1.678a22.3 22.3 0 0 0 4.076 0c.855-.079 1.473-.817 1.367-1.678-.13-1.058-.38-2.395-.666-3.742A5.75 5.75 0 1 0 17.47 7.775 5.75 5.75 0 0 0 12 .25" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Blackjack</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24m10 11a.3.3 0 0 1-.07.2.23.23 0 0 1-.18.08h-2a.24.24 0 0 1-.25-.22 7.5 7.5 0 0 0-1.5-3.6.25.25 0 0 1 0-.33l1.42-1.42a.3.3 0 0 1 .19-.08.3.3 0 0 1 .19.09A10.13 10.13 0 0 1 22 11m-9.25-8.7a.23.23 0 0 1 .08-.18.3.3 0 0 1 .2-.07 10.1 10.1 0 0 1 5.28 2.19.3.3 0 0 1 .09.19.27.27 0 0 1-.08.19L16.9 6a.25.25 0 0 1-.33 0A7.5 7.5 0 0 0 13 4.56a.24.24 0 0 1-.22-.25zM16 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-5-5.95a.3.3 0 0 1 .2.07.23.23 0 0 1 .08.18v2a.24.24 0 0 1-.22.25 7.5 7.5 0 0 0-3.6 1.5A.25.25 0 0 1 7.1 6L5.68 4.62a.27.27 0 0 1-.08-.19.3.3 0 0 1 .09-.19A10.1 10.1 0 0 1 11 2.05M4.24 5.69a.3.3 0 0 1 .19-.09c.071 0 .14.03.19.08L6 7.1a.25.25 0 0 1 0 .33A7.5 7.5 0 0 0 4.56 11a.24.24 0 0 1-.25.22h-2a.23.23 0 0 1-.18-.08.3.3 0 0 1-.07-.2 10.13 10.13 0 0 1 2.18-5.25M2.05 13a.3.3 0 0 1 .07-.2.23.23 0 0 1 .18-.08h2a.24.24 0 0 1 .25.22 7.5 7.5 0 0 0 1.5 3.6.25.25 0 0 1 0 .33l-1.43 1.45a.3.3 0 0 1-.19.08.3.3 0 0 1-.19-.09A10.13 10.13 0 0 1 2.05 13m9.2 8.67a.23.23 0 0 1-.08.18.3.3 0 0 1-.17.15 10.1 10.1 0 0 1-5.28-2.19.3.3 0 0 1-.09-.19c0-.071.03-.14.08-.19L7.1 18a.25.25 0 0 1 .33 0 7.5 7.5 0 0 0 3.6 1.5.24.24 0 0 1 .22.25zm.75-5.42a.76.76 0 0 1-.75-.75V14a.24.24 0 0 0-.14-.23 2 2 0 0 1-.9-.9.24.24 0 0 0-.23-.14H8.5a.75.75 0 1 1 0-1.5H10a.24.24 0 0 0 .23-.14 2 2 0 0 1 .9-.9.24.24 0 0 0 .14-.23V8.5a.75.75 0 1 1 1.5 0V10a.24.24 0 0 0 .14.23 2 2 0 0 1 .9.9.24.24 0 0 0 .23.14h1.46a.75.75 0 1 1 0 1.5H14a.24.24 0 0 0-.23.14 2 2 0 0 1-.9.9.24.24 0 0 0-.14.23v1.46a.76.76 0 0 1-.73.75M13 22a.3.3 0 0 1-.2-.07.23.23 0 0 1-.08-.18v-2a.24.24 0 0 1 .22-.25 7.5 7.5 0 0 0 3.6-1.5.25.25 0 0 1 .33 0l1.42 1.42c.05.05.08.119.08.19a.3.3 0 0 1-.09.19A10.1 10.1 0 0 1 13 22m6.73-3.64a.3.3 0 0 1-.19.09.27.27 0 0 1-.19-.08L18 16.9a.25.25 0 0 1 0-.33 7.5 7.5 0 0 0 1.5-3.6.24.24 0 0 1 .25-.22h2a.23.23 0 0 1 .18.08.3.3 0 0 1 .07.17 10.13 10.13 0 0 1-2.24 5.31z" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Roulette</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M13.591.785a2.65 2.65 0 0 0-3.191 0 76 76 0 0 1-2.372 1.712l-.021.015C5.77 4.084 3.443 5.72 1.962 7.747l-.005.006C.84 9.381.474 11.4.961 13.278c.877 3.599 5.034 5.386 8.456 4.237-.348 1.581-.669 3.216-.822 4.463-.106.861.512 1.6 1.367 1.678a22.3 22.3 0 0 0 4.076 0c.855-.079 1.473-.817 1.367-1.678-.153-1.246-.474-2.88-.821-4.46 3.42 1.143 7.57-.645 8.446-4.24.485-1.874.174-3.924-1-5.53-1.482-2.028-3.81-3.664-6.046-5.235l-.021-.016c-.814-.572-1.617-1.136-2.372-1.712" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Baccarat</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.152.9C3.848.816 4.782.75 6 .75A24 24 0 0 1 8.848.9c1.362.164 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.539c-.07 1.31-.98 2.396-2.342 2.561-.696.084-1.63.15-2.848.15s-2.152-.066-2.848-.15C1.79 10.935.881 9.85.81 8.54.775 7.918.75 7.089.75 6s.025-1.918.06-2.539C.88 2.151 1.79 1.064 3.151.9m12 12c.696-.084 1.63-.15 2.848-.15s2.152.066 2.848.15c1.362.165 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.538c-.07 1.31-.98 2.398-2.343 2.562-.695.084-1.629.15-2.847.15s-2.152-.066-2.848-.15c-1.362-.165-2.271-1.251-2.343-2.562-.034-.62-.059-1.448-.059-2.538s.025-1.918.06-2.539c.07-1.31.98-2.396 2.342-2.561M6 12.75c-1.218 0-2.152.066-2.848.15C1.79 13.065.881 14.15.81 15.46.775 16.082.75 16.911.75 18s.025 1.918.06 2.538c.07 1.31.98 2.398 2.342 2.562.696.084 1.63.15 2.848.15s2.152-.066 2.848-.15c1.362-.165 2.271-1.251 2.343-2.562.034-.62.059-1.448.059-2.538s-.025-1.918-.06-2.539c-.07-1.31-.98-2.396-2.342-2.561-.696-.084-1.63-.15-2.848-.15M15.152.9A24 24 0 0 1 18 .75c1.218 0 2.152.066 2.848.15 1.362.164 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.539c-.07 1.31-.98 2.396-2.343 2.561-.695.084-1.629.15-2.847.15s-2.152-.066-2.848-.15c-1.362-.165-2.271-1.251-2.343-2.561-.034-.621-.059-1.45-.059-2.539s.025-1.918.06-2.539c.07-1.31.98-2.397 2.342-2.561" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Providers</p>
                            </button>
                          </div>
                          <div className={"w-full px-[38px] pt-12 pb-10 \x6eot-first:\x6dt-20"}>
                            <span className="typ-label-small block font-bold text-foreground-muted-1 uppercase">Others</span>
                          </div>
                          <div className="flex w-full flex-col items-center gap-4">
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M7.625 2.5C6.786 2.5 6 3.244 6 4.5c0 .494.146.935.376 1.274 1.218-.012 2.705-.02 4.482-.023a6.2 6.2 0 0 0-.872-1.729C9.302 3.073 8.47 2.5 7.625 2.5M4 4.5c0 .452.068.89.195 1.3-.667.01-1.177.02-1.539.027C2.11 5.84 1.257 6.05.94 6.895.828 7.192.75 7.559.75 8s.078.808.19 1.105c.317.846 1.17 1.056 1.716 1.068 1.24.027 4.225.077 9.344.077 5.12 0 8.104-.05 9.344-.077.546-.012 1.399-.222 1.717-1.068.111-.297.189-.664.189-1.105s-.078-.808-.19-1.105c-.317-.846-1.17-1.056-1.716-1.068-.362-.008-.872-.018-1.54-.028.128-.41.196-.847.196-1.299 0-2.058-1.401-4-3.625-4-1.78 0-3.136 1.177-3.983 2.353q-.21.29-.392.598a8 8 0 0 0-.392-.598C10.761 1.677 9.405.5 7.625.5 5.402.5 4 2.442 4 4.5m9.142 1.25c1.777.004 3.264.012 4.482.024.23-.34.376-.78.376-1.274 0-1.256-.786-2-1.625-2-.845 0-1.677.573-2.36 1.522a6.2 6.2 0 0 0-.873 1.729M2.25 11.66v-.015q.211.025.373.027c1.19.026 3.954.073 8.627.077v11.498c-2.658-.016-4.591-.119-5.885-.222-1.564-.124-2.803-1.3-2.94-2.888-.094-1.076-.175-2.598-.175-4.637zm19.127.012c-1.19.026-3.954.073-8.627.077v11.498c2.658-.016 4.591-.119 5.885-.222 1.564-.124 2.803-1.3 2.94-2.888.094-1.076.175-2.598.175-4.637v-3.855q-.211.025-.373.027" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Rewards</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.593.497C5.295.377 8.043.25 12 .25s6.705.128 8.407.247c1.63.114 2.93 1.342 3.08 2.99.133 1.456.263 3.675.263 6.763s-.13 5.307-.263 6.763c-.15 1.648-1.45 2.876-3.08 2.99-1.637.115-4.243.237-7.962.247l-3.632 3.112c-.81.695-2.063.119-2.063-.95v-2.248a92 92 0 0 1-3.157-.16c-1.63-.115-2.93-1.343-3.08-2.991C.38 15.557.25 13.338.25 10.25s.13-5.307.263-6.763C.663 1.84 1.963.611 3.593.497m3.858 11.167a1 1 0 0 1 1.385.287C9.488 12.945 10.7 13.5 12 13.5s2.512-.555 3.164-1.549a1 1 0 1 1 1.672 1.098C15.738 14.722 13.824 15.5 12 15.5c-1.823 0-3.738-.778-4.836-2.451a1 1 0 0 1 .287-1.385" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Live Support</p>
                            </button>
                            <button className={"group mx-auto flex w-[240px] items-center gap-10 rounded-56 py-12 pr-12 pl-18 focusable transition-all \x6dax-sm:\x77-full hover:bg-control-secondary-active int-hover-scale cursor-pointer"} tabIndex={0} role="button">
                              <svg className={"size-18 min-w-18 transition-colors text-foreground-muted-1 \x67roup-hover:\x74ext-control-secondary-foreground-active"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M10.294 3.475c4.73-1.35 7.606-.52 8.925.127a2.25 2.25 0 0 1 1.23 1.708c.139.885.301 2.578.301 5.663 0 1.683-.048 2.951-.114 3.899l-.03.387c-.067.816-.565 1.396-1.18 1.704a2.82 2.82 0 0 1-1.979.179c-1.317-.351-3.514-.546-6.741.375-4.723 1.348-7.596.542-8.916-.09-.7-.336-1.129-.985-1.24-1.703-.139-.882-.3-2.571-.3-5.665 0-1.953.064-3.344.146-4.326a2.03 2.03 0 0 1 .943-1.562q.108-.071.222-.127c.59-.297 1.305-.353 1.958-.18 1.233.324 3.25.514 6.178-.228q.292-.075.597-.161m8.674 2.066c.056.365.122.909.175 1.693a3.75 3.75 0 0 1-3.312-2.956c1.34.098 2.232.428 2.728.671.211.104.364.308.409.592M1.89 5.857c-.05.605-.095 1.385-.12 2.384A3.75 3.75 0 0 0 5.08 5.622a10.3 10.3 0 0 1-1.943-.308 1.32 1.32 0 0 0-.902.07c-.217.109-.327.265-.344.473m.547 10.217c.497.238 1.391.56 2.732.651a3.75 3.75 0 0 0-3.316-2.958c.054.803.12 1.357.177 1.725.044.28.196.481.407.582m16.673-.938c.05-.606.094-1.385.118-2.376a3.75 3.75 0 0 0-3.308 2.62c.739.054 1.375.17 1.913.313.336.09.68.05.922-.072.225-.112.338-.274.355-.485M10.5 7.75a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5M4.79 20.427c-.5-.24-.86-.639-1.067-1.108 1.768.306 4.19.295 7.326-.6 3.03-.865 4.996-.657 6.076-.37.93.248 1.969.178 2.861-.268.936-.469 1.757-1.398 1.866-2.72.084-1.022.148-2.438.148-4.388 0-2.043-.07-3.505-.161-4.542a7 7 0 0 1 .38.171c.697.342 1.12.993 1.23 1.708.139.885.301 2.578.301 5.663 0 1.924-.063 3.305-.144 4.286-.067.816-.565 1.396-1.18 1.704-.596.298-1.319.355-1.978.179-1.317-.351-3.515-.546-6.742.375-4.723 1.348-7.596.542-8.916-.09" clipRule="evenodd" />
                              </svg>
                              <p className={"typ-label-large w-full text-left font-semibold transition-colors text-foreground-secondary \x67roup-hover:\x74ext-control-secondary-foreground-active"}>Affiliate</p>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="os-scrollbar os-scrollbar-horizontal os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
                        <div className="os-scrollbar-track">
                          <div className="os-scrollbar-handle" />
                        </div>
                      </div>
                      <div className="os-scrollbar os-scrollbar-vertical os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-visible os-scrollbar-cornerless" style={{ "--os-viewport-percent": "0.7127", "--os-scroll-direction": "0" } as CSSProperties}>
                        <div className="os-scrollbar-track">
                          <div className="os-scrollbar-handle" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
        <div className={"fixed right-0 bottom-0 \x7a-floating-panel touch-none"} style={{ transform: "translate(0px, 0px)" }} />
        <div className="moveable-control-box floating-panel rCS1w3zcxh" style={{ position: "fixed", display: "block", visibility: "visible", transform: "translate3d(1536px, 864px, 0px)", "--zoom": "1", "--zoompx": "1px" } as CSSProperties} />
        <ImportedNav />
        <div className={"\x6dax-sm:\x68idden"} />
        <div className={"fixed \x7a-below-header"} id="below-header-portal" />
        <div className={"fixed \x7a-mobile-menu"} id="mobile-menu-portal" />
        <div className={"fixed \x7a-context-menu-portal"} id="context-menu-portal" />
        <div className={"fixed \x7a-tooltip-portal"} id="tooltip-portal" />
        <div className={"fixed \x7a-popover-portal"} id="popover-portal" />
        <div className={"fixed \x7a-drawer-portal"} id="drawer-portal">
          <div className={"\x6futline-none"} tabIndex={-1} />
          <div className={"\x6futline-none"} tabIndex={-1} />
          <div className={"\x6futline-none"} tabIndex={-1} />
          <div className={"fixed \x7a-context-menu-portal"} />
          <div className={"fixed \x7a-tooltip-portal"} />
          <div className={"fixed \x7a-popover-portal"} />
          <div className={"\x6futline-none"} tabIndex={-1} />
          <div className={"\x6futline-none"} tabIndex={-1} />
          <div className={"\x6futline-none"} tabIndex={-1} />
        </div>
        <div className={"fixed \x7a-toast-portal"} id="toast-portal">
          <div className={"fixed top-0 right-0 flex w-full flex-col-reverse gap-8 p-16 sm:max-w-[440px] sm:p-24 transition-all duration-300 \x62efore:\x61bsolute \x62efore:\x74op-0 \x62efore:\x72ight-0 \x62efore:\x68-full \x62efore:\x77-full \x62efore:\x62g-radial-[\x350%\x5f50%\x5fat_50%\x5f50%] \x62efore:\x67radient-primary \x62efore:\x66rom-0% \x62efore:\x74o-90% \x62efore:\x74ransition-all invisible \x62efore:\x6fpacity-0"} />
        </div>
        <button className={"fixed right-32 bottom-20 \x7a-intercom-launcher size-[60px] bg-intercom-background cursor-pointer rounded-full transition-[translate,scale] duration-300 \x68over:\x73cale-110 \x6dax-sm:\x68idden \x2dtranslate-x-(\x2d-bl-right-panel-offset-x) \x2dtranslate-y-(\x2d-bl-pop-out-tabs-offset-y)"} aria-label="Live Support">
          <svg className="mx-auto text-(--color-white)" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
            <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.593.497C5.295.377 8.043.25 12 .25s6.705.128 8.407.247c1.63.114 2.93 1.342 3.08 2.99.133 1.456.263 3.675.263 6.763s-.13 5.307-.263 6.763c-.15 1.648-1.45 2.876-3.08 2.99-1.637.115-4.243.237-7.962.247l-3.632 3.112c-.81.695-2.063.119-2.063-.95v-2.248a92 92 0 0 1-3.157-.16c-1.63-.115-2.93-1.343-3.08-2.991C.38 15.557.25 13.338.25 10.25s.13-5.307.263-6.763C.663 1.84 1.963.611 3.593.497m3.858 11.167a1 1 0 0 1 1.385.287C9.488 12.945 10.7 13.5 12 13.5s2.512-.555 3.164-1.549a1 1 0 1 1 1.672 1.098C15.738 14.722 13.824 15.5 12 15.5c-1.823 0-3.738-.778-4.836-2.451a1 1 0 0 1 .287-1.385" clipRule="evenodd" />
          </svg>
        </button>
        <div style={{ position: "absolute", left: "0px", top: "0px", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", width: "1px", height: "1px" } as CSSProperties} id="svelte-announcer" aria-live="assertive" aria-atomic="true" />
      </div>
      <div className="os-scrollbar os-scrollbar-horizontal os-theme-thrill os-scrollbar-auto-hide os-scrollbar-handle-interactive os-scrollbar-cornerless os-scrollbar-unusable os-scrollbar-auto-hide-hidden" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
        <div className="os-scrollbar-track">
          <div className="os-scrollbar-handle" />
        </div>
      </div>
      <div className="os-scrollbar os-scrollbar-vertical os-theme-thrill os-scrollbar-auto-hide os-scrollbar-handle-interactive os-scrollbar-cornerless os-scrollbar-auto-hide-hidden" style={{ "--os-viewport-percent": "0.266", "--os-scroll-direction": "0" } as CSSProperties} data-site-import-responsive="926">
        <div className="os-scrollbar-track">
          <div className="os-scrollbar-handle" />
        </div>
      </div>
      <div style={{ visibility: "hidden", display: "none", width: "0px", height: "0px" }} id="5d3068d8-afd5-47a9-8b60-e5148047cc4f">
        <img style={{ display: "none", visibility: "hidden" }} width="0" height="0" title="" alt="" src="/site-assets/b39d9b5ba7120a24.png" {...({ border: "0" } as any)} />
      </div>
      <div className="intercom-lightweight-app" />
      <div className={"\x6futline-none"} style={{ pointerEvents: "auto", "--bits-popover-content-transform-origin": "var(--bits-floating-transform-origin)", "--bits-popover-content-available-width": "var(--bits-floating-available-width)", "--bits-popover-content-available-height": "var(--bits-floating-available-height)", "--bits-popover-anchor-width": "var(--bits-floating-anchor-width)", "--bits-popover-anchor-height": "var(--bits-floating-anchor-height)", transform: "scale(1)", transformOrigin: "660px 0px", opacity: "1", display: "none" } as CSSProperties} data-import-mobile-style={"0"} tabIndex={-1} data-state="open" data-side="bottom" id="bits-c43" hidden data-site-import-observed-popup="" data-site-import-responsive="934" {...({ shouldrender: "true" } as any)}>
        <div className="bg-background-overlay effect-blur-elevation-l flex w-[660px] flex-col overflow-hidden rounded-32">
          <div className={"relative flex h-[63px] w-full flex-col items-center \x62order-b \x62order-search-divider pt-24"}>
            <div className="relative flex w-full px-32">
              <input className={"min-w-0 grow \x6futline-none typ-paragraph-medium text-foreground-primary \x70laceholder:\x74ext-foreground-muted-1 \x63aret-foreground-highlight-1 svelte-171rb7w"} style={{ textBox: "unset", opacity: "1" } as CSSProperties} id="global-search-field" placeholder="Search Game" aria-label="Search Game" name="global-search-field" type="text" autoComplete="off" spellCheck="false" />
              <div className={"absolute top-1/2 right-18 \x2dtranslate-y-1/\x32"} />
            </div>
          </div>
          <div className={"os-component-thrill \x6fverscroll-none [&>.\x6fs-scrollbar-vertical]:\x6dt-(\x2d-scrollbar-offset-top) [&>.\x6fs-scrollbar-vertical]:\x6db-(\x2d-scrollbar-offset-bottom) *:\x64ata-overlayscrollbars-viewport:\x6fverscroll-none"} style={{ maskComposite: "intersect" } as CSSProperties} data-overlayscrollbars-initialize="" data-overlayscrollbars="host">
            <div style={{ marginRight: "0px", marginBottom: "0px", marginLeft: "0px", top: "0px", right: "auto", left: "0px", width: "calc(100% + 0px)", padding: "0px" }} data-overlayscrollbars-contents="" data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYScroll" tabIndex={-1}>
              <div className="flex max-h-[385px] grow flex-col">
                <div className="flex flex-col gap-8 sm:gap-12 px-24 sm:p-20">
                  <p className="typ-label-medium font-extrabold text-foreground-secondary uppercase px-8 pb-14 sm:px-12 sm:pt-2 sm:pb-8">Recommended games</p>
                  <div className="flex flex-col gap-y-6 sm:gap-y-12" role="grid" aria-label="Games">
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/b9ec846dfab5292b.webp" alt="Hot Fiesta" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/135004fa30d01347.webp" alt="Hot Fiesta" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/4494fbc7a1479ac9.webp" alt="Club Tropicana" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/a3871cd85aefb8a0.webp" alt="Club Tropicana" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/5554f0467ea6da32.webp" alt="Fruit Party 2" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/1adde7d193df0fcc.webp" alt="Fruit Party 2" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/ca4f58302e3b87ed.webp" alt="DJ Psycho" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/a9fb1d4f0f8cd392.webp" alt="DJ Psycho" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/ec8cc3bdc159d2da.webp" alt="Feel the Beat" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/a5191439073b69be.webp" alt="Feel the Beat" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/be43935a7e9dee28.webp" alt="Walk of Shame" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/272af09b89eec518.webp" alt="Walk of Shame" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <a className="relative block aspect-188/256 size-full" aria-label="Always Up x10000" href="/casino/play/bgmalwaysupx10000">
                              <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                  <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/7b33fd0a68ff8ab2.webp" alt="Always Up x10000" />
                                  <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/c8e46d5dd4ad41c6.webp" alt="Always Up x10000" />
                                </div>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <a className="relative block aspect-188/256 size-full" aria-label="Golden Pinata Hold and Win" href="/casino/play/bgmgoldenpinataholdandwin">
                              <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                  <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/1ed925c077b01f8e.webp" alt="Golden Pinata Hold and Win" />
                                  <img className="absolute top-0 right-0 bottom-0 left-0 size-full transition-opacity duration-300 opacity-100" style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/d9d441ed31e18c6d.webp" alt="Golden Pinata Hold and Win" />
                                </div>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/015525d8410f9851.webp" alt="Gates of Olympus 1000" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/00a1475845387f10.webp" alt="Gates of Olympus 1000" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/61c2777d82769b40.webp" alt="Wanted Dead or a Wild" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/61ab367f9d0fa942.webp" alt="Wanted Dead or a Wild" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/1d5e8b1e6c7a0407.webp" alt="Starlight Princess Super Scatter" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/289f57505fa7d0d1.webp" alt="Starlight Princess Super Scatter" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/34126b4cc74c113c.webp" alt="Le Bandit" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/08c031c0eb547b3c.webp" alt="Le Bandit" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/84215d37e8d50b3b.webp" alt="Sugar Rush 1000" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/ae6f67c58a34ec56.webp" alt="Sugar Rush 1000" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/9083fcaf9152bcce.webp" alt="Le Cowboy" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/7cf54821380a9dfd.webp" alt="Le Cowboy" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/ef3cbe134ec87ebf.webp" alt="Duck Hunters" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/f9b38e28df42e8b1.webp" alt="Duck Hunters" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/d11d428fbd6ba062.webp" alt="Sweet Bonanza 1000" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/71300408bf3ed52f.webp" alt="Sweet Bonanza 1000" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/b8e0d8f4ceaf737f.webp" alt="Swoll" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/769e2224abb21407.webp" alt="Swoll" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"rounded-12 p-[3px] transition-shadow \x6futline-none [&\x5fa]:\x6futline-none \x73croll-m-[\x33px] \x68over:\x72ing-2 \x68over:\x72ing-foreground-muted-2"} role="gridcell" tabIndex={-1} aria-selected="false">
                        <div className="group/game-tile size-full local-z-stack">
                          <div>
                            <div className="relative aspect-188/256 size-full">
                              <div className="size-full opacity-20">
                                <div className="size-full" style={{ "--game-tile-border-radius": "10% / 7%" } as CSSProperties}>
                                  <div className="relative aspect-188/256 size-full" style={{ clipPath: "inset(0 round var(--game-tile-border-radius))" } as CSSProperties}>
                                    <img className={"size-full \x62lur-lg"} style={{ opacity: "1" }} translate="no" aria-hidden="true" src="/site-assets/756a335a85e913dc.webp" alt="Sweet Rush Bonanza" />
                                    <img className={"absolute top-0 right-0 bottom-0 left-0 size-full \x67roup-hover/\x67ame-tile:\x62lur-xs transition-opacity duration-300 opacity-100"} style={{ opacity: "1" }} translate="no" loading="lazy" src="/site-assets/26d49d702af10cb6.webp" alt="Sweet Rush Bonanza" />
                                  </div>
                                </div>
                              </div>
                              <button className="absolute top-0 size-full overflow-hidden rounded-16">
                                <div className={"flex size-full flex-col items-center justify-center gap-16 \x62g-surface-4/\x315 px-16 opacity-0 transition-opacity hover:opacity-100"}>
                                  <svg className="size-20 text-foreground-highlight-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 1.675c-.456 0-.856.046-1.2.115-1.22.247-1.707 1.432-1.66 2.458.109 2.314.342 6.883.598 9.029.09.757.575 1.525 1.484 1.642q.33.044.778.046c.3 0 .558-.018.78-.046.907-.117 1.393-.885 1.483-1.642.255-2.146.489-6.715.596-9.029.048-1.026-.439-2.211-1.66-2.458A6 6 0 0 0 12 1.675m0 15.17a2.74 2.74 0 1 0 0 5.48 2.74 2.74 0 0 0 0-5.48" clipRule="evenodd" />
                                  </svg>
                                  <div className="typ-label-medium text-center font-semibold text-foreground-primary">Unavailable in your region. Disable VPN if active.</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                    <div className="grid gap-x-2 sm:gap-x-8" style={{ gridTemplateColumns: "repeat(6, minmax(0px, 1fr))" }} role="row">
                      <div className="aspect-3/4" role="gridcell" />
                      <div className="aspect-3/4" role="gridcell" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="os-scrollbar os-scrollbar-horizontal os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
              <div className="os-scrollbar-track">
                <div className="os-scrollbar-handle" />
              </div>
            </div>
            <div className="os-scrollbar os-scrollbar-vertical os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-visible os-scrollbar-cornerless" style={{ "--os-viewport-percent": "0.2391", "--os-scroll-direction": "0" } as CSSProperties}>
              <div className="os-scrollbar-track">
                <div className="os-scrollbar-handle" style={{ backgroundColor: "oklab(0.649825 -0.00201917 -0.0362138 / 0.15)", height: "23.91%", width: "6px" }} />
              </div>
            </div>
          </div>
          <div className={"flex items-center gap-16 \x62order-t \x62order-search-divider bg-search-hotkeys-background px-32 py-16 effect-blur-l"}>
            <div className="flex shrink-0 items-center gap-8">
              <div className="flex items-center gap-6">
                <div className={"flex h-20 items-center justify-center rounded-6 \x62order size-20 \x62order-search-hotkey-border transition-colors duration-150"}>
                  <span className="typ-label-xsmall transition-colors duration-150 text-search-hotkey-foreground font-semibold">↑</span>
                </div>
                <div className={"flex h-20 items-center justify-center rounded-6 \x62order size-20 \x62order-search-hotkey-border transition-colors duration-150"}>
                  <span className="typ-label-xsmall transition-colors duration-150 text-search-hotkey-foreground font-semibold">↓</span>
                </div>
                <div className={"flex h-20 items-center justify-center rounded-6 \x62order size-20 \x62order-search-hotkey-border transition-colors duration-150"}>
                  <span className="typ-label-xsmall transition-colors duration-150 text-search-hotkey-foreground font-semibold">←</span>
                </div>
                <div className={"flex h-20 items-center justify-center rounded-6 \x62order size-20 \x62order-search-hotkey-border transition-colors duration-150"}>
                  <span className="typ-label-xsmall transition-colors duration-150 text-search-hotkey-foreground font-semibold">→</span>
                </div>
              </div>
              <span className="typ-label-medium font-medium text-search-hotkey-foreground">navigate</span>
            </div>
            <div className="flex shrink-0 items-center gap-8">
              <div className="flex items-center gap-6">
                <div className={"flex h-20 items-center justify-center rounded-6 \x62order size-20 \x62order-search-hotkey-border transition-colors duration-150"}>
                  <span className="typ-label-xsmall transition-colors duration-150 text-search-hotkey-foreground font-semibold">⏎</span>
                </div>
              </div>
              <span className="typ-label-medium font-medium text-search-hotkey-foreground">select</span>
            </div>
            <div className="flex shrink-0 items-center gap-8">
              <div className="flex items-center gap-6">
                <div className={"flex h-20 items-center justify-center rounded-6 \x62order p-[5px] \x62order-search-hotkey-border transition-colors duration-150"}>
                  <span className="typ-label-xsmall transition-colors duration-150 text-search-hotkey-foreground font-bold uppercase">esc</span>
                </div>
              </div>
              <span className="typ-label-medium font-medium text-search-hotkey-foreground">close/delete search</span>
            </div>
          </div>
        </div>
      </div>
      <div className={"\x62efore:\x62order-[\x30.\x35px] \x62efore:\x62order-solid \x62efore:\x62order-menu-border overflow-clip bg-menu-background rounded-24 effect-shadow-m \x6futline-none local-z-stack local-z-1 \x62efore:\x61bsolute \x62efore:\x69nset-0 before:-local-z-1 \x62efore:\x74ransform-gpu \x62efore:\x62ackdrop-blur-lg \x62efore:\x74ransition-all \x62efore:\x63ontent-[\"\"] \x62efore:\x61nimate-[\x63ontext-menu-content-blur-fade-in_0.\x35s_ease-in_forwards] \x62efore:\x72ounded-[\x69nherit]"} style={{ pointerEvents: "none", "--bits-dropdown-menu-content-transform-origin": "var(--bits-floating-transform-origin)", "--bits-dropdown-menu-content-available-width": "var(--bits-floating-available-width)", "--bits-dropdown-menu-content-available-height": "var(--bits-floating-available-height)", "--bits-dropdown-menu-anchor-width": "var(--bits-floating-anchor-width)", "--bits-dropdown-menu-anchor-height": "var(--bits-floating-anchor-height)", "--max-rows": "5", transform: "translateY(0px)", opacity: "1", display: "none" } as CSSProperties} data-import-mobile-style={"1"} role="menu" aria-orientation="vertical" data-state="open" data-side="bottom" tabIndex={-1} id="bits-c44" hidden data-site-import-observed-popup="" data-site-import-responsive="1269" {...({ shouldrender: "true" } as any)}>
        <div className={"os-component-thrill \x6fverscroll-none [&>.\x6fs-scrollbar-vertical]:\x6dt-(\x2d-scrollbar-offset-top) [&>.\x6fs-scrollbar-vertical]:\x6db-(\x2d-scrollbar-offset-bottom) *:\x64ata-overlayscrollbars-viewport:\x6fverscroll-none py-12 max-h-[310px] max-w-[400px]"} style={{ "--scrollbar-offset-top": "6px", "--scrollbar-offset-bottom": "6px", maskComposite: "intersect" } as CSSProperties} data-overlayscrollbars-initialize="" data-overlayscrollbars="host">
          <div style={{ marginRight: "0px", marginBottom: "-24px", marginLeft: "0px", top: "-12px", right: "auto", left: "0px", width: "calc(100% + 0px)", padding: "12px 0px" }} data-overlayscrollbars-contents="" data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYHidden" tabIndex={-1}>
            <div className="flex flex-col flex-nowrap gap-4 text-center" style={{ "--actual-rows": "5" } as CSSProperties}>
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-selected-secondary bg-surface-selected-secondary"} id="bits-c79" tabIndex={-1} role="menuitem" aria-disabled="false" data-highlighted="">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <div className="shrink-0">
                    <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M11.936 1.143c-.347.31-.554.76-.579 1.234-.067 1.29-.318 2.565-.89 3.342a.28.28 0 0 1-.18.115c-.048.006-.078-.006-.104-.032-.334-.33-.64-.903-.895-1.622-.374-1.047-1.73-1.697-2.767-.868C3.747 5.533.75 9.04.75 13.838c0 3.213 1.276 5.607 3.377 7.175C6.197 22.558 9 23.25 12.001 23.25s5.803-.692 7.874-2.237c2.1-1.568 3.377-3.962 3.377-7.175 0-3.284-1.408-5.967-3.178-8.037-1.766-2.065-3.919-3.554-5.498-4.477-.389-.227-.8-.4-1.221-.517a1.5 1.5 0 0 0-1.42.336m.428 10.522a.82.82 0 0 0-.726 0C10.652 12.15 8 13.696 8 16.3c0 2.21 1.79 3.2 4 3.2s4-.99 4-3.2c0-2.604-2.65-4.15-3.637-4.633" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Popularity</span>
                  </span>
                </div>
              </div>
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5"} id="bits-c80" tabIndex={-1} role="menuitem" aria-disabled="false">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <div className="shrink-0">
                    <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.25 12C.25 5.51 5.51.25 12 .25S23.75 5.51 23.75 12 18.49 23.75 12 23.75.25 18.49.25 12m18.29 3.707c.447 0 .83-.325.9-.768l.926-5.821a.75.75 0 0 0-1.482-.236l-.41 2.585-.389-1.94a.915.915 0 0 0-1.794 0l-.388 1.94-.412-2.585a.75.75 0 0 0-1.481.236l.926 5.82a.912.912 0 0 0 1.795.037l.457-2.286.457 2.286c.085.426.46.732.894.732M5.557 8.734a.75.75 0 0 0-1.433.31v5.958a.75.75 0 0 0 1.5 0v-2.495L6.9 15.31a.75.75 0 0 0 1.433-.31V9.043a.75.75 0 0 0-1.5 0v2.495zm3.994-.22a.75.75 0 0 1 .53-.22h2.708a.75.75 0 0 1 0 1.5h-1.958v1.208h1.416a.75.75 0 0 1 0 1.5h-1.416v1.75h1.958a.75.75 0 0 1 0 1.5h-2.708a.75.75 0 0 1-.75-.75V9.043a.75.75 0 0 1 .22-.53" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Newest</span>
                  </span>
                </div>
              </div>
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5"} id="bits-c81" tabIndex={-1} role="menuitem" aria-disabled="false">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <div className="shrink-0">
                    <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M8.834 3.339c-.315.443-.376.977-.114 1.425.253.431.738.667 1.281.694.505.025 1.158.042 1.999.042.84 0 1.494-.017 1.999-.042.542-.027 1.028-.263 1.28-.694.263-.447.202-.982-.114-1.425a28 28 0 0 0-.864-1.145c-.399-.502-.74-.878-1.027-1.16a1.79 1.79 0 0 0-2.549 0c-.286.282-.628.658-1.026 1.16-.356.45-.64.829-.865 1.145M6.77 8.617a.02.02 0 0 1 .015-.01q.011 0 .016.01l1.282 3.847H5.488zm1.928-.632 1.714 5.141.014.044.97 2.907a1 1 0 1 1-1.898.632l-.749-2.245H4.821l-.748 2.245a1 1 0 1 1-1.897-.632l.969-2.907.014-.044 1.714-5.141a2.016 2.016 0 0 1 3.825 0m11.811-1.378a1 1 0 0 1 .816 1.578l-5.106 7.208h4.656a1 1 0 1 1 0 2h-6.59a1 1 0 0 1-.816-1.578l5.107-7.208h-3.924a1 1 0 1 1 0-2zM15.165 20.66c.316-.443.377-.978.115-1.425-.253-.432-.739-.667-1.281-.694A41 41 0 0 0 12 18.5c-.84 0-1.494.017-1.999.042-.543.027-1.028.262-1.281.694-.262.447-.201.982.114 1.425.225.316.509.695.865 1.145.399.502.74.878 1.026 1.16a1.79 1.79 0 0 0 2.55 0c.286-.282.627-.658 1.026-1.16.356-.45.64-.83.864-1.145" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Alphabetical</span>
                  </span>
                </div>
              </div>
              <div className={"my-8 \x62order-t-[\x30.\x35px] \x62order-menu-border"} id="bits-c82" role="separator" />
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-selected-secondary bg-surface-selected-secondary"} id="bits-c83" tabIndex={-1} role="menuitem" aria-disabled="false">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <div className="shrink-0">
                    <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M20.961 18.841a42 42 0 0 0-1.095-.045V10c0-4.322-.067-7.012-.11-8.323-.022-.61-.369-1.127-.979-1.165a7 7 0 0 0-.822 0c-.61.038-.957.554-.977 1.165-.045 1.311-.112 4.001-.112 8.323v8.796q-.608.017-1.094.045c-.901.05-1.356 1.022-.8 1.732 1.025 1.307 1.967 2.155 2.598 2.648a1.276 1.276 0 0 0 1.593 0c.63-.493 1.573-1.34 2.597-2.648.557-.71.102-1.683-.799-1.732M9.183.787C9.679.767 10.36.75 11.25.75s1.57.017 2.068.037c.74.03 1.355.566 1.403 1.33q.027.415.029 1.008-.002.592-.03 1.008c-.047.764-.662 1.3-1.402 1.33a51 51 0 0 1-2.068.037c-.889 0-1.57-.017-2.068-.037-.74-.03-1.355-.566-1.403-1.33q-.027-.415-.029-1.008.001-.592.03-1.008c.047-.764.662-1.3 1.402-1.33M9.75 6.5c-1.671 0-2.84.028-3.573.055-.688.025-1.3.485-1.375 1.214-.03.297-.052.663-.052 1.106s.022.81.052 1.106c.075.729.687 1.19 1.375 1.214.733.027 1.902.055 3.573.055s2.84-.028 3.573-.055c.688-.025 1.3-.485 1.375-1.214.03-.297.052-.663.052-1.106s-.022-.81-.052-1.106c-.075-.729-.687-1.19-1.375-1.214A100 100 0 0 0 9.75 6.5m-6.585 5.816c.913-.029 2.564-.066 5.085-.066s4.172.037 5.085.066c.632.02 1.229.413 1.332 1.095.047.316.083.718.083 1.214s-.036.898-.083 1.214c-.103.682-.7 1.074-1.332 1.095-.913.029-2.564.066-5.085.066s-4.172-.037-5.085-.066c-.632-.02-1.229-.413-1.332-1.095a8 8 0 0 1-.083-1.214c0-.496.036-.898.083-1.214.103-.682.7-1.074 1.332-1.095" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Ascending</span>
                  </span>
                </div>
              </div>
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5"} id="bits-c84" tabIndex={-1} role="menuitem" aria-disabled="false">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <div className="shrink-0">
                    <svg className="size-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M20.961 18.841a42 42 0 0 0-1.095-.045V10c0-4.322-.067-7.012-.11-8.323-.022-.61-.369-1.127-.979-1.165a7 7 0 0 0-.822 0c-.61.038-.957.554-.977 1.165-.045 1.311-.112 4.001-.112 8.323v8.796q-.608.017-1.094.045c-.901.05-1.356 1.022-.8 1.732 1.025 1.307 1.967 2.155 2.598 2.648a1.276 1.276 0 0 0 1.593 0c.63-.493 1.573-1.34 2.597-2.648.557-.71.102-1.683-.799-1.732M3.165.816C4.078.787 5.729.75 8.25.75s4.172.037 5.085.066c.632.02 1.229.413 1.332 1.095.047.316.083.718.083 1.214s-.036.898-.083 1.214c-.103.682-.7 1.074-1.332 1.095-.913.029-2.564.066-5.085.066s-4.172-.037-5.085-.066c-.632-.02-1.229-.413-1.332-1.095a8 8 0 0 1-.083-1.214c0-.496.036-.898.083-1.214.103-.682.7-1.074 1.332-1.095M9.75 6.5c-1.671 0-2.84.028-3.573.055-.688.025-1.3.485-1.375 1.214-.03.297-.052.663-.052 1.106s.022.81.052 1.106c.075.729.687 1.19 1.375 1.214.733.027 1.902.055 3.573.055s2.84-.028 3.573-.055c.688-.025 1.3-.485 1.375-1.214.03-.297.052-.663.052-1.106s-.022-.81-.052-1.106c-.075-.729-.687-1.19-1.375-1.214A100 100 0 0 0 9.75 6.5m-.568 5.787c.497-.02 1.18-.037 2.068-.037s1.57.017 2.068.037c.74.03 1.355.566 1.403 1.33q.027.415.029 1.008-.002.593-.03 1.008c-.047.764-.662 1.3-1.402 1.33-.497.02-1.18.037-2.068.037s-1.57-.017-2.068-.037c-.74-.03-1.355-.566-1.403-1.33q-.027-.415-.029-1.008.001-.593.03-1.008c.047-.764.662-1.3 1.402-1.33" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Descending</span>
                  </span>
                </div>
              </div>
              <div className={"my-8 \x62order-t-[\x30.\x35px] \x62order-menu-border"} id="bits-c85" role="separator" />
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left pointer-events-none opacity-40 text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5"} id="bits-c86" tabIndex={-1} role="menuitem" aria-disabled="true" data-disabled="">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Reset to Default</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="os-scrollbar os-scrollbar-horizontal os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
            <div className="os-scrollbar-track">
              <div className="os-scrollbar-handle" />
            </div>
          </div>
          <div className="os-scrollbar os-scrollbar-vertical os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
            <div className="os-scrollbar-track">
              <div className="os-scrollbar-handle" />
            </div>
          </div>
        </div>
      </div>
      <div className={"\x62efore:\x62order-[\x30.\x35px] \x62efore:\x62order-solid \x62efore:\x62order-menu-border overflow-clip bg-menu-background rounded-24 effect-shadow-m \x6futline-none local-z-stack local-z-1 \x62efore:\x61bsolute \x62efore:\x69nset-0 before:-local-z-1 \x62efore:\x74ransform-gpu \x62efore:\x62ackdrop-blur-lg \x62efore:\x74ransition-all \x62efore:\x63ontent-[\"\"] \x62efore:\x61nimate-[\x63ontext-menu-content-blur-fade-in_0.\x35s_ease-in_forwards] \x62efore:\x72ounded-[\x69nherit]"} style={{ pointerEvents: "none", "--bits-dropdown-menu-content-transform-origin": "var(--bits-floating-transform-origin)", "--bits-dropdown-menu-content-available-width": "var(--bits-floating-available-width)", "--bits-dropdown-menu-content-available-height": "var(--bits-floating-available-height)", "--bits-dropdown-menu-anchor-width": "var(--bits-floating-anchor-width)", "--bits-dropdown-menu-anchor-height": "var(--bits-floating-anchor-height)", "--max-rows": "5", transform: "translateY(0px)", opacity: "1", display: "none" } as CSSProperties} data-import-mobile-style={"2"} role="menu" aria-orientation="vertical" data-state="open" data-side="bottom" tabIndex={-1} id="bits-c45" hidden data-site-import-observed-popup="" data-site-import-responsive="1320" {...({ shouldrender: "true" } as any)}>
        <div className={"os-component-thrill \x6fverscroll-none [&>.\x6fs-scrollbar-vertical]:\x6dt-(\x2d-scrollbar-offset-top) [&>.\x6fs-scrollbar-vertical]:\x6db-(\x2d-scrollbar-offset-bottom) *:\x64ata-overlayscrollbars-viewport:\x6fverscroll-none py-12 max-h-[310px] max-w-[400px]"} style={{ "--scrollbar-offset-top": "6px", "--scrollbar-offset-bottom": "6px", maskComposite: "intersect" } as CSSProperties} data-overlayscrollbars-initialize="" data-overlayscrollbars="host">
          <div style={{ marginRight: "0px", marginBottom: "-24px", marginLeft: "0px", top: "-12px", right: "auto", left: "0px", width: "calc(100% + 0px)", padding: "12px 0px" }} data-overlayscrollbars-contents="" data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYHidden" tabIndex={-1}>
            <div className="flex flex-col flex-nowrap gap-4 text-center" style={{ "--actual-rows": "5" } as CSSProperties}>
              <div>
                <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5 group/context-menu-trigger cursor-pointer"} aria-haspopup="menu" aria-expanded="false" data-state="closed" id="bits-c87" tabIndex={-1} role="menuitem" aria-disabled="false">
                  <div className={"flex items-center gap-10 rounded-40 py-6 pl-16 \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x62g-surface-selected-secondary \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x74ext-foreground-selected-secondary"} style={{ minWidth: "188px" }}>
                    <svg className="w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.152.9C3.848.816 4.782.75 6 .75A24 24 0 0 1 8.848.9c1.362.164 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.539c-.07 1.31-.98 2.396-2.342 2.561-.696.084-1.63.15-2.848.15s-2.152-.066-2.848-.15C1.79 10.935.881 9.85.81 8.54.775 7.918.75 7.089.75 6s.025-1.918.06-2.539C.88 2.151 1.79 1.064 3.151.9m12 12c.696-.084 1.63-.15 2.848-.15s2.152.066 2.848.15c1.362.165 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.538c-.07 1.31-.98 2.398-2.343 2.562-.695.084-1.629.15-2.847.15s-2.152-.066-2.848-.15c-1.362-.165-2.271-1.251-2.343-2.562-.034-.62-.059-1.448-.059-2.538s.025-1.918.06-2.539c.07-1.31.98-2.396 2.342-2.561M6 12.75c-1.218 0-2.152.066-2.848.15C1.79 13.065.881 14.15.81 15.46.775 16.082.75 16.911.75 18s.025 1.918.06 2.538c.07 1.31.98 2.398 2.342 2.562.696.084 1.63.15 2.848.15s2.152-.066 2.848-.15c1.362-.165 2.271-1.251 2.343-2.562.034-.62.059-1.448.059-2.538s-.025-1.918-.06-2.539c-.07-1.31-.98-2.396-2.342-2.561-.696-.084-1.63-.15-2.848-.15M15.152.9A24 24 0 0 1 18 .75c1.218 0 2.152.066 2.848.15 1.362.164 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.539c-.07 1.31-.98 2.396-2.343 2.561-.695.084-1.629.15-2.847.15s-2.152-.066-2.848-.15c-1.362-.165-2.271-1.251-2.343-2.561-.034-.621-.059-1.45-.059-2.539s.025-1.918.06-2.539c.07-1.31.98-2.397 2.342-2.561" clipRule="evenodd" />
                    </svg>
                    <div className="flex grow items-center gap-10">
                      <span className="typ-label-large font-semibold">Providers</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex w-32 shrink-0 justify-center">
                        <svg className="size-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.292 12c0-5.102.22-8.225.41-9.978.08-.718.488-1.307 1.087-1.596.6-.29 1.317-.242 1.927.153 1.175.759 3.026 2.063 5.732 4.244 3.148 2.537 4.837 4.418 5.707 5.563a2.63 2.63 0 0 1 0 3.228c-.87 1.145-2.56 3.025-5.707 5.562-2.706 2.182-4.558 3.487-5.732 4.246-.61.394-1.327.442-1.927.152s-1.008-.878-1.086-1.596c-.191-1.753-.411-4.876-.411-9.978" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5 group/context-menu-trigger cursor-pointer"} aria-haspopup="menu" aria-expanded="false" data-state="closed" id="bits-c88" tabIndex={-1} role="menuitem" aria-disabled="false">
                  <div className={"flex items-center gap-10 rounded-40 py-6 pl-16 \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x62g-surface-selected-secondary \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x74ext-foreground-selected-secondary"} style={{ minWidth: "188px" }}>
                    <svg className="w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.27 2.536a.75.75 0 0 1 .927-.515l2.546.727v-.005a.75.75 0 0 1 1.502 0v.005l2.546-.727a.75.75 0 1 1 .412 1.443l-2.961.846a.75.75 0 0 1-1.496 0L.785 3.464a.75.75 0 0 1-.516-.928m19.987.207a.75.75 0 1 0-1.501 0v.005l-2.546-.727a.75.75 0 0 0-.413 1.443l2.962.846a.75.75 0 0 0 1.495 0l2.962-.846a.75.75 0 0 0-.413-1.443l-2.546.727zM5.2 13.91a6.2 6.2 0 0 0-1.07 1.047c-1.106 1.374-1.696 3.26-1.848 5.556-.055.832.627 1.495 1.439 1.495.711 0 1.25-.577 1.335-1.241.21-1.64.933-2.736 1.708-3.46l.028.102c.286 1.032 1.13 1.806 2.205 1.934.74.088 1.741.163 3.004.163s2.263-.075 3.003-.163c1.076-.128 1.92-.902 2.205-1.934l.029-.102c.774.725 1.496 1.821 1.707 3.46.085.664.623 1.241 1.335 1.241.811 0 1.493-.663 1.438-1.495-.151-2.296-.742-4.182-1.846-5.556a6.2 6.2 0 0 0-1.07-1.047l.42-.1a2.25 2.25 0 0 0 1.716-1.894l.668-5.005c.1-.75-.484-1.416-1.24-1.416h-1.492c-.623 0-1.15.457-1.239 1.074l-.316 2.214a.25.25 0 0 1-.248.215H6.931a.25.25 0 0 1-.249-.215l-.316-2.214a1.25 1.25 0 0 0-1.238-1.074H3.636c-.757 0-1.34.666-1.24 1.416l.667 5.005c.124.927.807 1.68 1.716 1.895zM12 12a2.252 2.252 0 1 0 0 4.504A2.252 2.252 0 0 0 12 12" clipRule="evenodd" />
                    </svg>
                    <div className="flex grow items-center gap-10">
                      <span className="typ-label-large font-semibold">Features</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex w-32 shrink-0 justify-center">
                        <svg className="size-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.292 12c0-5.102.22-8.225.41-9.978.08-.718.488-1.307 1.087-1.596.6-.29 1.317-.242 1.927.153 1.175.759 3.026 2.063 5.732 4.244 3.148 2.537 4.837 4.418 5.707 5.563a2.63 2.63 0 0 1 0 3.228c-.87 1.145-2.56 3.025-5.707 5.562-2.706 2.182-4.558 3.487-5.732 4.246-.61.394-1.327.442-1.927.152s-1.008-.878-1.086-1.596c-.191-1.753-.411-4.876-.411-9.978" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5 group/context-menu-trigger cursor-pointer"} aria-haspopup="menu" aria-expanded="false" data-state="closed" id="bits-c89" tabIndex={-1} role="menuitem" aria-disabled="false">
                  <div className={"flex items-center gap-10 rounded-40 py-6 pl-16 \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x62g-surface-selected-secondary \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x74ext-foreground-selected-secondary"} style={{ minWidth: "188px" }}>
                    <svg className="w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.24 14.877C.24 8.383 5.505 3.117 12 3.117s11.76 5.266 11.76 11.76c0 1.654-.342 3.23-.96 4.66-.511 1.185-1.865 1.479-2.878 1.069a20 20 0 0 0-4.456-1.213q.037-.25.037-.512a3.5 3.5 0 0 0-2.502-3.358v-5.65a1 1 0 1 0-2.002 0v5.65a3.505 3.505 0 0 0-2.465 3.87c-1.817.282-3.313.75-4.455 1.213-1.013.41-2.367.116-2.88-1.069a11.7 11.7 0 0 1-.959-4.66M12 4.87a1 1 0 0 0-1 1v.501a1 1 0 1 0 2.001 0v-.5a1 1 0 0 0-1-1.001M4.923 7.8a1 1 0 0 1 1.415 0l.354.354a1 1 0 0 1-1.415 1.415l-.354-.354a1 1 0 0 1 0-1.415m14.155 0a1 1 0 0 0-1.415 0l-.354.354a1 1 0 1 0 1.415 1.416l.354-.354a1 1 0 0 0 0-1.415m1.93 6.077a1 1 0 1 1 0 2.001h-.5a1 1 0 1 1 0-2.001zm-18.015 0a1 1 0 1 0 0 2.001h.5a1 1 0 0 0 0-2.001zm7.006 5.004a2.002 2.002 0 1 0 4.003 0 2.002 2.002 0 0 0-4.003 0" clipRule="evenodd" />
                    </svg>
                    <div className="flex grow items-center gap-10">
                      <span className="typ-label-large font-semibold">Volatility</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex w-32 shrink-0 justify-center">
                        <svg className="size-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.292 12c0-5.102.22-8.225.41-9.978.08-.718.488-1.307 1.087-1.596.6-.29 1.317-.242 1.927.153 1.175.759 3.026 2.063 5.732 4.244 3.148 2.537 4.837 4.418 5.707 5.563a2.63 2.63 0 0 1 0 3.228c-.87 1.145-2.56 3.025-5.707 5.562-2.706 2.182-4.558 3.487-5.732 4.246-.61.394-1.327.442-1.927.152s-1.008-.878-1.086-1.596c-.191-1.753-.411-4.876-.411-9.978" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"my-8 \x62order-t-[\x30.\x35px] \x62order-menu-border"} id="bits-c90" role="separator" />
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5"} id="bits-c91" tabIndex={-1} role="menuitem" aria-disabled="false">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-16" style={{ minWidth: "188px" }}>
                  <svg className="w-16 shrink-0 text-foreground-muted-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 .875a1 1 0 0 1 1 1v2.79c1.119.088 2.195.325 3.208.69l1.426-2.47a1 1 0 0 1 1.732 1l-1.33 2.304c.89.498 1.71 1.104 2.438 1.798l1.804-1.803a1 1 0 0 1 1.414 1.414l-1.888 1.888a11.6 11.6 0 0 1 1.85 3.713c.126.439.126.904 0 1.343-1.427 4.964-6.116 8.583-11.656 8.583-5.536 0-10.223-3.615-11.653-8.574a2.43 2.43 0 0 1 0-1.343 11.6 11.6 0 0 1 1.851-3.722L.308 7.598a1 1 0 0 1 1.414-1.414l1.804 1.803c.729-.694 1.548-1.3 2.438-1.798l-1.33-2.304a1 1 0 1 1 1.732-1l1.426 2.47A12.4 12.4 0 0 1 11 4.665v-2.79a1 1 0 0 1 1-1m0 18.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11" clipRule="evenodd" />
                  </svg>
                  <span className="typ-label-large grow text-foreground-muted-3">Hide Unavailable</span>
                  <div className="flex shrink-0">
                    <button className="flex h-24 w-[46px] min-w-[46px] items-center rounded-full px-4 focusable [transition:all_150ms_ease-in-out,scale_300ms_ease] enabled:cursor-pointer bg-toggle-background-off int-hover-scale-plus" data-state="unchecked" id="hide-unavailable" role="switch" aria-checked="false" aria-required="false" type="button">
                      <span className="pointer-events-none h-16 w-full rounded-full duration-100 ease-linear mr-[13px] ml-0 [transition:box-shadow_0.2s_linear,background-color_0.2s_linear,margin-left_0.1s_linear,margin-right_0.1s_linear_0.1s] bg-toggle-off effect-shadow-s" data-state="unchecked" id="bits-c93" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="os-scrollbar os-scrollbar-horizontal os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
            <div className="os-scrollbar-track">
              <div className="os-scrollbar-handle" />
            </div>
          </div>
          <div className="os-scrollbar os-scrollbar-vertical os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
            <div className="os-scrollbar-track">
              <div className="os-scrollbar-handle" />
            </div>
          </div>
        </div>
      </div>
      <div className={"\x62efore:\x62order-[\x30.\x35px] \x62efore:\x62order-solid \x62efore:\x62order-menu-border overflow-clip bg-menu-background rounded-24 effect-shadow-m \x6futline-none local-z-stack local-z-1 \x62efore:\x61bsolute \x62efore:\x69nset-0 before:-local-z-1 \x62efore:\x74ransform-gpu \x62efore:\x62ackdrop-blur-lg \x62efore:\x74ransition-all \x62efore:\x63ontent-[\"\"] \x62efore:\x61nimate-[\x63ontext-menu-content-blur-fade-in_0.\x35s_ease-in_forwards] \x62efore:\x72ounded-[\x69nherit]"} style={{ pointerEvents: "none", "--bits-dropdown-menu-content-transform-origin": "var(--bits-floating-transform-origin)", "--bits-dropdown-menu-content-available-width": "var(--bits-floating-available-width)", "--bits-dropdown-menu-content-available-height": "var(--bits-floating-available-height)", "--bits-dropdown-menu-anchor-width": "var(--bits-floating-anchor-width)", "--bits-dropdown-menu-anchor-height": "var(--bits-floating-anchor-height)", "--max-rows": "5", transform: "translateY(0px)", opacity: "1", display: "none" } as CSSProperties} data-import-mobile-style={"3"} role="menu" aria-orientation="vertical" data-state="open" data-side="bottom" tabIndex={-1} id="bits-c46" hidden data-site-import-observed-popup="" data-site-import-responsive="1372" {...({ shouldrender: "true" } as any)}>
        <div className={"os-component-thrill \x6fverscroll-none [&>.\x6fs-scrollbar-vertical]:\x6dt-(\x2d-scrollbar-offset-top) [&>.\x6fs-scrollbar-vertical]:\x6db-(\x2d-scrollbar-offset-bottom) *:\x64ata-overlayscrollbars-viewport:\x6fverscroll-none py-12 max-h-[310px] max-w-[400px]"} style={{ "--scrollbar-offset-top": "6px", "--scrollbar-offset-bottom": "6px", maskComposite: "intersect" } as CSSProperties} data-overlayscrollbars-initialize="" data-overlayscrollbars="host">
          <div style={{ marginRight: "0px", marginBottom: "-24px", marginLeft: "0px", top: "-12px", right: "auto", left: "0px", width: "calc(100% + 0px)", padding: "12px 0px" }} data-overlayscrollbars-contents="" data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYHidden" tabIndex={-1}>
            <div className="flex flex-col flex-nowrap gap-4 text-center" style={{ "--actual-rows": "5" } as CSSProperties}>
              <div>
                <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5 group/context-menu-trigger cursor-pointer"} aria-haspopup="menu" aria-expanded="false" data-state="closed" id="bits-c97" tabIndex={-1} role="menuitem" aria-disabled="false" data-highlighted="">
                  <div className={"flex items-center gap-10 rounded-40 py-6 pl-16 \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x62g-surface-selected-secondary \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x74ext-foreground-selected-secondary"} style={{ minWidth: "188px" }}>
                    <svg className="w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.152.9C3.848.816 4.782.75 6 .75A24 24 0 0 1 8.848.9c1.362.164 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.539c-.07 1.31-.98 2.396-2.342 2.561-.696.084-1.63.15-2.848.15s-2.152-.066-2.848-.15C1.79 10.935.881 9.85.81 8.54.775 7.918.75 7.089.75 6s.025-1.918.06-2.539C.88 2.151 1.79 1.064 3.151.9m12 12c.696-.084 1.63-.15 2.848-.15s2.152.066 2.848.15c1.362.165 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.538c-.07 1.31-.98 2.398-2.343 2.562-.695.084-1.629.15-2.847.15s-2.152-.066-2.848-.15c-1.362-.165-2.271-1.251-2.343-2.562-.034-.62-.059-1.448-.059-2.538s.025-1.918.06-2.539c.07-1.31.98-2.396 2.342-2.561M6 12.75c-1.218 0-2.152.066-2.848.15C1.79 13.065.881 14.15.81 15.46.775 16.082.75 16.911.75 18s.025 1.918.06 2.538c.07 1.31.98 2.398 2.342 2.562.696.084 1.63.15 2.848.15s2.152-.066 2.848-.15c1.362-.165 2.271-1.251 2.343-2.562.034-.62.059-1.448.059-2.538s-.025-1.918-.06-2.539c-.07-1.31-.98-2.396-2.342-2.561-.696-.084-1.63-.15-2.848-.15M15.152.9A24 24 0 0 1 18 .75c1.218 0 2.152.066 2.848.15 1.362.164 2.271 1.251 2.343 2.561.034.621.059 1.45.059 2.539s-.025 1.918-.06 2.539c-.07 1.31-.98 2.396-2.343 2.561-.695.084-1.629.15-2.847.15s-2.152-.066-2.848-.15c-1.362-.165-2.271-1.251-2.343-2.561-.034-.621-.059-1.45-.059-2.539s.025-1.918.06-2.539c.07-1.31.98-2.397 2.342-2.561" clipRule="evenodd" />
                    </svg>
                    <div className="flex grow items-center gap-10">
                      <span className="typ-label-large font-semibold">Providers</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex w-32 shrink-0 justify-center">
                        <svg className="size-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.292 12c0-5.102.22-8.225.41-9.978.08-.718.488-1.307 1.087-1.596.6-.29 1.317-.242 1.927.153 1.175.759 3.026 2.063 5.732 4.244 3.148 2.537 4.837 4.418 5.707 5.563a2.63 2.63 0 0 1 0 3.228c-.87 1.145-2.56 3.025-5.707 5.562-2.706 2.182-4.558 3.487-5.732 4.246-.61.394-1.327.442-1.927.152s-1.008-.878-1.086-1.596c-.191-1.753-.411-4.876-.411-9.978" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5 group/context-menu-trigger cursor-pointer"} aria-haspopup="menu" aria-expanded="false" data-state="closed" id="bits-c98" tabIndex={-1} role="menuitem" aria-disabled="false">
                  <div className={"flex items-center gap-10 rounded-40 py-6 pl-16 \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x62g-surface-selected-secondary \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x74ext-foreground-selected-secondary"} style={{ minWidth: "188px" }}>
                    <svg className="w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.27 2.536a.75.75 0 0 1 .927-.515l2.546.727v-.005a.75.75 0 0 1 1.502 0v.005l2.546-.727a.75.75 0 1 1 .412 1.443l-2.961.846a.75.75 0 0 1-1.496 0L.785 3.464a.75.75 0 0 1-.516-.928m19.987.207a.75.75 0 1 0-1.501 0v.005l-2.546-.727a.75.75 0 0 0-.413 1.443l2.962.846a.75.75 0 0 0 1.495 0l2.962-.846a.75.75 0 0 0-.413-1.443l-2.546.727zM5.2 13.91a6.2 6.2 0 0 0-1.07 1.047c-1.106 1.374-1.696 3.26-1.848 5.556-.055.832.627 1.495 1.439 1.495.711 0 1.25-.577 1.335-1.241.21-1.64.933-2.736 1.708-3.46l.028.102c.286 1.032 1.13 1.806 2.205 1.934.74.088 1.741.163 3.004.163s2.263-.075 3.003-.163c1.076-.128 1.92-.902 2.205-1.934l.029-.102c.774.725 1.496 1.821 1.707 3.46.085.664.623 1.241 1.335 1.241.811 0 1.493-.663 1.438-1.495-.151-2.296-.742-4.182-1.846-5.556a6.2 6.2 0 0 0-1.07-1.047l.42-.1a2.25 2.25 0 0 0 1.716-1.894l.668-5.005c.1-.75-.484-1.416-1.24-1.416h-1.492c-.623 0-1.15.457-1.239 1.074l-.316 2.214a.25.25 0 0 1-.248.215H6.931a.25.25 0 0 1-.249-.215l-.316-2.214a1.25 1.25 0 0 0-1.238-1.074H3.636c-.757 0-1.34.666-1.24 1.416l.667 5.005c.124.927.807 1.68 1.716 1.895zM12 12a2.252 2.252 0 1 0 0 4.504A2.252 2.252 0 0 0 12 12" clipRule="evenodd" />
                    </svg>
                    <div className="flex grow items-center gap-10">
                      <span className="typ-label-large font-semibold">Features</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex w-32 shrink-0 justify-center">
                        <svg className="size-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.292 12c0-5.102.22-8.225.41-9.978.08-.718.488-1.307 1.087-1.596.6-.29 1.317-.242 1.927.153 1.175.759 3.026 2.063 5.732 4.244 3.148 2.537 4.837 4.418 5.707 5.563a2.63 2.63 0 0 1 0 3.228c-.87 1.145-2.56 3.025-5.707 5.562-2.706 2.182-4.558 3.487-5.732 4.246-.61.394-1.327.442-1.927.152s-1.008-.878-1.086-1.596c-.191-1.753-.411-4.876-.411-9.978" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-visible \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5 group/context-menu-trigger cursor-pointer"} aria-haspopup="menu" aria-expanded="false" data-state="closed" id="bits-c99" tabIndex={-1} role="menuitem" aria-disabled="false">
                  <div className={"flex items-center gap-10 rounded-40 py-6 pl-16 \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x62g-surface-selected-secondary \x67roup-data-[\x73tate=\x6fpen]/\x63ontext-menu-trigger:\x74ext-foreground-selected-secondary"} style={{ minWidth: "188px" }}>
                    <svg className="w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.24 14.877C.24 8.383 5.505 3.117 12 3.117s11.76 5.266 11.76 11.76c0 1.654-.342 3.23-.96 4.66-.511 1.185-1.865 1.479-2.878 1.069a20 20 0 0 0-4.456-1.213q.037-.25.037-.512a3.5 3.5 0 0 0-2.502-3.358v-5.65a1 1 0 1 0-2.002 0v5.65a3.505 3.505 0 0 0-2.465 3.87c-1.817.282-3.313.75-4.455 1.213-1.013.41-2.367.116-2.88-1.069a11.7 11.7 0 0 1-.959-4.66M12 4.87a1 1 0 0 0-1 1v.501a1 1 0 1 0 2.001 0v-.5a1 1 0 0 0-1-1.001M4.923 7.8a1 1 0 0 1 1.415 0l.354.354a1 1 0 0 1-1.415 1.415l-.354-.354a1 1 0 0 1 0-1.415m14.155 0a1 1 0 0 0-1.415 0l-.354.354a1 1 0 1 0 1.415 1.416l.354-.354a1 1 0 0 0 0-1.415m1.93 6.077a1 1 0 1 1 0 2.001h-.5a1 1 0 1 1 0-2.001zm-18.015 0a1 1 0 1 0 0 2.001h.5a1 1 0 0 0 0-2.001zm7.006 5.004a2.002 2.002 0 1 0 4.003 0 2.002 2.002 0 0 0-4.003 0" clipRule="evenodd" />
                    </svg>
                    <div className="flex grow items-center gap-10">
                      <span className="typ-label-large font-semibold">Volatility</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex w-32 shrink-0 justify-center">
                        <svg className="size-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.292 12c0-5.102.22-8.225.41-9.978.08-.718.488-1.307 1.087-1.596.6-.29 1.317-.242 1.927.153 1.175.759 3.026 2.063 5.732 4.244 3.148 2.537 4.837 4.418 5.707 5.563a2.63 2.63 0 0 1 0 3.228c-.87 1.145-2.56 3.025-5.707 5.562-2.706 2.182-4.558 3.487-5.732 4.246-.61.394-1.327.442-1.927.152s-1.008-.878-1.086-1.596c-.191-1.753-.411-4.876-.411-9.978" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"my-8 \x62order-t-[\x30.\x35px] \x62order-menu-border"} id="bits-c100" role="separator" />
              <div className={"flex flex-1 flex-col justify-center max-h-[36px] min-h-[36px] rounded-40 select-none overflow-clip \x2doutline-offset-2 \x68over:\x6futline-none \x66ocus-visible:\x6futline-2 \x66ocus-visible:\x6futline-foreground-primary \x74ransform-gpu mx-12 [transition:all_150ms,scale_300ms] data-highlighted:hover-scale cursor-pointer font-semibold focusable text-left pointer-events-none opacity-40 text-foreground-muted-3 \x64ata-highlighted:\x74ext-foreground-primary \x64ata-highlighted:\x62g-surface-5"} id="bits-c101" tabIndex={-1} role="menuitem" aria-disabled="true" data-disabled="">
                <div className="flex items-center gap-10 rounded-40 py-6 pl-16 pr-40" style={{ minWidth: "188px" }}>
                  <span className="block min-w-0 typ-label-large grow text-left select-none">
                    <span className="inline-block max-w-full min-w-0 truncate align-bottom">Reset Filters</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="os-scrollbar os-scrollbar-horizontal os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
            <div className="os-scrollbar-track">
              <div className="os-scrollbar-handle" />
            </div>
          </div>
          <div className="os-scrollbar os-scrollbar-vertical os-theme-thrill os-scrollbar-auto-hide os-scrollbar-auto-hide-hidden os-scrollbar-handle-interactive os-scrollbar-track-interactive os-scrollbar-cornerless os-scrollbar-unusable" style={{ "--os-viewport-percent": "1", "--os-scroll-direction": "0" } as CSSProperties}>
            <div className="os-scrollbar-track">
              <div className="os-scrollbar-handle" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ImportedSectionSecurityCheck() {
  return (
    <section className="flex w-full max-w-[313px] flex-col rounded-24 bg-surface-2 items-center px-32 pt-40 pb-48 text-center">
      <div className="relative flex h-48 w-full items-start justify-center">
        <div className="absolute flex items-center justify-center">
          <svg className="size-24 text-foreground-primary" aria-hidden="true" id="e5FjZU8wv7u1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64" shapeRendering="geometricPrecision" {...({ "text-rendering": "geometricPrecision" } as any)}>
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u2" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(2.828427-2.828427 2.828427 2.828427 6.072701 13.615179)" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u3" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(0-4 4 0 0.596945 37.33334)" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u4" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(-2.828427-2.828427 2.828427-2.828427 13.615182 57.927299)" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u5" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(4 0 0 4 26.666659 47.3334)" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u6" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(2.828427-2.828427 2.828427 2.828427 39.071112 46.613591)" opacity="0.8" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u7" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(0-4 4 0 47.3334 37.33334)" opacity="0.6" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u8" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(-2.828427-2.828427 2.828427-2.828427 46.613593 24.92889)" opacity="0.4" />
            <path className={"\x66ill-current \x73troke-transparent"} id="e5FjZU8wv7u9" d="M1.33333,0c-.19203,0-.352696.007809-.486796.020101-.529634.048551-.807968.495052-.825668.933662C0.009966,1.22358,0,1.58415,0,2s.009966.77642.020866,1.04624c.0177.43859.296034.88509.825668.93366.1341.0123.294766.0201.486796.0201s.3527-.0078.4868-.0201c.52964-.04857.80797-.49507.82567-.93366.0109-.26982.02087-.63039.02087-1.04624s-.00997-.77642-.02087-1.046237c-.0177-.43861-.29603-.885111-.82567-.933662C1.68603,0.007809,1.52537,0,1.33333,0Z" transform="matrix(4 0 0 4 26.666659 0.6666)" opacity="0.2" />
          </svg>
        </div>
      </div>
      <h2 className="typ-heading-medium font-bold text-foreground-primary uppercase" id="fastly-challenge-title">Security check</h2>
      <p className="typ-paragraph-medium pt-16 font-medium text-foreground-tertiary" aria-live="polite">Preparing Your Security Check</p>
      <div />
    </section>
  );
}

function ImportedHeader() {
  return (
    <header className={"@container/page-frame fixed top-0 left-0 z-header grid \x68-(\x2d-bl-header-height) w-full \x70e-(\x2d-bl-right-panel-offset-x) duration-300 ease-in-out \x73m:\x70s-(\x2d-bl-left-nav-default-offset-x) \x6cg:\x70s-(\x2d-bl-left-nav-offset-x)"}>
      <div className={"@container/page-header pointer-events-auto relative flex h-full justify-center local-z-stack sm:pb-16 grow \x6dax-sm:\x62g-gradient-to-b \x6dax-sm:\x67radient-persist sm:bg-header-background sm:effect-blur-m"}>
        <div className={"grid h-[60px] grid-cols-[1fr_minmax(0,auto)_1fr] \x6dax-sm:\x77-full bl-content-padding \x6dax-sm:\x70x-20 sm:mx-auto sm:h-full sm:w-full \x73m:\x6dax-w-(\x2d-bl-header-max-width,\x76ar(\x2d-bl-content-max-width)) \x6dotion-safe:\x74ransition-[\x6dax-width] \x6dotion-safe:\x64uration-300 \x6dotion-safe:\x65ase-[\x65ase]"}>
          <div className={"flex items-end justify-start \x73m:\x6austify-end"}>
            <div className={"ms-4 me-12 hidden h-[42px] min-w-0 flex-1 items-center sm:mb-6 \x73m:\x66lex"}>
              <button className="flex w-full max-w-[86px] min-w-48 int-hover-scale cursor-pointer text-foreground-primary" aria-label="Thrill logo">
                <svg className="w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 20" fill="none">
                  <path className={"\x66ill-current"} d="M20.4266 4.56681H17.2569L16.2408 8.37525H15.9923V0.00105366H9.98967V14.9551H6.00264V9.32658H8.50104V4.56681H6.00264V0.00105366H0V16.1939C0 18.2921 1.72845 20 3.85371 20H8.52313L9.74196 15.4311H9.99046V20H15.9931V10.4719C15.9931 9.85328 16.5035 9.33983 17.1299 9.32736C17.7246 9.32736 18.2777 9.70749 18.2777 10.4711V20H24.2804V8.37291C24.2804 6.27391 22.5519 4.56681 20.4274 4.56681" />
                  <path className={"\x66ill-current"} d="M43.1273 4.56624H37.1246V19.9994H43.1273V4.56624Z" />
                  <path className={"\x66ill-current"} d="M43.1273 0.00102984H37.1247V3.25861H43.1273V0.00102984Z" />
                  <path className={"\x66ill-current"} d="M58.5853 19.999H55.9678C54.2796 19.999 52.8043 18.9308 52.2955 17.3413L52.0273 16.503L51.0948 19.999H48.4718C46.3473 19.999 44.6181 18.2919 44.6181 16.1929V0H50.6207V14.954H52.1085V0H58.1112V14.954H59.9469L58.5853 19.999Z" />
                  <path className={"\x66ill-current"} d="M32.0189 8.3747H31.7704V4.56626H25.7677V19.9995H31.7704V10.4425C31.7704 9.82702 32.2776 9.32681 32.9001 9.32681H35.6375V4.56704H33.0342L32.0181 8.37548L32.0189 8.3747Z" />
                </svg>
              </button>
            </div>
            <div className="mb-8 self-end sm:mb-6">
              <div className="grid grid-cols-1 grid-rows-1" style={{ placeItems: "end start" } as CSSProperties}>
                <div className={"\x63ol-start-1 \x72ow-start-1 rounded-full"}>
                  <button className={"hidden \x6dax-sm:\x62lock"}>
                    <svg className={"h-[36px] w-48 text-foreground-primary \x6din-[\x3428px]:\x77-[\x360px]"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 20" fill="none">
                      <path className={"\x66ill-current"} d="M20.4266 4.56681H17.2569L16.2408 8.37525H15.9923V0.00105366H9.98967V14.9551H6.00264V9.32658H8.50104V4.56681H6.00264V0.00105366H0V16.1939C0 18.2921 1.72845 20 3.85371 20H8.52313L9.74196 15.4311H9.99046V20H15.9931V10.4719C15.9931 9.85328 16.5035 9.33983 17.1299 9.32736C17.7246 9.32736 18.2777 9.70749 18.2777 10.4711V20H24.2804V8.37291C24.2804 6.27391 22.5519 4.56681 20.4274 4.56681" />
                      <path className={"\x66ill-current"} d="M43.1273 4.56624H37.1246V19.9994H43.1273V4.56624Z" />
                      <path className={"\x66ill-current"} d="M43.1273 0.00102984H37.1247V3.25861H43.1273V0.00102984Z" />
                      <path className={"\x66ill-current"} d="M58.5853 19.999H55.9678C54.2796 19.999 52.8043 18.9308 52.2955 17.3413L52.0273 16.503L51.0948 19.999H48.4718C46.3473 19.999 44.6181 18.2919 44.6181 16.1929V0H50.6207V14.954H52.1085V0H58.1112V14.954H59.9469L58.5853 19.999Z" />
                      <path className={"\x66ill-current"} d="M32.0189 8.3747H31.7704V4.56626H25.7677V19.9995H31.7704V10.4425C31.7704 9.82702 32.2776 9.32681 32.9001 9.32681H35.6375V4.56704H33.0342L32.0181 8.37548L32.0189 8.3747Z" />
                    </svg>
                  </button>
                  <div className={"hidden \x73m:\x62lock"}>
                    <div>
                      <button className="relative flex size-[42px] items-center justify-center rounded-full focusable transition-all text-control-primary-foreground hover:text-control-primary-foreground-active bg-control-primary hover:bg-control-primary-active int-hover-scale-plus enabled:cursor-pointer size-[36px] rounded-full sm:size-[42px]" aria-label="Rewards">
                        <svg className="size-18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M7.625 2.5C6.786 2.5 6 3.244 6 4.5c0 .494.146.935.376 1.274 1.218-.012 2.705-.02 4.482-.023a6.2 6.2 0 0 0-.872-1.729C9.302 3.073 8.47 2.5 7.625 2.5M4 4.5c0 .452.068.89.195 1.3-.667.01-1.177.02-1.539.027C2.11 5.84 1.257 6.05.94 6.895.828 7.192.75 7.559.75 8s.078.808.19 1.105c.317.846 1.17 1.056 1.716 1.068 1.24.027 4.225.077 9.344.077 5.12 0 8.104-.05 9.344-.077.546-.012 1.399-.222 1.717-1.068.111-.297.189-.664.189-1.105s-.078-.808-.19-1.105c-.317-.846-1.17-1.056-1.716-1.068-.362-.008-.872-.018-1.54-.028.128-.41.196-.847.196-1.299 0-2.058-1.401-4-3.625-4-1.78 0-3.136 1.177-3.983 2.353q-.21.29-.392.598a8 8 0 0 0-.392-.598C10.761 1.677 9.405.5 7.625.5 5.402.5 4 2.442 4 4.5m9.142 1.25c1.777.004 3.264.012 4.482.024.23-.34.376-.78.376-1.274 0-1.256-.786-2-1.625-2-.845 0-1.677.573-2.36 1.522a6.2 6.2 0 0 0-.873 1.729M2.25 11.66v-.015q.211.025.373.027c1.19.026 3.954.073 8.627.077v11.498c-2.658-.016-4.591-.119-5.885-.222-1.564-.124-2.803-1.3-2.94-2.888-.094-1.076-.175-2.598-.175-4.637zm19.127.012c-1.19.026-3.954.073-8.627.077v11.498c2.658-.016 4.591-.119 5.885-.222 1.564-.124 2.803-1.3 2.94-2.888.094-1.076.175-2.598.175-4.637v-3.855q-.211.025-.373.027" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid h-full grid-cols-1 grid-rows-1 place-items-center">
            <svg className="pointer-events-none absolute" width="0" height="0" aria-hidden="true">
              <defs>
                <clipPath clipPathUnits="objectBoundingBox" id="c2">
                  <path d="M 0.993 1 V 0 H 0.008 C 0.271 0 0.484 0.197 0.484 0.441 V 0.529 C 0.484 0.789 0.713 1 0.993 1 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className={"h-full sm:h-[68px] mx-40 relative flex justify-center md:mx-48 \x6dax-page-frame-834:\x6dx-[\x336px] \x6dd:\x6dax-page-frame-834:\x6dx-[\x344px] local-z-1 \x63ol-start-1 \x72ow-start-1"}>
              <div className="pointer-events-none absolute top-0 right-[98%] -local-z-1 aspect-63/68 h-full">
                <div className="size-full -local-z-1 aspect-63/68">
                  <div className={"pointer-events-none size-full \x74ransform-gpu bg-background-secondary"} style={{ clipPath: "url(\"#c2\")" } as CSSProperties} aria-hidden="true" />
                </div>
              </div>
              <div className="grid w-full bg-background-secondary">
                <div className="-mx-12 flex items-center">
                  <div className="flex gap-8">
                    <button className="tActionButton tActionButton--with-text tActionButton--tertiary tActionButton--small min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale" type="button" tabIndex={0} aria-label="Log in">
                      <div className={"tActionButton__container rounded-40 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <span className="tActionButton__text whitespace-nowrap uppercase">Log in</span>
                        </div>
                      </div>
                    </button>
                    <button className="tActionButton tActionButton--with-text tActionButton--primary tActionButton--small min-w-max grid grid-cols-1 grid-rows-1 place-items-center cursor-pointer focusable int-hover-scale" type="button" tabIndex={0} aria-label="Sign up">
                      <div className={"tActionButton__container rounded-40 \x63ol-start-1 \x63ol-end-2 \x72ow-start-1 \x72ow-end-2 flex items-center justify-center w-full"}>
                        <div className="tActionButton__content flex items-center justify-center">
                          <span className="tActionButton__text whitespace-nowrap uppercase">Sign up</span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute top-0 left-[98%] aspect-63/68 h-full -local-z-1">
                <div className={"size-full -local-z-1 aspect-63/68 \x72otate-y-180"}>
                  <div className={"pointer-events-none size-full \x74ransform-gpu bg-background-secondary"} style={{ clipPath: "url(\"#c2\")" } as CSSProperties} aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
          <div className={"flex items-end justify-end \x73m:\x6austify-start"}>
            <div className="mb-8 self-end sm:mb-6">
              <div className="grid grid-cols-1 grid-rows-1" style={{ placeItems: "end" }}>
                <div className={"\x63ol-start-1 \x72ow-start-1 size-[36px] rounded-full sm:size-[42px]"}>
                  <div className={"hidden \x6dax-sm:\x62lock"}>
                    <button>
                      <span className="flex int-hover-scale-plus cursor-pointer items-center justify-center gap-6 text-foreground-primary">
                        <img className="size-[36px]" src="/site-assets/3009512c910e8651.webp" alt="Avatar" />
                        <svg className={"size-8 shrink-0 transition-transform duration-300 \x6dax-sm:\x68idden \x6dax-page-frame-716:\x68idden false"} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                          <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 4.292c-5.102 0-8.225.22-9.978.41-.718.08-1.307.488-1.596 1.087-.29.6-.242 1.317.153 1.927.759 1.175 2.063 3.026 4.244 5.732 2.537 3.148 4.418 4.837 5.563 5.707a2.63 2.63 0 0 0 3.228 0c1.145-.87 3.025-2.56 5.563-5.707 2.182-2.706 3.486-4.558 4.245-5.732.394-.61.442-1.327.152-1.927-.289-.6-.878-1.008-1.596-1.086-1.752-.191-4.875-.411-9.978-.411" clipRule="evenodd" />
                        </svg>
                      </span>
                    </button>
                  </div>
                  <div className={"hidden \x73m:\x62lock"}>
                    <button className="relative flex size-[42px] items-center justify-center rounded-full focusable transition-all text-control-primary-foreground hover:text-control-primary-foreground-active bg-control-primary hover:bg-control-primary-active int-hover-scale-plus enabled:cursor-pointer" aria-label="Notifications">
                      <svg className="size-18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                        <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M12 .25a8.35 8.35 0 0 0-8.32 7.665l-.27 3.277a7.25 7.25 0 0 1-1.056 3.214l-.938 1.52c-.395.64-.545 1.393-.297 2.07.26.708.89 1.165 1.692 1.287 1.588.241 4.359.467 9.19.467s7.6-.226 9.188-.467c.803-.123 1.433-.579 1.692-1.286.249-.678.099-1.43-.296-2.07l-.939-1.521a7.25 7.25 0 0 1-1.055-3.214l-.27-3.277A8.35 8.35 0 0 0 12.001.25M7.748 21.18c1.212.044 2.62.07 4.253.07s3.04-.026 4.252-.07a4.75 4.75 0 0 1-8.505 0M12.5 2.626a.875.875 0 0 0 0 1.75c1.828 0 3.459 1.54 3.628 3.694a.875.875 0 0 0 1.745-.138c-.231-2.936-2.51-5.306-5.373-5.306" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={"relative ms-auto me-4 hidden h-[42px] sm:mb-6 \x73m:\x62lock"}>
              <div className={"absolute right-0 transition-transform duration-300 \x74ranslate-x-[\x2d62px] \x6dax-page-frame-834:\x74ranslate-x-[\x2d54px]"}>
                <div>
                  <button className={"relative flex size-[42px] items-center justify-center rounded-full focusable transition-all text-control-primary-foreground hover:text-control-primary-foreground-active bg-control-primary hover:bg-control-primary-active int-hover-scale-plus enabled:cursor-pointer [transition:opacity_50ms_ease-in-out,background-color_150ms_ease-out,color_150ms_ease-out,scale_150ms_ease-out] opacity-100 \x64elay-150"} aria-expanded="false" aria-haspopup="dialog" data-state="closed" id="bits-c844" aria-label="Search games">
                    <svg className="size-18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M.75 11C.75 5.34 5.34.75 11 .75S21.25 5.34 21.25 11c0 2-.572 3.865-1.562 5.442l.303.252.034.027c.817.678 1.628 1.351 2.43 2.094.96.892 1.093 2.279.159 3.245a24 24 0 0 1-.553.553c-.966.936-2.352.803-3.243-.16-.743-.801-1.415-1.613-2.092-2.43l-.028-.034-.252-.304A10.2 10.2 0 0 1 11 21.25C5.34 21.25.75 16.66.75 11m2.5 0a7.75 7.75 0 1 1 15.5 0 7.75 7.75 0 0 1-15.5 0" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="absolute right-0 transition-transform duration-300">
                <button className="relative flex size-[42px] items-center justify-center rounded-full focusable transition-all text-control-primary-foreground hover:text-control-primary-foreground-active bg-control-primary hover:bg-control-primary-active int-hover-scale-plus enabled:cursor-pointer" aria-label="Chat">
                  <svg className="size-18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
                    <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M11 .75C5.34.75.75 5.34.75 11c0 1.9.517 3.68 1.418 5.205-.433 1.05-.87 2.277-1.152 3.411-.21.84.536 1.553 1.365 1.323 1.093-.304 2.288-.74 3.329-1.158a10.2 10.2 0 0 0 5.108 1.467 7.5 7.5 0 0 1 10.43-10.43C21.152 5.241 16.6.75 11 .75M23.25 17a6.25 6.25 0 1 0-3.036 5.361c.426.19.9.383 1.401.547.826.27 1.59-.457 1.338-1.297a11 11 0 0 0-.557-1.456A6.2 6.2 0 0 0 23.25 17" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute top-[-620px] flex max-w-full justify-center overflow-hidden opacity-50 local-z-2">
          <svg className="size-[690px] min-w-[690px]" viewBox="0 0 690 690" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_f_2869_12846)">
              <path d="M200 345C200 264.919 264.919 200 345 200V200C425.081 200 490 264.919 490 345V345C490 425.081 425.081 490 345 490V490C264.919 490 200 425.081 200 345V345Z" fill="var(--color-effect-glassmorphism)" />
            </g>
            <defs>
              <filter id="filter0_f_2869_12846" x="0" y="0" width="690" height="690" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="100" result="effect1_foregroundBlur_2869_12846" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </header>
  );
}

function ImportedNav() {
  return (
    <nav className={"fixed bottom-0 grid \x70x-(\x2d-bl-bottom-nav-padding-x) \x70t-(\x2d-bl-bottom-nav-padding-top) \x70b-(\x2d-bl-bottom-nav-padding-bottom) w-full \x68-(\x2d-bl-bottom-nav-offset-y) pointer-events-auto \x7a-bottom-nav \x62g-linear-180 \x66rom-gradient-persist-end \x66rom-[\x314.\x312%] \x74o-gradient-persist-start \x74o-[\x352.\x348%] \x73m:\x69nvisible \x73m:\x74ranslate-y-(\x2d-bl-bottom-nav-offset-y) transition-all local-z-stack"}>
      <div className={"relative local-z-stack rounded-64 will-change-transform \x63ontain-layout \x68-(\x2d-bl-bottom-nav-height) grid grid-cols-5 px-14 py-4 bg-bottom-navigation-background effect-blur-elevation-soft"}>
        <div className={"absolute \x6frigin-top-left rounded-[46px] bg-bottom-navigation-selected-surface will-change-transform \x63ontain-layout"} style={{ width: "315px", height: "54px", transform: "translate(299px, 4px)" }} data-site-import-responsive="882" />
        <button className={"local-z-1 \x62ottom-nav-tab \x6futline-none flex flex-1 grow flex-col items-center justify-center rounded-12 text-foreground-muted-1 gap-8 transition-colors duration-200 ease-in-out svelte-1e6ihbk"} role="button" tabIndex={0}>
          <div className="relative">
            <svg className="size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M4.068 22.978c1.636.133 4.231.272 7.932.272 3.7 0 6.296-.139 7.932-.272a3.296 3.296 0 0 0 3.046-3.046c.133-1.636.272-4.231.272-7.932 0-3.7-.139-6.296-.272-7.932a3.296 3.296 0 0 0-3.046-3.046C18.296.889 15.701.75 12 .75c-3.7 0-6.296.139-7.932.272a3.296 3.296 0 0 0-3.046 3.046C.889 5.704.75 8.299.75 12c0 3.7.139 6.296.272 7.932a3.296 3.296 0 0 0 3.046 3.046M6 6a1 1 0 1 0 0 2h12a1 1 0 1 0 0-2zM5 17a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1m0-5a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1" clipRule="evenodd" />
            </svg>
          </div>
          <span className="block min-w-0 typ-label-xxsmall max-w-full font-bold uppercase select-none">
            <span className="inline-block max-w-full min-w-0 truncate align-bottom">Menu</span>
          </span>
        </button>
        <a className={"local-z-1 \x62ottom-nav-tab \x6futline-none flex flex-1 grow flex-col items-center justify-center rounded-12 text-bottom-navigation-selected-foreground gap-8 transition-colors duration-200 ease-in-out svelte-1e6ihbk"} href="/casino" role="button" tabIndex={0}>
          <div className="relative">
            <svg className="size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M13.591.785a2.65 2.65 0 0 0-3.191 0 76 76 0 0 1-2.372 1.712l-.021.015C5.77 4.084 3.443 5.72 1.962 7.747l-.005.006C.84 9.381.474 11.4.961 13.278c.877 3.599 5.034 5.386 8.456 4.237-.348 1.581-.669 3.216-.822 4.463-.106.861.512 1.6 1.367 1.678a22.3 22.3 0 0 0 4.076 0c.855-.079 1.473-.817 1.367-1.678-.153-1.246-.474-2.88-.821-4.46 3.42 1.143 7.57-.645 8.446-4.24.485-1.874.174-3.924-1-5.53-1.482-2.028-3.81-3.664-6.046-5.235l-.021-.016c-.814-.572-1.617-1.136-2.372-1.712" clipRule="evenodd" />
            </svg>
          </div>
          <span className="block min-w-0 typ-label-xxsmall max-w-full font-bold uppercase select-none">
            <span className="inline-block max-w-full min-w-0 truncate align-bottom">Casino</span>
          </span>
        </a>
        <a className={"local-z-1 \x62ottom-nav-tab \x6futline-none flex flex-1 grow flex-col items-center justify-center rounded-12 text-foreground-muted-1 gap-8 transition-colors duration-200 ease-in-out svelte-1e6ihbk"} href="/sports" role="button" tabIndex={0}>
          <div className="relative">
            <svg className="size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M3.504 3.283C5.394 1.393 7.993.257 11.037.06a1 1 0 0 0-.039.275V4.45q-.067.032-.133.068a22.5 22.5 0 0 0-2.64 1.71 27 27 0 0 0-2.632 2.23 3 3 0 0 0-.166.176L.942 7.436c.55-1.605 1.418-3.008 2.562-4.153m1.368 7.272L.45 9.375Q.251 10.53.25 11.779c0 3.46 1.167 6.41 3.254 8.496q.334.334.697.637l2.75-3.873a3 3 0 0 1-.068-.135 28 28 0 0 1-1.23-3.195 23.5 23.5 0 0 1-.78-3.154m3.656 7.717L5.853 22.04c1.751.968 3.835 1.49 6.147 1.49 2.287 0 4.352-.51 6.091-1.46l-2.804-3.742-.046.007c-.67.095-1.72.201-3.086.201-1.416 0-2.596-.114-3.339-.21a3 3 0 0 1-.288-.054m8.423-1.058 2.8 3.737a10 10 0 0 0 .745-.676c2.087-2.086 3.254-5.036 3.254-8.496q-.001-1.251-.2-2.406l-4.424 1.181-.009.057a23.5 23.5 0 0 1-.771 3.098 28 28 0 0 1-1.25 3.236 3 3 0 0 1-.145.27m1.62-8.582 4.487-1.198c-.55-1.604-1.418-3.007-2.562-4.15C18.606 1.392 16.006.256 12.96.06q.038.132.038.275V4.45q.068.03.135.067c.596.324 1.518.875 2.64 1.71a27 27 0 0 1 2.633 2.23q.087.085.165.176m-6.75-2.359a.37.37 0 0 1 .357 0c.52.284 1.361.785 2.401 1.558 1.1.818 1.943 1.586 2.436 2.063a.42.42 0 0 1 .131.38 21.5 21.5 0 0 1-.706 2.83 26 26 0 0 1-1.159 3.002.42.42 0 0 1-.322.25c-.586.082-1.542.18-2.804.18-1.312 0-2.405-.106-3.083-.193a.47.47 0 0 1-.372-.275 26 26 0 0 1-1.141-2.964 21.5 21.5 0 0 1-.707-2.83.42.42 0 0 1 .131-.38A25 25 0 0 1 9.42 7.83a20.5 20.5 0 0 1 2.401-1.558" clipRule="evenodd" />
            </svg>
          </div>
          <span className="block min-w-0 typ-label-xxsmall max-w-full font-bold uppercase select-none">
            <span className="inline-block max-w-full min-w-0 truncate align-bottom">Sports</span>
          </span>
        </a>
        <button className={"local-z-1 \x62ottom-nav-tab \x6futline-none flex flex-1 grow flex-col items-center justify-center rounded-12 text-foreground-muted-1 gap-8 transition-colors duration-200 ease-in-out svelte-1e6ihbk"} role="button" tabIndex={0}>
          <div className="relative">
            <svg className="size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M7.625 2.5C6.786 2.5 6 3.244 6 4.5c0 .494.146.935.376 1.274 1.218-.012 2.705-.02 4.482-.023a6.2 6.2 0 0 0-.872-1.729C9.302 3.073 8.47 2.5 7.625 2.5M4 4.5c0 .452.068.89.195 1.3-.667.01-1.177.02-1.539.027C2.11 5.84 1.257 6.05.94 6.895.828 7.192.75 7.559.75 8s.078.808.19 1.105c.317.846 1.17 1.056 1.716 1.068 1.24.027 4.225.077 9.344.077 5.12 0 8.104-.05 9.344-.077.546-.012 1.399-.222 1.717-1.068.111-.297.189-.664.189-1.105s-.078-.808-.19-1.105c-.317-.846-1.17-1.056-1.716-1.068-.362-.008-.872-.018-1.54-.028.128-.41.196-.847.196-1.299 0-2.058-1.401-4-3.625-4-1.78 0-3.136 1.177-3.983 2.353q-.21.29-.392.598a8 8 0 0 0-.392-.598C10.761 1.677 9.405.5 7.625.5 5.402.5 4 2.442 4 4.5m9.142 1.25c1.777.004 3.264.012 4.482.024.23-.34.376-.78.376-1.274 0-1.256-.786-2-1.625-2-.845 0-1.677.573-2.36 1.522a6.2 6.2 0 0 0-.873 1.729M2.25 11.66v-.015q.211.025.373.027c1.19.026 3.954.073 8.627.077v11.498c-2.658-.016-4.591-.119-5.885-.222-1.564-.124-2.803-1.3-2.94-2.888-.094-1.076-.175-2.598-.175-4.637zm19.127.012c-1.19.026-3.954.073-8.627.077v11.498c2.658-.016 4.591-.119 5.885-.222 1.564-.124 2.803-1.3 2.94-2.888.094-1.076.175-2.598.175-4.637v-3.855q-.211.025-.373.027" clipRule="evenodd" />
            </svg>
          </div>
          <span className="block min-w-0 typ-label-xxsmall max-w-full font-bold uppercase select-none">
            <span className="inline-block max-w-full min-w-0 truncate align-bottom">Rewards</span>
          </span>
        </button>
        <button className={"local-z-1 \x62ottom-nav-tab \x6futline-none flex flex-1 grow flex-col items-center justify-center rounded-12 text-foreground-muted-1 gap-8 transition-colors duration-200 ease-in-out svelte-1e6ihbk"} role="button" tabIndex={0}>
          <div className="relative">
            <svg className="size-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path className={"\x66ill-current \x73troke-transparent"} fillRule="evenodd" d="M11 .75C5.34.75.75 5.34.75 11c0 1.9.517 3.68 1.418 5.205-.433 1.05-.87 2.277-1.152 3.411-.21.84.536 1.553 1.365 1.323 1.093-.304 2.288-.74 3.329-1.158a10.2 10.2 0 0 0 5.108 1.467 7.5 7.5 0 0 1 10.43-10.43C21.152 5.241 16.6.75 11 .75M23.25 17a6.25 6.25 0 1 0-3.036 5.361c.426.19.9.383 1.401.547.826.27 1.59-.457 1.338-1.297a11 11 0 0 0-.557-1.456A6.2 6.2 0 0 0 23.25 17" clipRule="evenodd" />
            </svg>
          </div>
          <span className="block min-w-0 typ-label-xxsmall max-w-full font-bold uppercase select-none">
            <span className="inline-block max-w-full min-w-0 truncate align-bottom">Chat</span>
          </span>
        </button>
      </div>
    </nav>
  );
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
