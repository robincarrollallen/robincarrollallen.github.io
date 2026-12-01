import { forwardRef } from "react"
import { Image } from "~/components/Image"
import { GameCard } from "~/widgets/GameCard"
import { XStack, YStack, type XStackProps, type TamaguiElement } from "tamagui"

/** 折叠状态下显示的数量 */
export const PAGE_SIZE = 16

export const GameWrapperContent = forwardRef<TamaguiElement, XStackProps & { showAll?: boolean, platform?: Recordable }>((
  {
    showAll,
    platform = {},
    ...props
  },
  ref
) => {
  // 4 列网格：外层 padding 4 + 单元格 padding 4 => 边距 8、间距 8
  return (
    <XStack p={4} flexWrap="wrap" ref={ref} {...props}>
      {
        platform.target === 'hall'
        ? <YStack width="100%" p={4}><Image width="100%" height={100} borderRadius={8} src={platform.background} loading="lazy" /></YStack>
        : platform.gameList.map((game: Recordable, index: number) => (
          (showAll || index < PAGE_SIZE) && (
            <YStack key={game.id} width="25%" p={4}>
              {/* 固定 3:4 比例，避免 GameCard 的 flex:1 在无高度容器中塌陷为 0 */}
              <YStack width="100%" aspectRatio={3 / 4}>
                <GameCard item={game} borderRadius={8} gap={0} p={2} lazy={index < PAGE_SIZE} hoverStyle={{ scale: 1.05 }} />
              </YStack>
            </YStack>
          )
        ))
      }
    </XStack>
  )
})
