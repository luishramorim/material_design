import { StyleSheet } from 'react-native'
import { theme } from './theme'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textInput: {
    paddingLeft: 5
  },

  button: {
    width: '30%',
    alignSelf: 'center',
  }
})