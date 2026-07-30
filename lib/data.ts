export const RELEASE_DATE = '2026-12-18T00:00:00-05:00'; // Dec 18, 2026, US Eastern theatrical

export type Trailer = {
  id: string;
  title: string;
  releasedAt: string;
  runtime: string;
  youtubeId: string;
  thumbnail: string;
  kind: 'Official Trailer' | 'Trailer' | 'Featurette' | 'Special Look';
};

export const trailers: Trailer[] = [
  {
    id: 't1',
    title: 'Avengers: Doomsday — Official Tease',
    releasedAt: '2026-07-26',
    runtime: '0:38',
    youtubeId: 'irVNGjRFZGk',
    thumbnail: 'https://i.ytimg.com/vi/irVNGjRFZGk/maxresdefault.jpg',
    kind: 'Official Trailer',
  },
  {
    id: 't2',
    title: 'Avengers: Doomsday — Cast Announcement',
    releasedAt: '2025-03-26',
    runtime: '5:12',
    youtubeId: 'aZXBFirj6b4',
    thumbnail: 'https://i.ytimg.com/vi/aZXBFirj6b4/maxresdefault.jpg',
    kind: 'Special Look',
  },
   {
    id: 't3',
    title: 'The Wakandas and Fantastic Four Teaser',
    releasedAt: '2026-01-06',
    runtime: '5:12',
    youtubeId: '399Ez7WHK5s',
    thumbnail: 'https://i.ytimg.com/vi/399Ez7WHK5s/maxresdefault.jpg',
    kind: 'Special Look',
  }, 
   {
    id: 't4',
    title: 'The X-Men ',
    releasedAt: '2026-01-06',
    runtime: '5:12',
    youtubeId: 'kH1XlwHQv9o',
    thumbnail: 'https://i.ytimg.com/vi/kH1XlwHQv9o/maxresdefault.jpg',
    kind: 'Special Look',
  },
     {
    id: 't5',
    title: 'Thor ',
    releasedAt: '2026-01-06',
    runtime: '5:12',
    youtubeId: 'cwFaV_8jhJ0',
    thumbnail: 'https://i.ytimg.com/vi/cwFaV_8jhJ0/maxresdefault.jpg',
    kind: 'Special Look',
  },
  {
    id: 't6',
    title: 'Steve Rogers',
    releasedAt: '2025-12-23',
    runtime: '5:12',
    youtubeId: 'UiMg566PREA',
    thumbnail: 'https://i.ytimg.com/vi/UiMg566PREA/hqdefault.jpg',
    kind: 'Special Look',
  },
];

export type NewsItem = {
  id: string;
  headline: string;
  source: string;
  url: string;
  publishedAt: string;
  summary: string;
  image: string;
  category: 'Latest' | 'Production' | 'Cast' | 'Trailers' | 'Rumours' | 'Announcements';
  pinned?: boolean;
};

