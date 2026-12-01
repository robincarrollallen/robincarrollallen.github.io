import { forwardRef } from "react"
import { Sprite } from "~/components/Sprite"
import { SPRITE_NAME } from "~/assets/modules/sprite"
import { XStack, YStack, View, Text, useTheme, type XStackProps, type TamaguiElement } from "tamagui"

export const GameWrapperHeader = forwardRef<TamaguiElement, XStackProps & { platform?: Recordable }>((
  {
    platform = {},
    ...props
  },
  ref
) => {
  const theme = useTheme()

  return (
    <XStack ref={ref} bg={theme.backgroundSurfaceRaisedL2?.val} px={16} py={8} items="center" {...props}>
      <Sprite iconName={platform.code} source={SPRITE_NAME.CATEGORY_PLATFORM_25} width={24} height={24} />
      <Text ml={8}>{platform.name}</Text>
      {/* 斜分隔线 */}
      <View width={1} height={24} mx={12} bg={theme.borderBrand?.val} rotate="30deg" />
      {/* 数量 */}
      <YStack items="center">
        <Text fontSize={10} fontWeight="600" lineHeight={12}>{platform.gameList?.length ?? 0}</Text>
        <Text fontSize={8} lineHeight={10} opacity={0.5}>All</Text>
      </YStack>
    </XStack>
  )
})
