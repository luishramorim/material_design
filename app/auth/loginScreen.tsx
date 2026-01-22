import { styles } from '@/theme/styles'
import * as React from 'react'
import { View } from 'react-native'
import { Button, Text, TextInput } from 'react-native-paper'

const LoginScreen = () => {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)

  const onLogin = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 1500)
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={{ width: '100%', paddingHorizontal: 24, gap: 16 }}>
          <Text variant="headlineSmall">Bem-vindo</Text>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            mode="outlined"
            theme={{ roundness: 36 }}
            style={styles.textInput}
          />

          <TextInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            mode="outlined"
            theme={{ roundness: 36 }}
            style={styles.textInput}
          />
        
          <Button
            mode="contained"
            onPress={onLogin}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Entrar
          </Button>

          <Button mode="text">
            Esqueci minha senha
          </Button>
        </View>
      </View>
    </View>
  )
}

export default LoginScreen