export const news: NewsItem[] = [
  {
    id: 'n1',
    headline: 'Marvel Confirms Avengers: Doomsday Hits Theaters December 18, 2026',
    source: 'Marvel',
    url: 'https://marvel.com',
    publishedAt: '2025-07-26',
    summary:
      'Marvel Studios has locked in the theatrical release date for Avengers: Doomsday, the fifth Avengers film, directed by the Russo Brothers and featuring Robert Downey Jr. as Doctor Doom.',
    image: 'https://cdn.marvel.com/content/2x/san_diego_comic_con_doomsday_selfie_0.webp',
    category: 'Announcements',
    pinned: true,
  },
  {
    id: 'n9',
    headline: 'Robert Downey Jr to return to Marvel as Doctor Doom',
    source: 'Hollywood Reporter',
    url: 'https://www.hollywoodreporter.com/movies/movie-features/robert-downey-jr-doctor-doom-1235960445/',
    publishedAt: '2024-07-28',
    summary:
      'Robert Downey Jr is returning to the Marvel superhero world after five years - but not to the Iron Man role that launched the blockbuster franchise. The actor will make his comeback as Dr Victor Von Doom, a prominent villain in the comic books.',
    image: 'https://www.hollywoodreporter.com/wp-content/uploads/2024/07/GettyImages-2163996760-e1722202640142.jpg?w=2000&h=1126&crop=1&resize=1440%2C810',
    category: 'Cast',
  },
  {
    id: 'n3',
    headline: 'Russo Brothers Return to Direct Avengers: Doomsday and Secret Wars',
    source: 'The Wrap',
    url: 'https://www.thewrap.com/marvel-kang-replacement-avengers-5-title/',
    publishedAt: '2024-07-27',
    summary:
      'Joe and Anthony Russo, the directors behind Infinity War and Endgame, are officially back to helm the next two Avengers films for Marvel Studios.',
    image: 'https://i0.wp.com/www.thewrap.com/wp-content/uploads/2022/07/russo-brothers-gray-man.jpg?w=1200&quality=89&ssl=1',
    category: 'Production',
  },
  {
    id: 'n4',
    headline: 'Avengers: Doomsday Cast Reveal Teases Massive Ensemble',
    source: 'Deadline',
    url: 'https://deadline.com/gallery/avengers-doomsday-cast-photos-marvel/avengers-doomsday-cast-chris-hemsworth-thor/',
    publishedAt: '2025-03-26',
    summary:
      'Marvel unveiled a sprawling cast list for Doomsday, bringing back core Avengers alongside the Fantastic Four and the X-Men, signaling the biggest crossover event in MCU history.',
    image: 'https://deadline.com/wp-content/uploads/2025/03/avengers-doomsday-cast.jpg?w=681&h=383&crop=1',
    category: 'Cast',
  },
  {
    id: 'n5',
    headline: 'Avengers: Doomsday Filming Begins in the UK',
    source: 'Collider',
    url: 'https://collider.com/avengers-doomsday-filming-window/',
    publishedAt: '2025-04-10',
    summary:
      'Production has officially commenced at Pinewood Studios UK, with set photos hinting at a Battleworld-inspired environment and several returning heroes spotted on location.',
    image: 'https://static0.colliderimages.com/wordpress/wp-content/uploads/2024/07/untitled.jpg?q=70&fit=crop&w=1232&h=693&dpr=1',
    category: 'Production',
  },
  {
    id: 'n10',
    headline: 'Black Panther 3 Casts David Jonsson as T\'Challa\'s Son and Sets a 2028 Release Date',
    source: 'Avengers Countdown',
    url: 'https://avengerscountdown.com/articles/black-panther-3-david-jonsson-release-date-tchalla-son',
    publishedAt: '2026-07-26',
    summary:
      'Marvel has officially dated the third Black Panther movie for December 15, 2028, and David Jonsson will play an older version of Prince T\'Challa II, the son of T\'Challa and Nakia, as the franchise enters a new generation.',
    image: 'https://cdn.marvel.com/content/2x/sdcc_black_panther_david_jonsson.webp',
    category: 'Cast',
  },
  {
    id: 'n11',
    headline: 'Ryan Gosling Is Marvel\'s Ghost Rider in a New 2028 Movie Directed by Shawn Levy',
    source: 'Avengers Countdown',
    url: 'https://avengerscountdown.com/articles/ryan-gosling-ghost-rider-movie-2028-shawn-levy',
    publishedAt: '2026-07-26',
    summary:
      'Ryan Gosling is officially joining the Marvel Cinematic Universe as Ghost Rider. Marvel Studios announced the project during its 2026 San Diego Comic-Con Hall H panel, confirming that Shawn Levy will direct and that the film is planned for an exclusive theatrical release in 2028.',
    image: 'https://cdn.marvel.com/content/2x/ghost_rider_san_diego_2026_ryan_gosling_0.webp',
    category: 'Cast',
  },

];

export const newsCategories = ['Latest', 'Production', 'Cast', 'Trailers', 'Rumours', 'Announcements'] as const;

export type TimelineEvent = {
  id: string;
  date: string;
  title: string;
  description: string;
  status: 'done' | 'current' | 'upcoming';
  icon: string;
};

