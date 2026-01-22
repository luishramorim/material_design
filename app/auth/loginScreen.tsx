import { styles } from '@/theme/styles'
import * as React from 'react'
import { View } from 'react-native'
import { Appbar } from 'react-native-paper'

const LoginScreen = () => {
  return (
    <View style={styles.container}>
        <Appbar.Header>
            <Appbar.Content title="Login" />
        </Appbar.Header>
        <View style={styles.content}>
    
        </View>
    </View>
  )
}

export default LoginScreen