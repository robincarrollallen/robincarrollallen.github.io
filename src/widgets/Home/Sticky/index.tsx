import { useI18n } from "~/i18n"
import { useRouter } from "~/router"
import { memo, useMemo } from "react"
import { Sprite } from "~/components/Sprite"
import { Segment } from "~/components/Segment"
import { ImageBackground } from "react-native"
import { IMAGES } from "~/assets/modules/images"
import { useGameStore } from "~/store/modules/game"
import { SPRITE_NAME } from "~/assets/modules/sprite"
import { useSizeTokens } from "~/store/modules/responsive"
import { StyleSheet, type ImageSourcePropType } from "react-native"
import { YStack, View, Text, useTheme, type XStackProps } from "tamagui"

/** Games Tab Sticky */
export const Sticky = memo((props: XStackProps) => {
  const theme = useTheme()
  const rem = useSizeTokens()
  const router = useRouter()
  const { t } = useI18n()
  const homeList = useGameStore(state => state.homeList)

  /** 切换 tab */
  const handleTabChange = (value: string | number) => {
    router.push(`/game/${value}/0`)
  }

  return (
    <YStack pb={rem[8]} position="relative" {...props}>
      <Segment
        shrink
        bg={theme.backgroundBody?.val}
        height={rem[80]}
        TabComponent={TabComponent}
        onValueChange={handleTabChange}
        tabs={homeList.map((item) => ({ label: t(`sort.${item.code}`), value: item.code }))}
      />
    </YStack>
  )
})

/** Tab Component */
const TabComponent = memo<{ tab: Recordable, isActive: boolean, onPress: () => void }>(({ tab, onPress }) => {
  const rem = useSizeTokens()

  const styles = useMemo(() => StyleSheet.create({
    imageBackground: {
      gap: rem[2],
      aspectRatio: 1,
      height: "100%",
      marginLeft: rem[8],
      alignItems: "center",
      justifyContent: "center",
    },
  }), [rem])

  return (
    <View onPress={onPress} height="100%">
      <ImageBackground
        resizeMode="stretch"
        source={IMAGES.category_game_bg_25[tab.value as keyof typeof IMAGES.category_game_bg_25] as ImageSourcePropType}
        style={styles.imageBackground}
      >
        <Sprite iconName={tab.value} source={SPRITE_NAME.CATEGORY_GAME_25} width={rem[40]} height={rem[40]} />
        <Text fontSize={rem[12]} numberOfLines={1}>{tab.label}</Text>
      </ImageBackground>
    </View>
  )
})