export const timeline: TimelineEvent[] = [
  { id: 'tl1', date: '2024-07-27', title: 'Movie Announced', description: 'Marvel Studios officially announces Avengers: Doomsday at San Diego Comic-Con.', status: 'done', icon: 'Megaphone' },
  { id: 'tl2', date: '2024-07-27', title: 'Doctor Doom Reveal', description: 'Robert Downey Jr. is unveiled as Doctor Doom in a shock Hall H moment.', status: 'done', icon: 'Theater' },
  { id: 'tl3', date: '2025-03-26', title: 'Cast Announcement', description: 'A live-streamed chair reveal confirms the massive ensemble cast.', status: 'done', icon: 'Users' },
  { id: 'tl4', date: '2025-04-10', title: 'Filming Begins', description: 'Principal photography starts at Pinewood Studios UK.', status: 'done', icon: 'Film' },
  { id: 'tl5', date: '2026-05-01', title: 'Trailer 1', description: 'The first official trailer is expected to debut in theaters and online.', status: 'upcoming', icon: 'Play' },
  { id: 'tl6', date: '2026-08-01', title: 'Trailer 2', description: 'A second trailer expands the story ahead of the holiday release window.', status: 'upcoming', icon: 'Play' },
  { id: 'tl7', date: '2026-07-01', title: 'Comic-Con Footage', description: 'Exclusive footage screens at San Diego Comic-Con 2026.', status: 'upcoming', icon: 'Star' },
  { id: 'tl8', date: '2026-12-10', title: 'Premiere', description: 'The world premiere takes place in Los Angeles.', status: 'upcoming', icon: 'Trophy' },
  { id: 'tl9', date: '2026-12-18', title: 'Release Day', description: 'Avengers: Doomsday arrives in theaters worldwide.', status: 'upcoming', icon: 'Rocket' },
];

export type CastMember = {
  id: string;
  actor: string;
  character: string;
  bio: string;
  appearances: string[];
  marvelUrl: string;
  photo: string;
};

