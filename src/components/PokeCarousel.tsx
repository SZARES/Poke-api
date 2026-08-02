import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import type { PokemonCardData } from '../types/pokemon';
import { getTypeStyles, getSpeciesColorStyles } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';

interface PokeCarouselProps {
    pokemonList: PokemonCardData[];
    currentPage: number;
}

export const PokeCarousel: React.FC<PokeCarouselProps> = ({ pokemonList, currentPage }) => {
    const { t } = useLanguage();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('q') ?? '';
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const autoPlayRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

    const SLIDE_COUNT = pokemonList.length;

    const goTo = useCallback((index: number) => {
        if (isTransitioning || SLIDE_COUNT === 0) return;
        setIsTransitioning(true);
        setActiveIndex(index);
    }, [isTransitioning, SLIDE_COUNT]);

    const nextSlide = useCallback(() => {
        const next = activeIndex === SLIDE_COUNT - 1 ? 0 : activeIndex + 1;
        goTo(next);
    }, [activeIndex, SLIDE_COUNT, goTo]);

    const prevSlide = useCallback(() => {
        const prev = activeIndex === 0 ? SLIDE_COUNT - 1 : activeIndex - 1;
        goTo(prev);
    }, [activeIndex, SLIDE_COUNT, goTo]);

    useEffect(() => {
        if (SLIDE_COUNT === 0) return;
        if (!isHovered && !isTransitioning) {
            autoPlayRef.current = setInterval(() => {
                nextSlide();
            }, 5000);
        }
        return () => {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        };
    }, [isHovered, isTransitioning, nextSlide, SLIDE_COUNT]);

    // Reset to first slide when pokemonList changes (e.g. page change)
    useEffect(() => {
        setActiveIndex(0);
        setIsTransitioning(false);
    }, [pokemonList]);

    const handleTransitionEnd = () => {
        setIsTransitioning(false);
    };

    const padId = (id: number) => id.toString().padStart(3, '0');

    if (SLIDE_COUNT === 0) return null;

    return (
        <div
            className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-sky-300 dark:border-slate-800 bg-gradient-to-br from-white via-sky-50/20 to-sky-100/30 dark:from-slate-900/60 dark:via-slate-900/40 dark:to-slate-950/40 min-h-[320px] sm:min-h-[340px] md:min-h-[320px] shadow-lg shadow-sky-200/50 dark:shadow-black/60 pokeball-watermark select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Track */}
            <div
                className="flex will-change-transform"
                style={{
                    transform: `translateX(-${activeIndex * 100}%)`,
                    transition: 'transform 550ms cubic-bezier(0.32, 0.72, 0, 1)',
                }}
                onTransitionEnd={handleTransitionEnd}
            >
                {pokemonList.map((pokemon) => {
                    const speciesStyle = getSpeciesColorStyles(pokemon.color);
                    return (
                        <div
                            key={pokemon.id}
                            className="w-full flex-shrink-0 flex items-center relative"
                        >
                            {/* Dynamic Colored Glowing Backdrop Blob per slide */}
                            <div
                                className={`absolute -right-10 -bottom-10 sm:-right-20 sm:-bottom-20 md:-right-10 md:-top-10 w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full blur-3xl opacity-20 dark:opacity-25 transition-colors duration-700 bg-current ${speciesStyle.text}`}
                            />

                            <div className="w-full px-10 sm:px-14 md:px-20 py-6 sm:py-8 flex flex-col-reverse md:flex-row items-center justify-between gap-4 sm:gap-8 z-10">
                                {/* Left Side: Info */}
                                <div className="flex-1 text-center md:text-left space-y-3 sm:space-y-4 max-w-lg">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-yellow-400 dark:bg-yellow-500 text-slate-900 border-2 border-slate-900 dark:border-slate-800 shadow-sm font-display">
                                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500 animate-pulse border border-slate-900" />
                                        {t.featuredPokemon}
                                    </span>

                                    <div className="space-y-1">
                                        <span className="text-[10px] sm:text-xs md:text-sm font-mono font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-850">
                                            #{padId(pokemon.id)}
                                        </span>
                                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-wide text-yellow-400 pokemon-title-stroke leading-tight">
                                            {pokemon.displayName}
                                        </h2>
                                    </div>

                                    {/* Types */}
                                    <div className="flex gap-2 justify-center md:justify-start flex-wrap">
                                        {pokemon.types.map((type) => {
                                            const typeStyle = getTypeStyles(type);
                                            return (
                                                <span
                                                    key={type}
                                                    className={`text-[10px] sm:text-xs font-bold tracking-wide uppercase px-2.5 sm:px-3 py-1 rounded-full border-2 ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border} ${typeStyle.glow}`}
                                                >
                                                    {t.types[type] ?? type}
                                                </span>
                                            );
                                        })}
                                    </div>

                                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                                        {t.featuredDescription}
                                    </p>

                                    <div className="pt-1 sm:pt-2">
                                        <Link
                                            to={`/pokemon/${pokemon.name}`}
                                            state={{ fromPage: currentPage, searchQuery }}
                                            className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 btn-pokemon-primary cursor-pointer text-xs sm:text-sm"
                                        >
                                            {t.viewDetails}
                                        </Link>
                                    </div>
                                </div>

                                {/* Right Side: Image */}
                                <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-60 md:h-60 flex-shrink-0 flex items-center justify-center">
                                    {/* Glowing backdrop circle */}
                                    <div
                                        className={`absolute inset-0 rounded-full scale-95 opacity-15 bg-current transition-transform duration-700 ${speciesStyle.text}`}
                                    />
                                    {/* Pokéball Silhouette background circle */}
                                    <div className="absolute inset-0 w-full h-full rounded-full opacity-10 bg-slate-400 dark:bg-white scale-110 flex items-center justify-center border-4 border-dashed border-current animate-spin-slow" />
                                    <img
                                        src={pokemon.imageUrl}
                                        alt={pokemon.displayName}
                                        className="z-10 w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 object-contain animate-bounce-slow filter drop-shadow-xl transition-transform duration-700 hover:scale-110"
                                        style={{ animationDuration: '4s' }}
                                        draggable="false"
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Navigation Controls */}
            <button
                onClick={prevSlide}
                className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-3 md:left-5 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-slate-900 text-slate-800 dark:text-slate-100 shadow-md border-2 border-slate-900 dark:border-slate-700 cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label={t.previousPokemon}
            >
                <IoChevronBack className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-3 md:right-5 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-slate-900 text-slate-800 dark:text-slate-100 shadow-md border-2 border-slate-900 dark:border-slate-700 cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label={t.nextPokemon}
            >
                <IoChevronForward className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 flex justify-center gap-1.5 sm:gap-2 z-20">
                {pokemonList.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => {
                            if (idx === activeIndex) return;
                            goTo(idx);
                        }}
                        className={`h-2 sm:h-3 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                            ? 'w-6 sm:w-8 bg-yellow-400 border-2 border-slate-900 shadow-sm'
                            : 'w-2 sm:w-3 bg-white/80 dark:bg-slate-700 border border-slate-400 dark:border-slate-600 hover:bg-slate-200'
                        }`}
                        aria-label={t.goToPokemon(idx + 1)}
                    />
                ))}
            </div>
        </div>
    );
};

export default PokeCarousel;
