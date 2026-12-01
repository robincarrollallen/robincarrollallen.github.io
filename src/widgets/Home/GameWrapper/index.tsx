import { forwardRef, useState } from "react"
import { GameWrapperFooter } from "../GameWrapperFooter"
import { GameWrapperHeader } from "../GameWrapperHeader"
import { GameWrapperContent, PAGE_SIZE } from "../GameWrapperContent"
import { YStack, useTheme, type YStackProps, type TamaguiElement } from "tamagui"

export const GameWrapperWidget = forwardRef<TamaguiElement, YStackProps & { platform?: Recordable }>((
  {
    platform = {},
    ...props
  },
  ref
) => {
  const theme = useTheme()
  const [showAll, setShowAll] = useState(false)
  const total = platform.gameList?.length ?? 0

  return platform.target === 'hall' || total > 0
  ? <YStack key={platform.id} bg={theme.backgroundSurfaceRaisedL1?.val} overflow="hidden" style={{ borderRadius: 12 }} ref={ref} {...props}>
      {/* 头部 */}
      <GameWrapperHeader platform={platform} />
      {/* 内容 */}
      <GameWrapperContent showAll={showAll} platform={platform} />
      {/* 底部 */}
      {total > 0 && (
        <GameWrapperFooter
          showAll={showAll}
          total={total}
          count={showAll ? total : Math.min(total, PAGE_SIZE)}
          onPress={() => setShowAll(!showAll)}
        />
      )}
    </YStack>
  : null
})