export const cast: CastMember[] = [
  { id: 'c1', actor: 'Robert Downey Jr.', character: 'Victor Von Doom / Doctor Doom', bio: 'Returning to the MCU in a new role, RDJ portrays the iconic Latverian monarch and sorcerer-scientist Doctor Doom, the saga\'s central antagonist.', appearances: ['Iron Man', 'The Avengers', 'Avengers: Endgame'], marvelUrl: 'https://marvel.com', photo: 'https://www.hollywoodreporter.com/wp-content/uploads/2024/07/GettyImages-2163996760-e1722202640142.jpg?w=2000&h=1126&crop=1&resize=1440%2C810' },
  { id: 'c2', actor: 'Chris Hemsworth', character: 'Thor', bio: 'The God of Thunder returns to face a threat that spans the multiverse.', appearances: ['Thor', 'The Avengers', 'Thor: Ragnarok', 'Avengers: Endgame', 'Thor: Love and Thunder'], marvelUrl: 'https://marvel.com', photo: 'https://image.tmdb.org/t/p/w500/piQGdoIQOF3C1EI5cbYZLAW1gfj.jpg' },
  { id: 'c3', actor: 'Anthony Mackie', character: 'Sam Wilson / Captain America', bio: 'Now wielding the shield, Sam Wilson leads a new generation of Avengers into battle.', appearances: ['The Falcon and the Winter Soldier', 'Captain America: Brave New World'], marvelUrl: 'https://marvel.com', photo: 'https://static.wikia.nocookie.net/marvelcinematicuniverse/images/2/24/Anthony_Mackie.jpg/revision/latest/thumbnail/width/360/height/360?cb=20250212130221' },
  { id: 'c4', actor: 'Pedro Pascal', character: 'Reed Richards / Mr. Fantastic', bio: 'Leader of the Fantastic Four and one of the smartest minds in the multiverse, Richards is key to countering Doom.', appearances: ['The Fantastic Four: First Steps'], marvelUrl: 'https://marvel.com', photo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtWwWhUYAXy3rsfe2GGBUymFCTX3Q7iNfCDPKROs3Qr9eZS3b5dBVtHWog&s=10' },
  { id: 'c5', actor: 'Vanessa Kirby', character: 'Sue Storm / Invisible Woman', bio: 'A founding member of the Fantastic Four with force-field generation and invisibility.', appearances: ['The Fantastic Four: First Steps'], marvelUrl: 'https://marvel.com', photo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaTHn1ax513x39GdPjL8c2RMO1kJGttuFyqASobwotMimXMSSV3Se2xF4&s=10' },
  { id: 'c6', actor: 'Chris Evans', character: 'Steve Rogers (rumored)', bio: 'Rumored to return in an unknown capacity for the Multiverse Saga\'s climax.', appearances: ['Captain America: The First Avenger', 'The Avengers', 'Avengers: Endgame'], marvelUrl: 'https://marvel.com', photo: 'https://m.media-amazon.com/images/M/MV5BNzQ0YWM1ODEtZDFkYy00MGJhLTkwZDUtMzVkZjljODU3ZTRmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
 
];

export type WatchMovie = {
  id: string;
  title: string;
  year: number;
  runtime: string;
  imdb: number;
  synopsis: string;
  poster: string;
  trailerId: string;
  streaming: string;
  phase: string;
};

export const watchOrder: WatchMovie[] = [
  { id: 'w1', title: 'Iron Man', year: 2008, runtime: '2h 6m', imdb: 7.9, synopsis: 'Billionaire Tony Stark builds a suit of armor and becomes the armored Avenger.', poster: 'https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_FMjpg_UX1000_.jpg', trailerId: '8ugaeA-nMTc', streaming: 'Disney+', phase: 'Phase 1' },
  { id: 'w2', title: 'Captain America: The First Avenger', year: 2011, runtime: '2h 4m', imdb: 6.9, synopsis: 'Steve Rogers becomes a super-soldier during World War II.', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw_fw8VANavmqZzOXp3nNPfd5d6SrmuvKHiFWz-pKCVo6EbMjCTBhsd9s&s=10', trailerId: 'JerVrLsAqJc', streaming: 'Disney+', phase: 'Phase 1' },
  { id: 'w3', title: 'The Avengers', year: 2012, runtime: '2h 23m', imdb: 8.0, synopsis: 'Earth\'s mightiest heroes assemble for the first time to repel an alien invasion.', poster: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', trailerId: 'eOrNdBpgmD8', streaming: 'Disney+', phase: 'Phase 1' },
  { id: 'w4', title: 'Captain America: Civil War', year: 2016, runtime: '2h 27m', imdb: 7.8, synopsis: 'Political pressure mounts to install a system of accountability for the Avengers.', poster: 'https://preview.redd.it/can-we-talk-about-how-great-captain-america-civil-war-is-v0-2l33koo1lqeb1.jpg?width=640&crop=smart&auto=webp&s=e539fa3f22f6ff80d83dc6c3d5806cc14531e5dd', trailerId: 'dKrVgVI5Lm0', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w5', title: 'Doctor Strange', year: 2016, runtime: '1h 55m', imdb: 7.5, synopsis: 'A surgeon discovers the mystic arts after a career-ending accident.', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgxGmPOkaxB9oUPcwNe_dC_FiPvNt7zR0u4DyPnPi_koUAzzYWjDWdbtDs&s=10', trailerId: 'HSzx-zryEgM', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w6', title: 'Thor: Ragnarok', year: 2017, runtime: '2h 10m', imdb: 7.9, synopsis: 'Thor is imprisoned on the planet Sakaar and must race against time to stop Ragnarök.', poster: 'https://m.media-amazon.com/images/M/MV5BMjMyNDkzMzI1OF5BMl5BanBnXkFtZTgwODcxODg5MjI@._V1_FMjpg_UX1000_.jpg', trailerId: 'ue801w9r0Yg', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w7', title: 'Black Panther', year: 2018, runtime: '2h 14m', imdb: 7.3, synopsis: 'T\'Challa returns home to Wakanda to take his place as king.', poster: 'https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_.jpg', trailerId: 'xjD5I4oevvE', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w8', title: 'Avengers: Infinity War', year: 2018, runtime: '2h 29m', imdb: 8.4, synopsis: 'The Avengers unite to stop Thanos from collecting the Infinity Stones.', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTugFdcHZV48iT269DwhLx5K0QFTDM0kPQ_Irx8kgC1vw&s=10', trailerId: '6ZfuNTTpHE8', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w9', title: 'Captain Marvel', year: 2019, runtime: '2h 3m', imdb: 6.9, synopsis: 'Carol Danvers becomes one of the universe\'s most powerful heroes.', poster: 'https://npr.brightspotcdn.com/dims4/default/a7a3a42/2147483647/strip/true/crop/2550x3300+0+0/resize/880x1139!/quality/90/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Flegacy%2Fsites%2Fupr%2Ffiles%2F201903%2Fa210bb32416b8369004e3c0f79f50c07.jpg', trailerId: 'Z1BCujG4y8o', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w10', title: 'Avengers: Endgame', year: 2019, runtime: '3h 1m', imdb: 8.4, synopsis: 'The Avengers assemble once more to undo Thanos\'s destruction.', poster: 'https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/91/Endgame_Poster_2.jpg/revision/latest/scale-to-width-down/1200?cb=20190314215527', trailerId: 'TcMBFSGVi1c', streaming: 'Disney+', phase: 'Phase 3' },
  { id: 'w11', title: 'Loki Season 1', year: 2021, runtime: '6 episodes', imdb: 8.2, synopsis: 'The variant Loki is drawn into the Time Variance Authority and the multiverse.', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvMw4GjWZQOklkdBH27GY-yL-Stdvh1CMWVHrbdvMML9LfDuLrbizgfRc&s=10', trailerId: 'nW948va-LTo', streaming: 'Disney+', phase: 'Phase 4' },
  { id: 'w12', title: 'Spider-Man: No Way Home', year: 2021, runtime: '2h 28m', imdb: 8.2, synopsis: 'Peter Parker asks Doctor Strange for help, opening the multiverse.', poster: 'https://resizing.flixster.com/8PNiwC2bpe9OecfYZSOVkvYC5vk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2U5NGM0Y2Q1LTAyYTItNGFjNC1hNWZhLWMzYjJjOTdjMTFhOS5qcGc=', trailerId: 'Jf3Tv0ZfJZg', streaming: 'Netflix', phase: 'Phase 4' },
  { id: 'w13', title: 'Doctor Strange in the Multiverse of Madness', year: 2022, runtime: '2h 6m', imdb: 6.9, synopsis: 'Strange explores the multiverse and faces a threat to reality itself.', poster: 'https://m.media-amazon.com/images/M/MV5BN2YxZGRjMzYtZjE1ZC00MDI0LThjZmQtZTZmMzVmMmQ2NzBmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', trailerId: 'aWzlQ2DImnY', streaming: 'Disney+', phase: 'Phase 4' },
  { id: 'w14', title: 'Loki Season 2', year: 2023, runtime: '6 episodes', imdb: 8.1, synopsis: 'Loki navigates the TVA and the loom of time to save the multiverse.', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYUE63JkyPY22H_5-7gNQVWYurWyZGgY7Ne5IRUEYEIK5ezGhniwVGWx0&s=10', trailerId: 'nW948va-LTo', streaming: 'Disney+', phase: 'Phase 5' },
  { id: 'w15', title: 'Deadpool & Wolverine', year: 2024, runtime: '2h 7m', imdb: 7.7, synopsis: 'Deadpool joins the MCU and recruits a variant Wolverine.', poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk6n3bk1cQ5m0PRLIP2aswRCBg2Y5cYQ0uvGK74K2b0A&s=10', trailerId: '73_sn1QGj6w', streaming: 'Disney+', phase: 'Phase 5' },
  { id: 'w16', title: 'Thunderbolts*', year: 2025, runtime: '2h 6m', imdb: 7.1, synopsis: 'A group of antiheroes are forced into a team by Valentina.', poster: 'https://preview.redd.it/official-poster-for-thunderbolts-v0-9q7geso45kqd1.jpeg?width=640&crop=smart&auto=webp&s=eaccd8c41d18f49df509dbfb7e10447c14611f63', trailerId: 'Jf3Tv0ZfJZg', streaming: 'Disney+', phase: 'Phase 5' },
  { id: 'w17', title: 'The Fantastic Four: First Steps', year: 2025, runtime: '1h 55m', imdb: 7.4, synopsis: 'Marvel\'s First Family faces Galactus in a retro-futuristic 1960s world.', poster: 'https://m.media-amazon.com/images/S/pv-target-images/4c3b60c421dc73dd20bace682b1d68b2165fffcbeac63865a129addb85f31c0e.jpg', trailerId: 'Jf3Tv0ZfJZg', streaming: 'Disney+', phase: 'Phase 5' },
];

export type Character = {
  id: string;
  name: string;
  alias: string;
  bio: string;
  abilities: string[];
  appearances: string[];
  relationships: string[];
  photo: string;
  universe: string;
};

export const characters: Character[] = [
  { id: 'ch1', name: 'Victor Von Doom', alias: 'Doctor Doom', bio: 'Monarch of Latveria, master of science and sorcery, and one of the most dangerous minds in the multiverse.', abilities: ['Sorcery', 'Genius intellect', 'Powered armor', 'Energy projection', 'Mind transfer'], appearances: ['Avengers: Doomsday', 'Avengers: Secret Wars'], relationships: ['Reed Richards (rival)', 'Fantastic Four (enemies)', 'Latveria (ruler)'], photo: 'https://preview.redd.it/robert-downey-jr-is-doctor-victor-von-doom-the-only-man-who-v0-a06z5bl0rpof1.jpeg?width=640&crop=smart&auto=webp&s=19af3e59eae26bf7de22a089675b47e5ad732370', universe: 'Earth-616' },
  { id: 'ch2', name: 'Tony Stark', alias: 'Iron Man', bio: 'Genius billionaire inventor who launched the Avengers initiative.', abilities: ['Engineering', 'Powered armor', 'Flight', 'Repulsor blasts'], appearances: ['Iron Man', 'The Avengers', 'Avengers: Endgame'], relationships: ['Steve Rogers (ally)', 'Peter Parker (mentor)'], photo: 'https://i.pinimg.com/736x/35/a8/27/35a82721b4ac40feebb268ff0911dff0.jpg', universe: 'Earth-616' },
  { id: 'ch3', name: 'Reed Richards', alias: 'Mr. Fantastic', bio: 'Brilliant scientist and leader of the Fantastic Four, able to stretch his body at will.', abilities: ['Elasticity', 'Genius intellect', 'Multiversal knowledge'], appearances: ['The Fantastic Four: First Steps', 'Avengers: Doomsday'], relationships: ['Sue Storm (partner)', 'Victor Von Doom (rival)'], photo: 'https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9f/Mister_Fantastic_Infobox.png/revision/latest?cb=20250716013931', universe: 'Earth-616' },
  { id: 'ch4', name: 'Logan', alias: 'Wolverine', bio: 'A mutant with a healing factor and adamantium-laced skeleton.', abilities: ['Healing factor', 'Adamantium claws', 'Enhanced senses'], appearances: ['Deadpool & Wolverine', 'Avengers: Doomsday'], relationships: ['Deadpool (ally)'], photo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvOkbD4gwCaa-N1wDgmY2ajsw9aQYCtdRxMxBYRvBRuA&s=10', universe: 'Earth-10005' },
  { id: 'ch5', name: 'Wanda Maximoff', alias: 'Scarlet Witch', bio: 'A nexus being of immense chaos magic.', abilities: ['Chaos magic', 'Reality warping', 'Telekinesis'], appearances: ['Multiverse of Madness'], relationships: ['Vision (partner)', 'Agatha Harkness (rival)'], photo: 'https://www.hollywoodreporter.com/wp-content/uploads/2022/04/SRV-12030_R-H-2022.jpg?w=1296&h=730&crop=1', universe: 'Earth-838' },
  { id: 'ch6', name: 'Loki', alias: 'God of Stories', bio: 'Trickster god who now holds the multiverse together at the end of time.', abilities: ['Magic', 'Illusion', 'Time slipping', 'Story manipulation'], appearances: ['Loki S1', 'Loki S2'], relationships: ['Thor (brother)', 'Mobius (ally)', 'Sylvie (variant)'], photo: 'https://static0.colliderimages.com/wordpress/wp-content/uploads/2023/11/loki-tom-hiddleston-season-2.jpg?w=1200&h=628&fit=crop', universe: 'Time Variance Authority' },
];

export type Universe = {
  id: string;
  name: string;
  designation: string;
  heroes: string[];
  x: number;
  y: number;
  color: string;
  description: string;
};

export const universes: Universe[] = [
  { id: 'u1', name: 'Sacred Timeline', designation: 'Earth-616', heroes: ['Avengers', 'Fantastic Four', 'Spider-Man'], x: 50, y: 30, color: '#3b82f6', description: 'The prime MCU timeline and home of the Avengers.' },
  { id: 'u2', name: 'Fox X-Men Universe', designation: 'Earth-10005', heroes: ['Wolverine', 'Deadpool', 'X-Men'], x: 22, y: 62, color: '#ef4444', description: 'Home of the original X-Men and the Wolverine variant.' },
  { id: 'u3', name: 'Illuminati Reality', designation: 'Earth-838', heroes: ['Illuminati', 'Scarlet Witch (variant)'], x: 78, y: 62, color: '#a855f7', description: 'A reality governed by the Illuminati, visited by Doctor Strange.' },
  { id: 'u4', name: 'TVA Void', designation: 'End of Time', heroes: ['Loki', 'Mobius', 'Sylvie'], x: 50, y: 82, color: '#26af58', description: 'The Time Variance Authority and the loom of all timelines.' },
];

export const quotes = [
  { text: 'I am inevitable.', author: 'Thanos' },
  { text: 'And I... am Iron Man.', author: 'Tony Stark' },
  { text: 'I can do this all day.', author: 'Steve Rogers' },
  { text: 'Doom is not a villain. Doom is a fact.', author: 'Doctor Doom' },
  { text: 'The world has changed. None of us can go back.', author: 'T\'Challa' },
  { text: 'Part of the journey is the end.', author: 'Tony Stark' },
  { text: 'With great power comes great responsibility.', author: 'Ben Parker' },
  { text: 'We\'re in the endgame now.', author: 'Doctor Strange' },
];

export type FaqItem = { q: string; a: string };

export const faq: FaqItem[] = [
  {
    q: 'When does Avengers: Doomsday come out?',
    a: 'Avengers: Doomsday hits theaters on December 18, 2026. Mark your calendars — this is going to be massive.',
  },
  {
    q: 'What is Avengers: Doomsday about?',
    a: 'Avengers: Doomsday brings the Multiverse Saga to a head as Doctor Doom — played by Robert Downey Jr. — faces the Avengers, the Fantastic Four, and characters from across the multiverse. It is directed by Joe and Anthony Russo.',
  },
  {
    q: 'Who is the villain in Avengers: Doomsday?',
    a: 'Doctor Doom (Victor Von Doom), portrayed by Robert Downey Jr. Doom is the monarch of Latveria and a master of both science and sorcery. He was revealed as the villain in a Hall H shock at San Diego Comic-Con 2024.',
  },
  {
    q: 'Who directs Avengers: Doomsday?',
    a: 'Joe Russo and Anthony Russo, who previously directed Captain America: The Winter Soldier, Civil War, Avengers: Infinity War, and Avengers: Endgame.',
  },
  {
    q: 'Will Chris Evans return in Avengers: Doomsday?',
    a: 'Chris Evans is widely reported to appear as Steve Rogers. The official Doomsday trailer appears to show Rogers, though some fan theories suggest the moment may be a Loki illusion or a Doctor Doom trick.',
  },
  {
    q: 'Is Avengers: Doomsday connected to the X-Men?',
    a: 'Yes. Hugh Jackman returns as Wolverine, and the film is expected to incorporate X-Men characters following the multiversal crossover groundwork laid in Deadpool & Wolverine.',
  },
  {
    q: 'What is an incursion in the MCU?',
    a: 'An incursion is when two parallel universes collide, destroying both. Introduced in Doctor Strange in the Multiverse of Madness, incursions are a key story engine heading into Doomsday and Secret Wars.',
  },
  {
    q: 'What is Battleworld?',
    a: 'Battleworld is a planet-sized construct from Marvel Comics, assembled by Doctor Doom from fragments of destroyed universes. It is widely expected to be central to Avengers: Secret Wars.',
  },
  {
    q: 'What should I watch before Avengers: Doomsday?',
    a: 'The key films are: Avengers: Endgame, Loki Seasons 1 & 2, Spider-Man: No Way Home, Doctor Strange in the Multiverse of Madness, Deadpool & Wolverine, Thunderbolts*, and The Fantastic Four: First Steps. The biggest signals involve incursions, the TVA, and Doctor Doom\'s Fantastic Four history.',
  },
  {
    q: 'What happened to Kang? Why is Doom the villain now?',
    a: 'After legal issues involving the actor who played Kang (Jonathan Majors), Marvel pivoted. The film was originally titled Avengers: The Kang Dynasty. Doctor Doom replaced Kang as the Multiverse Saga\'s endgame threat, with the trailer suggesting Doom\'s power makes a dedicated Kang clean-up scene unnecessary.',
  },
];

export type ConfirmedDetail = { label: string; value: string; icon: string };

export const confirmedDetails: ConfirmedDetail[] = [
  { label: 'Release Date', value: 'December 18, 2026', icon: 'Calendar' },
  { label: 'Directors', value: 'Joe & Anthony Russo', icon: 'Film' },
  { label: 'Villain', value: 'Robert Downey Jr. as Doctor Doom', icon: 'Skull' },
  { label: 'Studio', value: 'Marvel Studios', icon: 'Star' },
  { label: 'Follows', value: 'Avengers: Endgame (2019)', icon: 'Clock' },
  { label: 'Next', value: 'Avengers: Secret Wars', icon: 'Rocket' },
];

export type Article = {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  url: string;
};

export const articles: Article[] = [
  {
    id: 'a1',
    title: "Robert Downey Jr.'s Doctor Doom Footage Sounds Like Avengers: Doomsday's First Real Power Statement",
    category: 'Footage Analysis',
    summary: 'A reported Avengers: Doomsday teaser shown at CinemaCon put Robert Downey Jr.\'s Doctor Doom opposite Thor, Steve Rogers, the Fantastic Four and X-Men characters. Here is why that matters for the countdown.',
    image: 'https://images.unsplash.com/photo-1635805737707-575d5adcd76d?w=800&q=80',
    url: 'https://avengerscountdown.com/articles',
  },
  {
    id: 'a2',
    title: 'The Avengers: Doomsday Trailer May Have Already Solved Marvel\'s Kang Problem',
    category: 'Trailer Analysis',
    summary: 'A theory argues Avengers: Doomsday does not need a Kang clean-up scene because the trailer establishes Doctor Doom\'s threat through Thor, Stormbreaker and Loki\'s multiverse status.',
    image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800&q=80',
    url: 'https://avengerscountdown.com/articles',
  },
  {
    id: 'a3',
    title: 'Avengers: Doomsday Fans Think the Trailer\'s Steve Rogers Moment May Be a Loki Misdirect',
    category: 'Trailer Theory',
    summary: 'After the official Avengers: Doomsday trailer, Reddit theories are reading Steve Rogers, Mjolnir and Thor\'s reaction as possible signs of a Loki illusion, a Doom trick or a variant twist.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&q=80',
    url: 'https://avengerscountdown.com/articles',
  },
  {
    id: 'a4',
    title: 'A New Avengers: Doomsday Theory Puts the Fantastic Four\'s Earth at the Center of the Trailer',
    category: 'Fan Theory',
    summary: 'A recent theory argues much of Avengers: Doomsday may take place on Earth-828, the Fantastic Four\'s universe, turning Reed Richards and Doctor Doom into the core of the multiverse collision.',
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5b2?w=800&q=80',
    url: 'https://avengerscountdown.com/articles',
  },
  {
    id: 'a5',
    title: 'Avengers: Doomsday Theories Are Starting to Point Toward One Huge Doctor Doom Endgame',
    category: 'Fan Theory',
    summary: 'Recent theories point to Doctor Doom targeting the multiverse, Battleworld, Loki, Franklin Richards and hidden MCU cameos before Secret Wars.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d6df88?w=800&q=80',
    url: 'https://avengerscountdown.com/articles',
  },
  {
    id: 'a6',
    title: 'A New Avengers: Doomsday Rumor Makes Doctor Doom\'s Battleworld Plan Feel More Personal',
    category: 'Rumour',
    summary: 'A Reddit rumor claims an early story involved Doom using Loki\'s multiverse power, Steve Rogers\' displaced timeline and an X-Men incursion crisis to push toward a Battleworld-style ending.',
    image: 'https://images.unsplash.com/photo-1489599735734-79b4625a5c9a?w=800&q=80',
    url: 'https://avengerscountdown.com/articles',
  },
];

export const trivia = [
  'Avengers: Doomsday was originally titled "Avengers: The Kang Dynasty" before Marvel pivoted to Doctor Doom.',
  'Robert Downey Jr.\'s casting as Doctor Doom marks the first time an actor has played two major MCU characters.',
  'The Russo Brothers previously directed Avengers: Infinity War and Endgame, the highest-grossing superhero films of their era.',
  'Doctor Doom first appeared in Fantastic Four #5 in July 1962, created by Stan Lee and Jack Kirby.',
  'Latveria, Doctor Doom\'s nation, is a fictional country in the Marvel Universe located in Eastern Europe.',
  'The Fantastic Four: First Steps is set in a retro-futuristic 1960s parallel Earth.',
  'Avengers: Doomsday is expected to feature the largest ensemble cast of any MCU film to date.',
  "Loki's Season 2 finale established the multiverse branching tree that Doomsday will explore.",
  'The official Doomsday trailer appears to show Steve Rogers wielding Mjolnir, though fans debate whether it is a Loki illusion or a Doctor Doom trick.',
  'A CinemaCon teaser reportedly showed Doctor Doom facing Thor, Steve Rogers, the Fantastic Four and X-Men characters simultaneously.',
  'Battleworld — a planet assembled by Doom from destroyed universe fragments — is widely expected to appear in Avengers: Secret Wars.',
];
