import categoryGame25 from '../sprite/game-category-25.png'
import categoryPlatform25 from '../sprite/platform-category-25.png'
import rankAvatarBorder25 from '../sprite/rank-avatar-border-25.webp'

// 与 tamagui-next-expo 雪碧图位置一致（按列顺序）
const categoryGameNames = ['POPULAR', 'ACTION', 'STRATEGY', 'ADVENTURE', 'SHOOTING', 'JUMPING', 'THREE_D'] as const
// 8 列 x 4 行，空位用占位名
const categoryPlatformNames = [
  'PRISMGRID', 'EMBERKITE', 'SOLORBIT', 'LIMEFLARE', 'COMETLINE', 'PULSEARC', 'AURASHARD', 'VORTELLO',
  'DAWNHALO', 'MINTFLAG', 'SKYDRAFT', 'TIDEPATH', '_12', 'FORGEBAY', '_14', 'AMBERMOON',
  '_16', '_17', 'TILEBYTE', '_19', '_20', 'JELLYGLOW', '_22', '_23',
  'VOLTFIELD', '_25', '_26', 'BUBBLELOOP', 'PEAKMINT', 'LABMIX', '_30', '_31',
] as const
const rankAvatarBorderNames = [1, 2, 3] as const;

/** 精灵图配置 */
export const SPRITES = {
  category_game_25: {
    source: categoryGame25,
    rows: 1,
    names: categoryGameNames,
  },
  category_platform_25: {
    source: categoryPlatform25,
    rows: 4,
    names: categoryPlatformNames,
  },
  rank_avatar_border_25: {
    source: rankAvatarBorder25,
    rows: 1,
    names: rankAvatarBorderNames,
  },
} as const;

/** 精灵图名称映射 */
export const SPRITE_NAME = Object.fromEntries(
  Object.keys(SPRITES).map(key => [
    key.toUpperCase(),
    key
  ])
) as Record<Uppercase<keyof typeof SPRITES>, keyof typeof SPRITES>;

/** 分类游戏名称映射 */
export const GAME_CATEGORY_NAME = Object.fromEntries(
  categoryGameNames.map(name => [name, name])
) as Record<typeof categoryGameNames[number], typeof categoryGameNames[number]>

/** 排名头像边框名称映射 */
export const RANK_AVATAR_BORDER_NAME = Object.fromEntries(
  rankAvatarBorderNames.map(name => [name, name])
) as Record<typeof rankAvatarBorderNames[number], typeof rankAvatarBorderNames[number]>