import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { IoArrowBackOutline } from 'react-icons/io5';
import { useLanguage } from '../hooks/useLanguage';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import PokeDetail from '../components/PokeDetail';
import HeaderActions from '../components/HeaderActions';
import Footer from '../components/Footer';
import { DetailSkeleton } from '../components/Loading';
import { getSpeciesColorStyles } from '../utils/themeMaps';
import { buildHomePath, getHomeNavigationState } from '../utils/navigation';

export const Detail: React.FC = () => {
  const { t, language } = useLanguage();
  const { name } = useParams<{ name: string }>();
  const cleanName = name?.toLowerCase() || '';
  const location = useLocation();
  const { fromPage = 1, searchQuery = '' } = getHomeNavigationState(location.state);
  const homePath = buildHomePath(fromPage, searchQuery);

  const { pokemon, species, evolutions, loading, hasError } = usePokemonDetail(
    cleanName,
    language
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-main overflow-x-hidden">
        <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-400 via-blue-400 to-blue-500 dark:from-slate-950 dark:to-slate-900 shadow-lg border-b-4 border-blue-500 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between">
            <Link to={homePath} className="flex items-center gap-2 text-white hover:text-yellow-300 transition-colors duration-300 group font-bold">
              <IoArrowBackOutline className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
              <span className="text-sm">{t.back}</span>
            </Link>
            <HeaderActions />
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 overflow-x-hidden">
          <DetailSkeleton />
        </main>
      </div>
    );
  }

  if (hasError || !pokemon || !species) {
    return (
      <div className="min-h-screen bg-bg-main text-text-title flex flex-col justify-center items-center p-6 sm:p-8 space-y-6 overflow-x-hidden">
        <div className="text-center space-y-2 max-w-md bg-white dark:bg-slate-900 border-2 sm:border-4 border-rose-300 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md">
          <h2 className="text-xl sm:text-2xl font-display text-rose-500">Error de Carga</h2>
          <p className="text-slate-600 dark:text-slate-400 font-bold mt-2 text-sm sm:text-base">{t.loadDetailError}</p>
        </div>
        <Link
          to={homePath}
          className="px-4 sm:px-6 py-2.5 sm:py-3 btn-pokemon-primary cursor-pointer text-sm"
        >
          {t.backToPokedex}
        </Link>
      </div>
    );
  }

  const colorStyle = getSpeciesColorStyles(species.color.name);

  return (
    <div className="min-h-screen bg-bg-main text-text-title overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-400 via-blue-400 to-blue-500 dark:from-slate-950 dark:to-slate-900 shadow-lg border-b-4 border-blue-500 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between">
          <Link
            to={homePath}
            className="flex items-center gap-2 text-white hover:text-yellow-300 transition-colors duration-300 group font-bold"
          >
            <IoArrowBackOutline className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span className="text-sm">{t.backToPokedex}</span>
          </Link>

          <HeaderActions />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 overflow-x-hidden">
        <PokeDetail
          pokemon={pokemon}
          species={species}
          evolutions={evolutions}
          colorStyle={colorStyle}
          fromPage={fromPage}
          searchQuery={searchQuery}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Detail;
