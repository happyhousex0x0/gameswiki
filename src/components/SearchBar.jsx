import React from 'react'

const SearchBar = ({ filter, setFilter, genres, platforms }) => {
  return (
    <div className="bg-white dark:bg-dark-900 rounded-lg p-4 shadow-sm border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="sr-only">Search</label>
          <input
            type="text"
            placeholder="Search games..."
            value={filter.query}
            onChange={e => setFilter({ ...filter, query: e.target.value })}
            className="w-full px-3 py-2 border border-dark-300 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-dark-100"
          />
        </div>
        <div>
          <label className="sr-only">Genre</label>
          <select
            value={filter.genre || ''}
            onChange={e => setFilter({ ...filter, genre: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-dark-300 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-dark-100"
          >
            <option value="">All Genres</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="sr-only">Platform</label>
          <select
            value={filter.platform || ''}
            onChange={e => setFilter({ ...filter, platform: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-dark-300 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-dark-100"
          >
            <option value="">All Platforms</option>
            {platforms.map(platform => (
              <option key={platform} value={platform}>{platform}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default SearchBar