import { forwardRef } from "react"
import { StyleSheet } from "react-native"
import { SvgXml } from "react-native-svg"
import { SVG } from "~/assets/modules/svg"
import { XStack, YStack, Text, useTheme, type YStackProps, type TamaguiElement } from "tamagui"

export const GameWrapperFooter = forwardRef<TamaguiElement, YStackProps & { showAll?: boolean, count?: number, total?: number, onPress?: () => void }>((
  {
    showAll,
    count = 0,
    total = 0,
    onPress,
    ...props
  },
  ref
) => {
  const theme = useTheme()

  return (
    <YStack gap={4} justify="center" items="center" p={24} ref={ref} {...props}>
      <Text fontSize={12}>Displaying {count} of {total} Games</Text>
      <XStack items="center" cursor="pointer" onPress={onPress}>
        <Text fontSize={12} color={theme.textBrandPrimary?.val}>{showAll ? 'Collapse' : 'Display All'}</Text>
        <YStack ml={4} p={2} bg={theme.textBrandPrimary?.val} style={styles.circle}>
          <SvgXml xml={SVG.chevron} width={10} height={10} color={theme.background?.val} style={showAll ? styles.chevronUp : undefined} />
        </YStack>
      </XStack>
    </YStack>
  )
})

/** Stylesheet */
const styles = StyleSheet.create({
  circle: {
    borderRadius: 999,
  },
  chevronUp: {
    transform: [{ rotate: '180deg' }],
  },
})
