import React from 'react';
import { Link } from 'react-router-dom';
import { IoChevronForward } from 'react-icons/io5';
import type { PokemonDetail, PokemonSpeciesDetail } from '../types/pokemon';
import { capitalize, getTypeStyles, formatHeight, formatWeight } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedFlavorText,
  getLocalizedGenus,
  getLocalizedPokemonName,
} from '../utils/localization';

interface EvolutionStage {
  id: number;
  name: string;
  displayName: string;
  imageUrl: string;
}

interface PokeDetailProps {
  pokemon: PokemonDetail;
  species: PokemonSpeciesDetail;
  evolutions: EvolutionStage[];
  colorStyle: { bg: string; text: string; border: string; darkBg: string };
  fromPage?: number;
  searchQuery?: string;
}

export const PokeDetail: React.FC<PokeDetailProps> = ({
  pokemon,
  species,
  evolutions,
  colorStyle,
  fromPage = 1,
  searchQuery = '',
}) => {
  const { language, t } = useLanguage();

  const displayName = getLocalizedPokemonName(species, language);
  const flavorText = getLocalizedFlavorText(species, language, t.noDescription);
  const genus = getLocalizedGenus(species, language);

  const padId = (id: number) => id.toString().padStart(3, '0');

  const getStatLabel = (name: string) => t.stats[name] ?? capitalize(name);

  const getStatBarColor = (val: number) => {
    if (val >= 100) return 'bg-emerald-500';
    if (val >= 70) return 'bg-sky-500';
    if (val >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getStatTextColor = (val: number) => {
    if (val >= 100) return 'text-emerald-600 dark:text-emerald-400';
    if (val >= 70) return 'text-sky-600 dark:text-sky-400';
    if (val >= 50) return 'text-amber-600 dark:text-amber-400';
    return 'text-rose-600 dark:text-rose-400';
  };

  const artworkUrl =
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default ||
    '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start select-none">
      {/* Left Column: Card & Physical Data */}
      <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6">
        {/* Main Collectible Card */}
        <div
          className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 sm:border-4 p-4 sm:p-6 md:p-8 flex flex-col items-center text-center bg-white dark:bg-slate-900 pokeball-watermark shadow-lg ${colorStyle.border} ${colorStyle.darkBg} transition-all duration-300 hover:shadow-xl`}
        >
          {/* Glowing Backdrop Blob */}
          <div
            className={`absolute -top-12 -right-12 sm:-top-16 sm:-right-16 w-36 h-36 sm:w-48 sm:h-48 rounded-full blur-3xl opacity-20 dark:opacity-25 bg-current ${colorStyle.text}`}
          ></div>

          {/* Card Header: ID and Genus */}
          <div className="flex justify-between w-full items-center z-10">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-lg">
              #{padId(pokemon.id)}
            </span>
            <span className="text-[10px] sm:text-xs font-extrabold tracking-wide text-blue-500 dark:text-yellow-400 bg-sky-100/50 dark:bg-slate-800/80 border border-sky-200/50 dark:border-slate-700 px-2 py-0.5 rounded-lg truncate max-w-[140px]">
              {genus}
            </span>
          </div>

          {/* Pokémon Big Sprite Platform */}
          <div className="relative my-4 sm:my-8 w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full scale-90 opacity-15 bg-current ${colorStyle.text}`}
            ></div>
            <div className="absolute inset-0 w-full h-full rounded-full opacity-10 border-2 sm:border-3 border-dashed border-slate-900 dark:border-white scale-105 animate-spin-slow pointer-events-none"></div>
            {artworkUrl ? (
              <img
                src={artworkUrl}
                alt={displayName}
                className="z-10 w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 object-contain filter drop-shadow-xl animate-bounce-slow transform hover:scale-110 transition-transform duration-300"
                style={{ animationDuration: '5s' }}
                draggable="false"
              />
            ) : (
              <div className="z-10 w-20 h-20 sm:w-24 sm:h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 font-bold text-sm">
                {t.noImage}
              </div>
            )}
          </div>

          {/* Pokémon Titles and Types */}
          <div className="space-y-3 sm:space-y-4 z-10 w-full">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-wide text-yellow-400 pokemon-title-stroke uppercase leading-tight">
              {displayName}
            </h2>

            <div className="flex gap-2 justify-center flex-wrap">
              {pokemon.types.map((typeEntry) => {
                const style = getTypeStyles(typeEntry.type.name);
                return (
                  <span
                    key={typeEntry.slot}
                    className={`text-[10px] sm:text-xs font-bold tracking-wide uppercase px-2.5 sm:px-3.5 py-1 rounded-full border-2 ${style.bg} ${style.text} ${style.border} ${style.glow} shadow-sm`}
                  >
                    {t.types[typeEntry.type.name] ?? typeEntry.type.name}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Physical Stats Box */}
        <div className="bg-white dark:bg-slate-900 border-2 sm:border-4 border-sky-100 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4 sm:space-y-5 shadow-md">
          <h3 className="text-[10px] sm:text-xs font-display font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-sky-50 dark:border-slate-800 pb-2">
            {t.physicalData}
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-sky-50/50 dark:bg-slate-950 border-2 border-sky-100 dark:border-slate-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
              <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                {t.height}
              </span>
              <span className="text-base sm:text-lg font-display text-slate-850 dark:text-slate-200">
                {formatHeight(pokemon.height)}
              </span>
            </div>
            <div className="bg-sky-50/50 dark:bg-slate-950 border-2 border-sky-100 dark:border-slate-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
              <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                {t.weight}
              </span>
              <span className="text-base sm:text-lg font-display text-slate-850 dark:text-slate-200">
                {formatWeight(pokemon.weight)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
              {t.abilities}
            </span>
            <div className="flex gap-2 flex-wrap">
              {pokemon.abilities.map((abilityEntry) => (
                <span
                  key={abilityEntry.slot}
                  className={`text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl border-2 ${
                    abilityEntry.is_hidden
                      ? 'bg-slate-100 dark:bg-slate-800/50 text-slate-500 border-slate-200 dark:border-slate-800 border-dashed'
                      : 'bg-sky-50/30 dark:bg-slate-950 text-slate-700 dark:text-slate-350 border-sky-100 dark:border-slate-800 shadow-sm'
                  }`}
                >
                  {capitalize(abilityEntry.ability.name)}
                  {abilityEntry.is_hidden && (
                    <span className="text-[8px] sm:text-[9px] font-normal ml-1">({t.hiddenAbility})</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Descriptions, Stats & Evolutions */}
      <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6">
        {/* Description Speech bubble styled card */}
        <div className="bg-white dark:bg-slate-900 border-2 sm:border-4 border-sky-100 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4 shadow-md relative">
          <h3 className="text-[10px] sm:text-xs font-display font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-sky-50 dark:border-slate-800 pb-2">
            {t.pokedexDescription}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 italic font-bold">
            &ldquo;{flavorText}&rdquo;
          </p>
        </div>

        {/* Combat Stats dashboard styled like Pokémon GO */}
        <div className="bg-white dark:bg-slate-900 border-2 sm:border-4 border-sky-100 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 shadow-md">
          <h3 className="text-[10px] sm:text-xs font-display font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-sky-50 dark:border-slate-800 pb-2">
            {t.baseStats}
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {pokemon.stats.map((statEntry) => {
              const baseVal = statEntry.base_stat;
              const percentage = Math.min((baseVal / 180) * 100, 100);
              return (
                <div key={statEntry.stat.name} className="flex items-center gap-2 sm:gap-4 text-xs font-bold">
                  <span className="w-20 sm:w-24 text-slate-600 dark:text-slate-400 font-display text-xs sm:text-sm tracking-wide truncate">
                    {getStatLabel(statEntry.stat.name)}
                  </span>
                  <span className={`w-8 sm:w-10 text-right font-mono text-xs sm:text-sm ${getStatTextColor(baseVal)}`}>
                    {baseVal}
                  </span>
                  <div className="flex-grow h-2.5 sm:h-3 bg-slate-100 dark:bg-slate-950 rounded-full border border-slate-200 dark:border-slate-800 overflow-hidden shadow-inner">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${getStatBarColor(
                        baseVal
                      )}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Evolution Chain round themed items */}
        {evolutions.length > 1 && (
          <div className="bg-white dark:bg-slate-900 border-2 sm:border-4 border-sky-100 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 shadow-md">
            <h3 className="text-[10px] sm:text-xs font-display font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-sky-50 dark:border-slate-800 pb-2">
              {t.evolutionLine}
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 sm:gap-6 py-3 sm:py-4 overflow-x-auto">
              {evolutions.map((stage, idx) => (
                <React.Fragment key={stage.id}>
                  <Link
                    to={`/pokemon/${stage.name}`}
                    state={{ fromPage, searchQuery }}
                    className={`group/evo flex flex-col items-center gap-1.5 sm:gap-2 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl transition-all duration-200 hover:-translate-y-1 sm:hover:-translate-y-1.5 flex-shrink-0 ${
                      stage.name === pokemon.name
                        ? 'border-2 sm:border-3 border-yellow-400 dark:border-yellow-500 bg-yellow-50/50 dark:bg-yellow-500/10 text-slate-900 dark:text-yellow-400 shadow-md'
                        : 'border-2 sm:border-3 border-transparent hover:border-slate-900 dark:hover:border-slate-700 hover:bg-sky-50/50 dark:hover:bg-slate-950 text-slate-750 dark:text-slate-300'
                    }`}
                  >
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-sky-100 to-sky-50 dark:from-slate-950 dark:to-slate-900 rounded-full flex items-center justify-center overflow-hidden border-2 border-slate-900 dark:border-slate-700 group-hover/evo:border-yellow-400 dark:group-hover/evo:border-yellow-500 shadow-inner">
                      <img
                        src={stage.imageUrl}
                        alt={stage.displayName}
                        className="z-10 w-12 h-12 sm:w-16 sm:h-16 object-contain group-hover/evo:scale-110 transition-transform duration-200"
                        loading="lazy"
                        draggable="false"
                      />
                    </div>
                    <span className="text-[10px] sm:text-xs font-display font-bold tracking-wide mt-1">
                      {stage.displayName}
                    </span>
                  </Link>

                  {idx < evolutions.length - 1 && (
                    <IoChevronForward className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 dark:text-slate-600 transform rotate-90 sm:rotate-0 stroke-[3] animate-pulse flex-shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PokeDetail;
