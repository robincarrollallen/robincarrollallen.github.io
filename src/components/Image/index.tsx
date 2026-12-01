import { StyleSheet } from 'react-native'
import { ICONS } from '~/assets/modules/icons'
import { memo, useCallback, useState } from 'react'
import { Image as TamaguiImage, View, type ImageProps } from 'tamagui'

/** Image component */
export const Image = memo((props: ImageProps) => {
  const [error, setError] = useState(false)

  const { loading, ...params } = props
  
  /** error handler */
  const onError = useCallback((_error: any) => {
    setError(true)
  }, [])
  
  // 失败占位沿用传入尺寸：只给了宽/高其一 + aspectRatio 时，另一边交给 aspectRatio 计算，不能默认 100%（否则会撑满父容器挤压兄弟元素）
  const { width, height, aspectRatio } = params
  const fallbackWidth = width ?? (aspectRatio != null && height != null ? undefined : '100%')
  const fallbackHeight = height ?? (aspectRatio != null && width != null ? undefined : '100%')

  return <>
    {
      error
      ? <View items="center" justify="center" {...params} width={fallbackWidth} height={fallbackHeight}>
          <TamaguiImage src={ICONS.heart} style={styles.error} loading={loading} />
        </View>
      : <TamaguiImage select="none" draggable={false} loading={loading} {...params} onError={onError} />
    }
  </>
})

/** Stylesheet */
const styles = StyleSheet.create({
  error: {
    height: '35%',
    aspectRatio: 58/51,
  },
})