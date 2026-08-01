import React, { useState, useEffect, useRef } from 'react';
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
    const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev === pokemonList.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev === 0 ? pokemonList.length - 1 : prev - 1));
    };

    useEffect(() => {
        if (pokemonList.length === 0) return;

        if (!isHovered) {
            autoPlayRef.current = setInterval(() => {
                nextSlide();
            }, 5000);
        }

        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [activeIndex, isHovered, pokemonList.length]);

    if (pokemonList.length === 0) return null;

    const currentPokemon = pokemonList[activeIndex];
    const speciesStyle = getSpeciesColorStyles(currentPokemon.color);
    const padId = (id: number) => id.toString().padStart(3, '0');

    return (
        <div
            className="relative w-full overflow-hidden rounded-3xl border-4 border-sky-300 dark:border-slate-800 bg-gradient-to-br from-white via-sky-50/20 to-sky-100/30 dark:from-slate-900/60 dark:via-slate-900/40 dark:to-slate-950/40 min-h-[380px] md:min-h-[320px] flex items-center shadow-lg shadow-sky-200/50 dark:shadow-black/60 pokeball-watermark"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Dynamic Colored Glowing Backdrop Blob */}
            <div
                className={`absolute -right-20 -bottom-20 md:-right-10 md:-top-10 w-72 h-72 md:w-96 md:h-96 rounded-full blur-3xl opacity-20 dark:opacity-25 transition-all duration-700 bg-current ${speciesStyle.text}`}
            ></div>

            {/* Navigation Controls */}
            <button
                onClick={prevSlide}
                className="absolute left-3 md:left-5 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-slate-900 text-slate-800 dark:text-slate-100 shadow-md border-2 border-slate-900 dark:border-slate-700 cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label={t.previousPokemon}
            >
                <IoChevronBack className="w-5 h-5 stroke-[3]" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-3 md:right-5 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 hover:bg-yellow-400 dark:hover:bg-yellow-500 hover:text-slate-900 text-slate-800 dark:text-slate-100 shadow-md border-2 border-slate-900 dark:border-slate-700 cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label={t.nextPokemon}
            >
                <IoChevronForward className="w-5 h-5 stroke-[3]" />
            </button>

            {/* Carousel Content Container */}
            <div className="w-full px-12 md:px-20 py-8 flex flex-col md:flex-row items-center justify-between gap-8 z-10 select-none">
                {/* Left Side: Info */}
                <div className="flex-1 text-center md:text-left space-y-4 max-w-lg">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-yellow-400 dark:bg-yellow-500 text-slate-900 border-2 border-slate-900 dark:border-slate-800 shadow-sm font-display">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse border border-slate-900"></span>
                        {t.featuredPokemon}
                    </span>

                    <div className="space-y-1">
                        <span className="text-xs md:text-sm font-mono font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-850">
                            #{padId(currentPokemon.id)}
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-wide text-yellow-400 pokemon-title-stroke">
                            {currentPokemon.displayName}
                        </h2>
                    </div>

                    {/* Types */}
                    <div className="flex gap-2 justify-center md:justify-start">
                        {currentPokemon.types.map((type) => {
                            const typeStyle = getTypeStyles(type);
                            return (
                                <span
                                    key={type}
                                    className={`text-[10px] md:text-xs font-bold tracking-wide uppercase px-3 py-1 rounded-full border-2 ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border} ${typeStyle.glow}`}
                                >
                                    {t.types[type] ?? type}
                                </span>
                            );
                        })}
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                        {t.featuredDescription}
                    </p>

                    <div className="pt-2">
                        <Link
                            to={`/pokemon/${currentPokemon.name}`}
                            state={{ fromPage: currentPage, searchQuery }}
                            className="inline-flex items-center justify-center px-6 py-3 btn-pokemon-primary cursor-pointer text-sm"
                        >
                            {t.viewDetails}
                        </Link>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div className="relative w-48 h-48 md:w-60 md:h-60 flex-shrink-0 flex items-center justify-center">
                    {/* Glowing backdrop circle */}
                    <div
                        className={`absolute inset-0 rounded-full scale-95 opacity-15 bg-current transition-transform duration-700 ${speciesStyle.text}`}
                    ></div>
                    {/* Pokéball Silhouette background circle */}
                    <div className="absolute inset-0 w-full h-full rounded-full opacity-10 bg-slate-400 dark:bg-white scale-110 flex items-center justify-center border-4 border-dashed border-current animate-spin-slow"></div>
                    <img
                        src={currentPokemon.imageUrl}
                        alt={currentPokemon.displayName}
                        className="z-10 w-44 h-44 md:w-56 md:h-56 object-contain animate-bounce-slow filter drop-shadow-xl transition-transform duration-700 hover:scale-110"
                        style={{ animationDuration: '4s' }}
                    />
                </div>
            </div>

            {/* Dot Indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                {pokemonList.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                                ? 'w-8 bg-yellow-400 border-2 border-slate-900 shadow-sm'
                                : 'w-3 bg-white/80 dark:bg-slate-700 border border-slate-400 dark:border-slate-600 hover:bg-slate-200'
                            }`}
                        aria-label={t.goToPokemon(idx + 1)}
                    />
                ))}
            </div>
        </div>
    );
};

export default PokeCarousel;
