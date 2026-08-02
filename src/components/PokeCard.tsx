import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { PokemonCardData } from '../types/pokemon';
import { getTypeStyles, getSpeciesColorStyles } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';

interface PokeCardProps {
    pokemon: PokemonCardData;
    currentPage: number;
}

export const PokeCard: React.FC<PokeCardProps> = ({ pokemon, currentPage }) => {
    const { t } = useLanguage();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('q') ?? '';
    const speciesStyle = getSpeciesColorStyles(pokemon.color);
    const padId = (id: number) => id.toString().padStart(3, '0');

    return (
        <Link
            to={`/pokemon/${pokemon.name}`}
            state={{ fromPage: currentPage, searchQuery }}
            className={`group relative flex flex-col justify-between p-3 sm:p-4 md:p-4.5 rounded-2xl sm:rounded-3xl border-2 sm:border-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 sm:hover:-translate-y-2 cursor-pointer bg-white dark:bg-slate-900 overflow-hidden ${speciesStyle.border} ${speciesStyle.darkBg} hover:border-blue-400 dark:hover:border-blue-500 shadow-md shadow-sky-100/40 dark:shadow-black/50`}
        >
            {/* Pokéball Watermark Backdrop */}
            <div className="absolute inset-0 pokeball-watermark opacity-20 group-hover:opacity-25 group-hover:scale-110 transition-all duration-500 pointer-events-none"></div>

            {/* Glowing Corner Backdrop Blob */}
            <div
                className={`absolute -top-8 -right-8 sm:-top-12 sm:-right-12 w-20 h-20 sm:w-24 sm:h-24 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 bg-current ${speciesStyle.text}`}
            ></div>

            {/* Card Header: ID and Image Container */}
            <div className="flex flex-col items-center">
                {/* ID */}
                <span className="self-start text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-1.5 sm:px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                    #{padId(pokemon.id)}
                </span>

                {/* Pokemon Sprite with a floating background circle */}
                <div className="relative mt-2 sm:mt-3 flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
                    <div
                        className={`absolute inset-0 rounded-full scale-90 opacity-15 group-hover:scale-100 group-hover:opacity-20 transition-all duration-500 bg-current ${speciesStyle.text}`}
                    ></div>
                    <div className="absolute inset-0 w-full h-full rounded-full opacity-0 group-hover:opacity-10 border-2 border-dashed border-slate-900 dark:border-white scale-105 animate-spin-slow pointer-events-none"></div>
                    {pokemon.imageUrl ? (
                        <img
                            src={pokemon.imageUrl}
                            alt={pokemon.displayName}
                            className="z-10 w-20 h-20 sm:w-24 sm:h-24 object-contain transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 select-none filter drop-shadow-md"
                            loading="lazy"
                            draggable="false"
                        />
                    ) : (
                        <div className="z-10 w-14 h-14 sm:w-16 sm:h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-xs text-slate-400 font-bold">
                            ?
                        </div>
                    )}
                </div>
            </div>

            {/* Card Footer: Name and Type Badges */}
            <div className="mt-2 sm:mt-4 text-center z-10 space-y-1.5 sm:space-y-2">
                <h3 className="text-sm sm:text-base font-display font-extrabold text-slate-800 dark:text-slate-100 tracking-wide group-hover:text-blue-500 dark:group-hover:text-yellow-400 transition-colors duration-300 leading-tight">
                    {pokemon.displayName}
                </h3>

                {/* Types */}
                <div className="flex gap-1 justify-center mt-1 flex-wrap">
                    {pokemon.types.map((type) => {
                        const typeStyle = getTypeStyles(type);
                        return (
                            <span
                                key={type}
                                className={`text-[8px] sm:text-[9px] font-bold tracking-wide uppercase px-1.5 sm:px-2 py-0.5 rounded-full border-2 ${typeStyle.bg} ${typeStyle.text} ${typeStyle.border} ${typeStyle.glow} shadow-sm`}
                            >
                                {t.types[type] ?? type}
                            </span>
                        );
                    })}
                </div>
            </div>
        </Link>
    );
};

export default PokeCard;
