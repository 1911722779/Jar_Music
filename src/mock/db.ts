import type {
  Artist,
  ArtistDetail,
  PlaylistDetail,
  RecommendedPlay,
  Song,
  SongDetail,
} from '@/api/interface'

type Banner = { bannerId: number; bannerUrl: string }

export type MockUser = {
  userId: number
  username: string
  phone?: string
  email: string
  userAvatar: string
  introduction?: string
}

export type MockComment = NonNullable<SongDetail['comments']>[number]

function nowISO() {
  return new Date().toISOString()
}

function pick<T>(arr: T[], idx: number) {
  return arr[Math.abs(idx) % arr.length]
}

const coverPool = [
  'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1521334726092-b509a19597c1?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=600&q=60',
]

const audioPool = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
]

const lyricPool = [
  '你是我一生最爱的风景\n我在时间里慢慢靠近\n',
  '这城市的夜很安静\n我把心事写成旋律\n',
  '如果明天还会相遇\n请把微笑留给自己\n',
]

const users: MockUser[] = [
  {
    userId: 1,
    username: 'demo',
    email: 'demo@example.com',
    userAvatar: pick(coverPool, 0),
    introduction: '本地静态数据账号（无需后端）',
  },
]

const banners: Banner[] = [
  { bannerId: 1, bannerUrl: pick(coverPool, 0) },
  { bannerId: 2, bannerUrl: pick(coverPool, 1) },
  { bannerId: 3, bannerUrl: pick(coverPool, 2) },
]

const artists: Artist[] = Array.from({ length: 8 }).map((_, i) => ({
  artistId: 1000 + i,
  artistName: `歌手 ${i + 1}`,
  avatar: pick(coverPool, i),
}))

function makeSong(i: number): Song {
  const artist = pick(artists, i)
  return {
    songId: 2000 + i,
    songName: `示例歌曲 ${i + 1}`,
    artistName: artist.artistName,
    album: `专辑 ${Math.floor(i / 5) + 1}`,
    duration: String(180 + (i % 60)),
    coverUrl: pick(coverPool, i),
    audioUrl: pick(audioPool, i),
    likeStatus: 0,
    lyricUrl: '',
    releaseTime: new Date(Date.now() - i * 86400000).toISOString(),
  }
}

const songs: Song[] = Array.from({ length: 60 }).map((_, i) => makeSong(i))

const recommendedPlaylists: RecommendedPlay[] = Array.from({ length: 10 }).map(
  (_, i) => ({
    playlistId: 3000 + i,
    title: `推荐歌单 ${i + 1}`,
    coverUrl: pick(coverPool, i),
  })
)

function makePlaylistDetail(playlistId: number): PlaylistDetail {
  const idx = playlistId - 3000
  const playlistSongs = songs.slice(idx * 6, idx * 6 + 12).map((s) => ({
    songId: s.songId,
    songName: s.songName,
    artistName: s.artistName,
    album: s.album,
    duration: s.duration,
    coverUrl: s.coverUrl,
    audioUrl: s.audioUrl,
    likeStatus: s.likeStatus,
    releaseTime: s.releaseTime,
  }))

  return {
    playlistId,
    title: `推荐歌单 ${idx + 1}`,
    coverUrl: pick(coverPool, idx),
    introduction: '这是一个用于离线演示的静态歌单数据。',
    songs: playlistSongs,
    likeStatus: 0,
    comments: [
      {
        commentId: 1,
        username: 'demo',
        userAvatar: users[0].userAvatar,
        content: '离线模式也能看见评论～',
        createTime: nowISO(),
        likeCount: 2,
        liked: false,
      },
    ],
    isCollected: false,
    createBy: 'demo',
    createTime: nowISO(),
  }
}

const playlistDetails = new Map<number, PlaylistDetail>()

function ensurePlaylistDetail(id: number) {
  if (!playlistDetails.has(id)) playlistDetails.set(id, makePlaylistDetail(id))
  return playlistDetails.get(id)!
}

const songDetails = new Map<number, SongDetail>()

function ensureSongDetail(songId: number): SongDetail {
  const existing = songDetails.get(songId)
  if (existing) return existing
  const base = songs.find((s) => s.songId === songId) ?? songs[0]
  const detail: SongDetail = {
    songId: base.songId,
    songName: base.songName,
    artistName: base.artistName,
    album: base.album,
    lyric: pick(lyricPool, songId),
    duration: base.duration,
    coverUrl: base.coverUrl,
    audioUrl: base.audioUrl,
    releaseTime: base.releaseTime,
    likeStatus: false,
    comments: [
      {
        commentId: 1,
        username: 'demo',
        userAvatar: users[0].userAvatar,
        content: '这是本地 mock 的评论。',
        createTime: nowISO(),
        likeCount: 0,
      },
    ],
  }
  songDetails.set(songId, detail)
  return detail
}

export const mockDb = {
  users,
  banners,
  artists,
  songs,
  recommendedPlaylists,
  ensurePlaylistDetail,
  ensureSongDetail,
  songDetails,
}

export function getMockArtistDetail(artistId: number): ArtistDetail {
  const artist = artists.find((a) => a.artistId === artistId) ?? artists[0]
  const artistSongs = songs
    .filter((s) => s.artistName === artist.artistName)
    .slice(0, 15)
  return {
    artistId: artist.artistId,
    artistName: artist.artistName,
    gender: 0,
    avatar: artist.avatar,
    birth: '1999-01-01',
    area: 'CN',
    introduction: '这是离线演示用的歌手介绍。',
    songs: artistSongs,
  }
}

