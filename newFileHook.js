import { useReducer } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

// Reducer function to control the counter logic
const reducer = (state, action) => {
  switch (action) {
    case "+": return state + 1;
    case "-": return state - 1;
    case "RAZ": return 0;
    default: return state;
  }
};

export default function App() {

  // Initialize counter state using useReducer hook
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <View style={styles.container}>
      <Button title="+" onPress={() => dispatch("+")} />
      <Button title="-" onPress={() => dispatch("-")} />
      <Button title="Reset" onPress={() => dispatch("RAZ")} />
      <Text>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
