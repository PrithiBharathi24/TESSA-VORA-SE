const axios = require('axios');
const config = require('../config/environment');
const { Rhyme } = require('../models');

// Curated safe nursery rhymes backup catalog
const fallbackRhymes = [
  {
    id: 1,
    title: 'Twinkle Twinkle Little Star',
    youtube_video_id: 'yCjJyiqpAuU',
    thumbnail: 'https://img.youtube.com/vi/yCjJyiqpAuU/hqdefault.jpg',
    category: 'Nursery Rhymes',
    language: 'en',
    tags: 'star, night, sky, sleep, lullaby',
  },
  {
    id: 2,
    title: 'Johny Johny Yes Papa',
    youtube_video_id: 'F4tHL8reNCs',
    thumbnail: 'https://img.youtube.com/vi/F4tHL8reNCs/hqdefault.jpg',
    category: 'Nursery Rhymes',
    language: 'en',
    tags: 'family, papa, eating sugar, habits',
  },
  {
    id: 3,
    title: 'Wheels on the Bus Go Round and Round',
    youtube_video_id: 'e_04ZrNroTo',
    thumbnail: 'https://img.youtube.com/vi/e_04ZrNroTo/hqdefault.jpg',
    category: 'Nursery Rhymes',
    language: 'en',
    tags: 'bus, vehicle, transport, travel, fun',
  },
  {
    id: 4,
    title: 'Baa Baa Black Sheep',
    youtube_video_id: 'MR5XSOdjKXA',
    thumbnail: 'https://img.youtube.com/vi/MR5XSOdjKXA/hqdefault.jpg',
    category: 'Nursery Rhymes',
    language: 'en',
    tags: 'animals, sheep, wool, sharing',
  },
  {
    id: 5,
    title: 'Old MacDonald Had a Farm',
    youtube_video_id: '_6HzoUre3hM',
    thumbnail: 'https://img.youtube.com/vi/_6HzoUre3hM/hqdefault.jpg',
    category: 'Animal Songs',
    language: 'en',
    tags: 'farm, animals, cow, duck, dog, sounds',
  },
  {
    id: 6,
    title: 'Phonics Song with Two Words - ABC Alphabet',
    youtube_video_id: 'hq3yfQnllfQ',
    thumbnail: 'https://img.youtube.com/vi/hq3yfQnllfQ/hqdefault.jpg',
    category: 'Alphabet Rhymes',
    language: 'en',
    tags: 'alphabet, abc, phonics, letters, learning',
  },
  {
    id: 7,
    title: 'Numbers Song 1 to 20',
    youtube_video_id: 'D0Ajq682yrA',
    thumbnail: 'https://img.youtube.com/vi/D0Ajq682yrA/hqdefault.jpg',
    category: 'Number Rhymes',
    language: 'en',
    tags: 'numbers, counting, 1 to 20, math',
  },
  {
    id: 8,
    title: 'Kai Veesamma Kai Veesu (கை வீசம்மா கை வீசு)',
    youtube_video_id: 'q6v23X-zJbg',
    thumbnail: 'https://img.youtube.com/vi/q6v23X-zJbg/hqdefault.jpg',
    category: 'Tamil Rhymes',
    language: 'ta',
    tags: 'tamil, rhymes, school, palli, song',
  },
  {
    id: 9,
    title: 'Nila Nila Odi Vaa (நிலா நிலா ஓடி வா)',
    youtube_video_id: '4xZ7K4P4zms',
    thumbnail: 'https://img.youtube.com/vi/4xZ7K4P4zms/hqdefault.jpg',
    category: 'Tamil Rhymes',
    language: 'ta',
    tags: 'nila, moon, tamil, song, kids',
  },
  {
    id: 10,
    title: 'Dosa Amma Dosa (தோசை அம்மா தோசை)',
    youtube_video_id: 'd9e-E0x5-uE',
    thumbnail: 'https://img.youtube.com/vi/d9e-E0x5-uE/hqdefault.jpg',
    category: 'Tamil Rhymes',
    language: 'ta',
    tags: 'dosa, food, family, tamil, rhymes',
  },
];

/**
 * Get Rhymes catalog with YouTube search support
 */
const getRhymes = async (query = '', category = '', language = '') => {
  // If API key is configured, search live YouTube
  if (config.youtubeApiKey && query) {
    try {
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          part: 'snippet',
          q: `${query} nursery rhymes kids preschool`,
          maxResults: 10,
          type: 'video',
          videoEmbeddable: 'true',
          key: config.youtubeApiKey,
        },
      });

      return response.data.items.map((item, idx) => ({
        id: idx + 100,
        title: item.snippet.title,
        youtube_video_id: item.id.videoId,
        thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
        category: category || 'YouTube Search',
        language: language || 'en',
      }));
    } catch (err) {
      console.warn('⚠️ YouTube API request failed, returning seed/fallback database rhymes:', err.message);
    }
  }

  // Database search or fallback catalog
  try {
    let where = {};
    if (language && language !== 'all') {
      where.language = language;
    }
    const dbRhymes = await Rhyme.findAll({ where });
    if (dbRhymes && dbRhymes.length > 0) {
      let filtered = dbRhymes.map((r) => r.toJSON());
      if (category) {
        filtered = filtered.filter((r) => r.category.toLowerCase().includes(category.toLowerCase()));
      }
      if (query) {
        filtered = filtered.filter(
          (r) =>
            r.title.toLowerCase().includes(query.toLowerCase()) ||
            (r.tags && r.tags.toLowerCase().includes(query.toLowerCase()))
        );
      }
      return filtered;
    }
  } catch (err) {
    console.warn('⚠️ DB Rhyme query failed:', err.message);
  }

  // In-memory fallback filter
  let results = [...fallbackRhymes];
  if (language && language !== 'all') {
    results = results.filter((r) => r.language === language);
  }
  if (category) {
    results = results.filter((r) => r.category.toLowerCase().includes(category.toLowerCase()));
  }
  if (query) {
    results = results.filter(
      (r) => r.title.toLowerCase().includes(query.toLowerCase()) || r.tags.toLowerCase().includes(query.toLowerCase())
    );
  }

  return results;
};

module.exports = {
  getRhymes,
  fallbackRhymes,
};
