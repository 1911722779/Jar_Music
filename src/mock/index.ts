import type { AxiosRequestConfig } from 'axios'
import type { Result, ResultTable } from '@/api/system'
import { getMockArtistDetail, mockDb } from './db'

type Method = 'get' | 'post' | 'put' | 'delete' | 'patch'

function ok<T>(data: T, message = 'mock ok'): Result {
  return { code: 0, message, data: data as any }
}

function okTable<T extends ResultTable['data']>(data: T, message = 'mock ok') {
  return { code: 0, message, data } as ResultTable
}

function normalizeUrl(url: string) {
  const u = url.startsWith('http') ? new URL(url) : new URL(url, 'http://mock')
  const path = u.pathname.replace(/\/+$/, '')
  const searchParams = u.searchParams
  return { path, searchParams }
}

function asNumber(v: unknown, fallback = 0) {
  const n = Number(v)
  return Number.isFinite(n) ? n : fallback
}

function getBody(config?: AxiosRequestConfig) {
  // axios 在我们封装里会通过 { data } 传 body
  return (config as any)?.data ?? {}
}

export async function mockRequest<T>(
  method: Method,
  url: string,
  config?: Omit<AxiosRequestConfig, 'method' | 'url'>
): Promise<T> {
  const { path, searchParams } = normalizeUrl(url)
  const body = getBody(config as AxiosRequestConfig)

  // ---- Auth/User ----
  if (method === 'post' && path === '/user/login') {
    // 返回 token（项目里把 token 存在 response.data）
    return ok('mock-token') as any
  }
  if (method === 'post' && path === '/user/logout') {
    return ok(true) as any
  }
  if (method === 'get' && path === '/user/getUserInfo') {
    return ok(mockDb.users[0]) as any
  }
  if (method === 'put' && path === '/user/updateUserInfo') {
    mockDb.users[0] = { ...mockDb.users[0], ...(body ?? {}) }
    return ok(true) as any
  }
  if (method === 'patch' && path === '/user/updateUserAvatar') {
    return ok({ avatarUrl: mockDb.users[0].userAvatar }) as any
  }
  if (method === 'get' && path === '/user/sendVerificationCode') {
    return ok(true) as any
  }
  if (method === 'post' && path === '/user/register') {
    return ok(true) as any
  }
  if (method === 'patch' && path === '/user/resetUserPassword') {
    return ok(true) as any
  }
  if (method === 'delete' && path === '/user/deleteAccount') {
    return ok(true) as any
  }

  // ---- Home ----
  if (method === 'get' && path === '/banner/getBannerList') {
    return ok(mockDb.banners) as any
  }
  if (method === 'get' && path === '/playlist/getRecommendedPlaylists') {
    return ok(mockDb.recommendedPlaylists) as any
  }
  if (method === 'get' && path === '/song/getRecommendedSongs') {
    const list = mockDb.songs.slice(0, 12).map((s) => ({
      songId: s.songId,
      songName: s.songName,
      artistName: s.artistName,
      album: s.album,
      lyric: null,
      duration: s.duration,
      coverUrl: s.coverUrl,
      audioUrl: s.audioUrl,
      releaseTime: s.releaseTime,
      likeStatus: false,
      comments: [],
    }))
    return ok(list) as any
  }

  // ---- Songs ----
  if (method === 'post' && path === '/song/getAllSongs') {
    const pageNum = asNumber(body?.pageNum, 1)
    const pageSize = asNumber(body?.pageSize, 15)
    const songName = (body?.songName ?? '').toString().trim()
    const artistName = (body?.artistName ?? '').toString().trim()
    const album = (body?.album ?? '').toString().trim()

    let filtered = mockDb.songs
    if (songName) {
      filtered = filtered.filter((s) => s.songName.includes(songName))
    }
    if (artistName) {
      filtered = filtered.filter((s) => s.artistName.includes(artistName))
    }
    if (album) {
      filtered = filtered.filter((s) => s.album.includes(album))
    }

    const total = filtered.length
    const start = (pageNum - 1) * pageSize
    const items = filtered.slice(start, start + pageSize)

    return okTable({
      items,
      total,
      pageSize,
      currentPage: pageNum,
    }) as any
  }

  const songDetailMatch = path.match(/^\/song\/getSongDetail\/(\d+)$/)
  if (method === 'get' && songDetailMatch) {
    const id = Number(songDetailMatch[1])
    return ok(mockDb.ensureSongDetail(id)) as any
  }

  // ---- Artists ----
  if (method === 'post' && path === '/artist/getAllArtists') {
    const pageNum = asNumber(body?.pageNum, 1)
    const pageSize = asNumber(body?.pageSize, 15)
    const artistName = (body?.artistName ?? '').toString().trim()
    let filtered = mockDb.artists
    if (artistName) filtered = filtered.filter((a) => a.artistName.includes(artistName))
    const total = filtered.length
    const start = (pageNum - 1) * pageSize
    const items = filtered.slice(start, start + pageSize)
    return okTable({
      items,
      total,
      pageSize,
      currentPage: pageNum,
    }) as any
  }

  const artistDetailMatch = path.match(/^\/artist\/getArtistDetail\/(\d+)$/)
  if (method === 'get' && artistDetailMatch) {
    const id = Number(artistDetailMatch[1])
    return ok(getMockArtistDetail(id)) as any
  }

  // ---- Playlists ----
  if (method === 'post' && path === '/playlist/getAllPlaylists') {
    const pageNum = asNumber(body?.pageNum, 1)
    const pageSize = asNumber(body?.pageSize, 15)
    const title = (body?.title ?? '').toString().trim()
    let filtered = mockDb.recommendedPlaylists
    if (title) filtered = filtered.filter((p) => p.title.includes(title))
    const total = filtered.length
    const start = (pageNum - 1) * pageSize
    const items = filtered.slice(start, start + pageSize)
    return okTable({
      items,
      total,
      pageSize,
      currentPage: pageNum,
    }) as any
  }

  const playlistDetailMatch = path.match(/^\/playlist\/getPlaylistDetail\/(\d+)$/)
  if (method === 'get' && playlistDetailMatch) {
    const id = Number(playlistDetailMatch[1])
    return ok(mockDb.ensurePlaylistDetail(id)) as any
  }

  if (method === 'post' && path === '/playlist/addPlaylist') {
    return ok(true) as any
  }
  if (method === 'post' && path === '/playlist/updatePlaylist') {
    return ok(true) as any
  }
  if (method === 'delete' && path.startsWith('/playlist/deletePlaylist/')) {
    return ok(true) as any
  }
  if (method === 'post' && path.startsWith('/playlist/uploadCover/')) {
    return ok({ coverUrl: mockDb.banners[0].bannerUrl }) as any
  }
  if (method === 'post' && path === '/playlist/addSong2Playlist') {
    return ok(true) as any
  }

  // ---- Favorites ----
  if (method === 'post' && path === '/favorite/getFavoriteSongs') {
    // 直接返回部分歌曲
    const items = mockDb.songs.slice(0, 20).map((s) => ({ ...s, likeStatus: 1 }))
    return ok(items) as any
  }
  if (method === 'post' && path === '/favorite/getFavoritePlaylists') {
    return okTable({
      items: mockDb.recommendedPlaylists.slice(0, 8),
      total: 8,
    }) as any
  }
  if (method === 'post' && path === '/favorite/collectSong') return ok(true) as any
  if (method === 'delete' && path === '/favorite/cancelCollectSong') return ok(true) as any
  if (method === 'post' && path === '/favorite/collectPlaylist') return ok(true) as any
  if (method === 'delete' && path === '/favorite/cancelCollectPlaylist') return ok(true) as any

  // ---- Comments (song/playlist) ----
  if (method === 'post' && path === '/comment/addSongComment') {
    const songId = asNumber(body?.songId)
    const content = (body?.content ?? '').toString().trim()
    if (!songId || !content) return ok(false, 'mock invalid payload') as any
    const detail = mockDb.ensureSongDetail(songId)
    const nextId =
      Math.max(0, ...detail.comments.map((c) => c.commentId)) + 1
    detail.comments.push({
      commentId: nextId,
      username: mockDb.users[0].username,
      userAvatar: mockDb.users[0].userAvatar,
      content,
      createTime: nowISO(),
      likeCount: 0,
    })
    return ok(true) as any
  }

  if (method === 'post' && path === '/comment/addPlaylistComment') {
    return ok(true) as any
  }

  const likeMatch = path.match(/^\/comment\/likeComment\/(\d+)$/)
  if (method === 'patch' && likeMatch) {
    const id = Number(likeMatch[1])
    for (const detail of mockDb.songDetails.values()) {
      const c = detail.comments.find((x) => x.commentId === id) as any
      if (c) {
        c.likeCount = (c.likeCount ?? 0) + 1
        c.liked = true
        return ok(true) as any
      }
    }
    return ok(true) as any
  }

  const cancelLikeMatch = path.match(/^\/comment\/cancelLikeComment\/(\d+)$/)
  if (method === 'patch' && cancelLikeMatch) {
    const id = Number(cancelLikeMatch[1])
    for (const detail of mockDb.songDetails.values()) {
      const c = detail.comments.find((x) => x.commentId === id) as any
      if (c) {
        c.likeCount = Math.max(0, (c.likeCount ?? 0) - 1)
        c.liked = false
        return ok(true) as any
      }
    }
    return ok(true) as any
  }

  const deleteCommentMatch = path.match(/^\/comment\/deleteComment\/(\d+)$/)
  if (method === 'delete' && deleteCommentMatch) {
    const id = Number(deleteCommentMatch[1])
    for (const detail of mockDb.songDetails.values()) {
      const idx = detail.comments.findIndex((x) => x.commentId === id)
      if (idx >= 0) {
        detail.comments.splice(idx, 1)
        return ok(true) as any
      }
    }
    return ok(true) as any
  }

  // ---- Feedback / PlayLog ----
  if (method === 'post' && path === '/feedback/addFeedback') return ok(true) as any
  if (method === 'post' && path === '/playLog/insertLog') return ok(true) as any

  // ---- Compatibility: some urls without leading slash (rare) ----
  if (path === '/song/url/v1') {
    const id = searchParams.get('id') ?? '0'
    return ({ data: [{ url: pick(mockDb.songs, Number(id)).audioUrl }] } as any) as T
  }

  // 默认兜底：保证前端不因 404 mock 崩掉
  return ok(null, `mock fallback for ${method.toUpperCase()} ${path}`) as any
}

function nowISO() {
  return new Date().toISOString()
}

function pick<T>(arr: T[], idx: number) {
  return arr[Math.abs(idx) % arr.length]
}

